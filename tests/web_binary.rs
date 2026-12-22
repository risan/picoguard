//! The built binary and the status page: served only when `web.enabled` is true.

mod common;

use std::io::{Read, Write};
use std::net::{TcpListener, TcpStream};
use std::path::{Path, PathBuf};

use common::process::{Running, start};
use picoguard::password::PasswordHash;

struct Stopped(Running);

impl Drop for Stopped {
    fn drop(&mut self) {
        let _ = self.0.child.kill();
        let _ = self.0.child.wait();
    }
}

fn free_tcp_port() -> u16 {
    TcpListener::bind("127.0.0.1:0")
        .unwrap()
        .local_addr()
        .unwrap()
        .port()
}

fn config(dns_port: u16, web_port: u16, enabled: bool) -> String {
    config_in(dns_port, web_port, enabled, &std::env::temp_dir())
}

fn config_in(dns_port: u16, web_port: u16, enabled: bool, state_dir: &std::path::Path) -> String {
    format!(
        "lists = []\n\
         [server]\nbind = [\"127.0.0.1\"]\nport = {dns_port}\n\
         [upstream]\nservers = [\"udp://127.0.0.1:9\"]\n\
         [update]\ncheck = false\n\
         [web]\nenabled = {enabled}\nbind = [\"127.0.0.1\"]\nport = {web_port}\n\
         [state]\ndir = {state_dir:?}\n"
    )
}

fn fetch(port: u16, path: &str) -> Option<String> {
    let mut stream = TcpStream::connect(("127.0.0.1", port)).ok()?;
    write!(
        stream,
        "GET {path} HTTP/1.1\r\nHost: 127.0.0.1:{port}\r\n\r\n"
    )
    .ok()?;
    let mut reply = String::new();
    stream.read_to_string(&mut reply).ok()?;

    Some(reply)
}

#[test]
fn the_status_page_is_served_when_it_is_enabled() {
    let web_port = free_tcp_port();
    let server = Stopped(start("web-enabled.toml", |port| {
        config(port, web_port, true)
    }));

    let page = fetch(web_port, "/").expect("the page is served");
    let status = fetch(web_port, "/api/status").expect("the status is served");

    assert!(page.starts_with("HTTP/1.1 200"), "{page}");
    assert!(page.contains("<title>picoguard</title>"));
    assert!(status.starts_with("HTTP/1.1 200"), "{status}");
    assert!(status.contains("\"counters\""));
    drop(server);
}

#[test]
fn a_busy_port_of_the_status_page_does_not_stop_dns() {
    let taken = TcpListener::bind("127.0.0.1:0").unwrap();
    let web_port = taken.local_addr().unwrap().port();

    // It returns only once the server answers DNS.
    let mut server = start("web-busy.toml", |port| config(port, web_port, true));

    assert!(server.child.try_wait().unwrap().is_none());
    server.child.kill().unwrap();
    let stderr = server.child.wait_with_output().unwrap().stderr;
    let stderr = String::from_utf8_lossy(&stderr);
    assert!(
        stderr.contains(&format!("cannot listen on 127.0.0.1:{web_port}")),
        "{stderr}"
    );
}

#[test]
fn no_port_is_opened_when_the_status_page_is_disabled() {
    let web_port = free_tcp_port();
    let server = Stopped(start("web-disabled.toml", |port| {
        config(port, web_port, false)
    }));

    assert!(TcpStream::connect(("127.0.0.1", web_port)).is_err());
    drop(server);
}

#[test]
fn a_start_with_the_page_off_removes_update_leftovers() {
    let state = common::release::scratch("web-binary-leftovers");
    let update = state.join("update");
    std::fs::create_dir(&update).unwrap();
    std::fs::write(update.join("picoguard.part"), b"half a download").unwrap();
    let files = common::release::Files::good("9.9.9", b"binary");
    std::fs::write(update.join("request"), &files.request).unwrap();
    std::fs::OpenOptions::new()
        .write(true)
        .open(update.join("request"))
        .unwrap()
        .set_modified(std::time::SystemTime::now() - std::time::Duration::from_secs(3600))
        .unwrap();
    let web_port = free_tcp_port();

    let server = Stopped(start("web-leftovers.toml", |port| {
        config_in(port, web_port, false, &state)
    }));

    let deadline = std::time::Instant::now() + std::time::Duration::from_secs(5);
    while std::fs::read_dir(&update).unwrap().count() > 0 {
        assert!(std::time::Instant::now() < deadline, "the leftovers stay");
        std::thread::sleep(std::time::Duration::from_millis(20));
    }

    assert!(update.is_dir());
    drop(server);
}

fn exchange(port: u16, request: &str) -> Option<String> {
    let mut stream = TcpStream::connect(("127.0.0.1", port)).ok()?;
    stream.write_all(request.as_bytes()).ok()?;
    let mut reply = String::new();
    stream.read_to_string(&mut reply).ok()?;

    Some(reply)
}

fn status_with_cookie(port: u16, token: &str) -> Option<String> {
    exchange(
        port,
        &format!(
            "GET /api/status HTTP/1.1\r\nHost: 127.0.0.1:{port}\r\n\
             Cookie: picoguard_session={token}\r\n\r\n"
        ),
    )
}

