//! The list scheduler against a local list server: boot from snapshots, refresh, swap, and
//! the failure paths. Nothing leaves the machine.

mod common;

use std::fs;
use std::io;
use std::path::{Path, PathBuf};
use std::sync::atomic::{AtomicUsize, Ordering};
use std::sync::{Arc, Mutex, Once};
use std::time::{Duration, Instant};

use common::harness::{answering_upstream, ask, config_for, start_with_policy};
use common::http::ListServer;
use hickory_proto::op::{Message, Query as DnsQuery};
use hickory_proto::rr::{Name, RecordType};
use picoguard::config::{Config, ListConfig, ListFormat, StateConfig};
use picoguard::dns::wire::Query;
use picoguard::filter::compile::{CompileOptions, CompileWorker};
use picoguard::filter::engine::Verdict;
use picoguard::filter::snapshot::{self, SnapshotStore};
use picoguard::lists::{Downloader, Names};
use picoguard::policy::Policy;
use picoguard::scheduler::{
    Action, ButtonRule, Explained, ListControl, ListEdit, ListError, OVER_THE_MEMORY_BUDGET, Role,
    RuleError, Scheduler, Timing,
};
use picoguard::settings::{self, ListRole, PageList, SaveError, Saved, Settings};
use picoguard::upstream::tls::Tls;
use picoguard::upstream::{SharedUpstreams, Upstreams};

static NEXT_DIR: AtomicUsize = AtomicUsize::new(0);

struct StateDir(PathBuf);

impl StateDir {
    fn new() -> StateDir {
        let path = std::env::temp_dir().join(format!(
            "picoguard-list-sync-{}-{}",
            std::process::id(),
            NEXT_DIR.fetch_add(1, Ordering::Relaxed)
        ));
        let _ = fs::remove_dir_all(&path);
        fs::create_dir_all(&path).unwrap();

        StateDir(path)
    }

    fn path(&self) -> &Path {
        &self.0
    }

    fn file(&self, name: &str) -> PathBuf {
        self.0.join(name)
    }

    fn snapshot_files(&self) -> Vec<PathBuf> {
        match fs::read_dir(self.0.join("lists")) {
            Ok(entries) => entries.map(|entry| entry.unwrap().path()).collect(),
            Err(_) => Vec::new(),
        }
    }
}

impl Drop for StateDir {
    fn drop(&mut self) {
        let _ = fs::remove_dir_all(&self.0);
    }
}

/// Collects the warnings the scheduler logs, for tests that count them.
struct Capture;

static WARNINGS: Mutex<Vec<String>> = Mutex::new(Vec::new());

impl log::Log for Capture {
    fn enabled(&self, metadata: &log::Metadata) -> bool {
        metadata.level() <= log::Level::Warn
    }

    fn log(&self, record: &log::Record) {
        if record.level() == log::Level::Warn {
            WARNINGS.lock().unwrap().push(record.args().to_string());
        }
    }

    fn flush(&self) {}
}

fn warnings_about(label: &str) -> usize {
    static INSTALL: Once = Once::new();
    INSTALL.call_once(|| {
        log::set_logger(&Capture).unwrap();
        log::set_max_level(log::LevelFilter::Warn);
    });

    WARNINGS
        .lock()
        .unwrap()
        .iter()
        .filter(|message| message.contains(label))
        .count()
}

/// Installs the capturing logger before the first warning is logged.
fn capture_warnings() {
    warnings_about("");
}

fn quick_timing() -> Timing {
    Timing {
        hour: Duration::from_millis(5),
        retries: [Duration::from_millis(20); 4],
        first_check: Duration::from_millis(10),
    }
}

fn url_list(name: &str, url: String) -> ListConfig {
    ListConfig {
        name: Some(name.to_string()),
        url: Some(url),
        format: ListFormat::Adblock,
        ..ListConfig::default()
    }
}

fn path_list(path: PathBuf) -> ListConfig {
    ListConfig {
        path: Some(path),
        ..ListConfig::default()
    }
}

fn config_of(dir: &StateDir, lists: Vec<ListConfig>) -> Config {
    Config {
        lists,
        state: StateConfig {
            dir: dir.path().to_path_buf(),
            ..StateConfig::default()
        },
        ..Config::default()
    }
}

fn downloader() -> Downloader {
    Downloader::new(
        Names::Resolver(Arc::new(|_| {
            Box::pin(async { Err(io::Error::other("no DNS in this test")) })
        })),
        Arc::new(Tls::with_webpki_roots()),
    )
}

/// The saved settings in the state folder of `config`, as a start reads them.
fn saved_of(config: &Config) -> Arc<Saved> {
    let loaded = settings::with_saved(config.clone());
    assert_eq!(&loaded.config, config, "these tests save page rules only");

    Arc::new(loaded.saved)
}

async fn boot_with(config: &Config, store: SnapshotStore) -> (Scheduler, Arc<SnapshotStore>) {
    let store = Arc::new(store);
    let scheduler = Scheduler::boot(
        config,
        saved_of(config),
        CompileWorker::spawn().unwrap(),
        Arc::clone(&store),
        quick_timing(),
    )
    .await
    .unwrap();

    (scheduler, store)
}

async fn boot(config: &Config) -> (Scheduler, Arc<SnapshotStore>) {
    boot_with(config, SnapshotStore::open(&config.state.dir).unwrap()).await
}

fn decision(policy: &Policy, name: &str) -> Verdict {
    let mut message = Message::query();
    message.add_query(DnsQuery::query(
        Name::from_ascii(name).unwrap(),
        RecordType::A,
    ));
    let packet = message.to_vec().unwrap();
    let query = Query::parse(&packet).unwrap();

    policy.view(Instant::now()).check_request(&query)
}

fn blocked(policy: &Policy, name: &str) -> bool {
    matches!(decision(policy, name), Verdict::Block { .. })
}

fn answer_ips(policy: &Policy, name: &str) -> Vec<std::net::IpAddr> {
    match decision(policy, name) {
        Verdict::Block { ips } => ips,
        _ => panic!("{name} is not blocked"),
    }
}

fn generation(policy: &Policy) -> u64 {
    policy.view(Instant::now()).generation
}

const V1: &str = "||ads.example^\n";
const V2: &str = "||ads.example^\n||tracker.example^\n";

#[tokio::test]
async fn a_list_without_a_snapshot_starts_empty_and_the_first_refresh_loads_it() {
    let dir = StateDir::new();
    let server = ListServer::start().await;
    server.serve("/l.txt", V1, Some("\"v1\""));
    let config = config_of(&dir, vec![url_list("first", server.url("/l.txt"))]);
    let (mut scheduler, store) = boot(&config).await;
    let policy = scheduler.policy();

    assert!(!blocked(&policy, "ads.example."));
    assert!(scheduler.list(0).is_none());

    scheduler.refresh(0, &downloader()).await;

    assert!(blocked(&policy, "ads.example."));
    assert_eq!(generation(&policy), 1);
    assert!(store.bytes_written() > 0);
    assert_eq!(dir.snapshot_files().len(), 1);
}

#[tokio::test]
async fn a_restart_boots_from_the_snapshots_without_the_network() {
    let dir = StateDir::new();
    let server = ListServer::start().await;
    server.serve("/a.txt", V1, Some("\"a\""));
    server.serve("/b.txt", "||other.example^\n", None);
    let lists = vec![
        url_list("restart-a", server.url("/a.txt")),
        url_list("restart-b", server.url("/b.txt")),
    ];
    let config = config_of(&dir, lists);
    {
        let (mut scheduler, _) = boot(&config).await;
        scheduler.refresh(0, &downloader()).await;
        scheduler.refresh(1, &downloader()).await;
    }

    server.stop().await;
    capture_warnings();
    let (mut scheduler, store) = boot(&config).await;
    let policy = scheduler.policy();

    assert!(blocked(&policy, "ads.example."));
    assert!(blocked(&policy, "other.example."));
    assert_eq!(
        generation(&policy),
        0,
        "the first engine is already complete"
    );

    let before = Arc::clone(scheduler.list(0).unwrap());
    for _ in 0..3 {
        scheduler.refresh(0, &downloader()).await;
    }

    assert!(blocked(&policy, "ads.example."));
    assert!(Arc::ptr_eq(&before, scheduler.list(0).unwrap()));
    assert_eq!(store.bytes_written(), 0);
    assert_eq!(
        warnings_about("restart-a"),
        1,
        "one warning per failure streak"
    );
}

#[tokio::test]
async fn an_unchanged_list_keeps_its_arrays_and_writes_nothing() {
    let dir = StateDir::new();
    let server = ListServer::start().await;
    server.serve("/plain.txt", V1, None);
    server.serve("/tagged.txt", V1, Some("\"t\""));
    let lists = vec![
        url_list("plain", server.url("/plain.txt")),
        url_list("tagged", server.url("/tagged.txt")),
    ];
    let (mut scheduler, store) = boot(&config_of(&dir, lists)).await;
    let policy = scheduler.policy();
    scheduler.refresh(0, &downloader()).await;
    scheduler.refresh(1, &downloader()).await;
    let written = store.bytes_written();
    let generation_before = generation(&policy);
    let plain = Arc::clone(scheduler.list(0).unwrap());
    let tagged = Arc::clone(scheduler.list(1).unwrap());

    // Without a validator the whole list comes again and compiles to the same thing; with
    // one the server says 304.
    scheduler.refresh(0, &downloader()).await;
    scheduler.refresh(1, &downloader()).await;

    assert!(Arc::ptr_eq(&plain, scheduler.list(0).unwrap()));
    assert!(Arc::ptr_eq(&tagged, scheduler.list(1).unwrap()));
    assert_eq!(server.not_modified(), 1);
    assert_eq!(store.bytes_written(), written);
    assert_eq!(generation(&policy), generation_before);
}

#[tokio::test]
async fn an_unchanged_list_after_a_restart_keeps_the_loaded_arrays_and_writes_nothing() {
    let dir = StateDir::new();
    let server = ListServer::start().await;
    server.serve("/l.txt", V1, None);
    let config = config_of(&dir, vec![url_list("same", server.url("/l.txt"))]);
    {
        let (mut scheduler, _) = boot(&config).await;
        scheduler.refresh(0, &downloader()).await;
    }

    let (mut scheduler, store) = boot(&config).await;
    let loaded = Arc::clone(scheduler.list(0).unwrap());
    scheduler.refresh(0, &downloader()).await;

    assert!(Arc::ptr_eq(&loaded, scheduler.list(0).unwrap()));
    assert_eq!(store.bytes_written(), 0);
    assert_eq!(generation(&scheduler.policy()), 0);
}

#[tokio::test]
async fn a_changed_list_is_swapped_in_written_once_and_the_old_copy_released() {
    let dir = StateDir::new();
    let server = ListServer::start().await;
    server.serve("/l.txt", V1, Some("\"v1\""));
    let config = config_of(&dir, vec![url_list("changing", server.url("/l.txt"))]);
    let (mut scheduler, store) = boot(&config).await;
    let policy = scheduler.policy();
    scheduler.refresh(0, &downloader()).await;
    let old = Arc::clone(scheduler.list(0).unwrap());
    let written = store.bytes_written();
    assert!(!blocked(&policy, "tracker.example."));

    server.serve("/l.txt", V2, Some("\"v2\""));
    scheduler.refresh(0, &downloader()).await;

    assert!(blocked(&policy, "tracker.example."));
    assert!(blocked(&policy, "ads.example."));
    assert_eq!(generation(&policy), 2);
    assert!(!Arc::ptr_eq(&old, scheduler.list(0).unwrap()));
    assert!(store.bytes_written() > written);

    // The old engine and the old list go to the compile worker; once it has dropped them
    // this test holds the last reference.
    for _ in 0..200 {
        if Arc::strong_count(&old) == 1 {
            break;
        }

        tokio::time::sleep(Duration::from_millis(10)).await;
    }

    assert_eq!(Arc::strong_count(&old), 1);
}

