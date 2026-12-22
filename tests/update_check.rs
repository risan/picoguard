//! The update check against a local fake of the GitHub release answer. Nothing leaves the
//! machine: every URL is an IP literal on 127.0.0.1 and the resolver always fails.

mod common;

use std::io;
use std::net::SocketAddr;
use std::sync::Arc;
use std::time::Duration;

use common::http::ListServer;
use picoguard::config::{Config, UpdateConfig, WebConfig};
use picoguard::lists::{Downloader, Names};
use picoguard::update::{
    Build, CheckTiming, Checker, Failure, Outcome, Updates, parse_running, start,
};
use picoguard::upstream::tls::Tls;
use serde_json::json;
use tokio::io::{AsyncReadExt, AsyncWriteExt};
use tokio::net::TcpListener;

const FIXTURE: &str = include_str!("fixtures/github/release-latest.json");
const JSON: Option<&str> = Some("application/json");
const PATH: &str = "/latest";

fn checker(url: &str) -> Checker {
    let downloader = Downloader::new(
        Names::Resolver(Arc::new(|_| {
            Box::pin(async { Err(io::Error::other("no DNS in this test")) })
        })),
        Arc::new(Tls::with_webpki_roots()),
    );

    Checker::new(downloader, url)
}

fn updates() -> Updates {
    Updates::new(Build::current())
}

fn shown_version(updates: &Updates) -> Option<String> {
    updates.view().latest
}

fn answer(tag: &str) -> String {
    json!({ "tag_name": tag, "draft": false, "prerelease": false, "body": "notes" }).to_string()
}

async fn check(checker: &mut Checker, updates: &Updates) -> Outcome {
    checker.check(updates).await.0
}

async fn with_newer_release() -> (ListServer, Checker, Updates) {
    let server = ListServer::start().await;
    server.serve_typed(PATH, FIXTURE, None, JSON);
    let mut checker = checker(&server.url(PATH));
    let updates = updates();

    assert_eq!(
        check(&mut checker, &updates).await,
        Outcome::Newer("99.0.0".to_string())
    );

    (server, checker, updates)
}

#[tokio::test]
async fn a_newer_release_is_shown_with_its_summary_and_command() {
    let (_server, _checker, updates) = with_newer_release().await;

    let view = updates.view();

    assert_eq!(view.build, Build::current().name());
    assert_eq!(view.latest.as_deref(), Some("99.0.0"));
    assert_eq!(view.how, Some(Build::current().how()));

    let notes = view.notes.expect("the notes are summarized");

    assert!(
        notes.starts_with("## What's new - Update from the status page"),
        "{notes}"
    );
    assert!(!notes.contains("://"), "{notes}");
    assert!(!notes.contains('\n'), "{notes}");
    assert!(notes.chars().count() <= 201, "{notes}");
}

#[tokio::test]
async fn the_second_check_sends_the_etag_and_keeps_the_result_on_304() {
    let server = ListServer::start().await;
    server.serve_typed(PATH, FIXTURE, Some("\"A\""), JSON);
    let mut checker = checker(&server.url(PATH));
    let updates = updates();

    let first = check(&mut checker, &updates).await;
    let second = check(&mut checker, &updates).await;

    assert_eq!(first, Outcome::Newer("99.0.0".to_string()));
    assert_eq!(second, Outcome::Newer("99.0.0".to_string()));
    assert_eq!(server.requests(), 2);
    assert_eq!(server.not_modified(), 1);
    assert_eq!(shown_version(&updates).as_deref(), Some("99.0.0"));
}

#[tokio::test]
async fn a_304_after_an_invalid_answer_repeats_the_invalid_outcome() {
    let server = ListServer::start().await;
    server.serve_typed(PATH, FIXTURE, Some("\"A\""), JSON);
    let mut checker = checker(&server.url(PATH));
    let updates = updates();
    check(&mut checker, &updates).await;

    server.serve_typed(PATH, "{broken", Some("\"B\""), JSON);
    let broken = check(&mut checker, &updates).await;
    let repeated = check(&mut checker, &updates).await;

    assert_eq!(broken, Outcome::Failed(Failure::Invalid));
    assert_eq!(repeated, Outcome::Failed(Failure::Invalid));
    assert_eq!(server.not_modified(), 1);
    assert_eq!(shown_version(&updates).as_deref(), Some("99.0.0"));
}

#[tokio::test]
async fn an_older_or_equal_release_clears_the_notice() {
    let running = env!("CARGO_PKG_VERSION");
    let mut tags = vec!["v0.0.1".to_string(), "v0.0.0".to_string()];
    // A pre-release build is older than its own release, so only a stable build has an
    // equal tag; build metadata is dropped because a tag with it is ignored.
    if !running.contains('-') {
        tags.push(parse_running(running).unwrap().to_string());
    }

    for tag in &tags {
        let (server, mut checker, updates) = with_newer_release().await;
        server.serve_typed(PATH, &answer(tag), None, JSON);

        let outcome = check(&mut checker, &updates).await;

        assert_eq!(outcome, Outcome::UpToDate, "{tag}");
        assert_eq!(shown_version(&updates), None, "{tag}");
        assert_eq!(updates.view().how, None, "{tag}");
    }
}

