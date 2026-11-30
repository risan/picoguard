use std::io::{BufRead, IsTerminal, Write};
use std::net::{IpAddr, SocketAddr};
use std::path::{Path, PathBuf};
use std::process::ExitCode;
use std::sync::{Arc, OnceLock};
use std::time::Duration;

use picoguard::dns_check;
use picoguard::filter::compile::CompileWorker;
use picoguard::filter::snapshot::SnapshotStore;
use picoguard::lists::{Downloader, Names};
use picoguard::password::{DEFAULT_ITERATIONS, PasswordHash};
use picoguard::pipeline::Pipeline;
use picoguard::release::{self, Refusal, VerifySetup};
use picoguard::scheduler::{Scheduler, Timing};
use picoguard::server::{self, Listeners};
use picoguard::settings::{self, Loaded};
use picoguard::stage::{
    INSTALLER_DIR, MAX_BINARY_BYTES, RELEASE_DOWNLOAD_URL, StageSetup, StageTiming, Stager,
};
use picoguard::stats_store::{SAVE_INTERVAL, StatsSaver};
use picoguard::update::{self, Build, CheckTiming, Updates};
use picoguard::upstream::tls::Tls;
use picoguard::web::{self, Web, WebListeners};
use tokio::signal::unix::{Signal, SignalKind, signal};
use tokio::sync::oneshot;
use tokio::time::Instant;

const DEFAULT_CONFIG_PATH: &str = "/etc/picoguard/picoguard.toml";
/// After SIGTERM or SIGINT: how long the refresh in progress, the snapshot writer and the
/// statistics save may take to finish before the process exits anyway.
const SHUTDOWN_WAIT: Duration = Duration::from_secs(10);
/// The end of `SHUTDOWN_WAIT` kept for the statistics, so a stalled download cannot take the
/// whole allowance and leave them unsaved.
const STATS_SAVE_RESERVE: Duration = Duration::from_secs(2);

const USAGE: &str = "\
Usage: picoguard [OPTIONS]
       picoguard verify-update STAGED_DIR INTO_DIR
       picoguard dns-check ADDRESS PORT

Options:
  -c, --config FILE  Config file (default: /etc/picoguard/picoguard.toml)
      --check        Load and validate the config, print OK or the error, then exit
      --version      Print the version
      --hash-password  Read a password from standard input; print a password_hash line for [web]
  -h, --help         Print this help

verify-update copies a staged update into the new directory INTO_DIR and checks it. It is
run by the installer: exit 0 means every check passed, 1 that one failed.

dns-check asks ADDRESS:PORT for example.com and waits 2 seconds. Exit 0 means it answered
NOERROR or NXDOMAIN, 1 that it did not.";

#[derive(Debug, PartialEq)]
enum Command {
    Run { config_path: PathBuf },
    Check { config_path: PathBuf },
    Version,
    Help,
    HashPassword,
    VerifyUpdate { staged: PathBuf, into: PathBuf },
    DnsCheck { target: SocketAddr },
}