#[tokio::test]
async fn every_kind_of_failure_keeps_the_last_good_list() {
    capture_warnings();
    let dir = StateDir::new();
    let server = ListServer::start().await;
    let vanishing = ListServer::start().await;
    vanishing.serve("/l.txt", V1, Some("\"v\""));
    server.serve("/status.txt", V1, Some("\"s\""));
    server.serve("/cap.txt", V1, Some("\"c\""));
    server.serve("/budget.txt", V1, Some("\"b\""));
    let capped = ListConfig {
        max_body_bytes: 64,
        ..url_list("failing-cap", server.url("/cap.txt"))
    };
    let budgeted = ListConfig {
        slow_rule_budget: 4096,
        ..url_list("failing-budget", server.url("/budget.txt"))
    };
    let lists = vec![
        url_list("failing-status", server.url("/status.txt")),
        capped,
        budgeted,
        url_list("failing-network", vanishing.url("/l.txt")),
    ];
    let (mut scheduler, _) = boot(&config_of(&dir, lists)).await;
    let policy = scheduler.policy();
    for index in 0..4 {
        scheduler.refresh(index, &downloader()).await;
    }

    let in_force: Vec<_> = (0..4)
        .map(|index| Arc::clone(scheduler.list(index).unwrap()))
        .collect();
    let generation_before = generation(&policy);

    // The network list had a good copy; now its server is gone.
    vanishing.stop().await;
    server.fail("/status.txt", 503);
    let long_line = format!("||{}.example^\n", "a".repeat(100));
    server.serve("/cap.txt", &long_line, Some("\"c2\""));
    let many_slow_rules: String = (0..200)
        .map(|index| format!("||slow{index}*.example^$dnstype=A\n"))
        .collect();
    server.serve("/budget.txt", &many_slow_rules, Some("\"b2\""));
    for index in 0..4 {
        scheduler.refresh(index, &downloader()).await;
        scheduler.refresh(index, &downloader()).await;
    }

    for (index, before) in in_force.iter().enumerate() {
        assert!(
            Arc::ptr_eq(before, scheduler.list(index).unwrap()),
            "{index}"
        );
    }

    assert!(blocked(&policy, "ads.example."));
    assert_eq!(generation(&policy), generation_before);
    for label in [
        "failing-status",
        "failing-cap",
        "failing-budget",
        "failing-network",
    ] {
        assert_eq!(warnings_about(label), 1, "{label}: one warning per streak");
    }
}

#[tokio::test]
async fn a_hosts_list_with_too_many_answer_ips_keeps_the_last_good_list() {
    capture_warnings();
    let dir = StateDir::new();
    let server = ListServer::start().await;
    let hosts_with_ips = |count: u32| -> String {
        (0..count)
            .map(|index| {
                let [a, b, c, d] = (0x0A00_0000 + index).to_be_bytes();

                format!("{a}.{b}.{c}.{d} ads{index}.example\n")
            })
            .collect()
    };
    server.serve("/hosts.txt", &hosts_with_ips(1024), Some("\"h1\""));
    let config = config_of(
        &dir,
        vec![ListConfig {
            allow_redirects: true,
            ..url_list("hosts-groups", server.url("/hosts.txt"))
        }],
    );
    let (mut scheduler, _) = boot(&config).await;
    scheduler.refresh(0, &downloader()).await;
    let policy = scheduler.policy();
    let in_force = Arc::clone(scheduler.list(0).unwrap());
    let generation_before = generation(&policy);
    assert!(blocked(&policy, "ads5.example."));

    server.serve("/hosts.txt", &hosts_with_ips(1025), Some("\"h2\""));
    scheduler.refresh(0, &downloader()).await;
    scheduler.refresh(0, &downloader()).await;

    assert!(Arc::ptr_eq(&in_force, scheduler.list(0).unwrap()));
    assert!(blocked(&policy, "ads5.example."));
    assert!(!blocked(&policy, "ads1024.example."));
    assert_eq!(generation(&policy), generation_before);
    assert_eq!(warnings_about("hosts-groups"), 1, "one warning per streak");
}

#[tokio::test]
async fn a_refresh_over_max_rules_keeps_the_last_good_list_and_shows_the_error() {
    capture_warnings();
    let dir = StateDir::new();
    let server = ListServer::start().await;
    server.serve(
        "/l.txt",
        "||ads.example^\n||malware.example^\n",
        Some("\"v1\""),
    );
    let list = ListConfig {
        max_rules: 2,
        ..url_list("capped", server.url("/l.txt"))
    };
    let config = config_of(&dir, vec![list]);
    let (mut scheduler, _) = boot(&config).await;
    scheduler.refresh(0, &downloader()).await;
    let policy = scheduler.policy();
    let in_force = Arc::clone(scheduler.list(0).unwrap());
    let generation_before = generation(&policy);
    assert!(blocked(&policy, "malware.example."));

    server.serve(
        "/l.txt",
        "||ads.example^\n||tracker.example^\n||malware.example^\n",
        Some("\"v2\""),
    );
    scheduler.refresh(0, &downloader()).await;

    assert!(Arc::ptr_eq(&in_force, scheduler.list(0).unwrap()));
    assert!(blocked(&policy, "malware.example."));
    assert!(!blocked(&policy, "tracker.example."));
    assert_eq!(generation(&policy), generation_before);
    assert_eq!(warnings_about("capped"), 1);
}

#[tokio::test]
async fn a_downloaded_hosts_list_blocks_but_does_not_redirect_unless_the_list_allows_it() {
    let dir = StateDir::new();
    let server = ListServer::start().await;
    let hosts = "1.2.3.4 bank.example\n127.0.0.1 local.example\n";
    server.serve("/plain.txt", hosts, None);
    server.serve("/allowed.txt", hosts.replace("bank", "shop").as_str(), None);
    fs::write(dir.file("local.txt"), hosts.replace("bank", "nas")).unwrap();
    let hosts_list = |list: ListConfig| ListConfig {
        format: ListFormat::Hosts,
        ..list
    };
    let config = config_of(
        &dir,
        vec![
            hosts_list(url_list("plain", server.url("/plain.txt"))),
            hosts_list(ListConfig {
                allow_redirects: true,
                ..url_list("allowed", server.url("/allowed.txt"))
            }),
            hosts_list(path_list(dir.file("local.txt"))),
        ],
    );
    let (mut scheduler, _) = boot(&config).await;
    scheduler.refresh(0, &downloader()).await;
    scheduler.refresh(1, &downloader()).await;
    let policy = scheduler.policy();

    let ip = |text: &str| -> Vec<std::net::IpAddr> { vec![text.parse().unwrap()] };
    assert_eq!(answer_ips(&policy, "bank.example."), ip("0.0.0.0"));
    assert_eq!(answer_ips(&policy, "local.example."), ip("127.0.0.1"));
    assert_eq!(answer_ips(&policy, "shop.example."), ip("1.2.3.4"));
    assert_eq!(answer_ips(&policy, "nas.example."), ip("1.2.3.4"));
}

#[tokio::test]
async fn a_refresh_that_blocks_everything_keeps_the_last_good_list() {
    capture_warnings();
    let dir = StateDir::new();
    let server = ListServer::start().await;
    server.serve("/l.txt", V1, Some("\"v1\""));
    let config = config_of(&dir, vec![url_list("broad", server.url("/l.txt"))]);
    let (mut scheduler, _) = boot(&config).await;
    scheduler.refresh(0, &downloader()).await;
    let policy = scheduler.policy();
    let in_force = Arc::clone(scheduler.list(0).unwrap());
    let generation_before = generation(&policy);

    for (version, broad) in ["||*^", "/./"].into_iter().enumerate() {
        server.serve(
            "/l.txt",
            &format!("||ads.example^\n{broad}\n"),
            Some(&format!("\"broad{version}\"")),
        );
        scheduler.refresh(0, &downloader()).await;

        assert!(
            Arc::ptr_eq(&in_force, scheduler.list(0).unwrap()),
            "{broad}"
        );
        assert!(!blocked(&policy, "www.example.org."), "{broad}");
        assert_eq!(generation(&policy), generation_before, "{broad}");
    }

    assert_eq!(warnings_about("broad"), 1, "one warning per streak");
}

#[tokio::test]
async fn a_local_list_that_blocks_everything_is_refused_but_an_allowlist_may_allow_everything() {
    let dir = StateDir::new();
    fs::write(dir.file("allow.txt"), "||*^\n").unwrap();
    fs::write(dir.file("block.txt"), "||*^\n").unwrap();
    fs::write(dir.file("ads.txt"), "||ads.example^\n").unwrap();
    let mut config = config_of(
        &dir,
        vec![
            path_list(dir.file("block.txt")),
            path_list(dir.file("ads.txt")),
        ],
    );
    config.allowlists = vec![path_list(dir.file("allow.txt"))];

    let (scheduler, _) = boot(&config).await;
    let policy = scheduler.policy();

    assert!(scheduler.list(0).is_none(), "the list is refused");
    assert!(scheduler.list(1).is_some());
    assert!(!blocked(&policy, "ads.example."), "the allowlist allows it");
}

#[tokio::test]
async fn user_rules_that_block_everything_are_kept() {
    let dir = StateDir::new();
    let mut config = config_of(&dir, Vec::new());
    config.rules = vec!["||*^".to_string()].into();

    let (scheduler, _) = boot(&config).await;
    let policy = scheduler.policy();

    assert!(blocked(&policy, "www.example.org."));
}

#[tokio::test]
async fn a_success_ends_a_failure_streak_and_the_next_failure_warns_again() {
    capture_warnings();
    let dir = StateDir::new();
    let server = ListServer::start().await;
    server.serve("/l.txt", V1, None);
    let config = config_of(&dir, vec![url_list("streaks", server.url("/l.txt"))]);
    let (mut scheduler, _) = boot(&config).await;
    scheduler.refresh(0, &downloader()).await;

    for _ in 0..2 {
        server.fail("/l.txt", 500);
        scheduler.refresh(0, &downloader()).await;
        scheduler.refresh(0, &downloader()).await;
        server.serve("/l.txt", V1, None);
        scheduler.refresh(0, &downloader()).await;
    }

    assert_eq!(warnings_about("streaks"), 2);
}

#[tokio::test]
async fn a_200_without_rules_replaces_nothing() {
    capture_warnings();
    let dir = StateDir::new();
    let server = ListServer::start().await;
    server.serve("/l.txt", V1, Some("\"v1\""));
    let config = config_of(&dir, vec![url_list("emptied", server.url("/l.txt"))]);
    let (mut scheduler, store) = boot(&config).await;
    let policy = scheduler.policy();
    scheduler.refresh(0, &downloader()).await;
    let good = Arc::clone(scheduler.list(0).unwrap());
    let written = store.bytes_written();
    let generation_before = generation(&policy);

    server.serve("/l.txt", "# Rate limited, try later\n", Some("\"v2\""));
    scheduler.refresh(0, &downloader()).await;

    assert!(Arc::ptr_eq(&good, scheduler.list(0).unwrap()));
    assert!(blocked(&policy, "ads.example."));
    assert_eq!(generation(&policy), generation_before);
    assert_eq!(store.bytes_written(), written);
    assert_eq!(warnings_about("emptied"), 1);
}

#[tokio::test]
async fn a_list_that_never_had_rules_accepts_an_empty_first_copy() {
    let dir = StateDir::new();
    let server = ListServer::start().await;
    server.serve("/l.txt", "! nothing yet\n", None);
    let config = config_of(&dir, vec![url_list("empty-first", server.url("/l.txt"))]);
    let (mut scheduler, _) = boot(&config).await;

    scheduler.refresh(0, &downloader()).await;

    assert_eq!(scheduler.list(0).unwrap().rule_count(), 0);
}

#[tokio::test]
async fn a_changed_format_in_the_config_recompiles_and_rewrites_the_snapshot() {
    let dir = StateDir::new();
    let server = ListServer::start().await;
    server.serve("/l.txt", "0.0.0.0 ads.example\n", Some("\"v1\""));
    let adblock = url_list("format", server.url("/l.txt"));
    {
        let (mut scheduler, store) = boot(&config_of(&dir, vec![adblock.clone()])).await;
        scheduler.refresh(0, &downloader()).await;
        assert!(store.bytes_written() > 0);
    }

    let hosts = ListConfig {
        format: ListFormat::Hosts,
        ..adblock
    };
    let (mut scheduler, store) = boot(&config_of(&dir, vec![hosts])).await;
    let policy = scheduler.policy();

    assert!(scheduler.list(0).is_none(), "the old snapshot does not fit");
    assert!(!blocked(&policy, "ads.example."));

    scheduler.refresh(0, &downloader()).await;

    assert!(blocked(&policy, "ads.example."));
    assert_eq!(
        server.not_modified(),
        0,
        "validators of a snapshot that does not fit are not sent"
    );
    assert!(store.bytes_written() > 0, "the snapshot is written again");
}