#[tokio::test]
async fn drafts_pre_releases_and_suffixed_tags_keep_the_result() {
    let ignored = [
        json!({ "tag_name": "v100.0.0", "draft": true }),
        json!({ "tag_name": "v100.0.0", "prerelease": true }),
        json!({ "tag_name": "nightly", "draft": true }),
        json!({ "tag_name": "nightly", "prerelease": true }),
        json!({ "tag_name": "v100.0.0-rc.1" }),
        json!({ "tag_name": "v100.0.0+meta" }),
    ];

    for body in ignored {
        let (server, mut checker, updates) = with_newer_release().await;
        server.serve_typed(PATH, &body.to_string(), None, JSON);

        let outcome = check(&mut checker, &updates).await;

        assert_eq!(outcome, Outcome::Newer("99.0.0".to_string()), "{body}");
        assert_eq!(shown_version(&updates).as_deref(), Some("99.0.0"), "{body}");
    }

    let server = ListServer::start().await;
    server.serve_typed(
        PATH,
        &json!({ "tag_name": "v100.0.0", "draft": true }).to_string(),
        None,
        JSON,
    );
    let mut checker = checker(&server.url(PATH));
    let updates = updates();

    assert_eq!(check(&mut checker, &updates).await, Outcome::UpToDate);
    assert_eq!(shown_version(&updates), None);
}