fn parse_args(args: impl IntoIterator<Item = String>) -> Result<Command, String> {
    let mut args = args.into_iter().peekable();

    if args.peek().map(String::as_str) == Some("verify-update") {
        args.next();

        return match (args.next(), args.next(), args.next()) {
            (Some(staged), Some(into), None) => Ok(Command::VerifyUpdate {
                staged: PathBuf::from(staged),
                into: PathBuf::from(into),
            }),

            _ => Err("verify-update needs STAGED_DIR and INTO_DIR".to_string()),
        };
    }

    if args.peek().map(String::as_str) == Some("dns-check") {
        args.next();

        return match (args.next(), args.next(), args.next()) {
            (Some(address), Some(port), None) => parse_target(&address, &port),

            _ => Err("dns-check needs an ADDRESS and a PORT".to_string()),
        };
    }

    let mut config_path = PathBuf::from(DEFAULT_CONFIG_PATH);
    let mut check = false;
    let mut hash_password = false;
    // So a password typed after the flag is never taken for something else.
    const HASH_PASSWORD_ALONE: &str = "--hash-password takes no value and only -c FILE beside it";

    while let Some(arg) = args.next() {
        match arg.as_str() {
            "-c" | "--config" => {
                let value = args
                    .next()
                    .ok_or_else(|| format!("{arg} needs a file argument"))?;
                config_path = PathBuf::from(value);
            }

            "--check" => {
                check = true;
            }

            "--hash-password" => {
                hash_password = true;
            }

            // Either order of the two flags is the same mistake.
            "--version" | "-h" | "--help"
                if hash_password || args.any(|rest| rest == "--hash-password") =>
            {
                return Err(HASH_PASSWORD_ALONE.to_string());
            }

            "--version" => {
                return Ok(Command::Version);
            }

            "-h" | "--help" => {
                return Ok(Command::Help);
            }

            _ if hash_password => {
                return Err(HASH_PASSWORD_ALONE.to_string());
            }

            _ => {
                return Err(format!("unknown argument {arg}"));
            }
        }
    }

    if hash_password && check {
        return Err(HASH_PASSWORD_ALONE.to_string());
    }

    if hash_password {
        return Ok(Command::HashPassword);
    }

    if check {
        return Ok(Command::Check { config_path });
    }

    Ok(Command::Run { config_path })
}

fn parse_target(address: &str, port: &str) -> Result<Command, String> {
    let address: IpAddr = address
        .parse()
        .map_err(|_| format!("dns-check: {address} is not an IP address"))?;
    let port: u16 = port
        .parse()
        .ok()
        .filter(|port| *port != 0)
        .ok_or_else(|| format!("dns-check: {port} is not a port from 1 to 65535"))?;

    Ok(Command::DnsCheck {
        target: SocketAddr::new(address, port),
    })
}

fn main() -> ExitCode {
    match parse_args(std::env::args().skip(1)) {
        Ok(Command::Run { config_path }) => run(&config_path),

        Ok(Command::Check { config_path }) => check(&config_path),

        Ok(Command::Version) => {
            println!("picoguard {}", env!("CARGO_PKG_VERSION"));

            ExitCode::SUCCESS
        }

        Ok(Command::Help) => {
            println!("{USAGE}");

            ExitCode::SUCCESS
        }

        Ok(Command::HashPassword) => hash_password(),

        Ok(Command::VerifyUpdate { staged, into }) => verify(&staged, &into),

        Ok(Command::DnsCheck { target }) => match dns_check::ask(target, dns_check::WAIT) {
            Ok(()) => ExitCode::SUCCESS,

            Err(message) => {
                eprintln!("{message}");

                ExitCode::FAILURE
            }
        },

        Err(message) => {
            eprintln!("picoguard: {message}\n\n{USAGE}");

            ExitCode::from(2)
        }
    }
}

/// Only a release build for one of the three release targets can verify: a source or Docker
/// build is not what the release signs, whatever its target.
fn verify_setup(build: Build) -> VerifySetup {
    VerifySetup {
        key: release::RELEASE_KEY,
        target: if build == Build::Release {
            release::target()
        } else {
            None
        },
        running: env!("CARGO_PKG_VERSION"),
    }
}

fn verify(staged: &Path, into: &Path) -> ExitCode {
    match release::verify_update(staged, into, &verify_setup(Build::current())) {
        Ok(request) => {
            print!("{}", request.format());

            ExitCode::SUCCESS
        }

        Err(Refusal { reason, request }) => {
            if let Some(request) = request {
                print!("{}", request.format());
            }

            eprintln!("{reason}");

            ExitCode::FAILURE
        }
    }
}

/// The first line of `input`, without its `\n` or `\r\n`.
fn read_password(input: &mut impl BufRead) -> Result<Vec<u8>, String> {
    let mut line = Vec::new();
    input
        .read_until(b'\n', &mut line)
        .map_err(|error| format!("cannot read the password: {error}"))?;

    if line.ends_with(b"\n") {
        line.pop();
        if line.ends_with(b"\r") {
            line.pop();
        }
    }

    if line.is_empty() {
        return Err("the password must not be empty".to_string());
    }

    Ok(line)
}