#[tokio::test]
async fn auto_to_domains_on_unchanged_content_is_recompiled_and_survives_an_offline_restart() {
    let dir = StateDir::new();
    let server = ListServer::start().await;
    server.serve("/l.txt", "a.example\nb.example\n", Some("\"v1\""));
    let auto = ListConfig {
        format: ListFormat::Auto,
        ..url_list("auto-to-domains", server.url("/l.txt"))
    };
    let domains = ListConfig {
        format: ListFormat::Domains,
        ..auto.clone()
    };
    let snapshot_of = |list: &ListConfig| {
        let options = CompileOptions::new(list.format, list.max_rules);
        let path = SnapshotStore::open(dir.path())
            .unwrap()
            .path_for(list.url.as_ref().unwrap())
            .unwrap();

        async move {
            CompileWorker::spawn()
                .unwrap()
                .load(path, options)
                .await
                .unwrap()
        }
    };
    {
        let (mut scheduler, _) = boot(&config_of(&dir, vec![auto.clone()])).await;
        scheduler.refresh(0, &downloader()).await;
    }

    let before = snapshot_of(&auto).await;
    assert_eq!(before.meta.configured_format, ListFormat::Auto);
    assert_eq!(before.meta.effective_format, ListFormat::Adblock);

    {
        let (mut scheduler, store) = boot(&config_of(&dir, vec![domains.clone()])).await;
        assert!(scheduler.list(0).is_none(), "the old snapshot does not fit");

        scheduler.refresh(0, &downloader()).await;

        assert!(blocked(&scheduler.policy(), "a.example."));
        assert_eq!(server.not_modified(), 0, "no validators are sent for it");
        assert!(store.bytes_written() > 0, "the snapshot is written again");
    }

    let after = snapshot_of(&domains).await;
    assert_eq!(after.meta.content_hash, before.meta.content_hash);
    assert_ne!(after.meta.fingerprint, before.meta.fingerprint);
    assert_eq!(after.meta.configured_format, ListFormat::Domains);
    assert_eq!(after.meta.effective_format, ListFormat::Domains);

    drop(server);
    let (scheduler, store) = boot(&config_of(&dir, vec![domains])).await;

    assert!(
        scheduler.list(0).is_some(),
        "the new snapshot fits and loads"
    );
    assert!(blocked(&scheduler.policy(), "b.example."));
    assert_eq!(store.bytes_written(), 0);
}

#[tokio::test]
async fn without_persistence_nothing_is_read_or_written() {
    let dir = StateDir::new();
    let server = ListServer::start().await;
    server.serve("/l.txt", V1, Some("\"v1\""));
    let config = config_of(&dir, vec![url_list("volatile", server.url("/l.txt"))]);
    {
        let (mut scheduler, _) = boot(&config).await;
        scheduler.refresh(0, &downloader()).await;
    }

    let files_before = dir.snapshot_files();
    assert_eq!(files_before.len(), 1);
    let modified = fs::metadata(&files_before[0]).unwrap().modified().unwrap();

    let (mut scheduler, store) = boot_with(&config, SnapshotStore::disabled()).await;
    assert!(
        scheduler.list(0).is_none(),
        "the snapshot on disk is not read"
    );

    server.serve("/l.txt", V2, Some("\"v2\""));
    scheduler.refresh(0, &downloader()).await;

    assert!(blocked(&scheduler.policy(), "tracker.example."));
    assert_eq!(store.bytes_written(), 0);
    assert_eq!(dir.snapshot_files(), files_before);
    assert_eq!(
        fs::metadata(&files_before[0]).unwrap().modified().unwrap(),
        modified
    );

    let fresh = StateDir::new();
    let config = config_of(&fresh, vec![url_list("volatile", server.url("/l.txt"))]);
    let (mut scheduler, _) = boot_with(&config, SnapshotStore::disabled()).await;
    scheduler.refresh(0, &downloader()).await;
    assert!(!fresh.path().join("lists").exists());
}

#[tokio::test]
async fn refreshes_never_overlap() {
    let dir = StateDir::new();
    let server = ListServer::start().await;
    server.set_delay(Duration::from_millis(60));
    let mut lists = Vec::new();
    for index in 0..4 {
        let path = format!("/l{index}.txt");
        server.serve(&path, &format!("||list{index}.example^\n"), Some("\"e\""));
        lists.push(url_list(&format!("serial-{index}"), server.url(&path)));
    }

    let (scheduler, _) = boot(&config_of(&dir, lists)).await;
    let policy = scheduler.policy();
    let running = tokio::spawn(scheduler.run(downloader(), std::future::pending()));
    tokio::time::sleep(Duration::from_millis(1500)).await;
    running.abort();

    assert!(server.requests() >= 8, "{} requests", server.requests());
    assert_eq!(server.most_active(), 1);
    assert!(blocked(&policy, "list3.example."));
}

#[tokio::test]
async fn the_loop_checks_lists_again_with_their_validators_and_retries_after_a_failure() {
    let dir = StateDir::new();
    let server = ListServer::start().await;
    server.serve("/ok.txt", V1, Some("\"ok\""));
    server.fail("/bad.txt", 503);
    let lists = vec![
        url_list("loop-ok", server.url("/ok.txt")),
        url_list("loop-bad", server.url("/bad.txt")),
    ];
    let (scheduler, _) = boot(&config_of(&dir, lists)).await;
    let running = tokio::spawn(scheduler.run(downloader(), std::future::pending()));
    tokio::time::sleep(Duration::from_millis(800)).await;
    running.abort();

    assert!(server.not_modified() >= 2, "{} 304s", server.not_modified());
    assert!(server.requests() >= 6, "{} requests", server.requests());
}

#[tokio::test]
async fn a_list_that_keeps_failing_is_retried_after_longer_and_longer_waits() {
    const RETRIES: [u64; 4] = [30, 120, 480, 480];
    let dir = StateDir::new();
    let server = ListServer::start().await;
    server.fail("/bad.txt", 503);
    let config = config_of(&dir, vec![url_list("retrying", server.url("/bad.txt"))]);
    let timing = Timing {
        retries: RETRIES.map(Duration::from_millis),
        ..slow_timing()
    };
    let scheduler = Scheduler::boot(
        &config,
        saved_of(&config),
        CompileWorker::spawn().unwrap(),
        Arc::new(SnapshotStore::disabled()),
        timing,
    )
    .await
    .unwrap();
    let running = tokio::spawn(scheduler.run(downloader(), std::future::pending()));

    let mut arrivals = Vec::new();
    let patience = Instant::now() + Duration::from_secs(10);
    while arrivals.len() < RETRIES.len() + 1 {
        assert!(Instant::now() < patience, "{} requests", arrivals.len());
        while arrivals.len() < server.requests() {
            arrivals.push(Instant::now());
        }

        tokio::time::sleep(Duration::from_millis(2)).await;
    }

    running.abort();
    let gaps: Vec<Duration> = arrivals.windows(2).map(|pair| pair[1] - pair[0]).collect();

    // The looks at the server are only as exact as the machine is idle, so a wait counts if it
    // lasted half its time: the steps are four times apart, and a wrong step is far below.
    for (gap, retry) in gaps.iter().zip(RETRIES) {
        assert!(*gap >= Duration::from_millis(retry / 2), "{gaps:?}");
    }

    assert!(
        gaps[0] < gaps[1] && gaps[1] < gaps[2],
        "growing waits: {gaps:?}"
    );
    assert!(
        gaps[3] < 2 * Duration::from_millis(RETRIES[3]),
        "the last wait repeats: {gaps:?}"
    );
}

#[tokio::test]
async fn local_files_rules_and_allowlists_make_one_engine() {
    let dir = StateDir::new();
    fs::write(
        dir.file("block.txt"),
        "||list.example^\n||both.example^\n||allowed.example^\n",
    )
    .unwrap();
    fs::write(dir.file("allow.txt"), "||allowed.example^\n").unwrap();
    let mut config = config_of(&dir, vec![path_list(dir.file("block.txt"))]);
    config.rules = vec![
        "||user.example^".to_string(),
        "@@||both.example^".to_string(),
    ]
    .into();
    config.allowlists = vec![path_list(dir.file("allow.txt"))];

    let (scheduler, store) = boot(&config).await;
    let policy = scheduler.policy();

    assert!(blocked(&policy, "user.example."));
    assert!(blocked(&policy, "sub.list.example."));
    assert!(!blocked(&policy, "both.example."));
    assert!(!blocked(&policy, "allowed.example."));
    assert!(!blocked(&policy, "other.example."));
    assert_eq!(store.bytes_written(), 0, "local files have no snapshot");
}

#[tokio::test]
async fn unreadable_files_are_skipped_and_the_format_is_honoured_and_a_list_over_its_cap_is_refused()
 {
    let dir = StateDir::new();
    fs::write(dir.file("ok.txt"), "||ok.example^\n").unwrap();
    fs::write(
        dir.file("hosts.txt"),
        "0.0.0.0 a.example\n0.0.0.0 b.example\n",
    )
    .unwrap();
    let hosts = ListConfig {
        format: ListFormat::Hosts,
        max_rules: 1,
        ..path_list(dir.file("hosts.txt"))
    };
    let config = config_of(
        &dir,
        vec![
            path_list(dir.file("missing.txt")),
            path_list(dir.file("ok.txt")),
            hosts,
        ],
    );

    let (mut scheduler, _) = boot(&config).await;
    let policy = scheduler.policy();

    assert!(blocked(&policy, "ok.example."));
    assert!(!blocked(&policy, "a.example."));
    assert!(!blocked(&policy, "b.example."));
    assert!(scheduler.list(0).is_none());
    assert!(scheduler.list(2).is_none());

    // The missing file appears later and is picked up by its refresh.
    fs::write(dir.file("missing.txt"), "||late.example^\n").unwrap();
    scheduler.refresh(0, &downloader()).await;
    assert!(blocked(&policy, "late.example."));
}

#[tokio::test]
async fn a_changed_local_file_is_swapped_in_and_an_unchanged_one_is_kept() {
    let dir = StateDir::new();
    fs::write(dir.file("l.txt"), V1).unwrap();
    let config = config_of(&dir, vec![path_list(dir.file("l.txt"))]);
    let (mut scheduler, _) = boot(&config).await;
    let policy = scheduler.policy();
    let loaded = Arc::clone(scheduler.list(0).unwrap());

    scheduler.refresh(0, &downloader()).await;
    assert!(Arc::ptr_eq(&loaded, scheduler.list(0).unwrap()));

    fs::write(dir.file("l.txt"), V2).unwrap();
    scheduler.refresh(0, &downloader()).await;

    assert!(!Arc::ptr_eq(&loaded, scheduler.list(0).unwrap()));
    assert!(blocked(&policy, "tracker.example."));
}

#[tokio::test]
async fn a_local_file_deleted_after_a_good_copy_keeps_the_copy_and_shows_the_error() {
    let dir = StateDir::new();
    fs::write(dir.file("l.txt"), V1).unwrap();
    let config = config_of(&dir, vec![path_list(dir.file("l.txt"))]);
    let (mut scheduler, _) = boot(&config).await;
    let policy = scheduler.policy();
    let control = scheduler.control();
    let loaded = Arc::clone(scheduler.list(0).unwrap());
    assert!(control.statuses()[0].last_error.is_none());

    fs::remove_file(dir.file("l.txt")).unwrap();
    scheduler.refresh(0, &downloader()).await;

    assert!(Arc::ptr_eq(&loaded, scheduler.list(0).unwrap()));
    assert!(blocked(&policy, "ads.example."));
    assert!(control.statuses()[0].last_error.is_some());

    fs::write(dir.file("l.txt"), V2).unwrap();
    scheduler.refresh(0, &downloader()).await;

    assert!(blocked(&policy, "tracker.example."));
    assert!(control.statuses()[0].last_error.is_none());
}

#[tokio::test]
async fn list_hosts_are_resolved_through_the_upstream_pool() {
    let dir = StateDir::new();
    let server = ListServer::start().await;
    server.serve("/l.txt", V1, None);
    let dns = answering_upstream([127, 0, 0, 1], Duration::ZERO).await;
    let upstreams = Upstreams::plain(
        dns.address,
        &Config::default().upstream,
        &Config::default().limits,
    );
    let downloader = Downloader::new(
        Names::Upstreams(Arc::new(SharedUpstreams::new(upstreams))),
        Arc::new(Tls::with_webpki_roots()),
    );
    let url = format!("http://lists.example:{}/l.txt", server.address.port());
    let config = config_of(&dir, vec![url_list("resolved", url)]);
    let (mut scheduler, _) = boot(&config).await;

    scheduler.refresh(0, &downloader).await;

    assert!(blocked(&scheduler.policy(), "ads.example."));
    assert!(dns.count() >= 1);
}

