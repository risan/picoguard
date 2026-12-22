//! The status page and its JSON API (plan D16). One HTML page, seven reads, twelve mutations,
//! and sign-in and sign-out. A web page on another device of the LAN must not be able to pause
//! blocking, so every request passes the access policy before it reaches a handler:
//!
//! - a peer outside `web.allow_from` is closed before a byte is read;
//! - `Host` must be an IP address or a configured name, which defeats DNS rebinding;
//! - with a password configured, every route but the page and the sign-in needs a valid session
//!   cookie or a matching `Authorization: Basic`, compared in constant time; failed password
//!   checks are limited per address;
//! - without a password the page is read-only and shows totals and list status only: the
//!   status leaves out the top lists, the upstream servers and the cache size, and the query
//!   log and every change answer 403;
//! - a mutation must be `POST` with `Content-Type: application/json` (which a cross-site form
//!   cannot send, and a cross-site script can only send after a CORS preflight that is never
//!   answered), carry no `Origin` other than the page's own, and have a body of at most 1 KiB
//!   (64 KiB for the settings).

use std::borrow::Cow;
use std::convert::Infallible;
use std::future::Future;
use std::io;
use std::net::{IpAddr, Ipv4Addr, Ipv6Addr, SocketAddr};
use std::sync::{Arc, Mutex};
use std::time::{Duration, Instant, SystemTime, UNIX_EPOCH};

use bytes::Bytes;
use http_body_util::{BodyExt, Full, LengthLimitError, Limited};
use hyper::body::Incoming;
use hyper::header::{self, HeaderMap, HeaderName, HeaderValue};
use hyper::server::conn::http1;
use hyper::service::service_fn;
use hyper::{Method, Request, Response, StatusCode};
use hyper_util::rt::{TokioIo, TokioTimer};
use serde::{Deserialize, Serialize};
use tokio::net::{TcpListener, TcpStream};
use tokio::sync::watch;
use tokio::time::{sleep_until, timeout};

use self::auth::{Attempt, Auth, Check, SIGNED_OUT_COOKIE, client_key};
use crate::config::{Cidr, Config, ListFormat, Rewrite, WebConfig, is_allowed};
use crate::dns::wire::Name;
use crate::memory::{self, Memory};
use crate::pipeline::{CacheSize, Pipeline, ServerKind, ServerTally};
use crate::policy::Policy;
use crate::rewrites::{By, normalized};
use crate::scheduler::{
    Action, ButtonRule, ListControl, ListEdit, ListError, ListStatus, MAX_BUTTON_RULES,
    PendingList, Role, RuleError, normalized_name,
};
use crate::server::bind_tcp;
use crate::settings::{
    CacheSettings, ChangeError, ListRole, PageChange, SaveError, StatsPageSettings,
    UpstreamSettings, Versions,
};
use crate::stage::{Refused, Stager};
use crate::stats::{Counters, DailyBucket, HourlyBucket, QueryLogEntry, QueryResult, TopEntry};
use crate::stats_store::{SaveStatus, StatsSaver};
use crate::update::{Tag, UpdateView, Updates, parse_tag};

mod auth;

pub use auth::LIMITER_ADDRESSES;

const PAGE: &str = include_str!("web/index.html");
const LOGO: &str = include_str!("web/logo.svg");

const MAX_BODY_BYTES: usize = 1024;
/// A settings change carries whole lists (upstreams, rewrites, services).
const MAX_SETTINGS_BODY_BYTES: usize = 64 * 1024;
const MAX_CONNECTIONS: usize = 16;
/// One client cannot hold more than this many of the slots, so it cannot lock the others out.
const MAX_CONNECTIONS_PER_CLIENT: usize = 4;
/// The smallest buffer hyper accepts; it bounds the request line and headers together.
const MAX_HEAD_BYTES: usize = 8 * 1024;
const MAX_HEADERS: usize = 32;
const HEAD_TIMEOUT: Duration = Duration::from_secs(5);
const BODY_TIMEOUT: Duration = Duration::from_secs(10);
/// The parts of a connection, which carries one request, that depend on the client.
const TIMES: Times = Times {
    client: Duration::from_secs(30),
    change: Duration::from_secs(15 * 60),
};
/// Between two tries to open an address of the page that is in use.
const BIND_RETRY: Duration = Duration::from_secs(30);
const ACCEPT_ERROR_PAUSE: Duration = Duration::from_millis(100);

const MIN_PAUSE_MINUTES: u32 = 1;
const MAX_PAUSE_MINUTES: u32 = 24 * 60;
const DEFAULT_QUERY_LOG_LIMIT: usize = 100;
/// One answer is built under the lock every DNS answer takes, whatever the ring holds.
const MAX_QUERY_LOG_ANSWER: usize = 1_000;
const HISTORY_DAYS: [u32; 3] = [7, 30, 90];
/// The furthest time zone from UTC is 14 hours east.
const MAX_OFFSET_MINUTES: i32 = 14 * 60;
const PASSWORD_NEEDED: &str = "set web.user and web.password_hash (or web.password) to use this";
const NOT_A_DOMAIN_NAME: &str = "not a domain name";
const CHANGE_BUSY: &str =
    "another change is still being applied (a list may be downloading); try again in a moment";
const HIDDEN_LIST_ERROR: &str = "the last refresh failed (set a password to see why)";

/// Everything the handlers read or change.
pub struct Web {
    pipeline: Arc<Pipeline>,
    stats_saver: Arc<StatsSaver>,
    policy: Arc<Policy>,
    lists: Arc<ListControl>,
    updates: Arc<Updates>,
    stager: Arc<Stager>,
    allow_from: Vec<Cidr>,
    hostnames: Vec<String>,
    /// What a client is checked against; `None` when no password is set.
    auth: Option<Auth>,
    /// The config's `rules`, shown read-only beside the page's own.
    config_rules: Arc<[String]>,
}

impl Web {
    pub fn new(
        config: &Config,
        pipeline: Arc<Pipeline>,
        stats_saver: Arc<StatsSaver>,
        policy: Arc<Policy>,
        lists: Arc<ListControl>,
        updates: Arc<Updates>,
        stager: Arc<Stager>,
    ) -> Result<Web, String> {
        let web = &config.web;
        let auth = Auth::new(web)?;
        if auth.is_none() {
            log::warn!(
                "the status page has no password: it shows totals and list status only. \
                 Set web.user and web.password_hash (or web.password) for the query log, the top \
                 lists and pause."
            );
        }

        Ok(Web {
            pipeline,
            stats_saver,
            policy,
            lists,
            updates,
            stager,
            allow_from: web.allow_from.clone(),
            hostnames: web.hostnames.clone(),
            auth,
            config_rules: Arc::clone(&config.rules),
        })
    }
}

/// The listeners of the status page, and the addresses that could not be opened yet.
pub struct WebListeners {
    open: Vec<TcpListener>,
    /// With why the last try failed.
    failed: Vec<(SocketAddr, io::Error)>,
    retry_after: Duration,
}

impl WebListeners {
    /// Opens a listener on every configured address. The page is never worth stopping DNS
    /// for: an address that cannot be opened is logged, and `spawn` tries it again. One of a
    /// kernel without IPv6 is skipped.
    pub fn bind(web: &WebConfig) -> WebListeners {
        let mut listeners = WebListeners {
            open: Vec::new(),
            failed: Vec::new(),
            retry_after: BIND_RETRY,
        };

        for ip in &web.bind {
            let address = SocketAddr::new(*ip, web.port);

            match bind_tcp(address) {
                Ok(listener) => {
                    listeners.open.push(listener);
                }

                Err(error) if error.raw_os_error() == Some(libc::EAFNOSUPPORT) => {
                    log::warn!("skipping {address} for the status page: {error}");
                }

                Err(error) => {
                    log_bind_error(address, &error);
                    listeners.failed.push((address, error));
                }
            }
        }

        listeners
    }

    /// Waits `pause` between two tries of an address, for a test.
    #[doc(hidden)]
    pub fn retry_after(mut self, pause: Duration) -> WebListeners {
        self.retry_after = pause;

        self
    }

    pub fn addresses(&self) -> Vec<SocketAddr> {
        self.open
            .iter()
            .filter_map(|listener| listener.local_addr().ok())
            .collect()
    }
}

fn log_bind_error(address: SocketAddr, error: &io::Error) {
    log::error!("cannot listen on {address} for the status page, still trying: {error}");
}

/// Starts serving on the current runtime and returns at once.
pub fn spawn(listeners: WebListeners, web: Arc<Web>) {
    let connections = Arc::new(Connections::new());

    for listener in listeners.open {
        tokio::spawn(serve(listener, Arc::clone(&web), Arc::clone(&connections)));
    }

    for (address, error) in listeners.failed {
        let web = Arc::clone(&web);
        let connections = Arc::clone(&connections);
        let pause = listeners.retry_after;

        tokio::spawn(async move {
            let listener = bind_when_free(address, error, pause).await;
            serve(listener, web, connections).await;
        });
    }
}

/// The listener on `address` once it can be opened. Only a new reason why not is logged.
async fn bind_when_free(address: SocketAddr, error: io::Error, pause: Duration) -> TcpListener {
    let mut last = error.raw_os_error();

    loop {
        tokio::time::sleep(pause).await;

        match bind_tcp(address) {
            Ok(listener) => {
                log::warn!("the status page is now on http://{address}/");

                return listener;
            }

            Err(error) => {
                if error.raw_os_error() != last {
                    log_bind_error(address, &error);
                }

                last = error.raw_os_error();
            }
        }
    }
}

/// The page connections that are open, per client, in a table that is allocated once.
struct Connections {
    /// One entry per client with at least one open connection, so never more than
    /// `MAX_CONNECTIONS` entries.
    open: Mutex<Vec<(IpAddr, usize)>>,
}