fn hash_password() -> ExitCode {
    let stdin = std::io::stdin();
    let echo_off = stdin.is_terminal().then(EchoOff::start).flatten();
    let password = read_password(&mut stdin.lock());
    drop(echo_off);

    let hash = password.and_then(|password| PasswordHash::new(&password, DEFAULT_ITERATIONS));

    match hash {
        Ok(hash) => {
            println!("password_hash = \"{hash}\"");

            ExitCode::SUCCESS
        }

        Err(message) => {
            eprintln!("{message}");

            ExitCode::FAILURE
        }
    }
}

/// The terminal settings to put back, also from a signal handler.
static SAVED_TERMINAL: OnceLock<libc::termios> = OnceLock::new();

/// Prompts on a terminal and stops it echoing what is typed until dropped. `None` when the
/// terminal settings cannot be read or changed; the password is then read with echo.
struct EchoOff;

#[allow(unsafe_code)]
impl EchoOff {
    fn start() -> Option<EchoOff> {
        eprint!("Password: ");
        let _ = std::io::stderr().flush();

        // SAFETY: termios is plain C data for which all-zero bytes are a valid value.
        let mut settings: libc::termios = unsafe { std::mem::zeroed() };
        // SAFETY: `settings` is a valid, exclusively borrowed termios for the whole call.
        if unsafe { libc::tcgetattr(libc::STDIN_FILENO, &mut settings) } != 0 {
            return None;
        }

        let saved = *SAVED_TERMINAL.get_or_init(|| settings);
        // The handler only calls tcsetattr and _exit, both async-signal-safe, so Ctrl-C at
        // the prompt never leaves the terminal without echo.
        let handler = restore_terminal_and_exit as extern "C" fn(libc::c_int);
        // SAFETY: `handler` is an `extern "C"` function that takes the signal number, which
        // is what `signal` expects, and SAVED_TERMINAL is already set for it to read.
        unsafe {
            libc::signal(libc::SIGINT, handler as libc::sighandler_t);
            libc::signal(libc::SIGTERM, handler as libc::sighandler_t);
        }

        let mut silent = saved;
        silent.c_lflag &= !libc::ECHO;
        // SAFETY: `silent` is a valid termios that outlives the call.
        if unsafe { libc::tcsetattr(libc::STDIN_FILENO, libc::TCSANOW, &silent) } != 0 {
            return None;
        }

        Some(EchoOff)
    }
}

#[allow(unsafe_code)]
impl Drop for EchoOff {
    fn drop(&mut self) {
        if let Some(saved) = SAVED_TERMINAL.get() {
            // SAFETY: `saved` is a valid termios that outlives the call.
            unsafe { libc::tcsetattr(libc::STDIN_FILENO, libc::TCSANOW, saved) };
        }

        // The Enter that ended the line was not echoed.
        eprintln!();
    }
}

#[allow(unsafe_code)]
extern "C" fn restore_terminal_and_exit(_signal: libc::c_int) {
    if let Some(saved) = SAVED_TERMINAL.get() {
        // SAFETY: tcsetattr is async-signal-safe and `saved` is a valid termios.
        unsafe { libc::tcsetattr(libc::STDIN_FILENO, libc::TCSANOW, saved) };
    }

    // SAFETY: _exit is async-signal-safe and does not return.
    unsafe { libc::_exit(130) };
}

/// A saved-settings file that cannot be used is a warning: picoguard would still start.
fn check(config_path: &Path) -> ExitCode {
    match settings::load(config_path) {
        Ok(loaded) => {
            if let Some(reason) = loaded.saved.error() {
                eprintln!(
                    "warning: saved settings in {} will be ignored: {reason}",
                    loaded.saved.path().display()
                );
            }

            println!("OK");

            ExitCode::SUCCESS
        }

        Err(error) => {
            eprintln!("{error}");

            ExitCode::FAILURE
        }
    }
}