#[tokio::test]
async fn queries_in_flight_during_a_swap_get_the_new_policy_and_none_are_lost() {
    let dir = StateDir::new();
    let server = ListServer::start().await;
    server.serve("/l.txt", "||old.example^\n", Some("\"v1\""));
    let config = config_of(&dir, vec![url_list("swapping", server.url("/l.txt"))]);
    let (mut scheduler, _) = boot(&config).await;
    scheduler.refresh(0, &downloader()).await;
    let policy = scheduler.policy();

    let upstream = answering_upstream([9, 9, 9, 9], Duration::from_millis(800)).await;
    let mut dns_config = config_for(&upstream);
    dns_config.upstream.timeout_ms = 10_000;
    let dns = start_with_policy(&dns_config, Arc::clone(&policy)).await;

    // 30 queries wait for the slow upstream (the pool lets 32 wait at once); the swap lands
    // while they wait.
    let waiting: Vec<_> = (0..30)
        .map(|index| {
            let dns = dns.clone();
            tokio::spawn(async move {
                let name = format!("flight{index}.example.");

                ask(&dns, &name, RecordType::A).await
            })
        })
        .collect();
    for _ in 0..600 {
        if upstream.count() >= 30 {
            break;
        }

        tokio::time::sleep(Duration::from_millis(5)).await;
    }

    assert_eq!(upstream.count(), 30, "every query waits for the upstream");

    // Names the old and the new list both decide the same way are asked all the time.
    let steady = {
        let dns = dns.clone();
        tokio::spawn(async move {
            let mut wrong = 0;
            for _ in 0..30 {
                let old = ask(&dns, "old.example.", RecordType::A).await;
                if old.answers.len() != 1 || old.answers[0].ttl != 10 {
                    wrong += 1;
                }

                tokio::time::sleep(Duration::from_millis(10)).await;
            }

            wrong
        })
    };

    server.serve(
        "/l.txt",
        "||old.example^\n||flight0.example^\n||flight1.example^\n",
        Some("\"v2\""),
    );
    scheduler.refresh(0, &downloader()).await;
    assert_eq!(generation(&policy), 2);

    let mut blocked_replies = Vec::new();
    for (index, reply) in waiting.into_iter().enumerate() {
        let reply = reply.await.unwrap();
        assert_eq!(reply.answers.len(), 1, "flight{index} got no answer");
        blocked_replies.push(reply.answers[0].ttl == 10);
    }

    // Decided at delivery under the new list: the two newly blocked names are blocked, the
    // rest pass with the upstream's 300 s TTL.
    assert_eq!(
        blocked_replies.iter().filter(|blocked| **blocked).count(),
        2
    );
    assert!(blocked_replies[0] && blocked_replies[1]);
    assert_eq!(steady.await.unwrap(), 0);
}

/// Rewrites the snapshot of the first list as if an older compiler had written it.
async fn age_snapshot(config: &Config, version: u32) {
    let list = &config.lists[0];
    let options = CompileOptions::new(list.format, list.max_rules);
    let store = SnapshotStore::open(&config.state.dir).unwrap();
    let path = store.path_for(list.url.as_ref().unwrap()).unwrap();
    let mut snapshot = CompileWorker::spawn()
        .unwrap()
        .load(path, options)
        .await
        .unwrap();

    snapshot.meta.compiler_version = version;
    snapshot.meta.fingerprint = snapshot::fingerprint(
        snapshot.meta.content_hash,
        snapshot.meta.configured_format,
        snapshot.meta.effective_format,
        snapshot.meta.max_rules,
        snapshot.meta.allow_redirects,
        version,
    );
    store.save(snapshot).await.unwrap();
}

/// An update must not switch blocking off while the list hosts are down, also for a format it
/// reads differently (hosts, since compiler 11). The copy of the old compiler serves until the
/// first download, which must bring the text and not a 304.
#[tokio::test]
async fn an_outdated_snapshot_filters_without_the_network_until_the_list_is_compiled_again() {
    const HOSTS: &str = "0.0.0.0 ads.example\n";
    let dir = StateDir::new();
    let server = ListServer::start().await;
    server.serve("/l.txt", HOSTS, Some("\"v1\""));
    let list = ListConfig {
        format: ListFormat::Hosts,
        ..url_list("outdated", server.url("/l.txt"))
    };
    let config = config_of(&dir, vec![list]);
    {
        let (mut scheduler, _) = boot(&config).await;
        scheduler.refresh(0, &downloader()).await;
    }

    age_snapshot(&config, 10).await;
    let file = dir.snapshot_files().remove(0);
    let outdated = fs::read(&file).unwrap();
    let address = server.stop().await;
    {
        let (mut scheduler, _) = boot(&config).await;
        assert!(blocked(&scheduler.policy(), "ads.example."));

        scheduler.refresh(0, &downloader()).await;
        assert!(blocked(&scheduler.policy(), "ads.example."));
    }

    // The loop would check a current copy within the hour of `slow_timing` only.
    let server = ListServer::bind(address).await;
    server.serve("/l.txt", HOSTS, Some("\"v1\""));
    let scheduler = Scheduler::boot(
        &config,
        saved_of(&config),
        CompileWorker::spawn().unwrap(),
        Arc::new(SnapshotStore::open(&config.state.dir).unwrap()),
        slow_timing(),
    )
    .await
    .unwrap();
    let running = tokio::spawn(scheduler.run(downloader(), std::future::pending()));
    let deadline = Instant::now() + Duration::from_secs(10);
    while fs::read(&file).unwrap() == outdated {
        assert!(Instant::now() < deadline, "the list was not compiled again");
        tokio::time::sleep(Duration::from_millis(10)).await;
    }
    running.abort();
    assert_eq!(server.not_modified(), 0);

    // The new copy is current: its validators are sent again.
    let (mut scheduler, _) = boot(&config).await;
    assert!(blocked(&scheduler.policy(), "ads.example."));
    scheduler.refresh(0, &downloader()).await;
    assert_eq!(server.not_modified(), 1);
}

/// Compiler version 2 is the one that kept `$ORIGIN .` in RPZ owners (fixed in 3). Whatever
/// it wrote must be compiled again, whether or not the server would answer 304.
#[tokio::test]
async fn a_snapshot_of_the_previous_compiler_is_compiled_again() {
    for etag in [None, Some("\"v1\"")] {
        let dir = StateDir::new();
        let server = ListServer::start().await;
        server.serve("/l.txt", V1, etag);
        let config = config_of(&dir, vec![url_list("upgrade", server.url("/l.txt"))]);
        {
            let (mut scheduler, _) = boot(&config).await;
            scheduler.refresh(0, &downloader()).await;
        }

        age_snapshot(&config, 2).await;
        let (mut scheduler, store) = boot(&config).await;
        let policy = scheduler.policy();

        assert!(
            scheduler.list(0).is_none(),
            "the old snapshot is not used (etag {etag:?})"
        );
        assert!(!blocked(&policy, "ads.example."));

        scheduler.refresh(0, &downloader()).await;

        assert_eq!(
            server.not_modified(),
            0,
            "no validator is sent for a snapshot that was not used (etag {etag:?})"
        );
        assert!(blocked(&policy, "ads.example."));
        assert!(
            store.bytes_written() > 0,
            "the snapshot is rewritten (etag {etag:?})"
        );
        server.stop().await;
        let (offline, _) = boot(&config).await;
        assert!(blocked(&offline.policy(), "ads.example."));
    }
}

/// A login or error page served with status 200 compiles to junk rules; it must never
/// replace the list in force.
#[tokio::test]
async fn a_web_page_with_status_200_changes_nothing() {
    capture_warnings();
    let dir = StateDir::new();
    let server = ListServer::start().await;
    server.serve("/l.txt", V1, Some("\"v1\""));
    let config = config_of(&dir, vec![url_list("html-page", server.url("/l.txt"))]);
    let (mut scheduler, store) = boot(&config).await;
    let policy = scheduler.policy();
    scheduler.refresh(0, &downloader()).await;
    let list = Arc::clone(scheduler.list(0).unwrap());
    let written = store.bytes_written();
    let generation_before = generation(&policy);
    let snapshot_path = dir.snapshot_files().remove(0);
    let snapshot_before = fs::read(&snapshot_path).unwrap();
    let page = "<!DOCTYPE html>\n<html><body>\n||junk.example^\nSign in\n</body></html>\n";

    for (body, content_type) in [
        (page, Some("text/html; charset=utf-8")),
        (page, None),
        ("  \n<HTML><body>Sign in", Some("text/plain")),
    ] {
        server.serve_typed("/l.txt", body, Some("\"page\""), content_type);
        scheduler.refresh(0, &downloader()).await;

        assert!(Arc::ptr_eq(&list, scheduler.list(0).unwrap()));
        assert!(blocked(&policy, "ads.example."));
        assert!(!blocked(&policy, "junk.example."));
        assert_eq!(generation(&policy), generation_before);
        assert_eq!(store.bytes_written(), written);
        assert_eq!(fs::read(&snapshot_path).unwrap(), snapshot_before);
    }

    // The validators of the list in force were not replaced by the page's ETag.
    server.serve("/l.txt", V1, Some("\"v1\""));
    scheduler.refresh(0, &downloader()).await;
    assert_eq!(server.not_modified(), 1);
    assert_eq!(warnings_about("html-page"), 1, "one warning per streak");
}

/// Makes the snapshot directory impossible to create, the way a full or read-only disk
/// would; `clear` puts the disk right again.
struct BlockedSnapshots(PathBuf);

impl BlockedSnapshots {
    fn new(dir: &StateDir) -> BlockedSnapshots {
        let path = dir.file("lists");
        fs::write(&path, b"in the way").unwrap();

        BlockedSnapshots(path)
    }

    fn clear(&self) {
        fs::remove_file(&self.0).unwrap();
    }
}

#[tokio::test]
async fn a_failed_snapshot_write_is_retried_while_the_list_stays_unchanged() {
    capture_warnings();
    let dir = StateDir::new();
    let server = ListServer::start().await;
    server.serve("/tagged.txt", V1, Some("\"t\""));
    server.serve("/plain.txt", V1, None);
    let lists = vec![
        url_list("retry-tagged", server.url("/tagged.txt")),
        url_list("retry-plain", server.url("/plain.txt")),
    ];
    let config = config_of(&dir, lists);
    let (mut scheduler, store) = boot(&config).await;
    let disk = BlockedSnapshots::new(&dir);
    let policy = scheduler.policy();
    scheduler.refresh(0, &downloader()).await;
    scheduler.refresh(1, &downloader()).await;

    assert!(blocked(&policy, "ads.example."), "the list is in force");
    assert_eq!(warnings_about("retry-tagged"), 1);
    assert_eq!(store.bytes_written(), 0);

    // A retry on a disk that is still broken fails again, quietly.
    scheduler.retry_save(0).await;
    assert_eq!(warnings_about("retry-tagged"), 1, "one warning per streak");

    // The disk is fine now, but an unchanged list (304, or the same content again) is
    // checked without writing anything.
    disk.clear();
    scheduler.refresh(0, &downloader()).await;
    scheduler.refresh(1, &downloader()).await;

    assert_eq!(server.not_modified(), 1);
    assert_eq!(store.bytes_written(), 0);
    assert!(dir.snapshot_files().is_empty());

    scheduler.retry_save(0).await;
    scheduler.retry_save(1).await;

    assert_eq!(dir.snapshot_files().len(), 2);
    let written = store.bytes_written();
    assert!(written > 0);
    scheduler.retry_save(0).await;
    assert_eq!(
        store.bytes_written(),
        written,
        "nothing is pending any more"
    );

    drop(scheduler);
    server.stop().await;
    let (offline, _) = boot(&config).await;

    assert!(offline.list(0).is_some() && offline.list(1).is_some());
    assert!(blocked(&offline.policy(), "ads.example."));
}

#[tokio::test]
async fn the_loop_writes_a_failed_snapshot_by_itself() {
    let dir = StateDir::new();
    let server = ListServer::start().await;
    server.serve("/l.txt", V1, Some("\"v1\""));
    let config = config_of(&dir, vec![url_list("loop-retry", server.url("/l.txt"))]);
    let (mut scheduler, _) = boot(&config).await;
    let disk = BlockedSnapshots::new(&dir);
    scheduler.refresh(0, &downloader()).await;
    assert!(dir.snapshot_files().is_empty());

    disk.clear();
    let running = tokio::spawn(scheduler.run(downloader(), std::future::pending()));
    let deadline = Instant::now() + Duration::from_secs(10);
    while dir.snapshot_files().is_empty() && Instant::now() < deadline {
        tokio::time::sleep(Duration::from_millis(10)).await;
    }
    running.abort();

    assert_eq!(dir.snapshot_files().len(), 1);
}

/// A newer copy replaces the one that could not be written; the old one is never written.
#[tokio::test]
async fn a_newer_list_supersedes_a_snapshot_that_was_never_written() {
    let dir = StateDir::new();
    let server = ListServer::start().await;
    server.serve("/l.txt", V1, Some("\"v1\""));
    let config = config_of(&dir, vec![url_list("superseded", server.url("/l.txt"))]);
    let (mut scheduler, _) = boot(&config).await;
    let disk = BlockedSnapshots::new(&dir);
    scheduler.refresh(0, &downloader()).await;

    disk.clear();
    server.serve("/l.txt", V2, Some("\"v2\""));
    scheduler.refresh(0, &downloader()).await;
    drop(scheduler);
    server.stop().await;
    let (offline, _) = boot(&config).await;

    assert!(blocked(&offline.policy(), "tracker.example."));
}