/// A held connection slot; dropping it gives the slot back.
struct Slot {
    connections: Arc<Connections>,
    client: IpAddr,
}

impl Connections {
    fn new() -> Connections {
        Connections {
            open: Mutex::new(Vec::with_capacity(MAX_CONNECTIONS)),
        }
    }

    /// A slot for `peer`, or `None` when all slots are taken or the client holds its share.
    fn admit(self: &Arc<Self>, peer: IpAddr) -> Option<Slot> {
        let client = client_key(peer);
        let mut open = self.open.lock().unwrap();

        if open.iter().map(|&(_, count)| count).sum::<usize>() >= MAX_CONNECTIONS {
            return None;
        }

        match open.iter_mut().find(|(key, _)| *key == client) {
            Some((_, count)) if *count >= MAX_CONNECTIONS_PER_CLIENT => return None,

            Some((_, count)) => *count += 1,

            None => open.push((client, 1)),
        }

        Some(Slot {
            connections: Arc::clone(self),
            client,
        })
    }
}

impl Drop for Slot {
    fn drop(&mut self) {
        let mut open = self.connections.open.lock().unwrap();

        if let Some(position) = open.iter().position(|(key, _)| *key == self.client) {
            open[position].1 -= 1;

            if open[position].1 == 0 {
                open.swap_remove(position);
            }
        }
    }
}

async fn serve(listener: TcpListener, web: Arc<Web>, connections: Arc<Connections>) {
    loop {
        let Ok((stream, peer)) = listener.accept().await else {
            tokio::time::sleep(ACCEPT_ERROR_PAUSE).await;

            continue;
        };

        // Dropping the stream closes it before a byte is read.
        if !is_allowed(&web.allow_from, peer.ip()) {
            continue;
        }

        let Some(slot) = connections.admit(peer.ip()) else {
            continue;
        };

        tokio::spawn(serve_connection(stream, peer.ip(), Arc::clone(&web), slot));
    }
}

async fn serve_connection(stream: TcpStream, peer: IpAddr, web: Arc<Web>, _slot: Slot) {
    serve_request(stream, TIMES, |request| web.respond(request, peer)).await;
}

/// How long each part of a connection may take before it is closed.
#[derive(Clone, Copy)]
struct Times {
    /// Up to the head of the request, the handler of a read, and writing the response.
    client: Duration,
    /// The handler of a change, which may download lists.
    change: Duration,
}

/// Answers the one request of a connection with `respond`.
async fn serve_request<F>(stream: TcpStream, times: Times, respond: impl Fn(Request<Incoming>) -> F)
where
    F: Future<Output = Response<Full<Bytes>>>,
{
    let (deadline, mut moved) = watch::channel(Instant::now() + times.client);
    let service = service_fn(|request: Request<Incoming>| {
        let limit = if request.method() == Method::POST {
            times.change
        } else {
            times.client
        };
        deadline.send_replace(Instant::now() + limit);
        let response = respond(request);
        let deadline = &deadline;

        async move {
            let response = response.await;
            deadline.send_replace(Instant::now() + times.client);

            Ok::<_, Infallible>(response)
        }
    });

    let connection = http1::Builder::new()
        .timer(TokioTimer::new())
        .header_read_timeout(HEAD_TIMEOUT)
        .max_buf_size(MAX_HEAD_BYTES)
        .max_headers(MAX_HEADERS)
        .keep_alive(false)
        .serve_connection(TokioIo::new(stream), service);
    tokio::pin!(connection);

    loop {
        let at = *moved.borrow_and_update();

        tokio::select! {
            _ = &mut connection => return,
            _ = moved.changed() => {}
            () = sleep_until(at.into()) => return,
        }
    }
}

/// Answered to `GET`.
#[derive(Clone, Copy)]
enum Read {
    Page,
    Logo,
    Status,
    History,
    QueryLog,
    Lists,
    Rules,
    Explain,
    Settings,
    Services,
}

/// Answered to `POST` only.
#[derive(Clone, Copy)]
enum Change {
    Pause,
    Resume,
    RefreshLists,
    ClearCache,
    ClearStats,
    ClearQueryLog,
    Install,
    Login,
    Logout,
    AddRule,
    RemoveRule,
    Settings,
    AddList,
    EditList,
    RemoveList,
    ResetLists,
}

impl Change {
    fn max_body_bytes(self) -> usize {
        match self {
            Change::Settings => MAX_SETTINGS_BODY_BYTES,
            _ => MAX_BODY_BYTES,
        }
    }
}

enum Route {
    Read(Read),
    Change(Change),
}

impl Route {
    /// `/api/rules` and `/api/settings` have a read and a change: `GET` reads, `POST` changes.
    fn of(path: &str, method: &Method) -> Option<Route> {
        match path {
            "/api/rules" if method == Method::POST => Some(Route::Change(Change::AddRule)),
            "/api/rules" => Some(Route::Read(Read::Rules)),
            "/api/settings" if method == Method::POST => Some(Route::Change(Change::Settings)),
            "/api/settings" => Some(Route::Read(Read::Settings)),
            "/api/rules/remove" => Some(Route::Change(Change::RemoveRule)),
            "/api/explain" => Some(Route::Read(Read::Explain)),
            "/api/services" => Some(Route::Read(Read::Services)),
            "/" => Some(Route::Read(Read::Page)),
            "/logo.svg" => Some(Route::Read(Read::Logo)),
            "/api/status" => Some(Route::Read(Read::Status)),
            "/api/history" => Some(Route::Read(Read::History)),
            "/api/querylog" => Some(Route::Read(Read::QueryLog)),
            "/api/lists" => Some(Route::Read(Read::Lists)),
            "/api/pause" => Some(Route::Change(Change::Pause)),
            "/api/resume" => Some(Route::Change(Change::Resume)),
            "/api/lists/refresh" => Some(Route::Change(Change::RefreshLists)),
            "/api/lists/add" => Some(Route::Change(Change::AddList)),
            "/api/lists/edit" => Some(Route::Change(Change::EditList)),
            "/api/lists/remove" => Some(Route::Change(Change::RemoveList)),
            "/api/lists/reset" => Some(Route::Change(Change::ResetLists)),
            "/api/cache/clear" => Some(Route::Change(Change::ClearCache)),
            "/api/stats/clear" => Some(Route::Change(Change::ClearStats)),
            "/api/querylog/clear" => Some(Route::Change(Change::ClearQueryLog)),
            "/api/update" => Some(Route::Change(Change::Install)),
            "/api/login" => Some(Route::Change(Change::Login)),
            "/api/logout" => Some(Route::Change(Change::Logout)),
            _ => None,
        }
    }

    /// What a 405 names in `Allow`.
    fn allowed_methods(&self) -> &'static str {
        match self {
            Route::Read(Read::Rules | Read::Settings)
            | Route::Change(Change::AddRule | Change::Settings) => "GET, POST",
            Route::Read(_) => "GET",
            Route::Change(_) => "POST",
        }
    }

    /// Open without a sign-in even when a password is set: the page shows its own form, which
    /// posts to the sign-in.
    fn is_public(&self) -> bool {
        matches!(
            self,
            Route::Read(Read::Page | Read::Logo) | Route::Change(Change::Login)
        )
    }

    /// Whether the page shows this only to a signed-in user: the query log, the top lists,
    /// the page's rules, the name check, the settings and every change.
    fn needs_password(&self) -> bool {
        match self {
            Route::Read(
                Read::QueryLog | Read::Rules | Read::Explain | Read::Settings | Read::Services,
            )
            | Route::Change(_) => true,
            Route::Read(Read::Page | Read::Logo | Read::Status | Read::History | Read::Lists) => {
                false
            }
        }
    }
}

/// A request that is answered with an error and nothing else.
struct Rejection {
    status: StatusCode,
    message: Cow<'static, str>,
    header: Option<(HeaderName, &'static str)>,
}

impl Rejection {
    fn new(status: StatusCode, message: impl Into<Cow<'static, str>>) -> Rejection {
        Rejection {
            status,
            message: message.into(),
            header: None,
        }
    }

    fn with_header(mut self, name: HeaderName, value: &'static str) -> Rejection {
        self.header = Some((name, value));

        self
    }

    fn into_response(self) -> Response<Full<Bytes>> {
        #[derive(Serialize)]
        struct Body<'a> {
            error: &'a str,
        }

        let mut response = json(
            self.status,
            &Body {
                error: &self.message,
            },
        );
        if let Some((name, value)) = self.header {
            response
                .headers_mut()
                .insert(name, HeaderValue::from_static(value));
        }

        response
    }
}

impl Web {
    async fn respond(&self, request: Request<Incoming>, peer: IpAddr) -> Response<Full<Bytes>> {
        let response = match self.try_respond(request, peer).await {
            Ok(response) => response,
            Err(rejection) => rejection.into_response(),
        };

        with_protective_headers(response)
    }

    async fn try_respond(
        &self,
        request: Request<Incoming>,
        peer: IpAddr,
    ) -> Result<Response<Full<Bytes>>, Rejection> {
        let (head, body) = request.into_parts();
        let host = self.checked_host(&head.headers)?;

        // An unknown path is not public, so it answers 401 before 404.
        let route = Route::of(head.uri.path(), &head.method);
        if let Some(auth) = &self.auth
            && !route.as_ref().is_some_and(Route::is_public)
        {
            authenticate(auth, &head.headers, peer).await?;
        }

        let route = route.ok_or_else(|| Rejection::new(StatusCode::NOT_FOUND, "no such page"))?;
        if route.needs_password() && self.auth.is_none() {
            return Err(Rejection::new(StatusCode::FORBIDDEN, PASSWORD_NEEDED));
        }

        let allowed = route.allowed_methods();
        match route {
            Route::Read(read) => {
                if head.method != Method::GET {
                    return Err(method_not_allowed(allowed));
                }

                self.read(read, head.uri.query()).await
            }

            Route::Change(change) => {
                if head.method != Method::POST {
                    return Err(method_not_allowed(allowed));
                }

                check_origin(&head.headers, host)?;
                check_json_content_type(&head.headers)?;
                let body = read_body(&head.headers, body, change.max_body_bytes()).await?;

                self.change(change, &body, &head.headers, peer).await
            }
        }
    }