/// Every file under `dir` with its size, sorted.
fn listing(dir: &Path) -> Vec<(PathBuf, u64)> {
    let mut files = Vec::new();
    for entry in std::fs::read_dir(dir).unwrap() {
        let entry = entry.unwrap();
        let metadata = entry.metadata().unwrap();
        if metadata.is_dir() {
            files.extend(listing(&entry.path()));
        } else {
            files.push((entry.path(), metadata.len()));
        }
    }
    files.sort();

    files
}

fn hashed_config(dns_port: u16, web_port: u16, state_dir: &Path, hash: &PasswordHash) -> String {
    config_in(dns_port, web_port, true, state_dir).replace(
        "[web]\n",
        &format!("[web]\nuser = \"admin\"\npassword_hash = \"{hash}\"\n"),
    )
}

#[test]
fn a_session_survives_a_restart_of_the_binary_without_writing_to_disk() {
    let state = common::release::scratch("web-binary-session");
    let web_port = free_tcp_port();
    let hash = PasswordHash::new(b"s3cret", 1000).unwrap();

    let server = Stopped(start("web-session.toml", |port| {
        hashed_config(port, web_port, &state, &hash)
    }));
    let before = listing(&state);
    let body = "{\"user\": \"admin\", \"password\": \"s3cret\"}";
    let reply = exchange(
        web_port,
        &format!(
            "POST /api/login HTTP/1.1\r\nHost: 127.0.0.1:{web_port}\r\n\
             Content-Type: application/json\r\nContent-Length: {}\r\n\r\n{body}",
            body.len()
        ),
    )
    .expect("the login is answered");
    assert!(reply.starts_with("HTTP/1.1 200"), "{reply}");
    let token = reply
        .lines()
        .find_map(|line| line.strip_prefix("set-cookie: picoguard_session="))
        .and_then(|cookie| cookie.split(';').next())
        .expect("a session cookie")
        .to_string();
    drop(server);

    let server = Stopped(start("web-session.toml", |port| {
        hashed_config(port, web_port, &state, &hash)
    }));
    let status = status_with_cookie(web_port, &token).expect("the status is served");
    assert!(status.starts_with("HTTP/1.1 200"), "{status}");
    assert_eq!(listing(&state), before);
    drop(server);

    let new_hash = PasswordHash::new(b"s3cret", 1000).unwrap();
    let server = Stopped(start("web-session.toml", |port| {
        hashed_config(port, web_port, &state, &new_hash)
    }));
    let refused = status_with_cookie(web_port, &token).expect("an answer");
    assert!(refused.starts_with("HTTP/1.1 401"), "{refused}");
    drop(server);
}

/// `admin` and `s3cret`.
const ADMIN: &str = "YWRtaW46czNjcmV0";

fn admin_config(dns_port: u16, web_port: u16, state_dir: &Path) -> String {
    config_in(dns_port, web_port, true, state_dir).replace(
        "[web]\n",
        "[web]\nuser = \"admin\"\npassword = \"s3cret\"\n",
    )
}

fn as_admin(port: u16, method: &str, path: &str, body: &str) -> String {
    exchange(
        port,
        &format!(
            "{method} {path} HTTP/1.1\r\nHost: 127.0.0.1:{port}\r\nAuthorization: Basic {ADMIN}\r\n\
             Content-Type: application/json\r\nContent-Length: {}\r\n\r\n{body}",
            body.len()
        ),
    )
    .expect("an answer")
}

fn modified(path: &Path) -> std::time::SystemTime {
    std::fs::metadata(path).unwrap().modified().unwrap()
}

#[test]
fn saved_rules_are_in_force_after_a_restart_and_a_start_writes_nothing() {
    let state = common::release::scratch("web-binary-saved-rules");
    let web_port = free_tcp_port();

    let server = Stopped(start("web-saved-rules.toml", |port| {
        admin_config(port, web_port, &state)
    }));
    let added = as_admin(
        web_port,
        "POST",
        "/api/rules",
        "{\"name\": \"saved.example\", \"action\": \"block\"}",
    );
    assert!(added.starts_with("HTTP/1.1 200"), "{added}");
    drop(server);
    let file = state.join("settings.json");
    let files = listing(&state);
    let written = modified(&file);

    let server = Stopped(start("web-saved-rules.toml", |port| {
        admin_config(port, web_port, &state)
    }));
    let rules = as_admin(web_port, "GET", "/api/rules", "");
    let explained = as_admin(web_port, "GET", "/api/explain?name=a.saved.example", "");
    let settings = as_admin(web_port, "GET", "/api/settings", "");

    assert!(
        rules.contains("{\"name\":\"saved.example\",\"action\":\"block\"}"),
        "{rules}"
    );
    assert!(
        explained.contains("\"decision\":\"blocked\"") && explained.contains("\"your rules\""),
        "{explained}"
    );
    assert!(settings.contains("\"error\":null"), "{settings}");
    assert!(!settings.contains("s3cret"), "{settings}");
    assert_eq!(listing(&state), files);
    assert_eq!(modified(&file), written);
    drop(server);
}