fn run(config_path: &Path) -> ExitCode {
    let loaded = match settings::load(config_path) {
        Ok(loaded) => loaded,

        Err(error) => {
            eprintln!("{error}");

            return ExitCode::FAILURE;
        }
    };

    picoguard::log::init(loaded.config.log.level);
    log::info!(
        "picoguard {} loaded {}",
        env!("CARGO_PKG_VERSION"),
        config_path.display()
    );

    if let Some(reason) = loaded.saved.error() {
        log::warn!(
            "saved settings in {} are not used: {reason}",
            loaded.saved.path().display()
        );
    }

    if let Err(message) = serve(loaded) {
        log::error!("{message}");

        return ExitCode::FAILURE;
    }

    ExitCode::SUCCESS
}

fn serve(loaded: Loaded) -> Result<(), String> {
    let Loaded { config, saved } = loaded;
    let saved = Arc::new(saved);

    let runtime = tokio::runtime::Builder::new_current_thread()
        .enable_all()
        .build()
        .map_err(|error| format!("cannot start the runtime: {error}"))?;

    run_to_shutdown(runtime, async {
        let worker = CompileWorker::spawn()
            .map_err(|error| format!("cannot start the compile worker: {error}"))?;
        let store = if config.state.persist_lists {
            SnapshotStore::open(&config.state.dir)
                .map_err(|error| format!("cannot start the snapshot writer: {error}"))?
        } else {
            SnapshotStore::disabled()
        };
        let store = Arc::new(store);
        let scheduler = Scheduler::boot(
            &config,
            saved,
            worker,
            Arc::clone(&store),
            Timing::default(),
        )
        .await?;
        let pipeline = Pipeline::new(&config, scheduler.policy())?;
        let stats_saver = Arc::new(if config.stats.persist {
            StatsSaver::open(config.state.dir.clone())
        } else {
            StatsSaver::disabled()
        });
        stats_saver.load(&pipeline);
        let listeners = Listeners::bind(&config.server)?;
        let status_page = if config.web.enabled {
            Some(WebListeners::bind(&config.web)?)
        } else {
            None
        };
        let updates = Arc::new(Updates::new(Build::current()));
        let tls = Arc::new(Tls::with_webpki_roots());
        let stager = Stager::new(
            StageSetup {
                target: release::target(),
                base_url: RELEASE_DOWNLOAD_URL.to_string(),
                state_dir: config.state.dir.clone(),
                installer_dir: PathBuf::from(INSTALLER_DIR),
                key: release::RELEASE_KEY,
                max_binary_bytes: MAX_BINARY_BYTES,
                timing: StageTiming::default(),
            },
            Arc::clone(&updates),
            Names::Upstreams(Arc::clone(pipeline.upstreams())),
            Arc::clone(&tls),
        );
        // The page may be off; what an earlier update left behind is removed all the same.
        stager.resume();
        let mut stop_signals = StopSignals::install()?;

        for address in listeners.udp_addresses() {
            log::info!("listening on {address} (udp and tcp)");
        }

        if let Some(status_page) = status_page {
            for address in status_page.addresses() {
                log::info!("status page on http://{address}/");
            }

            let web = Web::new(
                &config,
                Arc::clone(&pipeline),
                Arc::clone(&stats_saver),
                scheduler.policy(),
                scheduler.control(),
                Arc::clone(&updates),
                Arc::clone(&stager),
            )?;
            web::spawn(status_page, Arc::new(web));
        }

        let downloader = Downloader::new(
            Names::Upstreams(Arc::clone(pipeline.upstreams())),
            Arc::clone(&tls),
        );
        let (stop_refreshing, stopped) = oneshot::channel::<()>();
        let mut refreshing = tokio::spawn(scheduler.run(downloader, async {
            let _ = stopped.await;
        }));
        // Never awaited: stopping does not wait for a check, the runtime drops it.
        let _ = update::start(
            &config,
            update::RELEASES_URL,
            Names::Upstreams(Arc::clone(pipeline.upstreams())),
            tls,
            updates,
            CheckTiming::default(),
        );
        tokio::spawn(Arc::clone(&stats_saver).run(Arc::clone(&pipeline), SAVE_INTERVAL));
        server::spawn(listeners, Arc::clone(&pipeline), &config);

        stop_signals.received().await;
        log::info!("stopping");
        let _ = stop_refreshing.send(());

        let deadline = Instant::now() + SHUTDOWN_WAIT;
        let lists_deadline = deadline - STATS_SAVE_RESERVE;
        if tokio::time::timeout_at(lists_deadline, &mut refreshing)
            .await
            .is_err()
        {
            log::warn!("the list refresh did not finish in time, stopping it");
            refreshing.abort();
        }

        let writer_wait = lists_deadline.saturating_duration_since(Instant::now());
        if !store.drain(writer_wait).await {
            log::warn!("the snapshot writer did not finish in time");
        }

        let saver_wait = deadline.saturating_duration_since(Instant::now());
        if tokio::time::timeout(saver_wait, stats_saver.save_if_changed(&pipeline))
            .await
            .is_err()
        {
            log::warn!("the statistics were not saved in time");
        }

        Ok(deadline)
    })
}