    /// The `Host` header, if it names this server the way a client that knows its address
    /// would: an IP address or a configured name, with an optional port.
    fn checked_host<'a>(&self, headers: &'a HeaderMap) -> Result<&'a str, Rejection> {
        let host = headers
            .get(header::HOST)
            .and_then(|value| value.to_str().ok())
            .filter(|host| self.is_known_host(host));

        host.ok_or_else(|| {
            Rejection::new(
                StatusCode::FORBIDDEN,
                "use the address of this server, or a name listed in web.hostnames",
            )
        })
    }

    fn is_known_host(&self, authority: &str) -> bool {
        if let Some(rest) = authority.strip_prefix('[') {
            let Some((address, after)) = rest.split_once(']') else {
                return false;
            };

            return address.parse::<Ipv6Addr>().is_ok() && is_port_suffix(after);
        }

        let (host, suffix) = match authority.find(':') {
            Some(colon) => authority.split_at(colon),
            None => (authority, ""),
        };

        let is_known_name = host.parse::<Ipv4Addr>().is_ok()
            || self
                .hostnames
                .iter()
                .any(|name| name.eq_ignore_ascii_case(host));

        is_known_name && is_port_suffix(suffix)
    }

    async fn read(
        &self,
        read: Read,
        query: Option<&str>,
    ) -> Result<Response<Full<Bytes>>, Rejection> {
        match read {
            Read::Page => Ok(Response::builder()
                .header(header::CONTENT_TYPE, "text/html; charset=utf-8")
                .body(Full::new(Bytes::from_static(PAGE.as_bytes())))
                .expect("static response is valid")),

            Read::Logo => Ok(Response::builder()
                .header(header::CONTENT_TYPE, "image/svg+xml")
                .body(Full::new(Bytes::from_static(LOGO.as_bytes())))
                .expect("static response is valid")),

            Read::Status => {
                let snapshot = self.pipeline.stats().snapshot();
                let view = self.policy.view(Instant::now());
                let is_open = self.auth.is_some();

                Ok(json(
                    StatusCode::OK,
                    &StatusView {
                        version: env!("CARGO_PKG_VERSION"),
                        update: self.update_view(),
                        since: snapshot.since,
                        retention_days: self.pipeline.stats().retention_days(),
                        counters: &snapshot.counters,
                        blocked_percent: blocked_percent(&snapshot.counters),
                        hourly: &snapshot.hourly,
                        limited: (!is_open).then_some(PASSWORD_NEEDED),
                        top_queried: is_open.then(|| TopList::of(&snapshot.top_queried)),
                        top_blocked: is_open.then(|| TopList::of(&snapshot.top_blocked)),
                        top_clients: is_open.then(|| ClientList {
                            approximate: true,
                            entries: snapshot
                                .top_clients
                                .iter()
                                .map(|entry| ClientView {
                                    entry,
                                    name: self.pipeline.device_name(entry.key),
                                })
                                .collect(),
                        }),
                        upstreams: is_open.then(|| {
                            self.pipeline
                                .upstream_tallies()
                                .into_iter()
                                .map(UpstreamView::of)
                                .collect()
                        }),
                        cache: is_open.then(|| self.pipeline.cache_size()),
                        stats_saving: is_open.then(|| self.stats_saver.status()),
                        lists: self.list_views(),
                        generation: view.generation,
                        pause: self.pause_view(),
                    },
                ))
            }

            Read::History => {
                let (days, utc_offset_seconds) = history_params(query)?;
                let stats = self.pipeline.stats();

                Ok(json(
                    StatusCode::OK,
                    &HistoryView {
                        days: stats.daily(days, utc_offset_seconds),
                        retention_days: stats.retention_days(),
                    },
                ))
            }

            Read::QueryLog => {
                let wanted = LogQuery::parse(query)?;
                let is_filtered = wanted.is_filtered();
                // A filter looks at the newest entries up to the cap, so that a long log is never
                // copied whole on a small board.
                let read = if is_filtered {
                    MAX_QUERY_LOG_ANSWER
                } else {
                    wanted.limit
                };

                Ok(json(
                    StatusCode::OK,
                    &QueryLogView {
                        entries: self
                            .pipeline
                            .stats()
                            .query_log(read)
                            .into_iter()
                            .map(|entry| LogEntryView {
                                name: self.pipeline.device_name(entry.client),
                                entry,
                            })
                            .filter(|view| !is_filtered || wanted.matches(view))
                            .take(wanted.limit)
                            .collect(),
                    },
                ))
            }

            Read::Lists => Ok(self.lists_response()),

            Read::Rules => Ok(self.rules_response()),

            Read::Settings => Ok(self.settings_response()),

            Read::Services => Ok(json(StatusCode::OK, &self.lists.services_view())),

            Read::Explain => {
                let name = name_param(query)
                    .ok_or_else(|| Rejection::new(StatusCode::BAD_REQUEST, NOT_A_DOMAIN_NAME))?;
                // A rewrite answers before any list.
                let rewritten =
                    Name::from_text(&name).and_then(|wire| self.pipeline.rewrite_explained(&wire));
                if let Some((to, by)) = rewritten {
                    let (list, by) = match by {
                        By::User => ("your rewrites", "your rewrite"),
                        By::SafeSearch => ("SafeSearch", "SafeSearch"),
                    };

                    return Ok(json(
                        StatusCode::OK,
                        &ExplainView {
                            name,
                            decision: "rewritten",
                            list: Some(list.to_string()),
                            rule: Some(format!("rewritten to {to} ({by})")),
                        },
                    ));
                }

                let explained = self.lists.explain(&name).await;
                let decision = match &explained {
                    Some(explained) if explained.allowed => "allowed",
                    Some(_) => "blocked",
                    None => "none",
                };
                let (list, rule) = explained
                    .map(|explained| (explained.list, explained.rule))
                    .unzip();

                Ok(json(
                    StatusCode::OK,
                    &ExplainView {
                        name,
                        decision,
                        list,
                        rule,
                    },
                ))
            }
        }
    }

    fn rules_response(&self) -> Response<Full<Bytes>> {
        json(
            StatusCode::OK,
            &RulesView {
                rules: &self.lists.saved().settings().page_rules,
                config_rules: &self.config_rules,
                max: MAX_BUTTON_RULES,
            },
        )
    }

    /// Each value in force with where it comes from. Nothing of `web` is ever part of it.
    fn settings_response(&self) -> Response<Full<Bytes>> {
        let saved = self.lists.saved();
        let settings = saved.settings();
        let file = saved.file_config();
        let upstream = match &settings.upstream {
            Some(upstream) => UpstreamSetting {
                servers: &upstream.servers,
                bootstrap: &upstream.bootstrap,
                from: Source::Page,
            },
            None => UpstreamSetting {
                servers: &file.upstream.servers,
                bootstrap: &file.upstream.bootstrap,
                from: Source::File,
            },
        };
        let cache = match &settings.cache {
            Some(cache) => CacheSetting {
                values: cache.clone(),
                from: Source::Page,
            },
            None => CacheSetting {
                values: CacheSettings::of(&file.cache),
                from: Source::File,
            },
        };

        json(
            StatusCode::OK,
            &SettingsView {
                file: saved.path().display().to_string(),
                error: saved.error(),
                can_save: saved.can_save(),
                upstream,
                cache,
                rewrites: RewritesSetting {
                    entries: settings.rewrites.as_deref().unwrap_or(&file.rewrites),
                    from: Source::of(&settings.rewrites),
                },
                safe_search: SafeSearchSetting {
                    on: settings.safe_search.unwrap_or(file.safe_search),
                    from: Source::of(&settings.safe_search),
                },
                services: ServicesSetting {
                    block: settings.services.as_deref().unwrap_or(&file.services.block),
                    from: Source::of(&settings.services),
                },
                stats: StatsSetting {
                    retention_days: settings
                        .stats
                        .map_or(file.stats.retention_days, |stats| stats.retention_days),
                    from: Source::of(&settings.stats),
                },
                versions: Versions::of(&settings, file),
                memory: self.lists.memory(),
            },
        )
    }

    async fn change(
        &self,
        change: Change,
        body: &[u8],
        headers: &HeaderMap,
        peer: IpAddr,
    ) -> Result<Response<Full<Bytes>>, Rejection> {
        match change {
            Change::Pause => {
                let request: PauseRequest = serde_json::from_slice(body).map_err(|_| {
                    Rejection::new(StatusCode::BAD_REQUEST, "send {\"minutes\": 1 to 1440}")
                })?;
                if !(MIN_PAUSE_MINUTES..=MAX_PAUSE_MINUTES).contains(&request.minutes) {
                    return Err(Rejection::new(
                        StatusCode::BAD_REQUEST,
                        "minutes must be from 1 to 1440",
                    ));
                }

                let duration = Duration::from_secs(u64::from(request.minutes) * 60);
                self.policy.pause(duration, Instant::now());

                Ok(json(StatusCode::OK, &self.pause_view()))
            }

            Change::Resume => {
                self.policy.resume();

                Ok(json(StatusCode::OK, &self.pause_view()))
            }

            Change::RefreshLists => {
                self.lists.refresh_all();

                Ok(json(
                    StatusCode::ACCEPTED,
                    &RefreshView {
                        refresh: "requested",
                    },
                ))
            }

            Change::ClearCache => Ok(json(
                StatusCode::OK,
                &ClearedView {
                    cleared: self.pipeline.clear_cache(),
                },
            )),

            Change::ClearStats => {
                self.pipeline.clear_stats();
                let saved = self.stats_saver.save_if_changed(&self.pipeline).await;

                Ok(json(
                    StatusCode::OK,
                    &StatsClearedView {
                        cleared: true,
                        save_error: saved.err().map(|error| error.to_string()),
                    },
                ))
            }

            Change::ClearQueryLog => {
                self.pipeline.stats().clear_query_log();

                Ok(json(StatusCode::OK, &QueryLogClearedView { cleared: true }))
            }

            Change::Install => {
                let version = install_version(body).ok_or_else(|| {
                    Rejection::new(StatusCode::BAD_REQUEST, "send {\"version\": \"X.Y.Z\"}")
                })?;

                self.stager.start(&version).map_err(|refused| {
                    Rejection::new(
                        StatusCode::CONFLICT,
                        match refused {
                            Refused::CannotInstall => {
                                "this build is updated with the command shown"
                            }
                            Refused::InProgress => "an update is already in progress",
                            Refused::NotNewest => "that is not the newest release",
                        },
                    )
                })?;

                Ok(json(
                    StatusCode::ACCEPTED,
                    &InstallStarted { install: "started" },
                ))
            }

            Change::Login => {
                let auth = self.required_auth()?;
                let request: LoginRequest = object_request(body).ok_or_else(|| {
                    Rejection::new(
                        StatusCode::BAD_REQUEST,
                        "send {\"user\": \"...\", \"password\": \"...\"}",
                    )
                })?;
                let attempt = Attempt::Form {
                    user: &request.user,
                    password: &request.password,
                };

                match auth.check(peer, attempt).await {
                    Check::Accepted => Ok(with_cookie(
                        json(StatusCode::OK, &Empty {}),
                        &auth.session_cookie(unix_now()),
                    )),
                    Check::Refused => Err(unauthorized(headers, "wrong user or password")),
                    Check::Limited => Err(too_many_attempts()),
                }
            }

            Change::Logout => Ok(with_cookie(
                json(StatusCode::OK, &Empty {}),
                SIGNED_OUT_COOKIE,
            )),

            Change::AddRule => {
                let request: RuleRequest = object_request(body).ok_or_else(|| {
                    Rejection::new(
                        StatusCode::BAD_REQUEST,
                        "send {\"name\": \"...\", \"action\": \"block\" or \"allow\"}",
                    )
                })?;
                self.lists
                    .add_button_rule(&request.name, request.action)
                    .await
                    .map_err(rule_rejection)?;

                Ok(self.rules_response())
            }

            Change::RemoveRule => {
                let request: RemoveRequest = object_request(body).ok_or_else(|| {
                    Rejection::new(StatusCode::BAD_REQUEST, "send {\"name\": \"...\"}")
                })?;
                self.lists
                    .remove_button_rule(&request.name)
                    .await
                    .map_err(rule_rejection)?;

                Ok(self.rules_response())
            }

            Change::AddList => {
                let request: AddListRequest = object_request(body).ok_or_else(|| {
                    Rejection::new(
                        StatusCode::BAD_REQUEST,
                        "send {\"role\": \"block\" or \"allow\", \"name\": \"...\", \"url\": \"...\", \"refresh_hours\": 1 to 168}",
                    )
                })?;
                if url_has_userinfo(&request.url) {
                    return Err(Rejection::new(
                        StatusCode::BAD_REQUEST,
                        "the list URL must not contain a user name or password",
                    ));
                }

                let edit = ListEdit::Add {
                    role: request.role,
                    name: list_name(request.name)?,
                    url: request.url,
                    refresh_hours: request.refresh_hours,
                };
                self.lists
                    .add_list(edit)
                    .await
                    .map_err(|error| list_rejection(&error))?;

                Ok(json(StatusCode::ACCEPTED, &AddStarted { list: "checking" }))
            }

            Change::EditList => {
                let request: EditListRequest = object_request(body).ok_or_else(|| {
                    Rejection::new(
                        StatusCode::BAD_REQUEST,
                        "send {\"role\", \"source\"} with any of \"name\", \"refresh_hours\" and \"enabled\"",
                    )
                })?;
                let edit = ListEdit::Edit {
                    role: request.role,
                    source: request.source,
                    name: match request.name {
                        Some(name) => Some(list_name(Some(name))?.unwrap_or_default()),
                        None => None,
                    },
                    refresh_hours: request.refresh_hours,
                    enabled: request.enabled,
                };

                self.change_lists(edit).await
            }

            Change::RemoveList => {
                let request: ListSourceRequest = object_request(body).ok_or_else(|| {
                    Rejection::new(
                        StatusCode::BAD_REQUEST,
                        "send {\"role\": \"block\" or \"allow\", \"source\": \"...\"}",
                    )
                })?;
                let edit = ListEdit::Remove {
                    role: request.role,
                    source: request.source,
                };

                self.change_lists(edit).await
            }

            Change::ResetLists => {
                let _: Empty = object_request(body)
                    .ok_or_else(|| Rejection::new(StatusCode::BAD_REQUEST, "send {}"))?;

                self.change_lists(ListEdit::Reset).await
            }

            Change::Settings => {
                let request: SettingsRequest = object_request(body).ok_or_else(|| {
                    Rejection::new(
                        StatusCode::BAD_REQUEST,
                        "send an object of upstream, cache, rewrites, safe_search, services and stats",
                    )
                })?;

                let change = PageChange {
                    upstream: request.upstream,
                    cache: request.cache,
                    rewrites: request
                        .rewrites
                        .map(|rewrites| rewrites.map(|list| list.iter().map(normalized).collect())),
                    safe_search: request.safe_search,
                    services: request.services,
                    stats: request.stats,
                    versions: request.versions,
                };
                self.lists
                    .change_settings(&self.pipeline, change)
                    .await
                    .map_err(|error| change_rejection(&error))?;

                Ok(self.settings_response())
            }
        }
    }

    async fn change_lists(&self, edit: ListEdit) -> Result<Response<Full<Bytes>>, Rejection> {
        self.lists
            .change_lists(edit)
            .await
            .map_err(|error| list_rejection(&error))?;

        Ok(self.lists_response())
    }

    /// Every change needs a password, so a change handler always has one.
    fn required_auth(&self) -> Result<&Auth, Rejection> {
        self.auth
            .as_ref()
            .ok_or_else(|| Rejection::new(StatusCode::FORBIDDEN, PASSWORD_NEEDED))
    }

    /// The button is offered only to a signed-in user: the route needs the password too.
    fn update_view(&self) -> UpdateView {
        let mut view = self.updates.view();
        view.can_install = self.auth.is_some() && self.stager.can_install();
        view.install = self.stager.view();

        view
    }

    fn pause_view(&self) -> PauseView {
        let Some(left) = self.policy.pause_remaining(Instant::now()) else {
            return PauseView {
                paused: false,
                seconds_left: None,
                until: None,
            };
        };

        let now = SystemTime::now()
            .duration_since(UNIX_EPOCH)
            .unwrap_or_default();

        PauseView {
            paused: true,
            seconds_left: Some(left.as_secs()),
            until: Some((now + left).as_secs()),
        }
    }

    /// The source of a list is left out without a password, like the upstream servers: a
    /// URL can carry a private token.
    fn list_views(&self) -> Vec<ListView> {
        let signed_in = self.auth.is_some();

        self.lists
            .statuses()
            .into_iter()
            .map(|status| ListView::of(status, signed_in))
            .collect()
    }

    fn lists_response(&self) -> Response<Full<Bytes>> {
        let signed_in = self.auth.is_some();

        json(
            StatusCode::OK,
            &ListsView {
                from: if self.lists.lists_on_page() {
                    Source::Page
                } else {
                    Source::File
                },
                lists: self.list_views(),
                pending: self
                    .lists
                    .pending_list()
                    .filter(|_| signed_in)
                    .map(PendingView::of),
                memory: self.lists.memory(),
            },
        )
    }
}