enum Reply {
    Status(u16),
    Page(String, &'static str),
}

#[tokio::test]
async fn failures_keep_the_last_result() {
    let page = |body: &str, content_type| Reply::Page(body.to_string(), content_type);
    let invalid = Outcome::Failed(Failure::Invalid);
    let cases = [
        (Outcome::NotFound, Reply::Status(404)),
        (Outcome::Failed(Failure::Status(403)), Reply::Status(403)),
        (Outcome::Failed(Failure::Status(500)), Reply::Status(500)),
        (
            invalid.clone(),
            page("<html><body>rate limited</body></html>", "text/html"),
        ),
        (invalid.clone(), page("{broken", "application/json")),
        (
            invalid.clone(),
            page(&"x".repeat(300 * 1024), "application/json"),
        ),
        (
            invalid.clone(),
            page(r#"{"name":"no tag"}"#, "application/json"),
        ),
        (
            invalid.clone(),
            page(r#"{"tag_name":"nightly"}"#, "application/json"),
        ),
    ];

    for (index, (expected, reply)) in cases.into_iter().enumerate() {
        let (server, mut checker, updates) = with_newer_release().await;

        match reply {
            Reply::Status(status) => server.fail(PATH, status),
            Reply::Page(body, content_type) => {
                server.serve_typed(PATH, &body, None, Some(content_type));
            }
        }

        let outcome = check(&mut checker, &updates).await;

        assert_eq!(outcome, expected, "case {index}");
        assert_eq!(
            shown_version(&updates).as_deref(),
            Some("99.0.0"),
            "case {index}"
        );
    }
}

#[tokio::test]
async fn a_closed_port_is_a_network_failure_that_keeps_the_result() {
    let (server, mut checker, updates) = with_newer_release().await;
    server.stop().await;

    let outcome = check(&mut checker, &updates).await;

    assert_eq!(outcome, Outcome::Failed(Failure::Network));
    assert_eq!(shown_version(&updates).as_deref(), Some("99.0.0"));
}

#[tokio::test]
async fn an_empty_body_leaves_the_notes_out() {
    let server = ListServer::start().await;
    let mut checker = checker(&server.url(PATH));
    let updates = updates();

    for body in [
        json!({ "tag_name": "v99.1.0", "body": "" }),
        json!({ "tag_name": "v99.1.0", "body": "  \r\n " }),
        json!({ "tag_name": "v99.1.0", "body": null }),
        json!({ "tag_name": "v99.1.0", "body": "https://example.com/only-a-link" }),
        json!({ "tag_name": "v99.1.0" }),
    ] {
        server.serve_typed(PATH, &body.to_string(), None, JSON);

        let outcome = check(&mut checker, &updates).await;
        let view = updates.view();

        assert_eq!(outcome, Outcome::Newer("99.1.0".to_string()), "{body}");
        assert_eq!(view.latest.as_deref(), Some("99.1.0"), "{body}");
        assert_eq!(view.notes, None, "{body}");
        assert!(view.how.is_some(), "{body}");
    }
}

/// Answers each connection in turn with the next of `replies`, then closes it.
async fn raw_server(replies: Vec<Vec<u8>>) -> SocketAddr {
    let listener = TcpListener::bind("127.0.0.1:0").await.unwrap();
    let address = listener.local_addr().unwrap();

    tokio::spawn(async move {
        for reply in replies {
            let Ok((mut stream, _)) = listener.accept().await else {
                return;
            };
            let mut head = Vec::new();

            while !head.ends_with(b"\r\n\r\n") {
                let Ok(byte) = stream.read_u8().await else {
                    break;
                };

                head.push(byte);
            }

            let _ = stream.write_all(&reply).await;
            let _ = stream.shutdown().await;
        }
    });

    address
}

#[tokio::test]
async fn a_body_cut_short_or_too_long_without_a_length_ends_the_check() {
    let cut_short =
        b"HTTP/1.1 200 OK\r\nConnection: close\r\nContent-Length: 1000\r\n\r\n0123456789".to_vec();
    let mut endless = b"HTTP/1.1 200 OK\r\nConnection: close\r\n\r\n".to_vec();
    endless.extend(std::iter::repeat_n(b' ', 300 * 1024));
    let mut good = format!(
        "HTTP/1.1 200 OK\r\nConnection: close\r\nContent-Length: {}\r\n\r\n",
        FIXTURE.len()
    )
    .into_bytes();
    good.extend_from_slice(FIXTURE.as_bytes());
    let address = raw_server(vec![cut_short, endless, good]).await;
    let mut checker = checker(&format!("http://{address}/latest"));
    let updates = updates();
    let limit = Duration::from_secs(5);

    let first = tokio::time::timeout(limit, checker.check(&updates))
        .await
        .unwrap()
        .0;
    let second = tokio::time::timeout(limit, checker.check(&updates))
        .await
        .unwrap()
        .0;

    assert_eq!(first, Outcome::Failed(Failure::Network));
    assert_eq!(second, Outcome::Failed(Failure::Invalid));
    assert_eq!(shown_version(&updates), None);

    let third = tokio::time::timeout(limit, checker.check(&updates))
        .await
        .unwrap()
        .0;

    assert_eq!(third, Outcome::Newer("99.0.0".to_string()));
    assert_eq!(shown_version(&updates).as_deref(), Some("99.0.0"));
}

fn quick_timing() -> CheckTiming {
    CheckTiming {
        first_min: Duration::ZERO,
        first_max: Duration::from_millis(10),
        every: Duration::from_millis(200),
        retry: Duration::from_millis(20),
    }
}

fn started(config: &Config, url: &str, timing: CheckTiming) -> Option<tokio::task::JoinHandle<()>> {
    start(
        config,
        url,
        Names::Resolver(Arc::new(|_| {
            Box::pin(async { Err(io::Error::other("no DNS in this test")) })
        })),
        Arc::new(Tls::with_webpki_roots()),
        Arc::new(updates()),
        timing,
    )
}

#[tokio::test]
async fn nothing_starts_when_the_check_or_the_page_is_off() {
    let server = ListServer::start().await;
    server.serve_typed(PATH, FIXTURE, None, JSON);
    let switched_off = [
        Config {
            update: UpdateConfig { check: false },
            ..Config::default()
        },
        Config {
            web: WebConfig {
                enabled: false,
                ..WebConfig::default()
            },
            ..Config::default()
        },
    ];

    for config in &switched_off {
        let handle = started(config, &server.url(PATH), quick_timing());

        assert!(handle.is_none());
    }

    tokio::time::sleep(Duration::from_millis(300)).await;

    assert_eq!(server.requests(), 0);
}

async fn requests_after(server: &ListServer, timing: CheckTiming, wait: Duration) -> usize {
    let handle = started(&Config::default(), &server.url(PATH), timing).expect("the check is on");
    tokio::time::sleep(wait).await;
    handle.abort();

    server.requests()
}

#[tokio::test]
async fn the_loop_checks_once_per_interval() {
    let healthy = ListServer::start().await;
    healthy.serve_typed(PATH, FIXTURE, None, JSON);

    let requests = requests_after(&healthy, quick_timing(), Duration::from_millis(500)).await;

    assert!((2..=3).contains(&requests), "{requests}");
}

#[tokio::test]
async fn a_failed_check_is_retried_three_times_and_then_waits_for_the_next_interval() {
    let failing = ListServer::start().await;
    failing.fail(PATH, 500);
    let timing = CheckTiming {
        every: Duration::from_secs(3600),
        ..quick_timing()
    };

    let requests = requests_after(&failing, timing, Duration::from_millis(500)).await;

    assert_eq!(requests, 4);
}

#[tokio::test]
async fn a_missing_release_is_no_failure_to_retry() {
    let missing = ListServer::start().await;
    missing.fail(PATH, 404);
    let timing = CheckTiming {
        every: Duration::from_secs(3600),
        ..quick_timing()
    };

    let requests = requests_after(&missing, timing, Duration::from_millis(300)).await;

    assert_eq!(requests, 1);
}