/// What SIGTERM asks of the loop: the refresh in progress completes and is saved, and no
/// other refresh starts.
#[tokio::test]
async fn stopping_the_loop_finishes_the_refresh_in_progress_and_starts_no_other() {
    let dir = StateDir::new();
    let server = ListServer::start().await;
    server.serve("/l.txt", V1, Some("\"v1\""));
    server.set_delay(Duration::from_millis(300));
    let config = config_of(&dir, vec![url_list("stopping", server.url("/l.txt"))]);
    let (scheduler, _) = boot(&config).await;
    let policy = scheduler.policy();
    let (stop, stopped) = tokio::sync::oneshot::channel::<()>();
    let running = tokio::spawn(scheduler.run(downloader(), async {
        let _ = stopped.await;
    }));

    while server.requests() == 0 {
        tokio::time::sleep(Duration::from_millis(5)).await;
    }

    stop.send(()).unwrap();
    tokio::time::timeout(Duration::from_secs(10), running)
        .await
        .expect("the loop stops")
        .unwrap();

    assert!(blocked(&policy, "ads.example."), "the refresh was finished");
    assert_eq!(dir.snapshot_files().len(), 1, "and saved");
    // The intervals are milliseconds long, so a loop that went on would have asked again.
    tokio::time::sleep(Duration::from_millis(100)).await;
    assert_eq!(server.requests(), 1);
}

#[tokio::test]
async fn stopping_the_loop_tries_once_more_to_write_a_pending_snapshot() {
    let dir = StateDir::new();
    let server = ListServer::start().await;
    server.serve("/l.txt", V1, Some("\"v1\""));
    let config = config_of(&dir, vec![url_list("last-try", server.url("/l.txt"))]);
    let (mut scheduler, _) = boot(&config).await;
    let disk = BlockedSnapshots::new(&dir);
    scheduler.refresh(0, &downloader()).await;
    disk.clear();

    scheduler.run(downloader(), async {}).await;

    assert_eq!(dir.snapshot_files().len(), 1);
}

fn slow_timing() -> Timing {
    Timing {
        hour: Duration::from_secs(3600),
        retries: [Duration::from_secs(3600); 4],
        first_check: Duration::from_secs(3600 * 1000),
    }
}

async fn wait_for_requests(server: &ListServer, count: usize) {
    tokio::time::timeout(Duration::from_secs(10), async {
        while server.requests() < count {
            tokio::time::sleep(Duration::from_millis(5)).await;
        }
    })
    .await
    .unwrap_or_else(|_| panic!("{} of {count} requests", server.requests()));
}

#[tokio::test]
async fn asking_for_a_refresh_checks_every_list_once_and_one_at_a_time() {
    let dir = StateDir::new();
    let server = ListServer::start().await;
    server.set_delay(Duration::from_millis(40));
    let mut lists = Vec::new();
    for index in 0..3 {
        let path = format!("/l{index}.txt");
        server.serve(&path, &format!("||list{index}.example^\n"), Some("\"e\""));
        lists.push(url_list(&format!("manual-{index}"), server.url(&path)));
    }
    let config = config_of(&dir, lists);
    let scheduler = Scheduler::boot(
        &config,
        saved_of(&config),
        CompileWorker::spawn().unwrap(),
        Arc::new(SnapshotStore::disabled()),
        slow_timing(),
    )
    .await
    .unwrap();
    let control = scheduler.control();
    let running = tokio::spawn(scheduler.run(downloader(), std::future::pending()));

    // Lists without a snapshot are fetched at once; after that the interval is a day.
    wait_for_requests(&server, 3).await;
    tokio::time::sleep(Duration::from_millis(200)).await;
    assert_eq!(server.requests(), 3);

    control.refresh_all();
    wait_for_requests(&server, 6).await;
    tokio::time::sleep(Duration::from_millis(300)).await;
    running.abort();

    assert_eq!(server.requests(), 6, "once per list");
    assert_eq!(server.not_modified(), 3, "the validators were sent");
    assert_eq!(server.most_active(), 1);
}

#[tokio::test]
async fn repeated_requests_during_a_refresh_still_refresh_every_list() {
    let dir = StateDir::new();
    let mut servers = Vec::new();
    let mut lists = Vec::new();
    for index in 0..3 {
        let server = ListServer::start().await;
        server.set_delay(Duration::from_millis(40));
        server.serve(
            "/l.txt",
            &format!("||list{index}.example^\n"),
            Some("\"e\""),
        );
        lists.push(url_list(&format!("starved-{index}"), server.url("/l.txt")));
        servers.push(server);
    }
    let config = config_of(&dir, lists);
    let scheduler = Scheduler::boot(
        &config,
        saved_of(&config),
        CompileWorker::spawn().unwrap(),
        Arc::new(SnapshotStore::disabled()),
        slow_timing(),
    )
    .await
    .unwrap();
    let control = scheduler.control();
    let running = tokio::spawn(scheduler.run(downloader(), std::future::pending()));
    for server in &servers {
        wait_for_requests(server, 1).await;
    }
    tokio::time::sleep(Duration::from_millis(200)).await;

    // Asks faster than a refresh takes, for long enough to refresh every list twice.
    for _ in 0..60 {
        control.refresh_all();
        tokio::time::sleep(Duration::from_millis(10)).await;
    }
    running.abort();

    let requests: Vec<usize> = servers.iter().map(ListServer::requests).collect();
    assert!(
        requests.iter().all(|count| *count >= 2),
        "requests per list: {requests:?}"
    );
}

#[tokio::test]
async fn the_status_of_a_list_follows_its_refreshes() {
    let dir = StateDir::new();
    let server = ListServer::start().await;
    server.serve("/good.txt", "0.0.0.0 ads.example\n", Some("\"g\""));
    server.fail("/bad.txt", 503);
    let mut config = config_of(
        &dir,
        vec![
            ListConfig {
                format: ListFormat::Hosts,
                ..url_list("good", server.url("/good.txt"))
            },
            url_list("bad", server.url("/bad.txt")),
        ],
    );
    config.allowlists = vec![url_list("allow", server.url("/good.txt"))];
    let (mut scheduler, _) = boot(&config).await;
    let control = scheduler.control();

    let before = control.statuses();
    assert_eq!(
        before
            .iter()
            .map(|list| list.name.as_str())
            .collect::<Vec<_>>(),
        ["good", "bad", "allow"]
    );
    assert_eq!(
        before.iter().map(|list| list.role).collect::<Vec<_>>(),
        [Role::Blocklist, Role::Blocklist, Role::Allowlist]
    );
    assert!(before.iter().all(|list| {
        list.format.is_none()
            && list.rules == 0
            && list.checked.is_none()
            && list.last_error.is_none()
    }));

    scheduler.refresh(0, &downloader()).await;
    scheduler.refresh(1, &downloader()).await;

    let after = control.statuses();
    assert_eq!(after[0].format, Some(ListFormat::Hosts));
    assert_eq!(after[0].rules, 1);
    assert!(after[0].checked.is_some() && after[0].last_error.is_none());
    assert!(after[1].checked.is_none());
    assert!(
        after[1]
            .last_error
            .as_deref()
            .is_some_and(|error| error.contains("503")),
        "{:?}",
        after[1].last_error
    );
    assert_eq!(after[2].rules, 0);

    server.serve("/bad.txt", V1, None);
    scheduler.refresh(1, &downloader()).await;

    let recovered = control.statuses();
    assert_eq!(recovered[1].rules, 1);
    assert_eq!(recovered[1].format, Some(ListFormat::Adblock));
    assert!(recovered[1].last_error.is_none());
}

fn rule(name: &str, action: Action) -> ButtonRule {
    ButtonRule {
        name: name.to_string(),
        action,
    }
}

fn page_rules(control: &picoguard::scheduler::ListControl) -> Vec<ButtonRule> {
    control.saved().settings().page_rules.clone()
}

/// Every snapshot file with its bytes, sorted by name.
fn snapshot_contents(dir: &StateDir) -> Vec<(PathBuf, Vec<u8>)> {
    let mut files: Vec<_> = dir
        .snapshot_files()
        .into_iter()
        .map(|path| {
            let bytes = fs::read(&path).unwrap();

            (path, bytes)
        })
        .collect();
    files.sort();

    files
}

/// Every file under `path`, at any depth, with its size, sorted.
fn every_file(path: &Path) -> Vec<(PathBuf, u64)> {
    let mut files = Vec::new();
    let mut dirs = vec![path.to_path_buf()];
    while let Some(dir) = dirs.pop() {
        for entry in fs::read_dir(&dir).unwrap() {
            let entry = entry.unwrap();
            let metadata = entry.metadata().unwrap();
            if metadata.is_dir() {
                dirs.push(entry.path());
            } else {
                files.push((entry.path(), metadata.len()));
            }
        }
    }

    files.sort();

    files
}

/// Polls `condition` every 10 ms until it holds, for `limit` at most.
async fn eventually(limit: Duration, mut condition: impl FnMut() -> bool) -> bool {
    let deadline = Instant::now() + limit;
    while Instant::now() < deadline {
        if condition() {
            return true;
        }

        tokio::time::sleep(Duration::from_millis(10)).await;
    }

    condition()
}

#[tokio::test]
async fn a_page_rule_changes_the_engine_and_touches_no_list() {
    let dir = StateDir::new();
    let server = ListServer::start().await;
    server.serve("/l.txt", V1, Some("\"v1\""));
    let config = config_of(&dir, vec![url_list("page-rules", server.url("/l.txt"))]);
    let (mut scheduler, store) = boot(&config).await;
    let (policy, control) = (scheduler.policy(), scheduler.control());
    scheduler.refresh(0, &downloader()).await;
    let requests = server.requests();
    let written = store.bytes_written();
    let snapshots = snapshot_contents(&dir);
    assert_eq!(snapshots.len(), 1);
    let list = Arc::clone(scheduler.list(0).unwrap());
    let references = Arc::strong_count(&list);
    let before = generation(&policy);

    assert_eq!(
        control.add_button_rule("b.example", Action::Block).await,
        Ok(())
    );
    assert_eq!(
        control.add_button_rule("ads.example", Action::Allow).await,
        Ok(())
    );

    assert_eq!(
        page_rules(&control),
        [
            rule("b.example", Action::Block),
            rule("ads.example", Action::Allow)
        ]
    );
    assert!(blocked(&policy, "b.example."));
    assert_eq!(decision(&policy, "ads.example."), Verdict::Allow);
    assert_eq!(generation(&policy), before + 2);
    assert_eq!(server.requests(), requests);
    assert_eq!(store.bytes_written(), written);
    assert_eq!(snapshot_contents(&dir), snapshots);
    assert!(Arc::ptr_eq(&list, scheduler.list(0).unwrap()));
    assert!(
        eventually(Duration::from_secs(2), || Arc::strong_count(&list)
            == references)
        .await,
        "{} references to the list, {references} before",
        Arc::strong_count(&list)
    );
}

#[tokio::test]
async fn a_rule_change_during_a_slow_download_is_applied_at_once_and_both_stay() {
    let dir = StateDir::new();
    let server = ListServer::start().await;
    let list: String = (0..30)
        .map(|index| format!("||slow{index}.example^\n"))
        .collect();
    server.serve_slowly(
        "/slow.txt",
        list.into_bytes(),
        20,
        Duration::from_millis(100),
    );
    let config = config_of(&dir, vec![url_list("slow", server.url("/slow.txt"))]);
    let scheduler = Scheduler::boot(
        &config,
        saved_of(&config),
        CompileWorker::spawn().unwrap(),
        Arc::new(SnapshotStore::disabled()),
        slow_timing(),
    )
    .await
    .unwrap();
    let (policy, control) = (scheduler.policy(), scheduler.control());
    let running = tokio::spawn(scheduler.run(downloader(), std::future::pending()));
    assert!(eventually(Duration::from_secs(10), || server.active() == 1).await);
    tokio::time::sleep(Duration::from_millis(200)).await;

    let started = Instant::now();
    let added = control.add_button_rule("b.example", Action::Block).await;
    let took = started.elapsed();

    assert_eq!(added, Ok(()));
    assert!(took < Duration::from_secs(1), "the change took {took:?}");
    assert!(
        !blocked(&policy, "slow0.example."),
        "the download is still running"
    );
    assert!(blocked(&policy, "b.example."));
    assert!(
        eventually(Duration::from_secs(10), || blocked(
            &policy,
            "slow0.example."
        ))
        .await,
        "the list was put in force"
    );
    assert!(blocked(&policy, "b.example."));
    assert_eq!(server.requests(), 1);
    running.abort();
}