/// A valid session cookie is enough. Without one, a Basic header is a password check, and a
/// request with neither counts nothing.
async fn authenticate(auth: &Auth, headers: &HeaderMap, peer: IpAddr) -> Result<(), Rejection> {
    if auth.has_session(headers, unix_now()) {
        return Ok(());
    }

    let sent = headers
        .get(header::AUTHORIZATION)
        .and_then(|value| value.to_str().ok())
        .and_then(|value| value.split_once(' '))
        .filter(|(scheme, _)| scheme.eq_ignore_ascii_case("basic"))
        .map(|(_, credentials)| credentials.trim());

    let Some(sent) = sent else {
        return Err(unauthorized(headers, "sign in"));
    };

    match auth.check(peer, Attempt::Basic(sent)).await {
        Check::Accepted => Ok(()),
        Check::Refused => Err(unauthorized(headers, "sign in")),
        Check::Limited => Err(too_many_attempts()),
    }
}

/// A Basic challenge makes a browser show its own prompt, even for `fetch`, so the page's
/// script, which says who it is, gets none. Clients that send credentials only after a
/// challenge (GNU wget) still get it.
fn unauthorized(headers: &HeaderMap, message: &'static str) -> Rejection {
    let rejection = Rejection::new(StatusCode::UNAUTHORIZED, message);
    let is_page = headers
        .get("x-requested-with")
        .is_some_and(|value| value == "picoguard");

    if is_page {
        return rejection;
    }

    rejection.with_header(header::WWW_AUTHENTICATE, "Basic realm=\"picoguard\"")
}