/// Runs `work` to completion; it returns the moment by which the process must be gone.
/// Dropping the runtime would wait for every blocking task, however long (a list on a hung
/// disk), so it is stopped with what is left of that allowance and the stuck threads are
/// left behind.
fn run_to_shutdown(
    runtime: tokio::runtime::Runtime,
    work: impl std::future::Future<Output = Result<Instant, String>>,
) -> Result<(), String> {
    let outcome = runtime.block_on(work);
    let deadline = match &outcome {
        Ok(deadline) => *deadline,
        Err(_) => Instant::now() + SHUTDOWN_WAIT,
    };

    runtime.shutdown_timeout(deadline.saturating_duration_since(Instant::now()));

    outcome.map(|_| ())
}

/// SIGTERM (the service manager) and SIGINT (Ctrl-C).
struct StopSignals {
    terminate: Signal,
    interrupt: Signal,
}

impl StopSignals {
    fn install() -> Result<StopSignals, String> {
        let install =
            |kind| signal(kind).map_err(|error| format!("cannot listen for signals: {error}"));

        Ok(StopSignals {
            terminate: install(SignalKind::terminate())?,
            interrupt: install(SignalKind::interrupt())?,
        })
    }

    async fn received(&mut self) {
        tokio::select! {
            _ = self.terminate.recv() => {}
            _ = self.interrupt.recv() => {}
        }
    }
}

#[cfg(test)]
mod tests {
    use std::sync::mpsc;

    use super::*;

    fn parse(args: &[&str]) -> Result<Command, String> {
        parse_args(args.iter().map(|arg| arg.to_string()))
    }

    fn default_path() -> PathBuf {
        PathBuf::from(DEFAULT_CONFIG_PATH)
    }

    #[test]
    fn no_arguments_runs_with_the_default_config() {
        assert_eq!(
            parse(&[]),
            Ok(Command::Run {
                config_path: default_path()
            })
        );
    }

    #[test]
    fn config_flag_sets_the_path_in_both_spellings() {
        for flag in ["-c", "--config"] {
            assert_eq!(
                parse(&[flag, "/tmp/a.toml"]),
                Ok(Command::Run {
                    config_path: PathBuf::from("/tmp/a.toml")
                })
            );
        }
    }

    #[test]
    fn check_keeps_the_default_path() {
        assert_eq!(
            parse(&["--check"]),
            Ok(Command::Check {
                config_path: default_path()
            })
        );
    }

    #[test]
    fn check_and_config_combine_in_any_order() {
        let expected = Ok(Command::Check {
            config_path: PathBuf::from("/tmp/a.toml"),
        });

        assert_eq!(parse(&["--check", "-c", "/tmp/a.toml"]), expected);
        assert_eq!(parse(&["-c", "/tmp/a.toml", "--check"]), expected);
    }

    #[test]
    fn version_and_help_are_recognized() {
        assert_eq!(parse(&["--version"]), Ok(Command::Version));
        assert_eq!(parse(&["--help"]), Ok(Command::Help));
        assert_eq!(parse(&["-h"]), Ok(Command::Help));
    }