#[tokio::test]
async fn a_refresh_after_a_rule_change_keeps_the_rule_and_a_rule_change_keeps_the_new_list() {
    let dir = StateDir::new();
    let server = ListServer::start().await;
    server.serve("/l.txt", V1, Some("\"v1\""));
    let config = config_of(&dir, vec![url_list("both", server.url("/l.txt"))]);
    let (mut scheduler, _) = boot(&config).await;
    let (policy, control) = (scheduler.policy(), scheduler.control());
    scheduler.refresh(0, &downloader()).await;
    control
        .add_button_rule("b.example", Action::Block)
        .await
        .unwrap();

    server.serve("/l.txt", V2, Some("\"v2\""));
    scheduler.refresh(0, &downloader()).await;

    assert!(blocked(&policy, "tracker.example."));
    assert!(blocked(&policy, "b.example."));

    control
        .add_button_rule("ads.example", Action::Allow)
        .await
        .unwrap();

    assert_eq!(decision(&policy, "ads.example."), Verdict::Allow);
    assert!(blocked(&policy, "tracker.example."));
    assert!(blocked(&policy, "b.example."));
}

#[tokio::test]
async fn page_rules_follow_the_precedence_of_rule_4() {
    let dir = StateDir::new();
    fs::write(
        dir.file("allow.txt"),
        "||listed.example^\n@@||imp.example^$badfilter\n||imp.example^$badfilter\n",
    )
    .unwrap();
    let mut config = config_of(&dir, Vec::new());
    config.rules = vec![
        "@@||cfg.example^".to_string(),
        "@@||impallow.example^$important".to_string(),
        "||imp.example^$important".to_string(),
    ]
    .into();
    config.allowlists = vec![path_list(dir.file("allow.txt"))];
    let (scheduler, _) = boot(&config).await;
    let (policy, control) = (scheduler.policy(), scheduler.control());
    assert!(blocked(&policy, "imp.example."));

    for name in ["cfg.example", "impallow.example", "listed.example"] {
        control.add_button_rule(name, Action::Block).await.unwrap();
    }

    control
        .add_button_rule("imp.example", Action::Allow)
        .await
        .unwrap();

    assert!(blocked(&policy, "cfg.example."));
    assert!(!blocked(&policy, "impallow.example."));
    assert!(!blocked(&policy, "listed.example."));
    assert_eq!(decision(&policy, "imp.example."), Verdict::Allow);
}

#[tokio::test]
async fn adding_again_changes_nothing_and_a_replacement_keeps_its_place() {
    let dir = StateDir::new();
    let (scheduler, _) = boot(&config_of(&dir, Vec::new())).await;
    let (policy, control) = (scheduler.policy(), scheduler.control());
    for (name, action) in [
        ("a.example", Action::Block),
        ("b.example", Action::Allow),
        ("c.example", Action::Block),
    ] {
        control.add_button_rule(name, action).await.unwrap();
    }

    let before = generation(&policy);
    assert_eq!(
        control.add_button_rule("a.example", Action::Block).await,
        Ok(())
    );
    assert_eq!(generation(&policy), before);

    control
        .add_button_rule("b.example", Action::Block)
        .await
        .unwrap();

    assert_eq!(
        page_rules(&control),
        [
            rule("a.example", Action::Block),
            rule("b.example", Action::Block),
            rule("c.example", Action::Block)
        ]
    );
    assert!(blocked(&policy, "b.example."));
}

#[tokio::test]
async fn removing_restores_the_earlier_decision_and_a_missing_name_is_refused() {
    let dir = StateDir::new();
    let (scheduler, _) = boot(&config_of(&dir, Vec::new())).await;
    let (policy, control) = (scheduler.policy(), scheduler.control());
    for name in ["a.example", "b.example", "c.example"] {
        control.add_button_rule(name, Action::Block).await.unwrap();
    }

    assert!(blocked(&policy, "b.example."));

    assert_eq!(control.remove_button_rule("b.example").await, Ok(()));

    assert!(!blocked(&policy, "b.example."));
    assert_eq!(
        page_rules(&control),
        [
            rule("a.example", Action::Block),
            rule("c.example", Action::Block)
        ]
    );

    let before = generation(&policy);
    assert_eq!(
        control.remove_button_rule("b.example").await,
        Err(RuleError::NoSuchRule)
    );
    assert_eq!(generation(&policy), before);
}

#[tokio::test]
async fn the_cap_counts_names_and_a_replacement_is_allowed_at_it() {
    let dir = StateDir::new();
    let (scheduler, _) = boot(&config_of(&dir, Vec::new())).await;
    let (policy, control) = (scheduler.policy(), scheduler.control());
    for index in 0..500 {
        let name = format!("name{index}.example");
        assert_eq!(
            control.add_button_rule(&name, Action::Block).await,
            Ok(()),
            "{name}"
        );
    }

    let before = generation(&policy);
    assert_eq!(
        control
            .add_button_rule("name500.example", Action::Block)
            .await,
        Err(RuleError::TooMany)
    );
    assert_eq!(generation(&policy), before);

    assert_eq!(
        control
            .add_button_rule("name1.example", Action::Allow)
            .await,
        Ok(())
    );
    assert_eq!(generation(&policy), before + 1);
    assert_eq!(
        control
            .add_button_rule("name1.example", Action::Allow)
            .await,
        Ok(())
    );
    assert_eq!(generation(&policy), before + 1);
    assert_eq!(page_rules(&control).len(), 500);
}

#[tokio::test]
async fn bad_names_are_refused_before_anything_changes() {
    let dir = StateDir::new();
    let (scheduler, _) = boot(&config_of(&dir, Vec::new())).await;
    let (policy, control) = (scheduler.policy(), scheduler.control());
    let before = generation(&policy);

    assert_eq!(
        control
            .add_button_rule("x.com^$badfilter", Action::Block)
            .await,
        Err(RuleError::NotADomainName)
    );
    assert_eq!(
        control.remove_button_rule("-x.com").await,
        Err(RuleError::NotADomainName)
    );
    assert_eq!(generation(&policy), before);
    assert!(page_rules(&control).is_empty());
}

fn settings_file(dir: &StateDir) -> Option<Settings> {
    settings::read(&dir.file(settings::FILE_NAME)).unwrap()
}

#[tokio::test]
async fn page_rules_come_back_after_a_restart_and_only_their_file_is_written() {
    let dir = StateDir::new();
    fs::write(dir.file("block.txt"), "||list.example^\n").unwrap();
    let config = config_of(&dir, vec![path_list(dir.file("block.txt"))]);
    let (scheduler, _) = boot(&config).await;
    let control = scheduler.control();
    let before = every_file(dir.path());
    for name in ["a.example", "b.example", "c.example"] {
        control.add_button_rule(name, Action::Block).await.unwrap();
    }

    assert!(blocked(&scheduler.policy(), "b.example."));
    let files = every_file(dir.path());
    let written: Vec<_> = files
        .iter()
        .filter(|file| !before.contains(file))
        .map(|(path, _)| path.clone())
        .collect();
    assert_eq!(written, [dir.file(settings::FILE_NAME)]);
    assert_eq!(files.len(), before.len() + 1);
    drop(scheduler);

    let (restarted, _) = boot(&config).await;

    assert_eq!(
        page_rules(&restarted.control()),
        [
            rule("a.example", Action::Block),
            rule("b.example", Action::Block),
            rule("c.example", Action::Block)
        ]
    );
    assert_eq!(generation(&restarted.policy()), 0);
    assert!(blocked(&restarted.policy(), "b.example."));
    assert!(blocked(&restarted.policy(), "list.example."));
    assert_eq!(every_file(dir.path()), files);
}

#[tokio::test]
async fn saved_page_rules_win_over_the_lists_from_the_first_engine_on() {
    let dir = StateDir::new();
    fs::write(dir.file("block.txt"), "||ads.example^\n").unwrap();
    let config = config_of(&dir, vec![path_list(dir.file("block.txt"))]);
    fs::write(
        dir.file(settings::FILE_NAME),
        "{\"version\": 1, \"page_rules\": [\
         {\"name\": \"ads.example\", \"action\": \"allow\"},\
         {\"name\": \"b.example\", \"action\": \"block\"}]}",
    )
    .unwrap();

    let (scheduler, _) = boot(&config).await;

    let policy = scheduler.policy();
    assert_eq!(generation(&policy), 0);
    assert_eq!(decision(&policy, "ads.example."), Verdict::Allow);
    assert!(blocked(&policy, "x.b.example."));
}

#[tokio::test]
async fn every_rule_change_is_saved_whole() {
    let dir = StateDir::new();
    let (scheduler, _) = boot(&config_of(&dir, Vec::new())).await;
    let control = scheduler.control();

    control
        .add_button_rule("a.example", Action::Block)
        .await
        .unwrap();
    control
        .add_button_rule("b.example", Action::Allow)
        .await
        .unwrap();
    control
        .add_button_rule("a.example", Action::Allow)
        .await
        .unwrap();
    control.remove_button_rule("b.example").await.unwrap();

    let saved = settings_file(&dir).unwrap();
    assert_eq!(saved.page_rules, [rule("a.example", Action::Allow)]);
    assert_eq!(saved.page_rules, page_rules(&control));
}

#[tokio::test]
async fn a_change_that_changes_nothing_writes_nothing() {
    use std::os::unix::fs::MetadataExt;

    let dir = StateDir::new();
    let (scheduler, _) = boot(&config_of(&dir, Vec::new())).await;
    let control = scheduler.control();
    control
        .add_button_rule("a.example", Action::Block)
        .await
        .unwrap();
    let file = dir.file(settings::FILE_NAME);
    let identity = |path: &Path| {
        let metadata = fs::metadata(path).unwrap();

        (metadata.ino(), metadata.mtime(), metadata.mtime_nsec())
    };
    let written = identity(&file);
    let before = generation(&scheduler.policy());

    assert_eq!(
        control.add_button_rule("A.example.", Action::Block).await,
        Ok(())
    );
    assert_eq!(
        control.remove_button_rule("other.example").await,
        Err(RuleError::NoSuchRule)
    );

    assert_eq!(identity(&file), written);
    assert_eq!(generation(&scheduler.policy()), before);
}

#[tokio::test]
async fn a_rule_that_cannot_be_saved_is_not_applied() {
    let dir = StateDir::new();
    let mut config = config_of(&dir, Vec::new());
    config.state.dir = dir.file("missing");
    let (scheduler, _) = boot_with(&config, SnapshotStore::disabled()).await;
    let (policy, control) = (scheduler.policy(), scheduler.control());
    let before = generation(&policy);

    let refused = control.add_button_rule("b.example", Action::Block).await;

    assert!(
        matches!(&refused, Err(RuleError::NotSaved(SaveError::Failed(_)))),
        "{refused:?}"
    );
    assert!(!blocked(&policy, "b.example."));
    assert_eq!(generation(&policy), before);
    assert!(page_rules(&control).is_empty());
    assert!(!control.saved().can_save());
    assert!(!dir.file("missing").exists());
}

#[tokio::test]
async fn a_rule_change_while_paused_is_kept_and_applies_on_resume() {
    let dir = StateDir::new();
    let (scheduler, _) = boot(&config_of(&dir, Vec::new())).await;
    let (policy, control) = (scheduler.policy(), scheduler.control());
    policy.pause(Duration::from_secs(60), Instant::now());

    control
        .add_button_rule("b.example", Action::Block)
        .await
        .unwrap();

    assert!(policy.view(Instant::now()).paused);
    assert_eq!(decision(&policy, "b.example."), Verdict::NoMatch);

    policy.resume();

    assert!(blocked(&policy, "b.example."));
}

#[tokio::test]
async fn a_cancelled_change_is_still_applied_once_and_frees_the_lock() {
    let dir = StateDir::new();
    let (scheduler, _) = boot(&config_of(&dir, Vec::new())).await;
    let (policy, control) = (scheduler.policy(), scheduler.control());

    let before = generation(&policy);
    tokio::select! {
        biased;

        _ = control.add_button_rule("first-poll.example", Action::Block) => {}

        () = std::future::ready(()) => {}
    }

    assert!(
        eventually(Duration::from_secs(2), || generation(&policy) == before + 1).await,
        "the change dropped after its first poll was applied"
    );
    assert!(blocked(&policy, "first-poll.example."));

    let before = generation(&policy);
    let _ = tokio::time::timeout(
        Duration::from_millis(5),
        control.add_button_rule("five-ms.example", Action::Block),
    )
    .await;

    assert!(
        eventually(Duration::from_secs(2), || generation(&policy) == before + 1).await,
        "the change dropped after 5 ms was applied"
    );
    tokio::time::sleep(Duration::from_millis(50)).await;
    assert_eq!(generation(&policy), before + 1, "and applied once");

    let rules = page_rules(&control);
    assert_eq!(
        rules,
        [
            rule("first-poll.example", Action::Block),
            rule("five-ms.example", Action::Block)
        ]
    );
    assert_eq!(
        control
            .add_button_rule("after.example", Action::Block)
            .await,
        Ok(())
    );
}