fn too_many_attempts() -> Rejection {
    Rejection::new(
        StatusCode::TOO_MANY_REQUESTS,
        "too many attempts, try again later",
    )
}

fn unix_now() -> u64 {
    SystemTime::now()
        .duration_since(UNIX_EPOCH)
        .unwrap_or_default()
        .as_secs()
}

/// What `/api/querylog` is asked for: `limit`, `search` (part of a name, a client address or a
/// device name) and `result` (`blocked` or `allowed`).
struct LogQuery {
    limit: usize,
    search: String,
    result: Option<LogResult>,
}

enum LogResult {
    Blocked,
    NotBlocked,
}

impl LogQuery {
    fn parse(query: Option<&str>) -> Result<LogQuery, Rejection> {
        let bad = |message: &'static str| Rejection::new(StatusCode::BAD_REQUEST, message);
        let mut wanted = LogQuery {
            limit: DEFAULT_QUERY_LOG_LIMIT,
            search: String::new(),
            result: None,
        };

        for (key, value) in query
            .unwrap_or_default()
            .split('&')
            .filter_map(|pair| pair.split_once('='))
        {
            match key {
                "limit" => {
                    wanted.limit = value.parse().map_err(|_| bad("limit must be a number"))?;
                }

                "search" => {
                    wanted.search = percent_decoded(value)
                        .ok_or_else(|| bad("search is not valid text"))?
                        .trim()
                        .to_lowercase();
                }

                "result" => {
                    wanted.result = match value {
                        "" => None,
                        "blocked" => Some(LogResult::Blocked),
                        "allowed" => Some(LogResult::NotBlocked),
                        _ => return Err(bad("result must be blocked or allowed")),
                    };
                }

                _ => {}
            }
        }

        wanted.limit = wanted.limit.min(MAX_QUERY_LOG_ANSWER);

        Ok(wanted)
    }

    fn is_filtered(&self) -> bool {
        self.result.is_some() || !self.search.is_empty()
    }

    fn matches(&self, view: &LogEntryView) -> bool {
        let is_blocked = matches!(
            view.entry.result,
            QueryResult::BlockedRequest | QueryResult::BlockedResponse
        );
        let result_fits = match self.result {
            None => true,
            Some(LogResult::Blocked) => is_blocked,
            Some(LogResult::NotBlocked) => !is_blocked,
        };

        result_fits
            && (view.entry.qname.contains(&self.search)
                || view
                    .name
                    .as_ref()
                    .is_some_and(|name| name.to_lowercase().contains(&self.search))
                || view.entry.client.to_string().contains(&self.search))
    }
}

/// The text of a query parameter as `encodeURIComponent` sends it; `None` for a broken escape
/// or text that is not UTF-8.
fn percent_decoded(value: &str) -> Option<String> {
    let mut bytes = Vec::with_capacity(value.len());
    let mut rest = value.as_bytes();

    while let Some((&first, tail)) = rest.split_first() {
        if first != b'%' {
            bytes.push(first);
            rest = tail;
            continue;
        }

        let (hex, tail) = tail.split_at_checked(2)?;
        let digit = |byte: u8| char::from(byte).to_digit(16);
        bytes.push(u8::try_from(digit(hex[0])? * 16 + digit(hex[1])?).ok()?);
        rest = tail;
    }

    String::from_utf8(bytes).ok()
}

/// Empty, or a colon and a port number.
fn is_port_suffix(suffix: &str) -> bool {
    match suffix.strip_prefix(':') {
        None => suffix.is_empty(),
        Some(port) => {
            port.bytes().all(|digit| digit.is_ascii_digit()) && port.parse::<u16>().is_ok()
        }
    }
}

/// The page's own origin is `Host`, over HTTP or behind a proxy that adds HTTPS.
fn check_origin(headers: &HeaderMap, host: &str) -> Result<(), Rejection> {
    let Some(origin) = headers.get(header::ORIGIN) else {
        return Ok(());
    };

    let is_own_origin = origin
        .to_str()
        .ok()
        .and_then(|origin| {
            origin
                .strip_prefix("http://")
                .or_else(|| origin.strip_prefix("https://"))
        })
        .is_some_and(|origin_host| origin_host.eq_ignore_ascii_case(host));

    if is_own_origin {
        return Ok(());
    }

    Err(Rejection::new(
        StatusCode::FORBIDDEN,
        "requests from another origin are refused",
    ))
}

fn check_json_content_type(headers: &HeaderMap) -> Result<(), Rejection> {
    let is_json = headers
        .get(header::CONTENT_TYPE)
        .and_then(|value| value.to_str().ok())
        .and_then(|value| value.split(';').next())
        .is_some_and(|media_type| media_type.trim().eq_ignore_ascii_case("application/json"));

    if is_json {
        return Ok(());
    }

    Err(Rejection::new(
        StatusCode::UNSUPPORTED_MEDIA_TYPE,
        "send Content-Type: application/json",
    ))
}

async fn read_body(
    headers: &HeaderMap,
    body: Incoming,
    max_bytes: usize,
) -> Result<Bytes, Rejection> {
    let too_large = || {
        Rejection::new(
            StatusCode::PAYLOAD_TOO_LARGE,
            format!("the body is limited to {} KiB", max_bytes / 1024),
        )
    };

    let declared = headers
        .get(header::CONTENT_LENGTH)
        .and_then(|value| value.to_str().ok())
        .and_then(|value| value.parse::<usize>().ok());
    if declared.is_some_and(|length| length > max_bytes) {
        return Err(too_large());
    }

    let Ok(collected) = timeout(BODY_TIMEOUT, Limited::new(body, max_bytes).collect()).await else {
        return Err(Rejection::new(
            StatusCode::REQUEST_TIMEOUT,
            "the body was not sent in time",
        ));
    };

    match collected {
        Ok(collected) => Ok(collected.to_bytes()),

        Err(error) if error.downcast_ref::<LengthLimitError>().is_some() => Err(too_large()),

        Err(_) => Err(Rejection::new(
            StatusCode::BAD_REQUEST,
            "the body could not be read",
        )),
    }
}

fn method_not_allowed(allowed: &'static str) -> Rejection {
    Rejection::new(StatusCode::METHOD_NOT_ALLOWED, "method not allowed")
        .with_header(header::ALLOW, allowed)
}

fn json<T: Serialize>(status: StatusCode, value: &T) -> Response<Full<Bytes>> {
    let body = serde_json::to_vec(value).unwrap_or_default();

    Response::builder()
        .status(status)
        .header(header::CONTENT_TYPE, "application/json")
        .body(Full::new(Bytes::from(body)))
        .expect("static response is valid")
}

/// No caching, no sniffing, no framing, and a page that talks only to its own server.
fn with_protective_headers(mut response: Response<Full<Bytes>>) -> Response<Full<Bytes>> {
    let headers = response.headers_mut();
    headers.insert(header::CACHE_CONTROL, HeaderValue::from_static("no-store"));
    headers.insert(
        header::X_CONTENT_TYPE_OPTIONS,
        HeaderValue::from_static("nosniff"),
    );
    headers.insert(header::X_FRAME_OPTIONS, HeaderValue::from_static("DENY"));
    headers.insert(
        header::CONTENT_SECURITY_POLICY,
        HeaderValue::from_static(
            "default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src 'self'; connect-src 'self'",
        ),
    );

    response
}

#[derive(Deserialize)]
#[serde(deny_unknown_fields)]
struct LoginRequest {
    user: String,
    password: String,
}

#[derive(Serialize, Deserialize)]
#[serde(deny_unknown_fields)]
struct Empty {}

fn with_cookie(mut response: Response<Full<Bytes>>, cookie: &str) -> Response<Full<Bytes>> {
    if let Ok(cookie) = HeaderValue::from_str(cookie) {
        response.headers_mut().insert(header::SET_COOKIE, cookie);
    }

    response
}

#[derive(Deserialize)]
#[serde(deny_unknown_fields)]
struct PauseRequest {
    minutes: u32,
}

/// The version to install: `{"version": "X.Y.Z"}` and nothing else.
fn install_version(body: &[u8]) -> Option<String> {
    #[derive(Deserialize)]
    #[serde(deny_unknown_fields)]
    struct InstallRequest {
        version: String,
    }

    let request: InstallRequest = object_request(body)?;

    match parse_tag(&request.version) {
        Tag::Release(_) if !request.version.starts_with('v') => Some(request.version),
        Tag::Release(_) | Tag::Suffixed | Tag::Invalid => None,
    }
}

#[derive(Deserialize)]
#[serde(deny_unknown_fields)]
struct RuleRequest {
    name: String,
    action: Action,
}

#[derive(Deserialize)]
#[serde(deny_unknown_fields)]
struct RemoveRequest {
    name: String,
}

/// The longest name of a list the page may give.
const MAX_LIST_NAME_CHARS: usize = 100;

/// A JSON object of `T` and nothing else. A JSON array would also fill a struct, so the first
/// byte must open an object.
fn object_request<T: serde::de::DeserializeOwned>(body: &[u8]) -> Option<T> {
    if body.trim_ascii_start().first() != Some(&b'{') {
        return None;
    }

    serde_json::from_slice(body).ok()
}

/// The download refuses a `user:pass@` before the host, so such a list could only fail.
/// An `@` after the authority belongs to the path or the query and is fine.
fn url_has_userinfo(url: &str) -> bool {
    let after_scheme = url.split_once("://").map_or(url, |(_, rest)| rest);

    after_scheme
        .split(['/', '?', '#'])
        .next()
        .is_some_and(|authority| authority.contains('@'))
}