    #[test]
    fn hash_password_takes_no_value_and_only_a_config_beside_it() {
        assert_eq!(parse(&["--hash-password"]), Ok(Command::HashPassword));
        assert_eq!(
            parse(&["-c", "/x", "--hash-password"]),
            Ok(Command::HashPassword)
        );

        for args in [
            &["--hash-password", "pw"][..],
            &["pw", "--hash-password"],
            &["--hash-password", "--check"],
            &["--hash-password", "--version"],
            &["--version", "--hash-password"],
            &["--hash-password", "--help"],
            &["-h", "--hash-password"],
        ] {
            assert!(parse(args).is_err(), "{args:?}");
        }
    }

    #[test]
    fn the_password_is_the_first_line_without_its_line_ending() {
        for input in ["pw\n", "pw\r\n", "pw", "pw\nmore\n"] {
            assert_eq!(
                read_password(&mut input.as_bytes()),
                Ok(b"pw".to_vec()),
                "{input:?}"
            );
        }

        assert_eq!(
            read_password(&mut " pw \n".as_bytes()),
            Ok(b" pw ".to_vec())
        );
    }

    #[test]
    fn an_empty_password_is_refused() {
        for input in ["", "\n", "\r\n"] {
            assert!(read_password(&mut input.as_bytes()).is_err(), "{input:?}");
        }
    }

    #[test]
    fn verify_update_takes_exactly_two_directories() {
        assert_eq!(
            parse(&["verify-update", "a", "b"]),
            Ok(Command::VerifyUpdate {
                staged: PathBuf::from("a"),
                into: PathBuf::from("b")
            })
        );

        for args in [
            &["verify-update"][..],
            &["verify-update", "a"],
            &["verify-update", "a", "b", "c"],
            &["-c", "x", "verify-update", "a", "b"],
        ] {
            assert!(parse(args).is_err(), "{args:?}");
        }
    }

    #[test]
    fn dns_check_takes_an_address_and_a_port() {
        assert_eq!(
            parse(&["dns-check", "127.0.0.1", "53"]),
            Ok(Command::DnsCheck {
                target: "127.0.0.1:53".parse().unwrap()
            })
        );
        assert_eq!(
            parse(&["dns-check", "::1", "5353"]),
            Ok(Command::DnsCheck {
                target: "[::1]:5353".parse().unwrap()
            })
        );

        for args in [
            &["dns-check"][..],
            &["dns-check", "127.0.0.1"],
            &["dns-check", "127.0.0.1", "53", "extra"],
            &["dns-check", "x", "53"],
            &["dns-check", "127.0.0.1", "0"],
            &["dns-check", "127.0.0.1", "70000"],
            &["-c", "x", "dns-check", "127.0.0.1", "53"],
        ] {
            assert!(parse(args).is_err(), "{args:?}");
        }
    }

    #[test]
    fn only_a_release_build_verifies() {
        for build in [Build::Source, Build::Docker] {
            assert_eq!(verify_setup(build).target, None);
        }

        assert_eq!(verify_setup(Build::Release).target, release::target());
        assert_eq!(verify_setup(Build::Release).key, release::RELEASE_KEY);
    }

    #[test]
    fn a_blocking_task_that_never_returns_does_not_hold_the_runtime_past_the_deadline() {
        let (done, finished) = mpsc::channel();

        std::thread::spawn(move || {
            let runtime = tokio::runtime::Builder::new_current_thread()
                .enable_all()
                .build()
                .unwrap();
            let outcome = run_to_shutdown(runtime, async {
                // Like a local list that is a pipe nobody writes to.
                let (keep_open, never_sent) = mpsc::channel::<()>();
                std::mem::forget(keep_open);
                tokio::task::spawn_blocking(move || never_sent.recv());
                tokio::time::sleep(Duration::from_millis(50)).await;

                Ok(Instant::now() + Duration::from_millis(300))
            });
            let _ = done.send(outcome);
        });

        let outcome = finished.recv_timeout(Duration::from_secs(5));

        assert_eq!(outcome, Ok(Ok(())));
    }
}