#[tokio::test]
async fn concurrent_changes_are_applied_one_at_a_time() {
    let dir = StateDir::new();
    let (scheduler, _) = boot(&config_of(&dir, Vec::new())).await;
    let (policy, control) = (scheduler.policy(), scheduler.control());
    let before = generation(&policy);

    let changes: Vec<_> = (0..20)
        .map(|index| {
            let control = Arc::clone(&control);

            tokio::spawn(async move {
                control
                    .add_button_rule(&format!("concurrent{index}.example"), Action::Block)
                    .await
            })
        })
        .collect();
    for change in changes {
        assert_eq!(change.await.unwrap(), Ok(()));
    }

    for index in 0..20 {
        assert!(blocked(&policy, &format!("concurrent{index}.example.")));
    }

    assert_eq!(page_rules(&control).len(), 20);
    assert_eq!(generation(&policy), before + 20);
}

fn named_path_list(name: &str, path: PathBuf) -> ListConfig {
    ListConfig {
        name: Some(name.to_string()),
        format: ListFormat::Adblock,
        ..path_list(path)
    }
}

#[tokio::test]
async fn explain_names_the_deciding_list_and_rule_and_ignores_pause() {
    let dir = StateDir::new();
    fs::write(
        dir.file("ads.txt"),
        "||list.example^\n/^track[0-9]+\\.example$/\n||ad*.wild.example^\n0.0.0.0 host.example\n",
    )
    .unwrap();
    fs::write(dir.file("plain.txt"), "||plain.example^\n").unwrap();
    fs::write(dir.file("mine.txt"), "||mine.example^\n").unwrap();
    let mut config = config_of(
        &dir,
        vec![
            named_path_list("Ads list", dir.file("ads.txt")),
            path_list(dir.file("plain.txt")),
        ],
    );
    config.rules = vec![
        "||ads.example^".to_string(),
        "@@||ok.ads.example^".to_string(),
    ]
    .into();
    config.allowlists = vec![named_path_list("Mine", dir.file("mine.txt"))];
    let (scheduler, _) = boot(&config).await;
    let (policy, control) = (scheduler.policy(), scheduler.control());
    control
        .add_button_rule("b.example", Action::Block)
        .await
        .unwrap();
    control
        .add_button_rule("a.example", Action::Allow)
        .await
        .unwrap();
    let plain_path = dir.file("plain.txt").display().to_string();
    let explained = |allowed: bool, list: &str, rule: &str| {
        Some(Explained {
            allowed,
            list: list.to_string(),
            rule: rule.to_string(),
        })
    };

    for (name, list, rule) in [
        ("list.example", "Ads list", "||list.example^"),
        ("track12.example", "Ads list", "/^track[0-9]+\\.example$/"),
        ("adx.wild.example", "Ads list", "||ad*.wild.example^"),
        ("host.example", "Ads list", "0.0.0.0 host.example"),
        ("plain.example", &plain_path, "||plain.example^"),
        ("ads.example", "config rules", "||ads.example^"),
        ("b.example", "your rules", "||b.example^$important"),
    ] {
        assert_eq!(
            control.explain(name).await,
            explained(false, list, rule),
            "{name}"
        );
    }

    for (name, list, rule) in [
        ("ok.ads.example", "config rules", "@@||ok.ads.example^"),
        ("a.example", "your rules", "@@||a.example^"),
        ("mine.example", "Mine", "||mine.example^"),
    ] {
        assert_eq!(
            control.explain(name).await,
            explained(true, list, rule),
            "{name}"
        );
    }

    assert_eq!(control.explain("nothing.example").await, None);

    policy.pause(Duration::from_secs(60), Instant::now());

    assert_eq!(
        control.explain("list.example").await,
        explained(false, "Ads list", "||list.example^")
    );
}

#[tokio::test]
async fn a_list_that_is_off_is_left_out_at_boot() {
    let dir = StateDir::new();
    let file = dir.file("off.txt");
    fs::write(&file, V1).unwrap();
    let config = config_of(
        &dir,
        vec![
            ListConfig {
                name: Some("off".to_string()),
                path: Some(file),
                enabled: false,
                ..ListConfig::default()
            },
            ListConfig {
                name: Some("on".to_string()),
                url: Some("https://lists.example/on.txt".to_string()),
                ..ListConfig::default()
            },
        ],
    );

    let (scheduler, _store) = boot(&config).await;

    let shown: Vec<(String, bool, usize)> = scheduler
        .control()
        .statuses()
        .into_iter()
        .map(|status| (status.name, status.enabled, status.rules))
        .collect();
    assert_eq!(
        shown,
        [("off".to_string(), false, 0), ("on".to_string(), true, 0)]
    );
    assert!(scheduler.list(0).is_none());
    assert!(!blocked(&scheduler.policy(), "ads.example"));
}

const MIB: usize = 1024 * 1024;

fn page_list(url: String) -> PageList {
    PageList {
        role: ListRole::Block,
        name: Some("page".to_string()),
        url,
        refresh_hours: 24,
        enabled: true,
    }
}

/// Boots on `file` with `lists` saved on the page, as a start after they were added.
async fn boot_with_page_lists(file: &Config, lists: Vec<PageList>) -> Scheduler {
    let settings = Settings {
        lists: Some(lists),
        ..Settings::default()
    };
    fs::write(
        file.state.dir.join(settings::FILE_NAME),
        serde_json::to_vec(&settings).unwrap(),
    )
    .unwrap();
    let loaded = settings::with_saved(file.clone());
    assert_eq!(loaded.saved.error(), None);

    Scheduler::boot(
        &loaded.config,
        Arc::new(loaded.saved),
        CompileWorker::spawn().unwrap(),
        Arc::new(SnapshotStore::open(&file.state.dir).unwrap()),
        quick_timing(),
    )
    .await
    .unwrap()
}

/// `count` distinct rules.
fn many_rules(count: usize) -> String {
    (0..count)
        .map(|index| format!("||n{index}.example^\n"))
        .collect()
}

#[tokio::test]
async fn a_page_list_whose_refresh_grows_past_the_budget_keeps_its_last_good_copy() {
    let dir = StateDir::new();
    let server = ListServer::start().await;
    server.serve("/tiny.txt", V1, None);
    let mut file = config_of(&dir, Vec::new());
    let lists = vec![page_list(server.url("/tiny.txt"))];
    let estimate = {
        let mut scheduler = boot_with_page_lists(&file, lists.clone()).await;
        scheduler.refresh(0, &downloader()).await;
        assert!(blocked(&scheduler.policy(), "ads.example."));

        scheduler.control().memory().estimate_bytes
    };
    // Less than a mebibyte of room is left.
    file.limits.memory_mb = estimate / MIB + 1;

    let mut scheduler = boot_with_page_lists(&file, lists).await;
    let control = scheduler.control();
    let tiny = Arc::clone(scheduler.list(0).expect("booted from the snapshot"));
    assert_eq!(control.memory().estimate_bytes, estimate);
    server.serve("/tiny.txt", &many_rules(100_000), None);
    scheduler.refresh(0, &downloader()).await;

    let status = &control.statuses()[0];
    assert_eq!(status.last_error.as_deref(), Some(OVER_THE_MEMORY_BUDGET));
    assert!(Arc::ptr_eq(&tiny, scheduler.list(0).unwrap()));
    assert!(blocked(&scheduler.policy(), "ads.example."));
    assert!(!blocked(&scheduler.policy(), "n5.example."));
    let memory = control.memory();
    assert_eq!(memory.estimate_bytes, estimate);
    assert!(memory.estimate_bytes <= memory.budget_bytes);

    // A copy that grows within the room is put in force.
    server.serve("/tiny.txt", &many_rules(1000), None);
    scheduler.refresh(0, &downloader()).await;

    assert_eq!(control.statuses()[0].last_error, None);
    assert!(blocked(&scheduler.policy(), "n5.example."));
    assert!(control.memory().estimate_bytes <= control.memory().budget_bytes);
}

#[tokio::test]
async fn a_page_list_whose_refresh_is_no_larger_is_accepted_while_the_estimate_is_over_the_budget()
{
    let dir = StateDir::new();
    let server = ListServer::start().await;
    let small = |count: usize| -> String {
        (0..count)
            .map(|index| format!("||a{index}.example^\n"))
            .collect()
    };
    server.serve("/small.txt", &small(20_000), None);
    server.serve("/big.txt", &many_rules(200_000), None);
    let mut file = config_of(&dir, Vec::new());
    let lists = vec![
        page_list(server.url("/small.txt")),
        page_list(server.url("/big.txt")),
    ];
    let (steady, small_charge) = {
        let mut scheduler = boot_with_page_lists(&file, lists.clone()).await;
        scheduler.refresh(0, &downloader()).await;
        scheduler.refresh(1, &downloader()).await;
        let big_charge = scheduler.list(1).unwrap().compile_charge();
        let small_charge = scheduler.list(0).unwrap().compile_charge();

        (
            scheduler.control().memory().estimate_bytes - big_charge,
            small_charge,
        )
    };
    // Room to compile the small list again, but not the big one: the estimate is over.
    file.limits.memory_mb = (steady + small_charge).div_ceil(MIB);

    let mut scheduler = boot_with_page_lists(&file, lists).await;
    let control = scheduler.control();
    let memory = control.memory();
    assert!(memory.estimate_bytes > memory.budget_bytes);
    assert!(blocked(&scheduler.policy(), "a19999.example."));

    server.serve("/small.txt", &small(15_000), None);
    scheduler.refresh(0, &downloader()).await;

    assert_eq!(control.statuses()[0].last_error, None);
    assert!(blocked(&scheduler.policy(), "a14999.example."));
    assert!(!blocked(&scheduler.policy(), "a19999.example."));
    let memory = control.memory();
    assert!(memory.estimate_bytes > memory.budget_bytes);
}

#[tokio::test]
async fn a_reset_counts_only_the_lists_that_stay_against_the_budget() {
    let dir = StateDir::new();
    let server = ListServer::start().await;
    server.serve("/page.txt", &many_rules(200_000), None);
    let other: String = (0..200_000)
        .map(|index| format!("||m{index}.example^\n"))
        .collect();
    server.serve("/file.txt", &other, None);
    let mut file = config_of(&dir, vec![url_list("file", server.url("/file.txt"))]);
    let lists = vec![page_list(server.url("/page.txt"))];
    let estimate = {
        let mut scheduler = boot_with_page_lists(&file, lists.clone()).await;
        scheduler.refresh(0, &downloader()).await;
        assert!(blocked(&scheduler.policy(), "n5.example."));

        scheduler.control().memory().estimate_bytes
    };
    // Room for the file's list while the page's is still held, not for both to stay.
    file.limits.memory_mb = estimate / MIB + 1;
    let scheduler = boot_with_page_lists(&file, lists).await;
    let control = scheduler.control();
    let policy = scheduler.policy();
    tokio::spawn(scheduler.run(downloader(), std::future::pending()));

    control.change_lists(ListEdit::Reset).await.unwrap();

    assert!(blocked(&policy, "m5.example."));
    assert!(!blocked(&policy, "n5.example."));
    let memory = control.memory();
    assert!(memory.estimate_bytes <= memory.budget_bytes);
}

#[tokio::test]
async fn a_list_of_the_config_file_keeps_its_caps_only_whatever_the_budget() {
    let dir = StateDir::new();
    let server = ListServer::start().await;
    server.serve("/file.txt", &many_rules(100_000), None);
    let mut config = config_of(&dir, vec![url_list("file", server.url("/file.txt"))]);
    config.limits.memory_mb = 1;
    let (mut scheduler, _store) = boot(&config).await;

    scheduler.refresh(0, &downloader()).await;

    let control = scheduler.control();
    assert_eq!(control.statuses()[0].last_error, None);
    assert!(blocked(&scheduler.policy(), "n5.example."));
    let memory = control.memory();
    assert!(memory.estimate_bytes > memory.budget_bytes);
    assert!(!control.statuses()[0].from_page);
}