/// A list name from the page, trimmed; `None` when it is empty.
fn list_name(name: Option<String>) -> Result<Option<String>, Rejection> {
    let Some(name) = name else {
        return Ok(None);
    };
    let name = name.trim();
    if name.chars().count() > MAX_LIST_NAME_CHARS || name.chars().any(char::is_control) {
        return Err(Rejection::new(
            StatusCode::BAD_REQUEST,
            "a list name has at most 100 characters and no control characters",
        ));
    }

    Ok((!name.is_empty()).then(|| name.to_string()))
}

/// A list from the page is always a URL list; its format and caps come from the config file.
#[derive(Deserialize)]
#[serde(deny_unknown_fields)]
struct AddListRequest {
    role: ListRole,
    #[serde(default)]
    name: Option<String>,
    url: String,
    refresh_hours: u32,
}

#[derive(Deserialize)]
#[serde(deny_unknown_fields)]
struct EditListRequest {
    role: ListRole,
    source: String,
    #[serde(default)]
    name: Option<String>,
    #[serde(default)]
    refresh_hours: Option<u32>,
    #[serde(default)]
    enabled: Option<bool>,
}

#[derive(Deserialize)]
#[serde(deny_unknown_fields)]
struct ListSourceRequest {
    role: ListRole,
    source: String,
}

fn list_rejection(error: &ListError) -> Rejection {
    match error {
        ListError::Invalid(reason) => Rejection::new(StatusCode::BAD_REQUEST, reason.clone()),
        ListError::NoSuchList => Rejection::new(StatusCode::NOT_FOUND, "no such list"),
        ListError::ConfigFileOnly => Rejection::new(
            StatusCode::CONFLICT,
            "this list is read from a file: change it in the config file",
        ),
        ListError::AddInFlight => Rejection::new(
            StatusCode::CONFLICT,
            "a list is being added; try again when it is done",
        ),
        ListError::Busy => Rejection::new(StatusCode::CONFLICT, CHANGE_BUSY),
        ListError::OverBudget { .. } => Rejection::new(StatusCode::CONFLICT, list_outcome(error)),
        ListError::Failed { .. } => Rejection::new(StatusCode::BAD_GATEWAY, list_outcome(error)),
        ListError::NotSaved(error) => save_rejection(error),
        ListError::NotApplied => Rejection::new(
            StatusCode::INTERNAL_SERVER_ERROR,
            "the change could not be applied",
        ),
    }
}

/// How a list change from the page ended, as the page shows it.
fn list_outcome(error: &ListError) -> String {
    match error {
        ListError::OverBudget {
            name,
            needs,
            left,
            budget,
        } => {
            let needs = match needs {
                Some(needs) => memory::megabytes(*needs),
                None => format!("more than {}", memory::megabytes(*left)),
            };

            format!(
                "refused: {name} needs {needs}, {} left of {}",
                memory::megabytes(*left),
                memory::megabytes(*budget)
            )
        }

        ListError::Failed { name, reason } => format!("failed: {name}: {reason}"),
        other => format!("failed: {}", list_rejection(other).message),
    }
}

/// A key sent as `null` is `Some(None)`: back to the config file's value.
fn set_or_reset<'de, D, T>(deserializer: D) -> Result<Option<Option<T>>, D::Error>
where
    D: serde::Deserializer<'de>,
    T: Deserialize<'de>,
{
    Option::<T>::deserialize(deserializer).map(Some)
}

/// What a settings change may send: each key set to a value or to `null`, or left out.
#[derive(Deserialize)]
#[serde(deny_unknown_fields)]
struct SettingsRequest {
    #[serde(default, deserialize_with = "set_or_reset")]
    upstream: Option<Option<UpstreamSettings>>,
    #[serde(default, deserialize_with = "set_or_reset")]
    cache: Option<Option<CacheSettings>>,
    #[serde(default, deserialize_with = "set_or_reset")]
    rewrites: Option<Option<Vec<Rewrite>>>,
    #[serde(default, deserialize_with = "set_or_reset")]
    safe_search: Option<Option<bool>>,
    #[serde(default, deserialize_with = "set_or_reset")]
    services: Option<Option<Vec<String>>>,
    #[serde(default, deserialize_with = "set_or_reset")]
    stats: Option<Option<StatsPageSettings>>,
    #[serde(default)]
    versions: Versions,
}

fn rule_rejection(error: RuleError) -> Rejection {
    match error {
        RuleError::NotADomainName => Rejection::new(StatusCode::BAD_REQUEST, NOT_A_DOMAIN_NAME),
        RuleError::TooMany => Rejection::new(
            StatusCode::CONFLICT,
            "too many rules (500); remove some first",
        ),
        RuleError::Busy => Rejection::new(StatusCode::CONFLICT, CHANGE_BUSY),
        RuleError::NoSuchRule => Rejection::new(StatusCode::NOT_FOUND, "no such rule"),
        RuleError::NotApplied => Rejection::new(
            StatusCode::INTERNAL_SERVER_ERROR,
            "the change could not be applied",
        ),
        RuleError::NotSaved(error) => save_rejection(&error),
    }
}

fn change_rejection(error: &ChangeError) -> Rejection {
    match error {
        ChangeError::Invalid(reason) => Rejection::new(StatusCode::BAD_REQUEST, reason.clone()),
        ChangeError::Busy => Rejection::new(StatusCode::CONFLICT, CHANGE_BUSY),
        ChangeError::Outdated => Rejection::new(
            StatusCode::CONFLICT,
            "this was changed meanwhile; look at it again and repeat the change",
        ),
        ChangeError::UpstreamBusy => Rejection::new(
            StatusCode::CONFLICT,
            "the previous upstream change is still finishing; try again in a few seconds",
        ),
        ChangeError::NotSaved(error) => save_rejection(error),
        ChangeError::NotApplied => Rejection::new(
            StatusCode::INTERNAL_SERVER_ERROR,
            "the change could not be applied",
        ),
        ChangeError::OverBudget(reason) => Rejection::new(StatusCode::CONFLICT, reason.clone()),
        ChangeError::Unavailable(reason) => Rejection::new(StatusCode::BAD_GATEWAY, reason.clone()),
    }
}

/// A change that cannot be saved is not applied either.
fn save_rejection(error: &SaveError) -> Rejection {
    let status = match error {
        SaveError::TooLarge => StatusCode::BAD_REQUEST,
        SaveError::Failed(_) => StatusCode::SERVICE_UNAVAILABLE,
    };

    Rejection::new(status, error.to_string())
}

/// The days (7, 30 or 90) and the viewer's offset from UTC in seconds, from `days=` and
/// `offset=` (minutes east of UTC, none for UTC, cut to the zones that exist).
fn history_params(query: Option<&str>) -> Result<(u32, i32), Rejection> {
    let mut days = None;
    let mut offset_minutes = 0;

    for pair in query.unwrap_or_default().split('&') {
        if let Some(value) = pair.strip_prefix("days=") {
            days = value
                .parse()
                .ok()
                .filter(|days| HISTORY_DAYS.contains(days));
        } else if let Some(value) = pair.strip_prefix("offset=") {
            offset_minutes = value.parse::<i32>().map_err(|_| {
                Rejection::new(
                    StatusCode::BAD_REQUEST,
                    "offset must be the minutes east of UTC",
                )
            })?;
        }
    }

    let days =
        days.ok_or_else(|| Rejection::new(StatusCode::BAD_REQUEST, "days must be 7, 30 or 90"))?;
    let offset_minutes = offset_minutes.clamp(-MAX_OFFSET_MINUTES, MAX_OFFSET_MINUTES);

    Ok((days, offset_minutes * 60))
}

/// The `name` of the query, normalized; `None` when missing or not a domain name. The value is
/// used as sent: a valid name never needs percent-encoding, so a `%` or `+` makes it invalid.
fn name_param(query: Option<&str>) -> Option<String> {
    query?
        .split('&')
        .find_map(|pair| pair.strip_prefix("name="))
        .and_then(normalized_name)
}

#[derive(Serialize)]
struct RulesView<'a> {
    rules: &'a [ButtonRule],
    config_rules: &'a [String],
    max: usize,
}

/// Where a value in force comes from.
#[derive(Serialize)]
#[serde(rename_all = "lowercase")]
enum Source {
    Page,
    File,
}

impl Source {
    fn of<T>(page_value: &Option<T>) -> Source {
        match page_value {
            Some(_) => Source::Page,
            None => Source::File,
        }
    }
}

#[derive(Serialize)]
struct SettingsView<'a> {
    file: String,
    /// Why the saved file was not used at start, until a save replaces it.
    error: Option<String>,
    can_save: bool,
    upstream: UpstreamSetting<'a>,
    cache: CacheSetting,
    rewrites: RewritesSetting<'a>,
    safe_search: SafeSearchSetting,
    services: ServicesSetting<'a>,
    stats: StatsSetting,
    versions: Versions,
    /// The estimate of the whole process and the budget it is admitted against (plan D6).
    memory: Memory,
}

#[derive(Serialize)]
struct UpstreamSetting<'a> {
    servers: &'a [String],
    bootstrap: &'a [IpAddr],
    from: Source,
}

#[derive(Serialize)]
struct CacheSetting {
    #[serde(flatten)]
    values: CacheSettings,
    from: Source,
}

#[derive(Serialize)]
struct RewritesSetting<'a> {
    entries: &'a [Rewrite],
    from: Source,
}

#[derive(Serialize)]
struct SafeSearchSetting {
    on: bool,
    from: Source,
}

#[derive(Serialize)]
struct ServicesSetting<'a> {
    block: &'a [String],
    from: Source,
}

#[derive(Serialize)]
struct StatsSetting {
    retention_days: u32,
    from: Source,
}

#[derive(Serialize)]
struct ExplainView {
    name: String,
    /// `rewritten`, `blocked`, `allowed` or `none`.
    decision: &'static str,
    list: Option<String>,
    rule: Option<String>,
}

#[derive(Serialize)]
struct InstallStarted {
    install: &'static str,
}

#[derive(Serialize)]
struct PauseView {
    paused: bool,
    seconds_left: Option<u64>,
    /// Unix seconds.
    until: Option<u64>,
}

#[derive(Serialize)]
struct RefreshView {
    refresh: &'static str,
}

#[derive(Serialize)]
struct ClearedView {
    cleared: usize,
}

#[derive(Serialize)]
struct StatsClearedView {
    cleared: bool,
    /// Why the cleared statistics could not be written to their file at once; they are
    /// written again with the next hourly save.
    save_error: Option<String>,
}

#[derive(Serialize)]
struct QueryLogClearedView {
    cleared: bool,
}

#[derive(Serialize)]
struct HistoryView {
    /// Oldest first; the last day is today in the viewer's time zone.
    days: Vec<DailyBucket>,
    retention_days: u32,
}

/// A top list is a Space-Saving summary: counts may be too high by up to `max_error`.
#[derive(Serialize)]
struct TopList<'a, K> {
    approximate: bool,
    entries: &'a [TopEntry<K>],
}

impl<'a, K> TopList<'a, K> {
    fn of(entries: &'a [TopEntry<K>]) -> TopList<'a, K> {
        TopList {
            approximate: true,
            entries,
        }
    }
}

/// The top clients, each with its device name: a `TopList` of clients plus `name`.
#[derive(Serialize)]
struct ClientList<'a> {
    approximate: bool,
    entries: Vec<ClientView<'a>>,
}

#[derive(Serialize)]
struct ClientView<'a> {
    #[serde(flatten)]
    entry: &'a TopEntry<IpAddr>,
    name: Option<Box<str>>,
}

#[derive(Serialize)]
struct LogEntryView {
    #[serde(flatten)]
    entry: QueryLogEntry,
    name: Option<Box<str>>,
}

#[derive(Serialize)]
struct ListView {
    name: String,
    kind: Role,
    format: Option<ListFormat>,
    rules: usize,
    /// Seconds since the copy in force was loaded or last confirmed current.
    age_seconds: Option<u64>,
    last_error: Option<String>,
    enabled: bool,
    refresh_hours: u32,
    /// The URL or path; with `kind`, what names the list in a change. Left out without a
    /// password.
    #[serde(skip_serializing_if = "Option::is_none")]
    source: Option<String>,
    /// A URL list, which the page may change; a path list is changed in the config file.
    editable: bool,
    from: Source,
    heap_bytes: usize,
}

impl ListView {
    /// Without the source, nothing that may hold it is shown either: a name taken from the
    /// URL becomes its host, and an error is never shown, since a part of the address can be
    /// in any of them (a bad relative redirect names its path).
    fn of(status: ListStatus, with_source: bool) -> ListView {
        let name = if with_source || !status.is_url || status.name != status.source {
            status.name
        } else {
            url_host(&status.source).to_string()
        };
        let last_error = status.last_error.map(|error| {
            if with_source {
                error
            } else {
                HIDDEN_LIST_ERROR.to_string()
            }
        });

        ListView {
            name,
            kind: status.role,
            format: status.format,
            rules: status.rules,
            age_seconds: status.checked.map(|checked| checked.elapsed().as_secs()),
            last_error,
            enabled: status.enabled,
            refresh_hours: status.refresh_hours,
            source: with_source.then_some(status.source),
            editable: status.is_url,
            from: if status.from_page {
                Source::Page
            } else {
                Source::File
            },
            heap_bytes: status.bytes.heap,
        }
    }
}

/// The host of a list URL, without a user, port, path or query.
fn url_host(url: &str) -> &str {
    let after_scheme = url.split_once("://").map_or(url, |(_, rest)| rest);
    let authority = after_scheme
        .split(['/', '?', '#'])
        .next()
        .unwrap_or_default();
    let host_and_port = authority
        .rsplit_once('@')
        .map_or(authority, |(_, host)| host);

    match host_and_port.strip_prefix('[') {
        Some(bracketed) => bracketed.split(']').next().unwrap_or_default(),
        None => host_and_port.split(':').next().unwrap_or_default(),
    }
}

/// The list added last from the page: `checking`, then `added`, `refused: ...` or
/// `failed: ...`.
#[derive(Serialize)]
struct PendingView {
    kind: Role,
    name: Option<String>,
    source: String,
    state: String,
}

impl PendingView {
    fn of(list: PendingList) -> PendingView {
        PendingView {
            kind: match list.role {
                ListRole::Block => Role::Blocklist,
                ListRole::Allow => Role::Allowlist,
            },
            name: list.name,
            source: list.url,
            state: match &list.outcome {
                None => "checking".to_string(),
                Some(Ok(())) => "added".to_string(),
                Some(Err(error)) => list_outcome(error),
            },
        }
    }
}

#[derive(Serialize)]
struct AddStarted {
    list: &'static str,
}

#[derive(Serialize)]
struct UpstreamView {
    label: String,
    kind: ServerKind,
    answered: u64,
    failed: u64,
    /// Milliseconds over the answers; `null` before the first one.
    avg_ms: Option<f64>,
}

impl UpstreamView {
    fn of(server: ServerTally) -> UpstreamView {
        UpstreamView {
            label: server.label,
            kind: server.kind,
            answered: server.tally.answered,
            failed: server.tally.failed,
            avg_ms: server.tally.average_ms(),
        }
    }
}

#[derive(Serialize)]
struct ListsView {
    /// `page` when the saved settings hold the lists, even none at all.
    from: Source,
    lists: Vec<ListView>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pending: Option<PendingView>,
    memory: Memory,
}

#[derive(Serialize)]
struct QueryLogView {
    entries: Vec<LogEntryView>,
}

#[derive(Serialize)]
struct StatusView<'a> {
    version: &'static str,
    update: UpdateView,
    /// Unix seconds: the start, or the last clear, that the counters and lists count from.
    since: u64,
    /// How many days the history keeps, so the page knows which ranges it can offer.
    retention_days: u32,
    counters: &'a Counters,
    /// Of answered queries, blocked by a request or a response rule; one decimal.
    blocked_percent: f64,
    /// Oldest first; the last bucket is the current UTC hour.
    hourly: &'a [HourlyBucket],
    /// Why the top lists are left out: set only while no password is configured.
    #[serde(skip_serializing_if = "Option::is_none")]
    limited: Option<&'static str>,
    #[serde(skip_serializing_if = "Option::is_none")]
    top_queried: Option<TopList<'a, Box<str>>>,
    #[serde(skip_serializing_if = "Option::is_none")]
    top_blocked: Option<TopList<'a, Box<str>>>,
    #[serde(skip_serializing_if = "Option::is_none")]
    top_clients: Option<ClientList<'a>>,
    /// Left out with the top lists: a DoH address can carry a private provider profile ID.
    #[serde(skip_serializing_if = "Option::is_none")]
    upstreams: Option<Vec<UpstreamView>>,
    #[serde(skip_serializing_if = "Option::is_none")]
    cache: Option<CacheSize>,
    /// Left out with the top lists: a failed write names a path.
    #[serde(skip_serializing_if = "Option::is_none")]
    stats_saving: Option<SaveStatus>,
    lists: Vec<ListView>,
    generation: u64,
    pause: PauseView,
}

fn blocked_percent(counters: &Counters) -> f64 {
    if counters.total == 0 {
        return 0.0;
    }

    let blocked = counters.blocked_request + counters.blocked_response;

    (blocked as f64 * 1000.0 / counters.total as f64).round() / 10.0
}

#[cfg(test)]
mod tests {
    use std::path::PathBuf;

    use tokio::io::{AsyncReadExt, AsyncWriteExt};

    use super::*;
    use crate::lists::Names;
    use crate::settings::{Saved, Settings};
    use crate::stage::{StageSetup, StageTiming};
    use crate::update::Build;
    use crate::upstream::tls::Tls;

    fn web_with_names(names: &[&str]) -> Web {
        let mut config = Config::default();
        config.web.hostnames = names.iter().map(|name| name.to_string()).collect();

        web_for(&config)
    }

    fn web_for(config: &Config) -> Web {
        let policy = Arc::new(Policy::new());
        let saved = Saved::new(config.clone(), Settings::default(), None);
        let lists = Arc::new(ListControl::new(Arc::clone(&policy), Arc::new(saved)));
        let updates = Arc::new(Updates::new(Build::current()));
        let stager = Stager::new(
            StageSetup {
                target: None,
                base_url: String::new(),
                state_dir: PathBuf::from("/nonexistent"),
                installer_dir: PathBuf::from("/nonexistent"),
                key: [0; 32],
                max_binary_bytes: 0,
                timing: StageTiming::default(),
            },
            Arc::clone(&updates),
            Names::Resolver(Arc::new(|_| {
                Box::pin(async { Err(std::io::Error::other("no DNS in this test")) })
            })),
            Arc::new(Tls::with_webpki_roots()),
        );

        Web::new(
            config,
            Pipeline::new(config, Arc::clone(&policy)).unwrap(),
            Arc::new(StatsSaver::disabled()),
            policy,
            lists,
            updates,
            stager,
        )
        .unwrap()
    }

    #[test]
    fn host_must_be_an_ip_literal_or_a_configured_name() {
        let web = web_with_names(&["Picoguard.lan"]);

        for good in [
            "192.168.1.2",
            "192.168.1.2:8080",
            "127.0.0.1:1",
            "[::1]",
            "[fe80::1]:8080",
            "[2001:db8::1]:65535",
            "picoguard.lan",
            "PICOGUARD.LAN:8080",
        ] {
            assert!(web.is_known_host(good), "{good}");
        }

        for bad in [
            "",
            "evil.example",
            "evil.example:8080",
            "picoguard.lan.evil.example",
            "192.168.1.2:",
            "192.168.1.2:80:80",
            "192.168.1.2:http",
            "192.168.1.2:65536",
            "192.168.1.2.evil.example",
            "0x7f.1",
            "1.2.3",
            "::1",
            "[::1",
            "[::1]x",
            "[::1]:",
            "[evil]:80",
            "[fe80::1%eth0]",
            "localhost",
        ] {
            assert!(!web.is_known_host(bad), "{bad}");
        }
    }