/// A scheduler that refreshes nothing by itself for a day, running in its own task.
async fn running(config: &Config) -> (Arc<ListControl>, Arc<Policy>) {
    let loaded = settings::with_saved(config.clone());
    let scheduler = Scheduler::boot(
        &loaded.config,
        Arc::new(loaded.saved),
        CompileWorker::spawn().unwrap(),
        Arc::new(SnapshotStore::open(&config.state.dir).unwrap()),
        Timing {
            hour: Duration::from_secs(3600),
            retries: [Duration::from_secs(3600); 4],
            first_check: Duration::from_secs(3600 * 1000),
        },
    )
    .await
    .unwrap();
    let control = scheduler.control();
    let policy = scheduler.policy();
    tokio::spawn(scheduler.run(downloader(), std::future::pending()));

    (control, policy)
}

fn add(name: &str, url: String) -> ListEdit {
    ListEdit::Add {
        role: ListRole::Block,
        name: Some(name.to_string()),
        url,
        refresh_hours: 12,
    }
}

/// How the add in flight ends.
async fn added(control: &ListControl) -> Result<(), ListError> {
    let deadline = Instant::now() + Duration::from_secs(10);
    loop {
        if let Some(outcome) = control.pending_list().and_then(|list| list.outcome) {
            return outcome;
        }

        assert!(Instant::now() < deadline, "the add never ended");
        tokio::time::sleep(Duration::from_millis(10)).await;
    }
}

fn shown(control: &ListControl) -> Vec<(String, bool, bool)> {
    control
        .statuses()
        .into_iter()
        .map(|status| (status.name, status.enabled, status.from_page))
        .collect()
}

#[tokio::test]
async fn a_list_added_from_the_page_is_admitted_saved_and_in_force_with_the_file_lists_copied() {
    let dir = StateDir::new();
    let server = ListServer::start().await;
    server.serve("/file.txt", "||file.example^\n", None);
    server.serve("/added.txt", V1, None);
    let config = config_of(&dir, vec![url_list("file", server.url("/file.txt"))]);
    let (control, policy) = running(&config).await;

    control
        .add_list(add("Added", server.url("/added.txt")))
        .await
        .unwrap();

    assert_eq!(added(&control).await, Ok(()));
    assert!(blocked(&policy, "ads.example."));
    assert_eq!(
        shown(&control),
        [
            ("file".to_string(), true, true),
            ("Added".to_string(), true, true)
        ]
    );
    let saved = settings_file(&dir).unwrap().lists.unwrap();
    assert_eq!(
        saved
            .iter()
            .map(|list| (list.name.as_deref(), list.refresh_hours))
            .collect::<Vec<_>>(),
        [(Some("file"), 24), (Some("Added"), 12)]
    );
    let memory = control.memory();
    assert!(memory.estimate_bytes <= memory.budget_bytes);
    assert_eq!(server.requested("/added.txt"), 1);
}

#[tokio::test]
async fn a_list_added_from_the_page_that_cannot_be_saved_is_refused_and_nothing_is_in_force() {
    let dir = StateDir::new();
    let server = ListServer::start().await;
    server.serve("/added.txt", V1, None);
    let mut config = config_of(&dir, Vec::new());
    config.state.dir = dir.file("missing");
    let (control, policy) = running(&config).await;
    let estimate = control.memory().estimate_bytes;
    let generation_before = generation(&policy);

    control
        .add_list(add("Added", server.url("/added.txt")))
        .await
        .unwrap();
    let refused = added(&control).await;

    assert!(
        matches!(&refused, Err(ListError::NotSaved(SaveError::Failed(_)))),
        "{refused:?}"
    );
    assert_eq!(
        server.requested("/added.txt"),
        1,
        "the list was admitted first"
    );
    assert!(!blocked(&policy, "ads.example."));
    assert_eq!(generation(&policy), generation_before);
    assert!(control.statuses().is_empty());
    assert_eq!(control.memory().estimate_bytes, estimate);
    assert!(!dir.file("missing").exists());
    assert!(every_file(dir.path()).is_empty());
}

#[tokio::test]
async fn an_add_over_the_budget_or_that_fails_is_refused_and_nothing_is_written() {
    let dir = StateDir::new();
    let server = ListServer::start().await;
    server.serve("/big.txt", &many_rules(200_000), None);
    server.fail("/missing.txt", 404);
    let mut config = config_of(&dir, Vec::new());
    let estimate = running(&config).await.0.memory().estimate_bytes;
    config.limits.memory_mb = estimate / MIB + 2;
    let (control, policy) = running(&config).await;

    control
        .add_list(add("Big", server.url("/big.txt")))
        .await
        .unwrap();
    let refused = added(&control).await;

    let Err(ListError::OverBudget {
        name, needs, left, ..
    }) = refused
    else {
        panic!("{refused:?}");
    };
    assert_eq!(name, "Big");
    assert_eq!(needs, None, "the compile stopped at the room left");
    assert!(left <= 2 * MIB);
    assert!(!blocked(&policy, "n5.example."));

    control
        .add_list(add("Missing", server.url("/missing.txt")))
        .await
        .unwrap();
    let failed = added(&control).await;

    assert!(
        matches!(&failed, Err(ListError::Failed { reason, .. }) if reason.contains("404")),
        "{failed:?}"
    );
    assert!(control.statuses().is_empty());
    assert!(
        every_file(dir.path()).is_empty(),
        "{:?}",
        every_file(dir.path())
    );
}

#[tokio::test]
async fn a_list_whose_copy_passes_the_budget_after_its_compile_is_refused_with_what_it_needs() {
    let dir = StateDir::new();
    let server = ListServer::start().await;
    // The compile is charged for the slow rules it holds, and the copy keeps them all.
    let slow: String = (0..2000)
        .map(|index| format!("||a{index}*.example^\n"))
        .collect();
    server.serve("/slow.txt", &slow, None);
    let mut config = config_of(&dir, Vec::new());
    let (probe, _) = running(&config).await;
    let estimate = probe.memory().estimate_bytes;
    config.limits.memory_mb = estimate / MIB + 1;
    let (control, _policy) = running(&config).await;

    control
        .add_list(add("Slow", server.url("/slow.txt")))
        .await
        .unwrap();
    let refused = added(&control).await;

    assert!(
        matches!(refused, Err(ListError::OverBudget { .. })),
        "{refused:?}"
    );
    assert!(settings_file(&dir).is_none());
}

#[tokio::test]
async fn one_add_at_a_time_and_a_bad_add_is_refused_before_it_starts() {
    let dir = StateDir::new();
    let server = ListServer::start().await;
    server.serve("/slow.txt", V1, None);
    server.set_delay(Duration::from_millis(500));
    let config = config_of(&dir, Vec::new());
    let (control, _policy) = running(&config).await;

    control
        .add_list(add("Slow", server.url("/slow.txt")))
        .await
        .unwrap();
    let second = control
        .add_list(add("Other", server.url("/other.txt")))
        .await;

    assert_eq!(second, Err(ListError::AddInFlight));
    assert_eq!(added(&control).await, Ok(()));
    assert_eq!(
        control
            .add_list(add("Again", server.url("/slow.txt")))
            .await,
        Err(ListError::Invalid("that list is added already".to_string()))
    );
    let bad = control
        .add_list(ListEdit::Add {
            role: ListRole::Block,
            name: None,
            url: "ftp://lists.example/a.txt".to_string(),
            refresh_hours: 24,
        })
        .await;
    assert!(
        matches!(&bad, Err(ListError::Invalid(reason)) if reason.contains("http:// or https://")),
        "{bad:?}"
    );
    assert_eq!(
        control.pending_list().unwrap().outcome,
        Some(Ok(())),
        "a refused request leaves the last outcome"
    );
}

#[tokio::test]
async fn page_lists_are_renamed_rescheduled_turned_off_and_on_removed_and_reset() {
    let dir = StateDir::new();
    let server = ListServer::start().await;
    server.serve("/file.txt", "||file.example^\n", None);
    server.serve("/page.txt", V1, None);
    let local = dir.file("mine.txt");
    fs::write(&local, "||mine.example^\n").unwrap();
    let config = config_of(
        &dir,
        vec![
            url_list("file", server.url("/file.txt")),
            named_path_list("Mine", local.clone()),
        ],
    );
    let (control, policy) = running(&config).await;
    control
        .add_list(add("Page", server.url("/page.txt")))
        .await
        .unwrap();
    assert_eq!(added(&control).await, Ok(()));
    let source = server.url("/page.txt");
    let edit =
        |name: Option<&str>, refresh_hours: Option<u32>, enabled: Option<bool>| ListEdit::Edit {
            role: ListRole::Block,
            source: source.clone(),
            name: name.map(str::to_string),
            refresh_hours,
            enabled,
        };

    control
        .change_lists(edit(Some("Renamed"), Some(6), None))
        .await
        .unwrap();
    let status = control.statuses()[2].clone();
    assert_eq!((status.name.as_str(), status.refresh_hours), ("Renamed", 6));
    assert_eq!(server.requested("/page.txt"), 1, "kept, not downloaded");

    control
        .change_lists(edit(None, None, Some(false)))
        .await
        .unwrap();
    assert!(!blocked(&policy, "ads.example."));
    assert_eq!(control.statuses()[2].rules, 0);
    assert!(!control.statuses()[2].enabled);

    control
        .change_lists(edit(None, None, Some(true)))
        .await
        .unwrap();
    assert!(blocked(&policy, "ads.example."));
    assert_eq!(server.requested("/page.txt"), 2, "downloaded again");

    let path = ListEdit::Edit {
        role: ListRole::Block,
        source: local.display().to_string(),
        name: None,
        refresh_hours: Some(2),
        enabled: None,
    };
    assert_eq!(
        control.change_lists(path).await,
        Err(ListError::ConfigFileOnly)
    );
    assert_eq!(
        control
            .change_lists(ListEdit::Remove {
                role: ListRole::Allow,
                source: source.clone(),
            })
            .await,
        Err(ListError::NoSuchList)
    );

    control
        .change_lists(ListEdit::Remove {
            role: ListRole::Block,
            source: source.clone(),
        })
        .await
        .unwrap();
    assert!(!blocked(&policy, "ads.example."));
    assert_eq!(
        shown(&control),
        [
            ("Mine".to_string(), true, false),
            ("file".to_string(), true, true)
        ]
    );

    control.change_lists(ListEdit::Reset).await.unwrap();
    assert_eq!(settings_file(&dir).unwrap().lists, None);
    assert_eq!(
        shown(&control),
        [
            ("file".to_string(), true, false),
            ("Mine".to_string(), true, false)
        ],
        "in the config file's order"
    );
    assert!(blocked(&policy, "mine.example."));
    let written = fs::read(dir.file(settings::FILE_NAME)).unwrap();
    control.change_lists(ListEdit::Reset).await.unwrap();
    assert_eq!(fs::read(dir.file(settings::FILE_NAME)).unwrap(), written);
}

#[tokio::test]
async fn an_added_list_boots_from_its_snapshot_after_a_restart() {
    let dir = StateDir::new();
    let server = ListServer::start().await;
    server.serve("/page.txt", V1, None);
    let config = config_of(&dir, Vec::new());
    {
        let (control, _policy) = running(&config).await;
        control
            .add_list(add("Page", server.url("/page.txt")))
            .await
            .unwrap();
        assert_eq!(added(&control).await, Ok(()));
        assert_eq!(dir.snapshot_files().len(), 1);
    }

    server.stop().await;
    let loaded = settings::with_saved(config.clone());
    let (scheduler, store) =
        boot_with(&loaded.config, SnapshotStore::open(dir.path()).unwrap()).await;

    assert!(blocked(&scheduler.policy(), "ads.example."));
    assert_eq!(scheduler.list(0).unwrap().rule_count(), 1);
    assert_eq!(store.bytes_written(), 0);
}

#[tokio::test]
async fn a_refresh_of_a_page_list_with_new_content_never_touches_the_settings_file() {
    let dir = StateDir::new();
    let server = ListServer::start().await;
    server.serve("/page.txt", V1, None);
    let config = config_of(&dir, Vec::new());
    let (control, policy) = running(&config).await;
    control
        .add_list(add("Page", server.url("/page.txt")))
        .await
        .unwrap();
    assert_eq!(added(&control).await, Ok(()));
    let path = dir.file(settings::FILE_NAME);
    let written = fs::read(&path).unwrap();
    let modified = fs::metadata(&path).unwrap().modified().unwrap();

    server.serve("/page.txt", V2, None);
    control.refresh_all();
    assert!(
        eventually(Duration::from_secs(5), || blocked(
            &policy,
            "tracker.example."
        ))
        .await
    );

    assert_eq!(fs::read(&path).unwrap(), written);
    assert_eq!(fs::metadata(&path).unwrap().modified().unwrap(), modified);
}