    #[test]
    fn config_rules_are_shared_with_the_config() {
        let config = Config {
            rules: (0..1000)
                .map(|index| format!("||rule{index}.example^"))
                .collect::<Vec<_>>()
                .into(),
            ..Config::default()
        };

        let web = web_for(&config);

        assert!(Arc::ptr_eq(&web.config_rules, &config.rules));
    }

    #[test]
    fn the_origin_must_be_the_page_itself() {
        let check = |origin: Option<&str>, host: &str| {
            let mut headers = HeaderMap::new();
            if let Some(origin) = origin {
                headers.insert(header::ORIGIN, HeaderValue::from_str(origin).unwrap());
            }

            check_origin(&headers, host).is_ok()
        };

        assert!(check(None, "192.168.1.2:8080"));
        assert!(check(Some("http://192.168.1.2:8080"), "192.168.1.2:8080"));
        assert!(check(Some("http://Picoguard.lan"), "picoguard.lan"));
        assert!(!check(Some("http://evil.example"), "192.168.1.2:8080"));
        assert!(!check(Some("http://192.168.1.2:8081"), "192.168.1.2:8080"));
        // Behind a proxy that adds HTTPS.
        assert!(check(Some("https://dns.home.example"), "dns.home.example"));
        assert!(!check(Some("https://evil.example"), "dns.home.example"));
        assert!(!check(Some("null"), "192.168.1.2:8080"));
        assert!(!check(Some(""), "192.168.1.2:8080"));
    }

    #[test]
    fn a_search_text_is_percent_decoded() {
        assert_eq!(
            percent_decoded("tv%20r%C3%B6om").as_deref(),
            Some("tv röom")
        );
        assert_eq!(percent_decoded("fd00%3A%3a1").as_deref(), Some("fd00::1"));

        for broken in ["%", "%2", "%zz", "%ff", "%+1"] {
            assert_eq!(percent_decoded(broken), None, "{broken}");
        }
    }

    #[test]
    fn json_is_the_only_accepted_content_type() {
        let check = |content_type: Option<&str>| {
            let mut headers = HeaderMap::new();
            if let Some(content_type) = content_type {
                headers.insert(
                    header::CONTENT_TYPE,
                    HeaderValue::from_str(content_type).unwrap(),
                );
            }

            check_json_content_type(&headers).is_ok()
        };

        assert!(check(Some("application/json")));
        assert!(check(Some("Application/JSON; charset=utf-8")));
        assert!(!check(None));
        assert!(!check(Some("text/plain")));
        assert!(!check(Some("application/x-www-form-urlencoded")));
        assert!(!check(Some("multipart/form-data; boundary=x")));
        assert!(!check(Some("application/jsonp")));
    }

    #[test]
    fn a_list_url_shows_only_its_host() {
        for (url, host) in [
            ("https://lists.example/a/token/list.txt", "lists.example"),
            (
                "https://user:pass@lists.example:8443/x?key=1",
                "lists.example",
            ),
            ("http://[2001:db8::1]:8080/list", "2001:db8::1"),
            ("https://lists.example?key=1", "lists.example"),
        ] {
            assert_eq!(url_host(url), host, "{url}");
        }
    }

    fn status_of(name: &str, source: &str, last_error: &str) -> ListStatus {
        ListStatus {
            name: name.to_string(),
            role: Role::Blocklist,
            source: source.to_string(),
            is_url: true,
            from_page: false,
            enabled: true,
            refresh_hours: 24,
            bytes: Default::default(),
            format: None,
            rules: 0,
            checked: None,
            last_error: Some(last_error.to_string()),
        }
    }

    #[test]
    fn without_the_source_no_error_is_shown() {
        let source = "https://lists.example/token/list.txt";
        let hidden = ListView::of(
            status_of(
                source,
                source,
                "invalid redirect to \"https://cdn.example/t\"",
            ),
            false,
        );
        let named = ListView::of(status_of("Ads", source, "HTTP status 503"), false);
        let relative = ListView::of(status_of("Ads", source, "invalid list URL: /token"), false);
        let signed_in = ListView::of(status_of(source, source, "invalid list URL"), true);

        assert_eq!(hidden.name, "lists.example");
        assert_eq!(hidden.last_error.as_deref(), Some(HIDDEN_LIST_ERROR));
        assert_eq!(named.name, "Ads");
        assert_eq!(named.last_error.as_deref(), Some(HIDDEN_LIST_ERROR));
        assert_eq!(relative.last_error.as_deref(), Some(HIDDEN_LIST_ERROR));
        assert_eq!(signed_in.name, source);
        assert_eq!(signed_in.last_error.as_deref(), Some("invalid list URL"));
    }

    #[test]
    fn the_blocked_share_has_one_decimal() {
        let share = |blocked_request, blocked_response, total| {
            blocked_percent(&Counters {
                blocked_request,
                blocked_response,
                total,
                ..Counters::default()
            })
        };

        assert_eq!(share(0, 0, 0), 0.0);
        assert_eq!(share(1, 0, 3), 33.3);
        assert_eq!(share(1, 1, 3), 66.7);
        assert_eq!(share(5, 5, 10), 100.0);
    }

    #[test]
    fn a_client_holds_at_most_its_share_of_the_slots() {
        let connections = Arc::new(Connections::new());
        let ip = |text: &str| text.parse::<IpAddr>().unwrap();

        let held: Vec<Slot> = (0..MAX_CONNECTIONS_PER_CLIENT)
            .map(|_| connections.admit(ip("192.0.2.1")).unwrap())
            .collect();

        assert!(connections.admit(ip("192.0.2.1")).is_none());
        assert!(connections.admit(ip("192.0.2.2")).is_some());

        drop(held);

        assert!(connections.admit(ip("192.0.2.1")).is_some());
    }

    #[test]
    fn all_addresses_of_one_ipv6_64_share_one_client_share() {
        let connections = Arc::new(Connections::new());
        let held: Vec<Slot> = (1..=MAX_CONNECTIONS_PER_CLIENT as u16)
            .map(|index| {
                connections
                    .admit(IpAddr::V6(Ipv6Addr::new(0xfe80, 0, 0, 0, 0, 0, 0, index)))
                    .unwrap()
            })
            .collect();

        assert!(connections.admit("fe80::99".parse().unwrap()).is_none());
        assert!(
            connections
                .admit("fe80:0:0:1::1".parse().unwrap())
                .is_some()
        );

        drop(held);
    }

    const SHORT: Duration = Duration::from_millis(300);

    /// One request to a server on short times that answers `body` after `work`; what was read
    /// after `client_waits`, and how long the server kept the connection.
    async fn served_after(
        method: &str,
        work: Duration,
        body: Vec<u8>,
        client_waits: Duration,
    ) -> (Vec<u8>, Duration) {
        let listener = TcpListener::bind("127.0.0.1:0").await.unwrap();
        let mut client = TcpStream::connect(listener.local_addr().unwrap())
            .await
            .unwrap();
        let (stream, _) = listener.accept().await.unwrap();
        let body = Bytes::from(body);
        let started = Instant::now();
        let served = tokio::spawn(async move {
            let times = Times {
                client: SHORT,
                change: Duration::from_secs(60),
            };
            serve_request(stream, times, |_| {
                let body = body.clone();

                async move {
                    tokio::time::sleep(work).await;

                    Response::new(Full::new(body))
                }
            })
            .await;

            started.elapsed()
        });
        let request = format!("{method} / HTTP/1.1\r\nHost: x\r\nContent-Length: 0\r\n\r\n");
        client.write_all(request.as_bytes()).await.unwrap();
        tokio::time::sleep(client_waits).await;
        let mut read = Vec::new();
        let _ = client.read_to_end(&mut read).await;

        (read, served.await.unwrap())
    }

    #[tokio::test]
    async fn a_change_slower_than_the_connection_timeout_is_answered_and_a_read_is_not() {
        let (answered, _) = served_after("POST", SHORT * 3, b"done".to_vec(), Duration::ZERO).await;
        let (cut, kept) = served_after("GET", SHORT * 30, b"done".to_vec(), Duration::ZERO).await;

        assert!(answered.ends_with(b"done"), "{answered:?}");
        assert!(cut.is_empty(), "{cut:?}");
        assert!(kept < SHORT * 20, "{kept:?}");
    }

    #[tokio::test]
    async fn a_client_that_does_not_read_the_answer_to_a_change_is_cut_off() {
        let large = vec![b'x'; 64 * 1024 * 1024];

        let (read, kept) = served_after("POST", Duration::ZERO, large.clone(), SHORT * 6).await;

        assert!(read.len() < large.len());
        assert!(kept < SHORT * 5, "{kept:?}");
    }

    #[test]
    fn no_more_than_all_slots_are_handed_out_and_the_table_does_not_grow() {
        let connections = Arc::new(Connections::new());
        let held: Vec<Slot> = (0..MAX_CONNECTIONS as u8)
            .map(|index| connections.admit(IpAddr::from([10, 0, 0, index])).unwrap())
            .collect();

        assert!(connections.admit("10.0.1.1".parse().unwrap()).is_none());
        assert_eq!(connections.open.lock().unwrap().capacity(), MAX_CONNECTIONS);

        drop(held);

        assert!(connections.open.lock().unwrap().is_empty());
    }
}
