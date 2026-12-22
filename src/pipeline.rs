//! What happens to one client query:
//!
//! 1. normalize the request and handle the special cases;
//! 2. request filtering;
//! 3. cache lookup (a hit goes straight to 6);
//! 4. coalescing: one upstream query per distinct question in flight;
//! 5. upstream;
//! 6. response filtering, always under the policy current at delivery;
//! 7. cache insert and the client reply.

use std::collections::HashMap;
use std::net::{IpAddr, Ipv4Addr, Ipv6Addr, SocketAddr};
use std::ops::ControlFlow;
use std::sync::atomic::{AtomicBool, Ordering};
use std::sync::{Arc, Mutex};
use std::time::{Duration, Instant};

use serde::Serialize;
use tokio::sync::oneshot;
use tokio::time::timeout_at;

use crate::budget::{Budget, Charge};
use crate::cache::{Cache, CacheKey, EntryToken, Memo, Ttls};
use crate::config::{CacheConfig, Cidr, Config, is_allowed};
use crate::dns::build::{self, Protocol, Reply, ReplyParts, TtlRule};
use crate::dns::wire::{
    Header, Name, Query, QueryError, ResponseInfo, chain_end, flags, rcode, rtype,
};
use crate::filter::engine::{BlockedAnswer, Decision, Verdict, blocked_answer};
use crate::names::DeviceNames;
use crate::policy::{Policy, PolicyView};
use crate::rewrites::{ADDRESS_TTL, By, Found, MAX_TARGET_TTL, Rewrites};
use crate::stats::{Event, QueryResult, Stats, StatsSettings};
use crate::stats_store::{SavedStats, SavedUpstream};
use crate::upstream::{Answered, SharedUpstreams, Tally, UpstreamError, Upstreams};

/// Reverse lookups of these ranges go to the local resolver.
const PRIVATE_NETWORKS: [&str; 7] = [
    "10.0.0.0/8",
    "172.16.0.0/12",
    "192.168.0.0/16",
    "100.64.0.0/10",
    "169.254.0.0/16",
    "fc00::/7",
    "fe80::/10",
];
/// The reverse zones of RFC 6303 that are served locally: a name at or under one of them is
/// answered like the reverse name of a private address, DNS-SD browse names included.
const PRIVATE_REVERSE_ZONES: [&str; 11] = [
    "10.in-addr.arpa",
    "168.192.in-addr.arpa",
    "127.in-addr.arpa",
    "254.169.in-addr.arpa",
    "d.f.ip6.arpa",
    "c.f.ip6.arpa",
    "8.e.f.ip6.arpa",
    "9.e.f.ip6.arpa",
    "a.e.f.ip6.arpa",
    "b.e.f.ip6.arpa",
    "1.0.0.0.0.0.0.0.0.0.0.0.0.0.0.0.0.0.0.0.0.0.0.0.0.0.0.0.0.0.0.0.ip6.arpa",
];
const IPV4_REVERSE_LABELS: usize = 6;
const IPV6_REVERSE_LABELS: usize = 34;
/// The lookups a reply settled again when it is written may wait for, each started because
/// the rewrites, SafeSearch or a pause changed what the question needs while the one before
/// waited.
const MAX_LOOKUPS: usize = 3;

/// What the steps that need no waiting settled.
#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum Quick {
    /// A reply is in the output buffer.
    Replied,
    /// Nothing to send.
    Dropped,
    /// Steps 4 to 7 are needed: call `Pipeline::answer`.
    NeedsUpstream,
}

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
enum Route {
    Default,
    Local,
}

#[derive(Clone, Copy)]
struct Asker {
    client: IpAddr,
    started: Instant,
}

impl Asker {
    fn new(client: IpAddr) -> Asker {
        Asker {
            client,
            started: Instant::now(),
        }
    }
}

/// What answered a query without waiting, and how it counts.
#[derive(Debug, Clone, Copy, PartialEq, Eq)]
enum Settled {
    /// The configuration decides this one, whatever the policy.
    Static(QueryResult),
    Blocked(QueryResult),
    Cached(QueryResult),
}

impl Settled {
    fn result(self) -> QueryResult {
        match self {
            Settled::Static(result) | Settled::Blocked(result) | Settled::Cached(result) => result,
        }
    }
}

/// How `Pipeline::rewrite` left a rewritten query.
enum Rewritten {
    /// The reply is in the output buffer.
    Answered,
    /// The reply for the target name is not cached: it is to be looked up.
    NeedsTarget,
}

enum RewriteTo {
    Addresses(Vec<IpAddr>),
    Target(Box<Name>),
}

#[derive(Debug, Clone, Copy)]
struct Counted {
    result: QueryResult,
    server: Option<u8>,
}

impl Counted {
    fn of(result: QueryResult) -> Counted {
        Counted {
            result,
            server: None,
        }
    }
}

/// What is left to do once `Pipeline::finish` has built a reply: count the query with
/// `Pipeline::count`, after the reply has been chosen for good.
#[must_use]
pub struct Finished(Option<Counted>);

#[derive(Debug, Clone, Copy)]
enum Source {
    /// A cache hit; `stale` when it was served from the optimistic window.
    Cache { stale: bool },
    /// The upstream that gave the reply. `None` for the local resolver.
    Upstream(Option<u8>),
}

impl Source {
    fn server(self) -> Option<u8> {
        match self {
            Source::Cache { .. } => None,
            Source::Upstream(server) => server,
        }
    }
}

#[derive(Debug, Clone, Copy)]
enum Failure {
    Upstream,
    Overloaded,
}

/// An upstream reply held until every waiting client has its answer.
struct Delivery {
    bytes: Vec<u8>,
    info: ResponseInfo,
    /// The cache entry made from these bytes, if they were cached.
    cached_as: Option<EntryToken>,
    /// How old the bytes were when they were received: a cache hit has been cached for a while.
    age_secs_when_received: u32,
    received: Instant,
    source: Source,
    /// The TTL settings of the cache the bytes were taken from or put into, read under the
    /// same lock, so a cache replaced meanwhile cannot mix its settings into this reply.
    ttls: Ttls,
    _charge: Charge,
}

impl Delivery {
    fn new(
        bytes: Vec<u8>,
        info: ResponseInfo,
        cached_as: Option<EntryToken>,
        age_secs_when_received: u32,
        source: Source,
        ttls: Ttls,
        charge: Charge,
    ) -> Delivery {
        Delivery {
            bytes,
            info,
            cached_as,
            age_secs_when_received,
            received: Instant::now(),
            source,
            ttls,
            _charge: charge,
        }
    }

    fn age_secs(&self) -> u32 {
        let waited = u32::try_from(self.received.elapsed().as_secs()).unwrap_or(u32::MAX);

        self.age_secs_when_received.saturating_add(waited)
    }

    fn is_stale(&self) -> bool {
        matches!(self.source, Source::Cache { stale: true })
    }

    fn parts(&self) -> ReplyParts<'_> {
        ReplyParts {
            bytes: &self.bytes,
            ttl_offsets: &self.info.ttl_offsets,
            extended_rcode: self.info.extended_rcode,
        }
    }
}

type Outcome = Result<Arc<Delivery>, Failure>;

/// Why a cache hit could not be held for delivery.
#[derive(Debug, PartialEq, Eq)]
enum Unheld {
    /// No such entry any more: it expired or was evicted since it was found.
    Gone,
    /// The pending-bytes budget cannot hold a copy.
    NoRoom,
}

/// A query that waited for everything except its decision. See `Pipeline::prepare`.
pub struct Prepared(Inner);

enum Inner {
    /// A reply no policy can change: an error, or the answer to a malformed query.
    Final(Vec<u8>),
    /// The compact query, and the upstream reply it waited for or the cache hit it was
    /// answered from. `None`: a static answer, or a block; `finish` asks again if the block
    /// has ended by then.
    Undecided {
        request: Vec<u8>,
        protocol: Protocol,
        asker: Asker,
        delivery: Option<Arc<Delivery>>,
    },
    /// The compact query of a question rewritten to `target`, and the reply for the target
    /// it waited for; `None` when the target got no answer. `finish` builds the answer from
    /// it, never from the policy, while the question is still rewritten to that target.
    Rewritten {
        request: Vec<u8>,
        protocol: Protocol,
        asker: Asker,
        target: Box<Name>,
        delivery: Option<Arc<Delivery>>,
    },
    /// The compact query of a question that got no answer; `finish` writes the SERVFAIL.
    Failed {
        request: Vec<u8>,
        protocol: Protocol,
        asker: Asker,
    },
}

impl Prepared {
    #[cfg(test)]
    pub(crate) fn fixed(reply: Vec<u8>) -> Prepared {
        Prepared(Inner::Final(reply))
    }

    /// The compact query and the asker of a reply that is not final yet.
    fn asked(&self) -> Option<(&[u8], &Asker)> {
        match &self.0 {
            Inner::Final(_) => None,

            Inner::Undecided { request, asker, .. }
            | Inner::Rewritten { request, asker, .. }
            | Inner::Failed { request, asker, .. } => Some((request, asker)),
        }
    }

    /// What the queued reply holds until it is written, for the byte limit of a queue. The
    /// upstream reply is also charged to the pending-bytes budget for as long as it is held.
    pub fn held_bytes(&self) -> usize {
        match &self.0 {
            Inner::Final(_) => 0,

            Inner::Undecided {
                request, delivery, ..
            }
            | Inner::Rewritten {
                request, delivery, ..
            } => match delivery {
                Some(delivery) => delivery.bytes.len(),
                None => request.len(),
            },

            Inner::Failed { request, .. } => request.len(),
        }
    }
}

#[derive(Default)]
struct Inflight {
    queries: HashMap<Vec<u8>, Vec<oneshot::Sender<Outcome>>>,
    /// How many of `queries` ask the `[local]` resolver.
    local: usize,
    /// Clients waiting for an upstream reply, coalesced ones included.
    waiting: usize,
    /// Background refreshes of stale entries, each in `queries` with no waiter of its own.
    refreshing: usize,
}

struct WaitingClient {
    pipeline: Arc<Pipeline>,
}

impl Drop for WaitingClient {
    fn drop(&mut self) {
        self.pipeline.inflight.lock().unwrap().waiting -= 1;
    }
}

struct RefreshSlot {
    pipeline: Arc<Pipeline>,
}

impl Drop for RefreshSlot {
    fn drop(&mut self) {
        self.pipeline.inflight.lock().unwrap().refreshing -= 1;
    }
}

#[derive(Debug, Clone, Copy, PartialEq, Eq, Serialize)]
#[serde(rename_all = "lowercase")]
pub enum ServerKind {
    Upstream,
    Local,
}

/// What one server has done since start, for the status page.
#[derive(Debug, Clone, PartialEq)]
pub struct ServerTally {
    pub label: String,
    pub kind: ServerKind,
    pub tally: Tally,
}

/// How many answers the cache holds and the bytes counted against its limit.
#[derive(Debug, Clone, Copy, PartialEq, Eq, Serialize)]
pub struct CacheSize {
    pub entries: usize,
    pub bytes: usize,
}

pub struct Pipeline {
    udp_size: u16,
    resume_limit: Duration,
    refuse_any: bool,
    blocked_ttl: u32,
    max_inflight_queries: usize,
    /// The share of `max_inflight_queries` that lookups to the `[local]` resolver may take, so
    /// a router that does not answer cannot use up the slots of all other names.
    max_local_queries: usize,
    max_waiting_clients: usize,
    max_refreshes: usize,
    blocked_hosts: Vec<Name>,
    bypass_signals: Option<BypassSignals>,
    local_domains: Vec<Name>,
    private_reverse_zones: Vec<Name>,
    private_networks: Vec<Cidr>,
    upstreams: Arc<SharedUpstreams>,
    local_resolver: Option<(SocketAddr, Upstreams)>,
    device_names: Option<Arc<DeviceNames>>,
    cache: Mutex<Cache>,
    /// Looked up under the lock and swapped whole, so no query ever holds the last copy.
    rewrites: Mutex<Arc<Rewrites>>,
    safe_search: AtomicBool,
    inflight: Mutex<Inflight>,
    policy: Arc<Policy>,
    budget: Arc<Budget>,
    stats: Arc<Stats>,
}

impl Pipeline {
    pub fn new(config: &Config, policy: Arc<Policy>) -> Result<Arc<Pipeline>, String> {
        let upstreams = Arc::new(SharedUpstreams::new(Upstreams::from_config(
            &config.upstream,
            &config.limits,
        )?));
        let local_resolver = config.local.resolver.map(|resolver| {
            (
                resolver,
                Upstreams::plain(resolver, &config.upstream, &config.limits),
            )
        });
        let device_names = config
            .local
            .resolver
            .map(|resolver| DeviceNames::new(resolver, &config.upstream, &config.limits));
        // A refresh holds a question slot and, while it waits, one exchange slot of a server.
        // Refreshes take at most half of the smaller pool, so client misses keep the other
        // half; at least one may run, so a single-slot setup still refreshes.
        let refresh_slots = config
            .limits
            .max_inflight_queries
            .min(config.limits.upstream_concurrency);

        Ok(Arc::new(Pipeline {
            udp_size: config.server.udp_size,
            resume_limit: Duration::from_millis(config.upstream.timeout_ms),
            refuse_any: config.refuse_any,
            blocked_ttl: config.blocked_ttl,
            max_inflight_queries: config.limits.max_inflight_queries,
            max_local_queries: (config.limits.max_inflight_queries / 4).max(1),
            max_waiting_clients: config.limits.max_waiting_clients,
            max_refreshes: (refresh_slots / 2).max(1),
            blocked_hosts: parse_names("blocked_hosts", &config.blocked_hosts)?,
            bypass_signals: config.block_bypass_signals.then(BypassSignals::new),
            local_domains: parse_names("local.domains", &config.local.domains)?,
            private_reverse_zones: private_reverse_zones(),
            private_networks: PRIVATE_NETWORKS
                .iter()
                .map(|network| network.parse().expect("private network is valid"))
                .collect(),
            upstreams,
            local_resolver,
            device_names,
            cache: Mutex::new(Cache::new(&config.cache)),
            rewrites: Mutex::new(Arc::new(Rewrites::new(&config.rewrites)?)),
            safe_search: AtomicBool::new(config.safe_search),
            inflight: Mutex::new(Inflight::default()),
            policy,
            budget: Budget::new(config.limits.pending_bytes),
            stats: Arc::new(Stats::new(StatsSettings {
                top_k: config.stats.top_k,
                query_log_entries: config.stats.query_log_entries,
                retention_days: config.stats.retention_days,
            })),
        }))
    }

    /// How many clients wait for the answer of an upstream lookup right now.
    pub fn waiting_clients(&self) -> usize {
        self.inflight.lock().unwrap().waiting
    }

    /// How many upstream lookups run right now, those started by a client and the refreshes
    /// of stale answers.
    pub fn lookups_in_flight(&self) -> usize {
        self.inflight.lock().unwrap().queries.len()
    }

    /// What the pipeline records about the queries it answers.
    pub fn stats(&self) -> &Arc<Stats> {
        &self.stats
    }

    /// The upstream pool in force, shared with the list downloader, the stager and the update
    /// check, which resolve their hosts through it.
    pub fn upstreams(&self) -> &Arc<SharedUpstreams> {
        &self.upstreams
    }

    /// The configured servers in config order, then the local resolver when there is one.
    pub fn upstream_tallies(&self) -> Vec<ServerTally> {
        let upstreams = self.upstreams.current();
        let servers = upstreams.tallies().map(|(label, tally)| ServerTally {
            label: label.to_string(),
            kind: ServerKind::Upstream,
            tally,
        });
        let lookups = self.device_name_lookups();
        let local = self.local_resolver.iter().flat_map(|(address, resolver)| {
            resolver.tallies().map(move |(_, tally)| ServerTally {
                label: address.to_string(),
                kind: ServerKind::Local,
                tally: tally.plus(lookups),
            })
        });

        servers.chain(local).collect()
    }

    /// The statistics for the saved file: `Stats` and the tally of every server, the local
    /// resolver's under the label of its own pool with the device lookups added.
    pub fn saved_stats(&self) -> SavedStats {
        let mut saved = self.stats.saved();
        let lookups = self.device_name_lookups();
        let local = self.local_resolver.iter().flat_map(|(_, resolver)| {
            resolver
                .tallies()
                .map(move |(label, tally)| (label, tally.plus(lookups)))
        });
        saved.upstreams = self
            .upstreams
            .current()
            .tallies()
            .chain(local)
            .map(|(label, tally)| SavedUpstream {
                label: label.to_string(),
                answered: tally.answered,
                failed: tally.failed,
                answer_micros: tally.answer_micros,
            })
            .collect();

        saved
    }

    /// Puts saved statistics in place. A saved tally with no server of that label is dropped.
    pub fn restore_stats(&self, saved: &SavedStats) {
        self.stats.restore(saved);
        let servers = self.upstreams.current();

        for row in &saved.upstreams {
            let tally = Tally {
                answered: row.answered,
                failed: row.failed,
                answer_micros: row.answer_micros,
            };
            let restored = servers.restore_tally(&row.label, tally)
                || self
                    .local_resolver
                    .iter()
                    .any(|(_, resolver)| resolver.restore_tally(&row.label, tally));
            if !restored {
                log::debug!("no server {} for its saved tally", row.label);
            }
        }
    }

    /// Starts every statistic again from zero: the counters, history and top lists, and what
    /// each server has answered. The query log is kept.
    pub fn clear_stats(&self) {
        self.stats.clear();
        self.upstreams.current().clear_tallies();

        if let Some((_, resolver)) = &self.local_resolver {
            resolver.clear_tallies();
        }

        if let Some(names) = &self.device_names {
            names.clear_tally();
        }
    }

    fn device_name_lookups(&self) -> Tally {
        self.device_names
            .as_ref()
            .map(|names| names.tally())
            .unwrap_or_default()
    }

    /// The device name of a private client address, from a PTR lookup through the `[local]`
    /// resolver. Starts the lookup when one is due and never waits for it. `None` without a
    /// `[local]` resolver, for loopback and public addresses, and until a name is known.
    pub fn device_name(&self, client: IpAddr) -> Option<Box<str>> {
        let names = self.device_names.as_ref()?;
        if !is_allowed(&self.private_networks, client) {
            return None;
        }

        names.name_of(client.to_canonical())
    }

    pub fn cache_size(&self) -> CacheSize {
        let cache = self.cache.lock().unwrap();

        CacheSize {
            entries: cache.len(),
            bytes: cache.bytes(),
        }
    }

    /// Empties the cache and returns how many answers it held. Lookups in flight are not
    /// cancelled: their answers are cached when they land.
    pub fn clear_cache(&self) -> usize {
        self.cache.lock().unwrap().clear()
    }

    /// Puts an empty cache built from `config` in place of the one in force, with its TTL
    /// settings, and returns the replaced cache to be freed off the DNS thread. Lookups in
    /// flight are not cancelled: their answers go into the new cache when they land.
    pub fn replace_cache(&self, config: &CacheConfig) -> Cache {
        let mut cache = self.cache.lock().unwrap();
        let next = cache.successor(config);

        std::mem::replace(&mut *cache, next)
    }

    /// Puts `rewrites` in force and returns the table it replaces, to be freed off the DNS
    /// thread.
    pub fn replace_rewrites(&self, rewrites: Arc<Rewrites>) -> Arc<Rewrites> {
        std::mem::replace(&mut *self.rewrites.lock().unwrap(), rewrites)
    }

    pub fn set_safe_search(&self, on: bool) {
        self.safe_search.store(on, Ordering::Relaxed);
    }

    /// What `name` is rewritten to and by whom, whether or not filtering is paused: the
    /// addresses or the target name as text.
    pub fn rewrite_explained(&self, name: &Name) -> Option<(String, By)> {
        let rewrites = self.rewrites.lock().unwrap();
        let (found, by) = rewrites.find(name, self.safe_search.load(Ordering::Relaxed))?;
        let text = match found {
            Found::Addresses(addresses) => addresses
                .iter()
                .map(IpAddr::to_string)
                .collect::<Vec<_>>()
                .join(", "),
            Found::Target(target) => target.to_string(),
        };

        Some((text, by))
    }

    /// The budget for replies held for delivery. Queued TCP replies draw on it.
    pub fn budget(&self) -> &Arc<Budget> {
        &self.budget
    }

    /// Steps 1 to 3 and 6: everything that needs no waiting. A cache hit is
    /// answered here, so a UDP listener can reply without spawning a task.
    pub fn answer_quickly(
        self: &Arc<Pipeline>,
        request: &[u8],
        protocol: Protocol,
        client: IpAddr,
        out: &mut Vec<u8>,
    ) -> Quick {
        match self.settle(request, protocol, Some(&Asker::new(client)), out) {
            Ok(_) => Quick::Replied,
            Err(quick) => quick,
        }
    }

    /// The whole pipeline for one request. Returns false when there is
    /// nothing to send. UDP overload drops the query, TCP overload answers
    /// SERVFAIL.
    pub async fn answer(
        self: &Arc<Pipeline>,
        request: Vec<u8>,
        protocol: Protocol,
        client: IpAddr,
        out: &mut Vec<u8>,
    ) -> bool {
        let Some(prepared) = self.prepare(request, protocol, client).await else {
            return false;
        };

        let Some(finished) = self.finish(&prepared, out).await else {
            return false;
        };

        self.count(&prepared, finished);

        true
    }

    /// Steps 1 to 5: everything up to the decision. A stream reply may wait in a queue
    /// behind a slow client, so its decision is left to `finish`, called when the reply is
    /// about to be written (D20). `None` means there is nothing to send.
    ///
    /// Before waiting, the request is replaced by a compact copy of what the reply needs
    /// (see `build::compact_query`), so a padded query does not stay in memory while the
    /// upstream is slow.
    pub async fn prepare(
        self: &Arc<Pipeline>,
        request: Vec<u8>,
        protocol: Protocol,
        client: IpAddr,
    ) -> Option<Prepared> {
        let asker = Asker::new(client);
        let mut out = Vec::new();
        let settled = self.settle(&request, protocol, None, &mut out);
        match settled {
            Err(Quick::Dropped) => return None,
            // A malformed query or an unsupported EDNS version: the reply does not depend on
            // any policy.
            Err(Quick::Replied) => return Some(Prepared(Inner::Final(out))),
            _ => {}
        }

        let parsed = Query::parse(&request).ok()?;
        let compact = build::compact_query(&parsed);
        drop(request);
        match settled {
            Ok(Settled::Cached(_)) => {
                // The entry may be gone before the reply is written, so the reply keeps its
                // own copy of the bytes, charged like an upstream reply.
                let query = Query::parse(&compact).ok()?;
                match self.hold_cache_hit(&query) {
                    Ok(delivery) => {
                        return Some(Prepared(Inner::Undecided {
                            request: compact,
                            protocol,
                            asker,
                            delivery: Some(delivery),
                        }));
                    }

                    Err(Unheld::NoRoom) => {
                        return self.shed(compact, protocol, asker);
                    }

                    // Expired since `settle` found it: the upstream answers like for a miss.
                    Err(Unheld::Gone) => {}
                }
            }

            Ok(Settled::Static(_) | Settled::Blocked(_)) => {
                return Some(Prepared(Inner::Undecided {
                    request: compact,
                    protocol,
                    asker,
                    delivery: None,
                }));
            }

            Err(_) => {}
        }

        let query = Query::parse(&compact).ok()?;
        if let Some(target) = self.target_of(&query) {
            let outcome = self.resolve_target(&query, &target).await;
            if matches!(outcome, Err(Failure::Overloaded)) {
                return self.shed(compact, protocol, asker);
            }

            return Some(Prepared(Inner::Rewritten {
                request: compact,
                protocol,
                asker,
                target: Box::new(target),
                delivery: outcome.ok(),
            }));
        }

        let Ok((_waiting, receiver)) = self.join_or_start(&query) else {
            return self.shed(compact, protocol, asker);
        };

        match receiver.await {
            Ok(Ok(delivery)) => Some(Prepared(Inner::Undecided {
                request: compact,
                protocol,
                asker,
                delivery: Some(delivery),
            })),

            Ok(Err(Failure::Overloaded)) => self.shed(compact, protocol, asker),

            _ => Some(Prepared(Inner::Failed {
                request: compact,
                protocol,
                asker,
            })),
        }
    }

    /// Steps 2 and 6 under the policy of this moment, and the reply in `out`. A question that
    /// was blocked when it was prepared and is not any more is resolved now (steps 4 and 5),
    /// for at most the upstream timeout. Returns `None` when there is nothing to send.
    ///
    /// The query is not counted yet: the caller may still replace the reply (see `count`).
    pub async fn finish(
        self: &Arc<Pipeline>,
        prepared: &Prepared,
        out: &mut Vec<u8>,
    ) -> Option<Finished> {
        match &prepared.0 {
            Inner::Final(bytes) => {
                out.clear();
                out.extend_from_slice(bytes);

                Some(Finished(None))
            }

            Inner::Undecided {
                request,
                protocol,
                delivery: Some(delivery),
                ..
            } => {
                let query = Query::parse(request).ok()?;
                // A rewrite added, or SafeSearch back after a pause, since it was prepared.
                if self.is_rewritten(&query.question.name) {
                    return self.settle_now(request, *protocol, out).await;
                }

                let reply = Reply::new(&query, self.udp_size, *protocol);

                Some(Finished(Some(self.deliver(&query, &reply, delivery, out))))
            }

            Inner::Undecided {
                request,
                protocol,
                delivery: None,
                ..
            } => self.settle_now(request, *protocol, out).await,

            Inner::Rewritten {
                request,
                protocol,
                target,
                delivery,
                ..
            } => {
                let query = Query::parse(request).ok()?;
                if self.target_of(&query).as_ref() != Some(&**target) {
                    return self.settle_now(request, *protocol, out).await;
                }

                let reply = Reply::new(&query, self.udp_size, *protocol);

                Some(Finished(Some(self.deliver_rewritten(
                    &query,
                    &reply,
                    delivery.as_deref(),
                    out,
                ))))
            }

            Inner::Failed {
                request, protocol, ..
            } => {
                // A rewrite added since answers it.
                if Query::parse(request).is_ok_and(|query| self.is_rewritten(&query.question.name))
                {
                    return self.settle_now(request, *protocol, out).await;
                }

                self.servfail(request, *protocol, out)
                    .then_some(Finished(Some(Counted::of(QueryResult::Error))))
            }
        }
    }

    /// Records the query in the statistics, with the result `finish` found. Called once the
    /// reply is final: after it has been queued, framed and charged, or when a UDP reply is
    /// ready. A reply replaced by a SERVFAIL on the way is counted by `failure_of` instead.
    pub fn count(&self, prepared: &Prepared, finished: Finished) {
        let (Some(counted), Some((request, asker))) = (finished.0, prepared.asked()) else {
            return;
        };

        if let Ok(query) = Query::parse(request) {
            self.record(asker, &query, counted.result, counted.server);
        }
    }

    /// Steps 2 to 6 again under the policy and rewrites of this moment, for a question whose
    /// prepared answer does not hold any more. A lookup is checked again when it ends, and
    /// the question settled once more when what it needs changed meanwhile; after
    /// `MAX_LOOKUPS` lookups or the upstream timeout, an answer that needs a lookup is a
    /// SERVFAIL.
    async fn settle_now(
        self: &Arc<Pipeline>,
        request: &[u8],
        protocol: Protocol,
        out: &mut Vec<u8>,
    ) -> Option<Finished> {
        let query = Query::parse(request).ok()?;
        let reply = Reply::new(&query, self.udp_size, protocol);
        let deadline = Instant::now() + self.resume_limit;
        let mut lookups = 0;

        loop {
            match self.settle(request, protocol, None, out) {
                Ok(settled) => return Some(Finished(Some(Counted::of(settled.result())))),
                Err(Quick::Replied) => return Some(Finished(None)),
                Err(Quick::Dropped) => return None,
                Err(Quick::NeedsUpstream) => {}
            }

            if lookups == MAX_LOOKUPS || Instant::now() >= deadline {
                reply.error(rcode::SERVFAIL, out);

                return Some(Finished(Some(Counted::of(QueryResult::Error))));
            }

            lookups += 1;
            if let ControlFlow::Break(finished) =
                self.resume(&query, &reply, protocol, deadline, out).await
            {
                return finished;
            }
        }
    }

    /// Steps 4 to 6 for what the question needs now, waiting until `deadline` at most.
    /// `Continue` when the rewrites, SafeSearch or a pause changed what it needs meanwhile.
    async fn resume(
        self: &Arc<Pipeline>,
        query: &Query<'_>,
        reply: &Reply<'_, '_>,
        protocol: Protocol,
        deadline: Instant,
        out: &mut Vec<u8>,
    ) -> ControlFlow<Option<Finished>> {
        if let Some(target) = self.target_of(query) {
            let outcome = timeout_at(deadline.into(), self.resolve_target(query, &target)).await;
            if self.target_of(query).as_ref() != Some(&target) {
                return ControlFlow::Continue(());
            }

            let delivery = match outcome {
                Ok(Err(Failure::Overloaded)) => {
                    return ControlFlow::Break(self.shed_now(reply, protocol, out));
                }

                Ok(outcome) => outcome.ok(),
                Err(_) => None,
            };

            return ControlFlow::Break(Some(Finished(Some(self.deliver_rewritten(
                query,
                reply,
                delivery.as_deref(),
                out,
            )))));
        }

        let Ok((_waiting, receiver)) = self.join_or_start(query) else {
            return ControlFlow::Break(self.shed_now(reply, protocol, out));
        };

        let outcome = timeout_at(deadline.into(), receiver).await;
        if self.is_rewritten(&query.question.name) {
            return ControlFlow::Continue(());
        }

        ControlFlow::Break(match outcome {
            Ok(Ok(Ok(delivery))) => {
                Some(Finished(Some(self.deliver(query, reply, &delivery, out))))
            }

            Ok(Ok(Err(Failure::Overloaded))) => self.shed_now(reply, protocol, out),

            _ => {
                reply.error(rcode::SERVFAIL, out);

                Some(Finished(Some(Counted::of(QueryResult::Error))))
            }
        })
    }

    /// A SERVFAIL in place of `prepared`, for a reply that cannot be queued or written. A
    /// query that was not answered yet is counted here, as the error it ends in.
    pub fn failure_of(&self, prepared: &Prepared) -> Option<Prepared> {
        let mut out = Vec::new();

        match &prepared.0 {
            Inner::Final(bytes) => {
                out.extend_from_slice(bytes);
            }

            Inner::Undecided {
                request, protocol, ..
            }
            | Inner::Rewritten {
                request, protocol, ..
            }
            | Inner::Failed {
                request, protocol, ..
            } => {
                if !self.servfail(request, *protocol, &mut out) {
                    return None;
                }

                self.count(prepared, Finished(Some(Counted::of(QueryResult::Error))));
            }
        }

        Some(Prepared(Inner::Final(out)))
    }

    fn servfail(&self, request: &[u8], protocol: Protocol, out: &mut Vec<u8>) -> bool {
        let Ok(query) = Query::parse(request) else {
            return false;
        };

        Reply::new(&query, self.udp_size, protocol).error(rcode::SERVFAIL, out);

        true
    }

    fn record(&self, asker: &Asker, query: &Query<'_>, result: QueryResult, server: Option<u8>) {
        self.stats.record(&Event {
            client: asker.client,
            qname: &query.question.name,
            qtype: query.question.qtype,
            result,
            upstream: server,
            latency: asker.started.elapsed(),
        });
    }

    /// Steps 1 to 3 and 6. `Err` says what is left to do: nothing (`Replied` is a
    /// header-only answer to a malformed query), or the upstream. The query is recorded
    /// when `asker` is given. A stale cache hit is answered and starts a background refresh.
    fn settle(
        self: &Arc<Pipeline>,
        request: &[u8],
        protocol: Protocol,
        asker: Option<&Asker>,
        out: &mut Vec<u8>,
    ) -> Result<Settled, Quick> {
        let query = Query::parse(request).map_err(|error| {
            if let QueryError::Reject { header, rcode } = error {
                build::header_only(&header, rcode, out);

                return Quick::Replied;
            }

            Quick::Dropped
        })?;
        let reply = Reply::new(&query, self.udp_size, protocol);
        if query.edns.is_some_and(|edns| edns.version > 0) {
            reply.bad_version(out);

            return Err(Quick::Replied);
        }

        let name = &query.question.name;
        let record = |result| {
            if let Some(asker) = asker {
                self.record(asker, &query, result, None);
            }

            result
        };

        if self.blocked_hosts.contains(name) {
            reply.error(rcode::REFUSED, out);

            return Ok(Settled::Static(record(QueryResult::BlockedRequest)));
        }

        if let Some(answer) = self
            .bypass_signals
            .as_ref()
            .and_then(|signals| signals.answer_for(name))
        {
            match answer {
                BypassAnswer::NxDomain => {
                    reply.nxdomain(self.blocked_ttl, out);
                }

                BypassAnswer::NoData => {
                    reply.no_data(self.blocked_ttl, out);
                }
            }

            return Ok(Settled::Static(record(QueryResult::BlockedRequest)));
        }

        if self.refuse_any && query.question.qtype == rtype::ANY {
            reply.error(rcode::NOTIMP, out);

            return Ok(Settled::Static(record(QueryResult::BlockedRequest)));
        }

        // A rewrite answers before `[local]` and the block lists, and while paused (plan D7).
        let view = self.policy.view(self.policy.now());
        match self.rewrite(&query, &reply, view.paused, out) {
            Some(Rewritten::Answered) => {
                return Ok(Settled::Static(record(counted_as(
                    out,
                    QueryResult::Rewritten,
                ))));
            }

            Some(Rewritten::NeedsTarget) => {
                return Err(Quick::NeedsUpstream);
            }

            None => {}
        }

        if self.has_no_resolver(name) {
            reply.nxdomain(self.blocked_ttl, out);

            return Ok(Settled::Static(record(QueryResult::Error)));
        }

        let now = Instant::now();
        let key = CacheKey::new(&query);
        let mut cache = self.cache.lock().unwrap();
        let ttls = cache.ttls();
        let hit = cache.get(&key, now);

        // A memo is only written after the request check passed, and the generation changes
        // with every change of the rules and every pause or resume, so the check of a current
        // memo cannot differ now.
        let memo_is_current = hit.as_ref().is_some_and(|hit| {
            hit.memo
                .as_ref()
                .is_some_and(|memo| !view.paused && memo.generation == view.generation)
        });
        let request_verdict = if memo_is_current {
            Verdict::NoMatch
        } else {
            view.check_request(&query)
        };
        if let Verdict::Block { ips } = &request_verdict {
            self.write_blocked(&reply, query.question.qtype, ips, out);

            return Ok(Settled::Blocked(record(counted_as(
                out,
                QueryResult::BlockedRequest,
            ))));
        }

        let Some(hit) = hit else {
            return Err(Quick::NeedsUpstream);
        };

        let token = hit.token;
        let stale = hit.stale;
        let decision = match hit.memo.filter(|_| memo_is_current) {
            Some(memo) => memo.decision,
            None if request_verdict == Verdict::Allow => Decision::Pass,
            None => view.check_response(hit.parts),
        };
        let result = match &decision {
            Decision::Pass => {
                let ttl_rule = self.capped_by_pause(ttls.rule(hit.age_secs, hit.stale), &view);
                reply.from_upstream(hit.parts, ttl_rule, out);

                QueryResult::Cached
            }

            Decision::Block { ips } => {
                self.write_blocked(&reply, query.question.qtype, ips, out);

                QueryResult::BlockedResponse
            }
        };

        if !memo_is_current {
            Self::remember(&mut cache, &key, token, &view, &decision);
        }

        // The inflight lock is never taken while the cache lock is held.
        drop(cache);

        if stale {
            self.refresh(&query);
        }

        Ok(Settled::Cached(record(counted_as(out, result))))
    }

    /// The rewrite of `name` in force, SafeSearch only while not `paused`.
    fn rewrite_to(&self, name: &Name, paused: bool) -> Option<RewriteTo> {
        let safe_search = !paused && self.safe_search.load(Ordering::Relaxed);
        let rewrites = self.rewrites.lock().unwrap();

        match rewrites.find(name, safe_search)?.0 {
            Found::Addresses(addresses) => Some(RewriteTo::Addresses(addresses.to_vec())),
            Found::Target(target) => {
                Name::from_text(target).map(|target| RewriteTo::Target(Box::new(target)))
            }
        }
    }

    /// Answers a rewritten name (plan D7): from its addresses, or from the cached reply for
    /// its target name, without the policy. `None` when no rewrite applies.
    fn rewrite(
        self: &Arc<Pipeline>,
        query: &Query<'_>,
        reply: &Reply<'_, '_>,
        paused: bool,
        out: &mut Vec<u8>,
    ) -> Option<Rewritten> {
        let qtype = query.question.qtype;
        let asks_addresses = matches!(qtype, rtype::A | rtype::AAAA);
        let target = match self.rewrite_to(&query.question.name, paused)? {
            RewriteTo::Addresses(addresses)
                if asks_addresses
                    && addresses
                        .iter()
                        .any(|address| address.is_ipv4() == (qtype == rtype::A)) =>
            {
                reply.addresses(&addresses, ADDRESS_TTL, out);

                return Some(Rewritten::Answered);
            }

            RewriteTo::Target(target) if asks_addresses && !self.has_no_resolver(&target) => target,

            // No such records, or a target that does not exist here.
            _ => {
                reply.no_data(self.blocked_ttl, out);

                return Some(Rewritten::Answered);
            }
        };

        let request = build::query_for(query, &target);
        let Ok(target_query) = Query::parse(&request) else {
            reply.error(rcode::SERVFAIL, out);

            return Some(Rewritten::Answered);
        };
        let mut cache = self.cache.lock().unwrap();
        let ttls = cache.ttls();
        let Some(hit) = cache.get(&CacheKey::new(&target_query), Instant::now()) else {
            return Some(Rewritten::NeedsTarget);
        };

        let stale = hit.stale;
        write_flattened(
            reply,
            qtype,
            hit.parts,
            ttls.rule(hit.age_secs, stale),
            self.blocked_ttl,
            out,
        );
        // The inflight lock is never taken while the cache lock is held.
        drop(cache);

        if stale {
            self.refresh(&target_query);
        }

        Some(Rewritten::Answered)
    }

    /// Whether a rewrite answers `name` now.
    fn is_rewritten(&self, name: &Name) -> bool {
        let paused = self.policy.view(self.policy.now()).paused;
        let safe_search = !paused && self.safe_search.load(Ordering::Relaxed);

        self.rewrites
            .lock()
            .unwrap()
            .find(name, safe_search)
            .is_some()
    }

    /// The target name an A or AAAA question is rewritten to now, when its answer comes from
    /// the target's reply.
    fn target_of(&self, query: &Query<'_>) -> Option<Name> {
        if !matches!(query.question.qtype, rtype::A | rtype::AAAA) {
            return None;
        }

        let paused = self.policy.view(self.policy.now()).paused;
        match self.rewrite_to(&query.question.name, paused)? {
            RewriteTo::Target(target) if !self.has_no_resolver(&target) => Some(*target),
            _ => None,
        }
    }

    /// Steps 4 and 5 for the target of a rewritten query: its reply is cached and coalesced
    /// under its own question, like a client asking for the target itself.
    async fn resolve_target(self: &Arc<Pipeline>, query: &Query<'_>, target: &Name) -> Outcome {
        let request = build::query_for(query, target);
        let target_query = Query::parse(&request).map_err(|_| Failure::Upstream)?;
        let (_waiting, receiver) = self.join_or_start(&target_query)?;

        receiver.await.unwrap_or(Err(Failure::Upstream))
    }

    /// The answer to a rewritten query from the reply for its target, or SERVFAIL without one.
    fn deliver_rewritten(
        &self,
        query: &Query<'_>,
        reply: &Reply<'_, '_>,
        delivery: Option<&Delivery>,
        out: &mut Vec<u8>,
    ) -> Counted {
        match delivery {
            Some(delivery) => {
                let ttl_rule = delivery.ttls.rule(delivery.age_secs(), delivery.is_stale());
                write_flattened(
                    reply,
                    query.question.qtype,
                    delivery.parts(),
                    ttl_rule,
                    self.blocked_ttl,
                    out,
                );
            }

            None => {
                reply.error(rcode::SERVFAIL, out);
            }
        }

        Counted {
            result: counted_as(out, QueryResult::Rewritten),
            server: delivery.and_then(|delivery| delivery.source.server()),
        }
    }

    /// A name under `[local]` with no local resolver: it does not exist here.
    fn has_no_resolver(&self, name: &Name) -> bool {
        self.local_resolver.is_none() && self.route_of(name) == Route::Local
    }

    /// A copy of the cached reply to `query`, charged to the pending-bytes budget.
    fn hold_cache_hit(&self, query: &Query<'_>) -> Result<Arc<Delivery>, Unheld> {
        let mut cache = self.cache.lock().unwrap();
        let hit = cache
            .get(&CacheKey::new(query), Instant::now())
            .ok_or(Unheld::Gone)?;
        let charge = self
            .budget
            .try_charge(hit.parts.bytes.len())
            .ok_or(Unheld::NoRoom)?;
        let bytes = hit.parts.bytes.to_vec();
        let info = ResponseInfo::parse(&bytes).map_err(|_| Unheld::Gone)?;

        Ok(Arc::new(Delivery::new(
            bytes,
            info,
            Some(hit.token),
            hit.age_secs,
            Source::Cache { stale: hit.stale },
            cache.ttls(),
            charge,
        )))
    }

    /// Steps 2 and 6 for a reply that just arrived from the upstream, under the policy of
    /// this moment: whatever was decided while the query was in flight does not count, the
    /// question included (a rule may have been added, or a pause may have ended).
    fn deliver(
        &self,
        query: &Query<'_>,
        reply: &Reply<'_, '_>,
        delivery: &Delivery,
        out: &mut Vec<u8>,
    ) -> Counted {
        let view = self.policy.view(self.policy.now());
        let request_verdict = view.check_request(query);
        if let Verdict::Block { ips } = &request_verdict {
            self.write_blocked(reply, query.question.qtype, ips, out);

            return Counted::of(counted_as(out, QueryResult::BlockedRequest));
        }

        let decision = if request_verdict == Verdict::Allow {
            Decision::Pass
        } else {
            view.check_response(delivery.parts())
        };
        if let Some(token) = delivery.cached_as {
            Self::remember(
                &mut self.cache.lock().unwrap(),
                &CacheKey::new(query),
                token,
                &view,
                &decision,
            );
        }

        let result = match decision {
            Decision::Pass => {
                let ttl_rule = delivery.ttls.rule(delivery.age_secs(), delivery.is_stale());
                let ttl_rule = self.capped_by_pause(ttl_rule, &view);
                reply.from_upstream(delivery.parts(), ttl_rule, out);

                match delivery.source {
                    Source::Cache { .. } => QueryResult::Cached,
                    Source::Upstream(_) => QueryResult::Pass,
                }
            }

            Decision::Block { ips } => {
                self.write_blocked(reply, query.question.qtype, &ips, out);

                QueryResult::BlockedResponse
            }
        };

        Counted {
            result: counted_as(out, result),
            server: delivery.source.server(),
        }
    }

    /// While filtering is paused, a client keeps an answer no longer than the pause lasts, so
    /// it does not hold on to a name that would be blocked once the pause ends.
    fn capped_by_pause(&self, ttl_rule: TtlRule, view: &PolicyView) -> TtlRule {
        if !view.paused {
            return ttl_rule;
        }

        let seconds_left = self
            .policy
            .pause_remaining(self.policy.now())
            .map_or(0, |left| left.as_secs());

        ttl_rule.capped(u32::try_from(seconds_left).unwrap_or(u32::MAX).max(1))
    }

    /// Keeps the decision with the cached reply. A paused policy decides nothing, so there
    /// is nothing to keep.
    fn remember(
        cache: &mut Cache,
        key: &CacheKey<'_>,
        token: EntryToken,
        view: &PolicyView,
        decision: &Decision,
    ) {
        if !view.paused {
            let memo = Memo {
                generation: view.generation,
                decision: decision.clone(),
            };
            cache.set_memo(key, token, memo);
        }
    }

    /// The reply AdGuard Home's default mode gives for a blocked name (plan 4.7).
    fn write_blocked(&self, reply: &Reply<'_, '_>, qtype: u16, ips: &[IpAddr], out: &mut Vec<u8>) {
        match blocked_answer(qtype, ips) {
            BlockedAnswer::Ips(addresses) => reply.addresses(&addresses, self.blocked_ttl, out),
            BlockedAnswer::Empty => reply.error(rcode::NOERROR, out),
            BlockedAnswer::NoData => reply.blocked(self.blocked_ttl, out),
            BlockedAnswer::TooMany => reply.too_big(out),
        }
    }

    /// A query that reaches a limit: UDP is dropped, TCP is answered SERVFAIL.
    fn shed(&self, request: Vec<u8>, protocol: Protocol, asker: Asker) -> Option<Prepared> {
        if self.drops(protocol) {
            return None;
        }

        Some(Prepared(Inner::Failed {
            request,
            protocol,
            asker,
        }))
    }

    /// `shed` for a query being finished, whose reply goes to `out`.
    fn shed_now(
        &self,
        reply: &Reply<'_, '_>,
        protocol: Protocol,
        out: &mut Vec<u8>,
    ) -> Option<Finished> {
        if self.drops(protocol) {
            return None;
        }

        reply.error(rcode::SERVFAIL, out);

        Some(Finished(Some(Counted::of(QueryResult::Error))))
    }

    fn drops(&self, protocol: Protocol) -> bool {
        if protocol != Protocol::Udp {
            return false;
        }

        self.stats.record_dropped();

        true
    }

    fn route_of(&self, name: &Name) -> Route {
        let is_private_reverse = reverse_address(name)
            .is_some_and(|address| is_allowed(&self.private_networks, address));
        let is_local_domain = self
            .local_domains
            .iter()
            .chain(&self.private_reverse_zones)
            .any(|domain| name.is_subdomain_of(domain));

        if is_private_reverse || is_local_domain {
            return Route::Local;
        }

        Route::Default
    }

    /// Step 4. Joins the upstream query already running for this question or
    /// starts one. Fails when the limits on waiting clients, queries in
    /// flight or held reply bytes are reached.
    fn join_or_start(
        self: &Arc<Pipeline>,
        query: &Query<'_>,
    ) -> Result<(WaitingClient, oneshot::Receiver<Outcome>), Failure> {
        let identity = CacheKey::new(query).identity();
        let (sender, receiver) = oneshot::channel();
        let mut inflight = self.inflight.lock().unwrap();

        if inflight.waiting >= self.max_waiting_clients || self.budget.is_exhausted() {
            return Err(Failure::Overloaded);
        }

        if let Some(waiters) = inflight.queries.get_mut(&identity) {
            waiters.push(sender);
        } else {
            let route = self.route_of(&query.question.name);
            if !self.add_lookup(&mut inflight, &identity, route, vec![sender]) {
                return Err(Failure::Overloaded);
            }

            tokio::spawn(Arc::clone(self).resolve(
                identity,
                build::upstream_query(query, self.udp_size),
                route,
            ));
        }

        inflight.waiting += 1;

        Ok((
            WaitingClient {
                pipeline: Arc::clone(self),
            },
            receiver,
        ))
    }

    /// Takes a slot for a lookup of `identity`, or returns false when none is free on its route.
    /// `resolve` gives the slot back.
    fn add_lookup(
        &self,
        inflight: &mut Inflight,
        identity: &[u8],
        route: Route,
        waiters: Vec<oneshot::Sender<Outcome>>,
    ) -> bool {
        let is_local = route == Route::Local;
        if inflight.queries.len() >= self.max_inflight_queries
            || (is_local && inflight.local >= self.max_local_queries)
        {
            return false;
        }

        inflight.queries.insert(identity.to_vec(), waiters);
        inflight.local += usize::from(is_local);

        true
    }

    /// Starts a background lookup that replaces the stale entry of `query`, unless one is in
    /// flight for the question already (its answer replaces the entry), or the refresh limit,
    /// the question slots or the pending-bytes budget are used up. A skipped refresh is tried
    /// again on the next stale hit. No client waits on it and it is not recorded.
    fn refresh(self: &Arc<Pipeline>, query: &Query<'_>) {
        let identity = CacheKey::new(query).identity();
        let route = self.route_of(&query.question.name);
        let mut inflight = self.inflight.lock().unwrap();

        if inflight.queries.contains_key(&identity)
            || inflight.refreshing >= self.max_refreshes
            || self.budget.is_exhausted()
            || !self.add_lookup(&mut inflight, &identity, route, Vec::new())
        {
            return;
        }

        inflight.refreshing += 1;
        drop(inflight);

        let slot = RefreshSlot {
            pipeline: Arc::clone(self),
        };
        let resolve =
            Arc::clone(self).resolve(identity, build::upstream_query(query, self.udp_size), route);
        tokio::spawn(async move {
            resolve.await;
            drop(slot);
        });
    }

    /// Steps 5 and 7 for one question, then wakes everyone waiting for it.
    /// `request` is the normalized upstream query, the only copy of the
    /// question that is kept while waiting.
    async fn resolve(self: Arc<Pipeline>, identity: Vec<u8>, request: Vec<u8>, route: Route) {
        let outcome = self.fetch(request, route).await;
        let waiters = {
            let mut inflight = self.inflight.lock().unwrap();
            inflight.local -= usize::from(route == Route::Local);

            inflight.queries.remove(&identity).unwrap_or_default()
        };

        for waiter in waiters {
            let _ = waiter.send(outcome.clone());
        }
    }

    async fn fetch(&self, mut request: Vec<u8>, route: Route) -> Outcome {
        let current;
        let upstreams = if route == Route::Local {
            self.local_resolver
                .as_ref()
                .map(|(_, resolver)| resolver)
                .ok_or(Failure::Upstream)?
        } else {
            current = self.upstreams.current();
            &*current
        };
        let Answered {
            reply: mut bytes,
            charge,
            server,
        } = upstreams
            .query_charged(&mut request, &self.budget)
            .await
            .map_err(|error| {
                log::debug!("upstream query failed: {error}");

                match error {
                    UpstreamError::BudgetExhausted => Failure::Overloaded,
                    _ => Failure::Upstream,
                }
            })?;
        let mut info =
            ResponseInfo::parse_dropping_opt(&mut bytes).map_err(|_| Failure::Upstream)?;
        info.cap_soa_ttls(&mut bytes);

        let query = Query::parse(&request).map_err(|_| Failure::Upstream)?;
        let key = CacheKey::new(&query);
        let mut cache = self.cache.lock().unwrap();
        let cached_as = cache.insert(&key, &bytes, &info, Instant::now());
        let ttls = cache.ttls();
        // A final answer the cache refuses (TTL 0, no SOA, too big) is what the upstream says
        // now, so a stale entry for the question is no longer the best answer.
        if cached_as.is_none() && is_final_answer(&info) {
            cache.forget(&key);
        }

        drop(cache);

        let source = Source::Upstream(if route == Route::Default {
            u8::try_from(server).ok()
        } else {
            None
        });

        Ok(Arc::new(Delivery::new(
            bytes, info, cached_as, 0, source, ttls, charge,
        )))
    }
}

/// The answer to a rewritten A or AAAA question from the reply for its target (plan D7): the
/// addresses at the end of the target's CNAME chain under the asked name, with the smallest
/// TTL on the way, at most `MAX_TARGET_TTL`. A target that does not exist or has no such
/// address gives no records; any other rcode, a truncated reply or a broken chain SERVFAIL.
fn write_flattened(
    reply: &Reply<'_, '_>,
    qtype: u16,
    parts: ReplyParts<'_>,
    ttl_rule: TtlRule,
    no_data_ttl: u32,
    out: &mut Vec<u8>,
) {
    let Ok(header) = Header::parse(parts.bytes) else {
        reply.error(rcode::SERVFAIL, out);

        return;
    };

    if header.truncated() || parts.extended_rcode != 0 {
        reply.error(rcode::SERVFAIL, out);

        return;
    }

    match header.rcode() {
        rcode::NOERROR => {}

        rcode::NXDOMAIN => {
            reply.no_data(no_data_ttl, out);

            return;
        }

        _ => {
            reply.error(rcode::SERVFAIL, out);

            return;
        }
    }

    match chain_end(parts.bytes, qtype) {
        Ok(Some(end)) if end.addresses.is_empty() => {
            reply.no_data(no_data_ttl, out);
        }

        Ok(Some(end)) => {
            let ttl = ttl_rule.apply(end.min_ttl.unwrap_or(0)).min(MAX_TARGET_TTL);
            reply.addresses(&end.addresses, ttl, out);
        }

        _ => {
            reply.error(rcode::SERVFAIL, out);
        }
    }
}

/// An answer that settles the question: NOERROR or NXDOMAIN, not truncated, with no extended
/// rcode.
fn is_final_answer(info: &ResponseInfo) -> bool {
    let header = &info.header;

    matches!(header.rcode(), rcode::NOERROR | rcode::NXDOMAIN)
        && header.flags & flags::TC == 0
        && info.extended_rcode == 0
}

/// A SERVFAIL is an error, whatever built it: the upstream, a rebuild that failed, or a
/// blocked answer too big for the stream.
fn counted_as(reply: &[u8], result: QueryResult) -> QueryResult {
    if Header::parse(reply).is_ok_and(|header| header.rcode() == rcode::SERVFAIL) {
        QueryResult::Error
    } else {
        result
    }
}

/// Names a client asks to learn whether it may use encrypted DNS of its own.
const NXDOMAIN_BYPASS_SIGNALS: [&str; 4] = [
    // Firefox turns its default DNS over HTTPS off on a negative answer.
    "use-application-dns.net",
    // iCloud Private Relay turns itself off on a negative answer.
    "mask.icloud.com",
    "mask-h2.icloud.com",
    "mask-canary.icloud.com",
];
/// RFC 9462: a resolver without encrypted DNS to offer answers its discovery names empty.
const DISCOVERY_ZONE: &str = "resolver.arpa";

enum BypassAnswer {
    NxDomain,
    NoData,
}

struct BypassSignals {
    nxdomain: Vec<Name>,
    discovery_zone: Name,
}

impl BypassSignals {
    fn new() -> BypassSignals {
        BypassSignals {
            nxdomain: NXDOMAIN_BYPASS_SIGNALS
                .iter()
                .map(|name| Name::from_text(name).expect("bypass signal name is valid"))
                .collect(),
            discovery_zone: Name::from_text(DISCOVERY_ZONE).expect("discovery zone is valid"),
        }
    }

    fn answer_for(&self, name: &Name) -> Option<BypassAnswer> {
        if self.nxdomain.contains(name) {
            return Some(BypassAnswer::NxDomain);
        }

        if name.is_subdomain_of(&self.discovery_zone) {
            return Some(BypassAnswer::NoData);
        }

        None
    }
}

fn parse_names(field: &str, texts: &[String]) -> Result<Vec<Name>, String> {
    texts
        .iter()
        .map(|text| {
            Name::from_text(text)
                .ok_or_else(|| format!("{field}: {text:?} is not a valid domain name"))
        })
        .collect()
}

fn private_reverse_zones() -> Vec<Name> {
    let private_172 = (16..=31).map(|second| format!("{second}.172.in-addr.arpa"));

    PRIVATE_REVERSE_ZONES
        .iter()
        .map(|zone| zone.to_string())
        .chain(private_172)
        .map(|zone| Name::from_text(&zone).expect("private reverse zone is valid"))
        .collect()
}

/// The address named by a full `in-addr.arpa` or `ip6.arpa` name.
fn reverse_address(name: &Name) -> Option<IpAddr> {
    let mut labels: [&[u8]; IPV6_REVERSE_LABELS] = [&[]; IPV6_REVERSE_LABELS];
    let mut count = 0;

    for label in name.labels() {
        if count == labels.len() {
            return None;
        }

        labels[count] = label;
        count += 1;
    }

    if count == IPV4_REVERSE_LABELS && labels[4] == b"in-addr" && labels[5] == b"arpa" {
        let octet = |label: &[u8]| std::str::from_utf8(label).ok()?.parse::<u8>().ok();

        return Some(IpAddr::V4(Ipv4Addr::new(
            octet(labels[3])?,
            octet(labels[2])?,
            octet(labels[1])?,
            octet(labels[0])?,
        )));
    }

    if count == IPV6_REVERSE_LABELS && labels[32] == b"ip6" && labels[33] == b"arpa" {
        let mut octets = [0u8; 16];

        for (index, nibble_label) in labels[..32].iter().enumerate() {
            let [character] = nibble_label else {
                return None;
            };

            let nibble = (*character as char).to_digit(16)? as u8;
            let position = 31 - index;
            octets[position / 2] |= nibble << (4 * (1 - position % 2));
        }

        return Some(IpAddr::V6(Ipv6Addr::from(octets)));
    }

    None
}

#[cfg(test)]
mod tests {
    use std::sync::atomic::{AtomicU64, AtomicUsize, Ordering};

    use hickory_proto::op::ResponseCode;
    use hickory_proto::rr::RecordType;

    use super::*;
    use crate::dns::test_util::{
        OPT_BEFORE_ADDITIONALS_FIRST_START, OPT_BEFORE_ADDITIONALS_OPT_START, QuerySpec,
        ResponseSpec, a, parse, response_with_opt_before_other_additionals, soa,
    };
    use crate::dns::wire::{HEADER_LEN, skip_name};
    use crate::filter::engine::{CompiledList, Engine};
    use crate::filter::parse::ListFormat;
    use crate::names::reverse_name;
    use crate::upstream::test_dns::{self, fake_dns, fake_router, scripted_dns};

    const CLIENT: IpAddr = IpAddr::V4(Ipv4Addr::new(192, 168, 1, 10));

    fn address_of(text: &str) -> Option<IpAddr> {
        reverse_address(&Name::from_text(text).unwrap())
    }

    fn ipv6_reverse(address: &str) -> String {
        let octets = address.parse::<Ipv6Addr>().unwrap().octets();
        let nibbles: Vec<String> = octets
            .iter()
            .rev()
            .flat_map(|octet| [octet & 0x0F, octet >> 4])
            .map(|nibble| format!("{nibble:x}"))
            .collect();

        format!("{}.ip6.arpa", nibbles.join("."))
    }

    #[test]
    fn partial_and_odd_reverse_names_are_not_addresses() {
        for name in [
            "10.in-addr.arpa",
            "3.2.10.in-addr.arpa",
            "5.4.3.2.10.in-addr.arpa",
            "256.3.2.10.in-addr.arpa",
            "x.3.2.10.in-addr.arpa",
            "4.3.2.10.example.com",
            "example.com",
            "1.0.0.0.ip6.arpa",
        ] {
            assert_eq!(address_of(name), None, "{name}");
        }

        let full = ipv6_reverse("fd00::1");
        assert_eq!(address_of(&full.replacen('1', "g", 1)), None);
        assert_eq!(address_of(&full.replacen('1', "10", 1)), None);
        assert_eq!(address_of(&format!("0.{full}")), None);
    }

    fn pipeline_with_local(domains: &[&str], resolver: Option<&str>) -> Arc<Pipeline> {
        let mut config = Config::default();
        config.upstream.servers = vec!["udp://127.0.0.1:9".to_string()];
        config.local.domains = domains.iter().map(|domain| domain.to_string()).collect();
        config.local.resolver = resolver.map(|address| address.parse().unwrap());

        Pipeline::new(&config, Arc::new(Policy::new())).unwrap()
    }

    #[tokio::test]
    async fn private_reverse_names_and_local_domains_take_the_local_route() {
        let pipeline = pipeline_with_local(&["lan", "home.arpa."], Some("127.0.0.1:9"));
        let route = |text: &str| pipeline.route_of(&Name::from_text(text).unwrap());

        for local in [
            "4.3.2.10.in-addr.arpa",
            "9.0.16.172.in-addr.arpa",
            "1.1.168.192.in-addr.arpa",
            "5.0.64.100.in-addr.arpa",
            "5.0.254.169.in-addr.arpa",
            "1.0.0.127.in-addr.arpa",
            "printer.lan",
            "lan",
            "a.b.home.arpa",
        ] {
            assert_eq!(route(local), Route::Local, "{local}");
        }

        for subtree in [
            "10.in-addr.arpa",
            "2.10.in-addr.arpa",
            "16.172.in-addr.arpa",
            "31.172.in-addr.arpa",
            "168.192.in-addr.arpa",
            "lb._dns-sd._udp.0.1.168.192.in-addr.arpa",
            "b._dns-sd._udp.0.0.10.in-addr.arpa",
            "127.in-addr.arpa",
            "254.169.in-addr.arpa",
            "d.f.ip6.arpa",
            "c.f.ip6.arpa",
            "1.0.d.f.ip6.arpa",
            "8.e.f.ip6.arpa",
            "9.e.f.ip6.arpa",
            "a.e.f.ip6.arpa",
            "b.E.f.ip6.arpa",
            "lb._dns-sd._udp.0.0.0.0.0.0.0.0.0.0.0.0.0.0.0.0.c.f.ip6.arpa",
        ] {
            assert_eq!(route(subtree), Route::Local, "{subtree}");
        }

        let loopback = ipv6_reverse("::1");
        assert_eq!(route(&loopback), Route::Local, "{loopback}");
        assert_eq!(route(&format!("lb._dns-sd.{loopback}")), Route::Local);

        for public in [
            "in-addr.arpa",
            "ip6.arpa",
            "11.in-addr.arpa",
            "15.172.in-addr.arpa",
            "32.172.in-addr.arpa",
            "169.192.in-addr.arpa",
            "253.169.in-addr.arpa",
            "169.in-addr.arpa",
            "e.f.ip6.arpa",
            "c.e.f.ip6.arpa",
            "0.f.ip6.arpa",
            "4.3.2.8.in-addr.arpa",
            "1.0.32.172.in-addr.arpa",
            "5.0.128.100.in-addr.arpa",
            "example.com",
            "scan",
            "lan.example.com",
        ] {
            assert_eq!(route(public), Route::Default, "{public}");
        }
    }

    #[tokio::test]
    async fn names_under_a_private_reverse_zone_never_go_upstream() {
        let pipeline = pipeline_with_local(&[], None);

        for name in [
            "lb._dns-sd._udp.0.1.168.192.in-addr.arpa.",
            "10.in-addr.arpa.",
            "b._dns-sd._udp.0.0.10.in-addr.arpa.",
        ] {
            let request = QuerySpec::new(name, RecordType::PTR).bytes();
            let mut out = Vec::new();

            let quick = pipeline.answer_quickly(&request, Protocol::Udp, CLIENT, &mut out);

            assert_eq!(quick, Quick::Replied, "{name}");
            assert_eq!(u16::from(parse(&out).metadata.response_code), 3, "{name}");
        }
    }

    #[tokio::test]
    async fn bad_names_in_the_config_are_reported() {
        let mut config = Config::default();
        config.upstream.servers = vec!["udp://127.0.0.1:9".to_string()];
        config.blocked_hosts = vec!["a..b".to_string()];

        let error = Pipeline::new(&config, Arc::new(Policy::new()))
            .err()
            .unwrap();

        assert!(error.contains("blocked_hosts"), "{error}");
    }

    #[tokio::test]
    async fn a_config_the_check_accepts_is_one_the_pipeline_starts_with() {
        let long_label = "a".repeat(64);
        let texts = [
            "blocked_hosts = [\"ads.example\"]".to_string(),
            "blocked_hosts = [\"ads..example\"]".to_string(),
            "blocked_hosts = [\"büro.example\"]".to_string(),
            format!("blocked_hosts = [\"{long_label}.example\"]"),
            format!("blocked_hosts = [\"{}\"]", ["a"; 130].join(".")),
            "[local]\ndomains = [\"home.arpa\"]".to_string(),
            "[local]\ndomains = [\"a..b\"]".to_string(),
            "[local]\ndomains = [\"büro\"]".to_string(),
        ];

        for text in texts {
            let checked = Config::parse(&text);
            let started = match &checked {
                Ok(config) => Pipeline::new(config, Arc::new(Policy::new())).map(|_| ()),
                Err(_) => continue,
            };

            assert!(started.is_ok(), "{text}: {:?}", started.err());
        }
        assert!(Config::parse("blocked_hosts = [\"ads.example\"]").is_ok());
        assert!(Config::parse("blocked_hosts = [\"ads..example\"]").is_err());
    }

    #[tokio::test]
    async fn the_default_encrypted_upstreams_build_a_pipeline() {
        let config = Config::default();

        assert!(Pipeline::new(&config, Arc::new(Policy::new())).is_ok());
    }

    #[tokio::test]
    async fn upstream_tallies_list_the_servers_in_config_order_then_the_local_resolver() {
        let mut config = Config::default();
        config.upstream.servers = vec![
            "udp://192.0.2.1:53".to_string(),
            "tcp://192.0.2.2:53".to_string(),
        ];
        config.local.resolver = Some("192.0.2.53:53".parse().unwrap());

        let pipeline = Pipeline::new(&config, Arc::new(Policy::new())).unwrap();
        let listed: Vec<(String, ServerKind)> = pipeline
            .upstream_tallies()
            .into_iter()
            .map(|server| {
                assert_eq!(server.tally, Tally::default());

                (server.label, server.kind)
            })
            .collect();

        assert_eq!(
            listed,
            vec![
                ("udp://192.0.2.1:53".to_string(), ServerKind::Upstream),
                ("tcp://192.0.2.2:53".to_string(), ServerKind::Upstream),
                ("192.0.2.53:53".to_string(), ServerKind::Local),
            ]
        );

        config.local.resolver = None;
        let without_local = Pipeline::new(&config, Arc::new(Policy::new())).unwrap();

        assert!(
            without_local
                .upstream_tallies()
                .iter()
                .all(|server| server.kind == ServerKind::Upstream)
        );
    }

    fn engine_with(rules: &str) -> Arc<Engine> {
        let (list, _) = CompiledList::from_text(ListFormat::Adblock, rules);

        Arc::new(Engine::new(vec![Arc::new(list)], Vec::new()))
    }

    fn policy_of(rules: &str) -> Arc<Policy> {
        Arc::new(Policy::with_engine(engine_with(rules)))
    }

    fn reply_with_address(spec: &QuerySpec, address: [u8; 4]) -> Vec<u8> {
        ResponseSpec {
            answers: vec![a(&spec.name, 300, address.into())],
            ..ResponseSpec::default()
        }
        .bytes(spec)
    }

    #[tokio::test]
    async fn a_delayed_waiter_cannot_leave_its_memo_on_a_replacement_entry() {
        let mut config = Config::default();
        config.upstream.servers = vec!["udp://127.0.0.1:9".to_string()];
        let pipeline = Pipeline::new(&config, policy_of("||9.9.9.9^\n")).unwrap();
        let spec = QuerySpec::new("late.example.", RecordType::A);
        let request = spec.bytes();
        let query = Query::parse(&request).unwrap();
        let key = CacheKey::new(&query);

        let old_bytes = reply_with_address(&spec, [1, 1, 1, 1]);
        let old_info = ResponseInfo::parse(&old_bytes).unwrap();
        let old_token =
            pipeline
                .cache
                .lock()
                .unwrap()
                .insert(&key, &old_bytes, &old_info, Instant::now());
        let old_delivery = Delivery::new(
            old_bytes,
            old_info,
            old_token,
            0,
            Source::Upstream(None),
            pipeline.cache.lock().unwrap().ttls(),
            pipeline.budget.try_charge(1).unwrap(),
        );

        // The entry is replaced by a reply the policy blocks before the waiter runs.
        let new_bytes = reply_with_address(&spec, [9, 9, 9, 9]);
        let new_info = ResponseInfo::parse(&new_bytes).unwrap();
        pipeline
            .cache
            .lock()
            .unwrap()
            .insert(&key, &new_bytes, &new_info, Instant::now())
            .unwrap();

        let reply = Reply::new(&query, pipeline.udp_size, Protocol::Udp);
        let mut out = Vec::new();
        pipeline.deliver(&query, &reply, &old_delivery, &mut out);
        assert_eq!(&parse(&out).answers[0].data.to_string(), "1.1.1.1");

        let quick = pipeline.answer_quickly(&request, Protocol::Udp, CLIENT, &mut out);
        assert_eq!(quick, Quick::Replied);
        assert_eq!(&parse(&out).answers[0].data.to_string(), "0.0.0.0");
    }

    #[tokio::test]
    async fn an_allowed_request_skips_response_filtering_on_delivery_and_on_a_cache_hit() {
        let mut config = Config::default();
        config.upstream.servers = vec!["udp://127.0.0.1:9".to_string()];
        let pipeline = Pipeline::new(&config, policy_of("@@||ok.example^\n||9.9.9.9^\n")).unwrap();

        for (name, blocked) in [("ok.example.", false), ("other.example.", true)] {
            let spec = QuerySpec::new(name, RecordType::A);
            let request = spec.bytes();
            let query = Query::parse(&request).unwrap();
            let bytes = reply_with_address(&spec, [9, 9, 9, 9]);
            let info = ResponseInfo::parse(&bytes).unwrap();
            let token = pipeline.cache.lock().unwrap().insert(
                &CacheKey::new(&query),
                &bytes,
                &info,
                Instant::now(),
            );
            let delivery = Delivery::new(
                bytes,
                info,
                token,
                0,
                Source::Upstream(None),
                pipeline.cache.lock().unwrap().ttls(),
                pipeline.budget.try_charge(1).unwrap(),
            );
            let reply = Reply::new(&query, pipeline.udp_size, Protocol::Udp);
            let expected = if blocked { "0.0.0.0" } else { "9.9.9.9" };
            let mut out = Vec::new();

            pipeline.deliver(&query, &reply, &delivery, &mut out);
            assert_eq!(&parse(&out).answers[0].data.to_string(), expected, "{name}");

            let quick = pipeline.answer_quickly(&request, Protocol::Udp, CLIENT, &mut out);
            assert_eq!(quick, Quick::Replied);
            assert_eq!(&parse(&out).answers[0].data.to_string(), expected, "{name}");
        }
    }

    #[tokio::test]
    async fn a_blocked_decision_with_many_ips_is_recomputed_instead_of_held_in_the_cache() {
        let host_rules: String = (0..200)
            .map(|index| format!("10.0.{}.{} 9.9.9.9\n", index / 256, index % 256))
            .collect();
        let mut config = Config::default();
        config.upstream.servers = vec!["udp://127.0.0.1:9".to_string()];
        let pipeline = Pipeline::new(&config, policy_of(&host_rules)).unwrap();
        let spec = QuerySpec::new("late.example.", RecordType::A);
        let request = spec.bytes();
        let query = Query::parse(&request).unwrap();
        let bytes = reply_with_address(&spec, [9, 9, 9, 9]);
        let info = ResponseInfo::parse(&bytes).unwrap();
        let token = pipeline.cache.lock().unwrap().insert(
            &CacheKey::new(&query),
            &bytes,
            &info,
            Instant::now(),
        );
        let bytes_without_memo = pipeline.cache.lock().unwrap().bytes();
        let delivery = Delivery::new(
            bytes,
            info,
            token,
            0,
            Source::Upstream(None),
            pipeline.cache.lock().unwrap().ttls(),
            pipeline.budget.try_charge(1).unwrap(),
        );
        let reply = Reply::new(&query, pipeline.udp_size, Protocol::Tcp);
        let mut out = Vec::new();

        pipeline.deliver(&query, &reply, &delivery, &mut out);
        assert_eq!(parse(&out).answers.len(), 200);
        assert_eq!(pipeline.cache.lock().unwrap().bytes(), bytes_without_memo);

        let quick = pipeline.answer_quickly(&request, Protocol::Tcp, CLIENT, &mut out);
        assert_eq!(quick, Quick::Replied);
        assert_eq!(parse(&out).answers.len(), 200);
        assert_eq!(pipeline.cache.lock().unwrap().bytes(), bytes_without_memo);
    }

    fn offline_config() -> Config {
        let mut config = Config::default();
        config.upstream.servers = vec!["udp://127.0.0.1:9".to_string()];

        config
    }

    /// Caches an A reply for `spec` as if it had been received `age_secs` ago.
    fn insert_aged(
        pipeline: &Pipeline,
        spec: &QuerySpec,
        address: [u8; 4],
        ttl: u32,
        age_secs: u64,
    ) -> Option<EntryToken> {
        let request = spec.bytes();
        let query = Query::parse(&request).unwrap();
        let bytes = ResponseSpec {
            answers: vec![a(&spec.name, ttl, address.into())],
            ..ResponseSpec::default()
        }
        .bytes(spec);
        let info = ResponseInfo::parse(&bytes).unwrap();
        let inserted = Instant::now()
            .checked_sub(Duration::from_secs(age_secs))
            .expect("the machine has been up for minutes");

        pipeline
            .cache
            .lock()
            .unwrap()
            .insert(&CacheKey::new(&query), &bytes, &info, inserted)
    }

    fn answer_ttls(out: &[u8]) -> Vec<u32> {
        parse(out).answers.iter().map(|record| record.ttl).collect()
    }

    fn answer_addresses(out: &[u8]) -> Vec<String> {
        parse(out)
            .answers
            .iter()
            .map(|record| record.data.to_string())
            .collect()
    }

    fn counters(pipeline: &Pipeline) -> crate::stats::Counters {
        pipeline.stats().snapshot().counters
    }

    #[tokio::test]
    async fn a_stale_hit_over_tcp_is_delivered_with_the_answer_ttl() {
        let pipeline = Pipeline::new(&offline_config(), Arc::new(Policy::new())).unwrap();
        let stale = QuerySpec::new("stale.example.", RecordType::A);
        insert_aged(&pipeline, &stale, [1, 1, 1, 1], 300, 301).unwrap();
        let mut out = Vec::new();

        let prepared = pipeline
            .prepare(stale.bytes(), Protocol::Tcp, CLIENT)
            .await
            .unwrap();
        let finished = pipeline.finish(&prepared, &mut out).await.unwrap();
        pipeline.count(&prepared, finished);

        assert_eq!(answer_ttls(&out), [30]);
        assert_eq!(answer_addresses(&out), ["1.1.1.1"]);
        assert_eq!(counters(&pipeline).cached, 1);
    }

    #[tokio::test]
    async fn a_stale_negative_answer_carries_the_answer_ttl_in_its_soa() {
        let pipeline = Pipeline::new(&offline_config(), Arc::new(Policy::new())).unwrap();
        let spec = QuerySpec::new("gone.example.", RecordType::A);
        let request = spec.bytes();
        let query = Query::parse(&request).unwrap();
        let bytes = ResponseSpec {
            authorities: vec![soa("example.", 300, 300)],
            rcode: rcode::NXDOMAIN,
            ..ResponseSpec::default()
        }
        .bytes(&spec);
        let info = ResponseInfo::parse(&bytes).unwrap();
        let inserted = Instant::now()
            .checked_sub(Duration::from_secs(301))
            .expect("the machine has been up for minutes");
        pipeline
            .cache
            .lock()
            .unwrap()
            .insert(&CacheKey::new(&query), &bytes, &info, inserted)
            .unwrap();
        let mut out = Vec::new();

        let quick = pipeline.answer_quickly(&request, Protocol::Udp, CLIENT, &mut out);

        assert_eq!(quick, Quick::Replied);
        let reply = parse(&out);
        assert_eq!(
            u16::from(reply.metadata.response_code),
            u16::from(rcode::NXDOMAIN)
        );
        let soa_ttls: Vec<u32> = reply.authorities.iter().map(|record| record.ttl).collect();
        assert_eq!(soa_ttls, [30]);
    }

    #[tokio::test]
    async fn a_stale_answer_takes_the_decision_of_the_policy_of_now() {
        let policy = Arc::new(Policy::new());
        let pipeline = Pipeline::new(&offline_config(), Arc::clone(&policy)).unwrap();
        let stale = QuerySpec::new("stale.example.", RecordType::A);
        let request = stale.bytes();
        let token = insert_aged(&pipeline, &stale, [9, 9, 9, 9], 300, 301).unwrap();
        let query = Query::parse(&request).unwrap();
        pipeline.cache.lock().unwrap().set_memo(
            &CacheKey::new(&query),
            token,
            Memo {
                generation: 0,
                decision: Decision::Pass,
            },
        );
        let mut out = Vec::new();
        let ask = |out: &mut Vec<u8>| {
            let quick = pipeline.answer_quickly(&request, Protocol::Udp, CLIENT, out);
            assert_eq!(quick, Quick::Replied);
        };

        policy.swap_engine(engine_with("||9.9.9.9^\n"));
        ask(&mut out);
        assert_eq!(answer_addresses(&out), ["0.0.0.0"]);
        assert_eq!(answer_ttls(&out), [pipeline.blocked_ttl]);
        assert_eq!(counters(&pipeline).blocked_response, 1);

        policy.pause(Duration::from_secs(60), policy.now());
        ask(&mut out);
        assert_eq!(answer_addresses(&out), ["9.9.9.9"]);
        assert_eq!(answer_ttls(&out), [30]);

        policy.resume();
        ask(&mut out);
        assert_eq!(answer_addresses(&out), ["0.0.0.0"]);
        assert_eq!(counters(&pipeline).blocked_response, 2);

        policy.swap_engine(engine_with("||stale.example^\n"));
        ask(&mut out);
        assert_eq!(answer_ttls(&out), [pipeline.blocked_ttl]);
        assert_eq!(counters(&pipeline).blocked_request, 1);
    }

    #[tokio::test]
    async fn a_name_cached_before_a_block_rule_is_blocked_after_it() {
        let policy = Arc::new(Policy::new());
        let pipeline = Pipeline::new(&offline_config(), Arc::clone(&policy)).unwrap();
        let spec = QuerySpec::new("ads.example.", RecordType::A);
        insert_aged(&pipeline, &spec, [1, 1, 1, 1], 300, 0).unwrap();
        let mut out = Vec::new();

        assert_eq!(ask_quickly(&pipeline, &spec, &mut out), Quick::Replied);
        assert_eq!(answer_addresses(&out), ["1.1.1.1"]);
        assert_eq!(ask_quickly(&pipeline, &spec, &mut out), Quick::Replied);
        assert_eq!(counters(&pipeline).cached, 2);

        policy.swap_engine(engine_with("||ads.example^\n"));
        assert_eq!(ask_quickly(&pipeline, &spec, &mut out), Quick::Replied);

        assert_eq!(answer_addresses(&out), ["0.0.0.0"]);
        assert_eq!(counters(&pipeline).blocked_request, 1);
    }

    #[tokio::test]
    async fn a_name_cached_during_a_pause_is_blocked_once_the_pause_ends_by_itself() {
        let start = Instant::now();
        let seconds_passed = Arc::new(AtomicU64::new(0));
        let clock = {
            let seconds_passed = Arc::clone(&seconds_passed);
            Arc::new(move || start + Duration::from_secs(seconds_passed.load(Ordering::Relaxed)))
        };
        let policy = Arc::new(Policy::with_clock(engine_with("||ads.example^\n"), clock));
        policy.pause(Duration::from_secs(60), start);
        let pipeline = Pipeline::new(&offline_config(), Arc::clone(&policy)).unwrap();
        let spec = QuerySpec::new("ads.example.", RecordType::A);
        insert_aged(&pipeline, &spec, [1, 1, 1, 1], 3600, 0).unwrap();
        let mut out = Vec::new();

        assert_eq!(ask_quickly(&pipeline, &spec, &mut out), Quick::Replied);
        assert_eq!(answer_addresses(&out), ["1.1.1.1"]);

        seconds_passed.store(61, Ordering::Relaxed);
        assert_eq!(ask_quickly(&pipeline, &spec, &mut out), Quick::Replied);

        assert_eq!(answer_addresses(&out), ["0.0.0.0"]);
        assert_eq!(counters(&pipeline).blocked_request, 1);
    }

    #[tokio::test]
    async fn a_hit_with_a_current_memo_does_not_check_the_request_again() {
        let policy = policy_of("||ads.example^\n");
        let pipeline = Pipeline::new(&offline_config(), Arc::clone(&policy)).unwrap();
        let spec = QuerySpec::new("ads.example.", RecordType::A);
        let token = insert_aged(&pipeline, &spec, [1, 1, 1, 1], 300, 0).unwrap();
        let request = spec.bytes();
        let query = Query::parse(&request).unwrap();
        let memo = |generation| Memo {
            generation,
            decision: Decision::Pass,
        };
        let mut out = Vec::new();

        // No real memo says Pass for a name the engine blocks: it makes a skipped check visible.
        pipeline.cache.lock().unwrap().set_memo(
            &CacheKey::new(&query),
            token,
            memo(policy.view(policy.now()).generation),
        );
        assert_eq!(ask_quickly(&pipeline, &spec, &mut out), Quick::Replied);
        assert_eq!(counters(&pipeline).cached, 1);
        assert_eq!(counters(&pipeline).blocked_request, 0);

        pipeline
            .cache
            .lock()
            .unwrap()
            .set_memo(&CacheKey::new(&query), token, memo(u64::MAX));
        assert_eq!(ask_quickly(&pipeline, &spec, &mut out), Quick::Replied);
        assert_eq!(counters(&pipeline).blocked_request, 1);
    }

    fn bypass_signal_reply(
        pipeline: &Arc<Pipeline>,
        name: &str,
        record_type: RecordType,
    ) -> Vec<u8> {
        let mut out = Vec::new();
        let spec = QuerySpec::new(name, record_type);

        assert_eq!(
            ask_quickly(pipeline, &spec, &mut out),
            Quick::Replied,
            "{name}"
        );

        out
    }

    #[tokio::test]
    async fn the_signals_for_default_encrypted_dns_are_answered_nxdomain() {
        let pipeline = Pipeline::new(&offline_config(), Arc::new(Policy::new())).unwrap();

        for name in [
            "use-application-dns.net.",
            "USE-Application-DNS.net.",
            "mask.icloud.com.",
            "mask-h2.icloud.com.",
            "mask-canary.icloud.com.",
        ] {
            for record_type in [RecordType::A, RecordType::AAAA] {
                let out = bypass_signal_reply(&pipeline, name, record_type);
                let reply = parse(&out);

                assert_eq!(
                    u16::from(reply.metadata.response_code),
                    u16::from(rcode::NXDOMAIN),
                    "{name}"
                );
                assert!(reply.answers.is_empty(), "{name}");
                assert_eq!(reply.authorities.len(), 1, "{name}");
                assert_eq!(reply.authorities[0].ttl, pipeline.blocked_ttl, "{name}");
            }
        }

        assert_eq!(counters(&pipeline).blocked_request, 10);
    }

    #[tokio::test]
    async fn names_that_only_look_like_a_signal_are_forwarded() {
        let pipeline = Pipeline::new(&offline_config(), Arc::new(Policy::new())).unwrap();

        for name in [
            "www.use-application-dns.net.",
            "icloud.com.",
            "www.mask.icloud.com.",
            "resolver.arpa.example.",
        ] {
            let spec = QuerySpec::new(name, RecordType::A);
            let mut out = Vec::new();

            assert_eq!(
                ask_quickly(&pipeline, &spec, &mut out),
                Quick::NeedsUpstream,
                "{name}"
            );
        }

        assert_eq!(counters(&pipeline).blocked_request, 0);
    }

    #[tokio::test]
    async fn the_discovery_names_under_resolver_arpa_get_no_data_with_a_soa() {
        let pipeline = Pipeline::new(&offline_config(), Arc::new(Policy::new())).unwrap();

        for (name, record_type) in [
            ("resolver.arpa.", RecordType::A),
            ("_dns.resolver.arpa.", RecordType::SVCB),
            ("_dns.resolver.arpa.", RecordType::HTTPS),
            ("anything.below.resolver.arpa.", RecordType::AAAA),
        ] {
            let out = bypass_signal_reply(&pipeline, name, record_type);
            let reply = parse(&out);

            assert_eq!(
                u16::from(reply.metadata.response_code),
                u16::from(rcode::NOERROR),
                "{name}"
            );
            assert!(reply.answers.is_empty(), "{name}");
            assert_eq!(reply.authorities.len(), 1, "{name}");
            assert_eq!(reply.authorities[0].ttl, pipeline.blocked_ttl, "{name}");
        }

        assert_eq!(counters(&pipeline).blocked_request, 4);
        assert_eq!(pipeline.stats().query_log(10).len(), 4);
    }

    #[tokio::test]
    async fn the_signals_are_answered_while_paused() {
        let policy = Arc::new(Policy::new());
        let pipeline = Pipeline::new(&offline_config(), Arc::clone(&policy)).unwrap();
        policy.pause(Duration::from_secs(60), policy.now());

        let canary = bypass_signal_reply(&pipeline, "use-application-dns.net.", RecordType::A);
        let discovery = bypass_signal_reply(&pipeline, "_dns.resolver.arpa.", RecordType::SVCB);

        assert_eq!(
            u16::from(parse(&canary).metadata.response_code),
            u16::from(rcode::NXDOMAIN)
        );
        assert_eq!(parse(&discovery).authorities.len(), 1);
        assert_eq!(counters(&pipeline).blocked_request, 2);
    }

    #[tokio::test]
    async fn the_signals_are_forwarded_when_the_switch_is_off() {
        let mut config = offline_config();
        config.block_bypass_signals = false;
        let pipeline = Pipeline::new(&config, Arc::new(Policy::new())).unwrap();

        for name in [
            "use-application-dns.net.",
            "mask.icloud.com.",
            "_dns.resolver.arpa.",
        ] {
            let spec = QuerySpec::new(name, RecordType::A);
            let mut out = Vec::new();

            assert_eq!(
                ask_quickly(&pipeline, &spec, &mut out),
                Quick::NeedsUpstream,
                "{name}"
            );
        }

        assert_eq!(counters(&pipeline).blocked_request, 0);
    }

    fn policy_paused_for(duration: Duration) -> Arc<Policy> {
        let start = Instant::now();
        let policy = Arc::new(Policy::with_clock(
            Arc::new(Engine::new(Vec::new(), Vec::new())),
            Arc::new(move || start),
        ));
        policy.pause(duration, start);

        policy
    }

    #[tokio::test]
    async fn a_cached_answer_sent_while_paused_does_not_outlive_the_pause() {
        let policy = policy_paused_for(Duration::from_secs(90));
        let pipeline = Pipeline::new(&offline_config(), Arc::clone(&policy)).unwrap();
        let spec = QuerySpec::new("ads.example.", RecordType::A);
        insert_aged(&pipeline, &spec, [1, 1, 1, 1], 3600, 100).unwrap();
        let mut out = Vec::new();

        assert_eq!(ask_quickly(&pipeline, &spec, &mut out), Quick::Replied);
        assert_eq!(answer_ttls(&out), [90]);

        policy.resume();
        assert_eq!(ask_quickly(&pipeline, &spec, &mut out), Quick::Replied);
        assert_eq!(answer_ttls(&out), [3500]);
    }

    #[tokio::test]
    async fn an_answer_sent_in_the_last_second_of_a_pause_still_lives_one_second() {
        let policy = policy_paused_for(Duration::from_millis(300));
        let pipeline = Pipeline::new(&offline_config(), policy).unwrap();
        let spec = QuerySpec::new("ads.example.", RecordType::A);
        insert_aged(&pipeline, &spec, [1, 1, 1, 1], 3600, 0).unwrap();
        let mut out = Vec::new();

        assert_eq!(ask_quickly(&pipeline, &spec, &mut out), Quick::Replied);

        assert_eq!(answer_ttls(&out), [1]);
    }

    #[tokio::test]
    async fn a_forwarded_answer_sent_while_paused_does_not_outlive_the_pause() {
        let fake = fake_dns(vec![Ipv4Addr::new(2, 2, 2, 2)], vec![]).await;
        let policy = policy_paused_for(Duration::from_secs(20));
        let pipeline = Pipeline::new(&config_for_upstream(fake.address), policy).unwrap();
        let request = QuerySpec::new("ads.example.", RecordType::A).bytes();
        let mut out = Vec::new();

        assert!(
            pipeline
                .answer(request, Protocol::Udp, CLIENT, &mut out)
                .await
        );

        assert_eq!(answer_addresses(&out), ["2.2.2.2"]);
        assert_eq!(answer_ttls(&out), [20]);
    }

    fn config_for_upstream(address: SocketAddr) -> Config {
        let mut config = Config::default();
        config.upstream.servers = vec![format!("udp://{address}")];

        config
    }

    fn inflight_counts(pipeline: &Pipeline) -> (usize, usize, usize) {
        let inflight = pipeline.inflight.lock().unwrap();

        (
            inflight.queries.len(),
            inflight.refreshing,
            inflight.waiting,
        )
    }

    /// Polls until no lookup is in flight and no refresh holds a slot, for at most 3 s.
    async fn wait_for_refreshes(pipeline: &Pipeline) {
        let deadline = Instant::now() + Duration::from_secs(3);

        while inflight_counts(pipeline).0 > 0 || inflight_counts(pipeline).1 > 0 {
            assert!(
                Instant::now() < deadline,
                "the refresh did not end within 3 s"
            );
            tokio::time::sleep(Duration::from_millis(10)).await;
        }
    }

    fn ask_quickly(pipeline: &Arc<Pipeline>, spec: &QuerySpec, out: &mut Vec<u8>) -> Quick {
        pipeline.answer_quickly(&spec.bytes(), Protocol::Udp, CLIENT, out)
    }

    fn first_tally(pipeline: &Pipeline) -> Tally {
        pipeline.upstream_tallies()[0].tally
    }

    #[tokio::test]
    async fn twenty_stale_hits_start_one_refresh_that_waits_for_no_client() {
        let fake = fake_dns(vec![Ipv4Addr::new(2, 2, 2, 2)], vec![]).await;
        let pipeline =
            Pipeline::new(&config_for_upstream(fake.address), Arc::new(Policy::new())).unwrap();
        let spec = QuerySpec::new("stale.example.", RecordType::A);
        insert_aged(&pipeline, &spec, [1, 1, 1, 1], 300, 301).unwrap();
        let mut out = Vec::new();

        for _ in 0..20 {
            assert_eq!(ask_quickly(&pipeline, &spec, &mut out), Quick::Replied);
            assert_eq!(answer_addresses(&out), ["1.1.1.1"]);
            assert_eq!(answer_ttls(&out), [30]);
        }

        assert_eq!(inflight_counts(&pipeline), (1, 1, 0));

        wait_for_refreshes(&pipeline).await;
        assert_eq!(fake.queries.load(Ordering::SeqCst), 1);

        assert_eq!(ask_quickly(&pipeline, &spec, &mut out), Quick::Replied);
        assert_eq!(answer_addresses(&out), ["2.2.2.2"]);
        assert_eq!(answer_ttls(&out), [60]);
        assert_eq!(fake.queries.load(Ordering::SeqCst), 1);

        let counters = counters(&pipeline);
        assert_eq!(counters.total, 21);
        assert_eq!(counters.cached, 21);
        assert_eq!(counters.upstream, 0);
        assert_eq!(pipeline.stats().query_log(1000).len(), 21);
        assert_eq!(first_tally(&pipeline).answered, 1);
    }

    #[tokio::test]
    async fn a_stale_hit_joins_a_lookup_in_flight_for_its_question() {
        let silent = std::net::UdpSocket::bind("127.0.0.1:0").unwrap();
        let config = config_for_upstream(silent.local_addr().unwrap());
        let pipeline = Pipeline::new(&config, Arc::new(Policy::new())).unwrap();
        let spec = QuerySpec::new("stale.example.", RecordType::A);
        let request = spec.bytes();
        let _lookup = pipeline
            .join_or_start(&Query::parse(&request).unwrap())
            .unwrap();
        insert_aged(&pipeline, &spec, [1, 1, 1, 1], 300, 301).unwrap();
        let mut out = Vec::new();

        assert_eq!(ask_quickly(&pipeline, &spec, &mut out), Quick::Replied);
        assert_eq!(answer_ttls(&out), [30]);

        let (queries, refreshing, _) = inflight_counts(&pipeline);
        assert_eq!(queries, 1);
        assert_eq!(refreshing, 0);
    }

    #[tokio::test]
    async fn a_client_miss_joins_a_refresh_in_flight() {
        let fake = fake_dns(vec![Ipv4Addr::new(2, 2, 2, 2)], vec![]).await;
        let pipeline =
            Pipeline::new(&config_for_upstream(fake.address), Arc::new(Policy::new())).unwrap();
        let spec = QuerySpec::new("stale.example.", RecordType::A);
        let request = spec.bytes();
        insert_aged(&pipeline, &spec, [1, 1, 1, 1], 300, 301).unwrap();
        let mut out = Vec::new();
        assert_eq!(ask_quickly(&pipeline, &spec, &mut out), Quick::Replied);

        // Stands in for an eviction while the refresh runs.
        pipeline
            .cache
            .lock()
            .unwrap()
            .forget(&CacheKey::new(&Query::parse(&request).unwrap()));

        assert!(
            pipeline
                .answer(request, Protocol::Udp, CLIENT, &mut out)
                .await
        );
        assert_eq!(answer_addresses(&out), ["2.2.2.2"]);
        assert_eq!(fake.queries.load(Ordering::SeqCst), 1);
    }

    #[tokio::test]
    async fn refreshes_take_at_most_half_of_the_question_slots() {
        let silent = std::net::UdpSocket::bind("127.0.0.1:0").unwrap();
        let mut config = config_for_upstream(silent.local_addr().unwrap());
        config.limits.max_inflight_queries = 4;
        let pipeline = Pipeline::new(&config, Arc::new(Policy::new())).unwrap();
        let mut out = Vec::new();

        for index in 0..5 {
            let spec = QuerySpec::new(&format!("stale{index}.example."), RecordType::A);
            insert_aged(&pipeline, &spec, [1, 1, 1, 1], 300, 301).unwrap();

            assert_eq!(ask_quickly(&pipeline, &spec, &mut out), Quick::Replied);
            assert_eq!(answer_ttls(&out), [30]);
        }

        let (queries, refreshing, _) = inflight_counts(&pipeline);
        assert_eq!(refreshing, 2);
        assert_eq!(queries, 2);

        let client_lookup = |name: &str| {
            let request = QuerySpec::new(name, RecordType::A).bytes();

            pipeline.join_or_start(&Query::parse(&request).unwrap())
        };
        let _first = client_lookup("new0.example.").unwrap();
        let _second = client_lookup("new1.example.").unwrap();
        assert!(matches!(
            client_lookup("new2.example."),
            Err(Failure::Overloaded)
        ));
    }

    #[tokio::test]
    async fn lookups_to_the_local_resolver_take_at_most_a_quarter_of_the_question_slots() {
        let silent = std::net::UdpSocket::bind("127.0.0.1:0").unwrap();
        let mut config = config_for_upstream(silent.local_addr().unwrap());
        config.limits.max_inflight_queries = 8;
        config.upstream.timeout_ms = 300;
        config.local.resolver = Some(silent.local_addr().unwrap());
        config.local.domains = vec!["lan".to_string()];
        let pipeline = Pipeline::new(&config, Arc::new(Policy::new())).unwrap();
        let client_lookup = |name: &str| {
            let request = QuerySpec::new(name, RecordType::A).bytes();

            pipeline.join_or_start(&Query::parse(&request).unwrap())
        };
        let refresh = |name: &str| {
            let spec = QuerySpec::new(name, RecordType::A);
            insert_aged(&pipeline, &spec, [1, 1, 1, 1], 300, 301).unwrap();
            assert_eq!(
                ask_quickly(&pipeline, &spec, &mut Vec::new()),
                Quick::Replied
            );

            inflight_counts(&pipeline).1
        };

        // Two slots of eight, whether a refresh or a client takes them.
        assert_eq!(refresh("nas.lan."), 1);
        let _second = client_lookup("printer.lan.").unwrap();
        let _joined = client_lookup("printer.lan.").unwrap();
        assert!(matches!(client_lookup("tv.lan."), Err(Failure::Overloaded)));
        assert_eq!(refresh("camera.lan."), 1, "no second refresh");
        for number in 0..6 {
            assert!(client_lookup(&format!("n{number}.example.")).is_ok());
        }

        let ended = wait_until(Duration::from_secs(3), || pipeline.lookups_in_flight() == 0).await;
        assert!(ended);
        assert!(client_lookup("tv.lan.").is_ok(), "the slots came back");
    }

    /// An upstream that never answers names starting with `stale` and answers any other A
    /// question at once with 3.3.3.3. Returns its address and how many `stale` queries it got.
    async fn deaf_to_stale_names() -> (SocketAddr, Arc<AtomicUsize>) {
        let socket = tokio::net::UdpSocket::bind("127.0.0.1:0").await.unwrap();
        let address = socket.local_addr().unwrap();
        let stale_received = Arc::new(AtomicUsize::new(0));
        let counter = Arc::clone(&stale_received);

        tokio::spawn(async move {
            let mut buffer = [0u8; 512];
            while let Ok((length, peer)) = socket.recv_from(&mut buffer).await {
                let query = &buffer[..length];
                if query.get(13..18) == Some(&b"stale"[..]) {
                    counter.fetch_add(1, Ordering::SeqCst);

                    continue;
                }

                let reply = test_dns::answer(query, [3, 3, 3, 3], false);
                let _ = socket.send_to(&reply, peer).await;
            }
        });

        (address, stale_received)
    }

    #[tokio::test]
    async fn refreshes_leave_half_of_a_servers_slots_to_a_cold_query() {
        let (address, stale_received) = deaf_to_stale_names().await;
        let mut config = config_for_upstream(address);
        config.limits.upstream_concurrency = 4;
        config.upstream.timeout_ms = 4000;
        let pipeline = Pipeline::new(&config, Arc::new(Policy::new())).unwrap();
        let mut out = Vec::new();

        for index in 0..5 {
            let spec = QuerySpec::new(&format!("stale{index}.example."), RecordType::A);
            insert_aged(&pipeline, &spec, [1, 1, 1, 1], 300, 301).unwrap();

            assert_eq!(ask_quickly(&pipeline, &spec, &mut out), Quick::Replied);
        }

        let deadline = Instant::now() + Duration::from_secs(3);
        while inflight_counts(&pipeline).1 != 2 || stale_received.load(Ordering::SeqCst) != 2 {
            assert!(
                Instant::now() < deadline,
                "two refreshes never held a server slot: {:?}, {} received",
                inflight_counts(&pipeline),
                stale_received.load(Ordering::SeqCst)
            );
            tokio::time::sleep(Duration::from_millis(10)).await;
        }

        let cold = QuerySpec::new("cold.example.", RecordType::A).bytes();
        let asked = Instant::now();
        assert!(pipeline.answer(cold, Protocol::Udp, CLIENT, &mut out).await);
        let took = asked.elapsed();

        assert_eq!(answer_addresses(&out), ["3.3.3.3"]);
        // Without a free slot, the first try would give up waiting for one at half the
        // timeout; anything below that means the query found a slot.
        assert!(took < Duration::from_millis(2000), "took {took:?}");
    }

    #[tokio::test]
    async fn a_single_slot_setup_still_refreshes() {
        let fake = fake_dns(vec![Ipv4Addr::new(2, 2, 2, 2)], vec![]).await;
        let mut config = config_for_upstream(fake.address);
        config.limits.max_inflight_queries = 1;
        let pipeline = Pipeline::new(&config, Arc::new(Policy::new())).unwrap();
        let first = QuerySpec::new("first.example.", RecordType::A);
        let second = QuerySpec::new("second.example.", RecordType::A);
        insert_aged(&pipeline, &first, [1, 1, 1, 1], 300, 301).unwrap();
        insert_aged(&pipeline, &second, [1, 1, 1, 1], 300, 301).unwrap();
        let mut out = Vec::new();

        assert_eq!(ask_quickly(&pipeline, &first, &mut out), Quick::Replied);
        assert_eq!(inflight_counts(&pipeline).1, 1);

        assert_eq!(ask_quickly(&pipeline, &second, &mut out), Quick::Replied);
        assert_eq!(inflight_counts(&pipeline).0, 1);

        wait_for_refreshes(&pipeline).await;
        assert_eq!(ask_quickly(&pipeline, &first, &mut out), Quick::Replied);
        assert_eq!(answer_addresses(&out), ["2.2.2.2"]);
        assert_eq!(answer_ttls(&out), [60]);
    }

    #[tokio::test]
    async fn a_failed_refresh_keeps_the_stale_entry_and_is_no_client_error() {
        let silent = std::net::UdpSocket::bind("127.0.0.1:0").unwrap();
        let mut config = config_for_upstream(silent.local_addr().unwrap());
        config.upstream.timeout_ms = 200;
        let pipeline = Pipeline::new(&config, Arc::new(Policy::new())).unwrap();
        let spec = QuerySpec::new("stale.example.", RecordType::A);
        insert_aged(&pipeline, &spec, [1, 1, 1, 1], 300, 301).unwrap();
        let mut out = Vec::new();

        assert_eq!(ask_quickly(&pipeline, &spec, &mut out), Quick::Replied);
        wait_for_refreshes(&pipeline).await;
        assert_eq!(pipeline.cache.lock().unwrap().len(), 1);

        assert_eq!(ask_quickly(&pipeline, &spec, &mut out), Quick::Replied);
        assert_eq!(answer_ttls(&out), [30]);
        assert_eq!(inflight_counts(&pipeline).1, 1);

        assert_eq!(counters(&pipeline).errors, 0);
        assert!(first_tally(&pipeline).failed >= 1);
    }

    #[tokio::test]
    async fn a_servfail_reply_to_a_refresh_keeps_the_stale_entry() {
        let (address, queries) = scripted_dns(|request| {
            let reply = ResponseSpec {
                rcode: rcode::SERVFAIL,
                ..ResponseSpec::default()
            };

            answering(
                request,
                reply.bytes(&QuerySpec::new("stale.example.", RecordType::A)),
            )
        })
        .await;
        let pipeline =
            Pipeline::new(&config_for_upstream(address), Arc::new(Policy::new())).unwrap();
        let spec = QuerySpec::new("stale.example.", RecordType::A);
        insert_aged(&pipeline, &spec, [1, 1, 1, 1], 300, 301).unwrap();
        let mut out = Vec::new();

        assert_eq!(ask_quickly(&pipeline, &spec, &mut out), Quick::Replied);
        wait_for_refreshes(&pipeline).await;

        assert_eq!(queries.load(Ordering::SeqCst), 1);
        assert_eq!(pipeline.cache.lock().unwrap().len(), 1);
        assert_eq!(ask_quickly(&pipeline, &spec, &mut out), Quick::Replied);
        assert_eq!(answer_addresses(&out), ["1.1.1.1"]);
        assert_eq!(answer_ttls(&out), [30]);
        assert_eq!(counters(&pipeline).errors, 0);
    }

    #[tokio::test]
    async fn an_answer_the_cache_cannot_keep_drops_the_stale_entry() {
        let fake = fake_dns(vec![Ipv4Addr::new(2, 2, 2, 2)], vec![]).await;
        fake.set_v4(vec![]);
        let pipeline =
            Pipeline::new(&config_for_upstream(fake.address), Arc::new(Policy::new())).unwrap();
        let spec = QuerySpec::new("stale.example.", RecordType::A);
        insert_aged(&pipeline, &spec, [1, 1, 1, 1], 300, 301).unwrap();
        let mut out = Vec::new();

        assert_eq!(ask_quickly(&pipeline, &spec, &mut out), Quick::Replied);
        wait_for_refreshes(&pipeline).await;

        assert_eq!(fake.queries.load(Ordering::SeqCst), 1);
        assert!(pipeline.cache.lock().unwrap().is_empty());
        assert_eq!(
            ask_quickly(&pipeline, &spec, &mut out),
            Quick::NeedsUpstream
        );
    }

    #[tokio::test]
    async fn a_name_blocked_by_its_request_starts_no_refresh() {
        let pipeline = Pipeline::new(&offline_config(), policy_of("||x.example^\n")).unwrap();
        let spec = QuerySpec::new("x.example.", RecordType::A);
        insert_aged(&pipeline, &spec, [1, 1, 1, 1], 300, 301).unwrap();
        let mut out = Vec::new();

        assert_eq!(ask_quickly(&pipeline, &spec, &mut out), Quick::Replied);

        assert_eq!(answer_addresses(&out), ["0.0.0.0"]);
        assert_eq!(inflight_counts(&pipeline), (0, 0, 0));
    }

    #[tokio::test]
    async fn clearing_the_cache_reports_what_it_removed_and_the_next_query_needs_the_upstream() {
        let pipeline = Pipeline::new(&offline_config(), Arc::new(Policy::new())).unwrap();
        let specs: Vec<QuerySpec> = ["a.example.", "b.example.", "c.example."]
            .iter()
            .map(|name| QuerySpec::new(name, RecordType::A))
            .collect();
        insert_aged(&pipeline, &specs[0], [1, 1, 1, 1], 300, 301).unwrap();
        insert_aged(&pipeline, &specs[1], [1, 1, 1, 1], 300, 10).unwrap();
        insert_aged(&pipeline, &specs[2], [1, 1, 1, 1], 300, 0).unwrap();
        let bytes = pipeline.cache.lock().unwrap().bytes();

        assert_eq!(pipeline.cache_size(), CacheSize { entries: 3, bytes });

        assert_eq!(pipeline.clear_cache(), 3);
        assert_eq!(
            pipeline.cache_size(),
            CacheSize {
                entries: 0,
                bytes: 0
            }
        );

        let mut out = Vec::new();
        assert_eq!(
            ask_quickly(&pipeline, &specs[0], &mut out),
            Quick::NeedsUpstream
        );
    }

    #[tokio::test]
    async fn a_replaced_cache_is_empty_and_its_ttls_apply_at_once() {
        let pipeline = Pipeline::new(&offline_config(), Arc::new(Policy::new())).unwrap();
        let spec = QuerySpec::new("ttl.example.", RecordType::A);
        insert_aged(&pipeline, &spec, [1, 1, 1, 1], 300, 10).unwrap();
        let mut out = Vec::new();
        ask_quickly(&pipeline, &spec, &mut out);
        assert_eq!(answer_ttls(&out), [290]);

        let replaced = pipeline.replace_cache(&CacheConfig {
            min_ttl: 600,
            max_ttl: 3600,
            ..CacheConfig::default()
        });

        assert_eq!(replaced.len(), 1);
        assert_eq!(pipeline.cache_size().entries, 0);
        assert_eq!(
            ask_quickly(&pipeline, &spec, &mut out),
            Quick::NeedsUpstream
        );
        insert_aged(&pipeline, &spec, [1, 1, 1, 1], 300, 10).unwrap();
        ask_quickly(&pipeline, &spec, &mut out);
        assert_eq!(answer_ttls(&out), [590]);
    }

    #[tokio::test]
    async fn a_reply_delivered_after_the_cache_is_replaced_never_marks_a_new_entry() {
        let pipeline = Pipeline::new(&offline_config(), Arc::new(Policy::new())).unwrap();
        let spec = QuerySpec::new("late.example.", RecordType::A);
        let request = spec.bytes();
        let query = Query::parse(&request).unwrap();
        let bytes = reply_with_address(&spec, [9, 9, 9, 9]);
        let old_token = insert_aged(&pipeline, &spec, [9, 9, 9, 9], 300, 0);
        let delivery = Delivery::new(
            bytes.clone(),
            ResponseInfo::parse(&bytes).unwrap(),
            old_token,
            0,
            Source::Upstream(None),
            pipeline.cache.lock().unwrap().ttls(),
            pipeline.budget.try_charge(1).unwrap(),
        );

        drop(pipeline.replace_cache(&CacheConfig::default()));
        insert_aged(&pipeline, &spec, [9, 9, 9, 9], 300, 0).unwrap();
        let reply = Reply::new(&query, pipeline.udp_size, Protocol::Udp);
        let mut out = Vec::new();
        pipeline.deliver(&query, &reply, &delivery, &mut out);

        let mut cache = pipeline.cache.lock().unwrap();
        let hit = cache.get(&CacheKey::new(&query), Instant::now()).unwrap();
        assert_ne!(Some(hit.token), old_token);
        assert_eq!(hit.memo, None);
    }

    #[tokio::test]
    async fn a_cache_hit_held_across_a_cache_replacement_keeps_the_ttl_settings_of_its_lookup() {
        let pipeline = Pipeline::new(&offline_config(), Arc::new(Policy::new())).unwrap();
        let spec = QuerySpec::new("held.example.", RecordType::A);
        let request = spec.bytes();
        let query = Query::parse(&request).unwrap();
        insert_aged(&pipeline, &spec, [9, 9, 9, 9], 300, 0).unwrap();
        let held = pipeline.hold_cache_hit(&query).unwrap();

        drop(pipeline.replace_cache(&CacheConfig {
            max_ttl: 60,
            ..CacheConfig::default()
        }));
        let reply = Reply::new(&query, pipeline.udp_size, Protocol::Udp);
        let mut out = Vec::new();
        pipeline.deliver(&query, &reply, &held, &mut out);

        assert_eq!(answer_ttls(&out), [300]);
        insert_aged(&pipeline, &spec, [9, 9, 9, 9], 300, 0).unwrap();
        ask_quickly(&pipeline, &spec, &mut out);
        assert_eq!(answer_ttls(&out), [60]);
    }

    const PRIVATE_CLIENTS: [&str; 8] = [
        "10.0.0.1",
        "172.16.0.1",
        "192.168.1.5",
        "100.64.0.1",
        "169.254.1.1",
        "fd00::1",
        "fe80::1",
        "::ffff:192.168.1.6",
    ];

    fn lan_address(number: u32) -> IpAddr {
        IpAddr::V4(Ipv4Addr::from(0xC0A8_0100 + number))
    }

    fn pipeline_with_router(
        router: SocketAddr,
        configure: impl FnOnce(&mut Config),
    ) -> Arc<Pipeline> {
        let mut config = offline_config();
        config.local.resolver = Some(router);
        configure(&mut config);

        Pipeline::new(&config, Arc::new(Policy::new())).unwrap()
    }

    fn device_names(pipeline: &Pipeline) -> &DeviceNames {
        pipeline.device_names.as_deref().unwrap()
    }

    fn local_tally(pipeline: &Pipeline) -> Tally {
        pipeline
            .upstream_tallies()
            .into_iter()
            .find(|server| server.kind == ServerKind::Local)
            .unwrap()
            .tally
    }

    /// Polls `done` every 10 ms; false when it is still not true after `limit`.
    async fn wait_until(limit: Duration, mut done: impl FnMut() -> bool) -> bool {
        let started = Instant::now();

        while !done() {
            if started.elapsed() > limit {
                return false;
            }

            tokio::time::sleep(Duration::from_millis(10)).await;
        }

        true
    }

    async fn ask_printer(pipeline: &Arc<Pipeline>) -> Vec<String> {
        let request = QuerySpec::new("printer.lan.", RecordType::A).bytes();
        let mut out = Vec::new();
        let answered = tokio::time::timeout(
            Duration::from_secs(1),
            pipeline.answer(request, Protocol::Udp, CLIENT, &mut out),
        )
        .await;

        assert_eq!(answered, Ok(true), "printer.lan was answered within 1 s");

        answer_addresses(&out)
    }

    #[tokio::test]
    async fn only_private_client_addresses_are_looked_up() {
        let router = fake_router(&[], false).await;
        let pipeline = pipeline_with_router(router.address, |_| {});

        for never in [
            "127.0.0.1",
            "127.0.0.53",
            "::1",
            "8.8.8.8",
            "2001:db8::1",
            "::ffff:8.8.8.8",
        ] {
            assert_eq!(
                pipeline.device_name(never.parse().unwrap()),
                None,
                "{never}"
            );
        }

        tokio::time::sleep(Duration::from_millis(200)).await;
        assert_eq!(router.asked(), Vec::<String>::new());

        for private in PRIVATE_CLIENTS {
            assert_eq!(pipeline.device_name(private.parse().unwrap()), None);
            let answered = wait_until(Duration::from_secs(3), || {
                device_names(&pipeline).lookups_in_flight() == 0
            })
            .await;
            assert!(answered, "{private}");
        }

        let expected: Vec<String> = PRIVATE_CLIENTS
            .iter()
            .map(|private| reverse_name(private.parse().unwrap()).to_string())
            .collect();
        assert_eq!(router.asked(), expected);
        assert_eq!(router.asked()[7], "6.1.168.192.in-addr.arpa");
    }

    #[tokio::test]
    async fn a_silent_lookup_never_holds_a_slot_a_client_needs() {
        let router = fake_router(&[], true).await;
        let pipeline = pipeline_with_router(router.address, |config| {
            config.local.domains = vec!["lan".to_string()];
            config.limits.upstream_concurrency = 1;
        });
        let started = Instant::now();

        for number in 0..20 {
            assert_eq!(pipeline.device_name(lan_address(number)), None);
        }

        assert!(wait_until(Duration::from_secs(3), || router.asked().len() >= 4).await);
        // Four first tries were sent before any could end at 1 s: none waited for the one
        // slot the client pool has.
        assert!(
            started.elapsed() < Duration::from_secs(1),
            "{:?}",
            started.elapsed()
        );

        assert_eq!(ask_printer(&pipeline).await, ["192.168.1.9"]);
        assert_eq!(device_names(&pipeline).lookups_in_flight(), 4);
    }

    /// A router on one port for UDP and TCP. UDP answers A at once with 192.168.1.9 and PTR
    /// with TC set and no answer. TCP reads one query, writes a frame header advertising
    /// 1,000 bytes with that query's ID, flags that it did, and stalls with the connection
    /// open. Returns the address, the PTR questions over UDP, and the flag.
    async fn stalling_router() -> (SocketAddr, Arc<AtomicUsize>, Arc<AtomicUsize>) {
        let (listener, udp) = loop {
            let listener = tokio::net::TcpListener::bind("127.0.0.1:0").await.unwrap();
            let address = listener.local_addr().unwrap();
            if let Ok(udp) = tokio::net::UdpSocket::bind(address).await {
                break (listener, udp);
            }
        };
        let address = listener.local_addr().unwrap();
        let ptr_asked = Arc::new(AtomicUsize::new(0));
        let stalled = Arc::new(AtomicUsize::new(0));
        let counter = Arc::clone(&ptr_asked);
        let stalls = Arc::clone(&stalled);

        tokio::spawn(async move {
            let mut buffer = [0u8; 512];
            while let Ok((length, peer)) = udp.recv_from(&mut buffer).await {
                let query = &buffer[..length];
                let reply = if query_type(query) == rtype::PTR {
                    counter.fetch_add(1, Ordering::SeqCst);
                    truncated_reply(query)
                } else {
                    test_dns::answer(query, [192, 168, 1, 9], false)
                };
                let _ = udp.send_to(&reply, peer).await;
            }
        });
        tokio::spawn(async move {
            while let Ok((mut connection, _)) = listener.accept().await {
                let stalls = Arc::clone(&stalls);
                tokio::spawn(async move {
                    use tokio::io::{AsyncReadExt, AsyncWriteExt};

                    let mut length = [0u8; 2];
                    if connection.read_exact(&mut length).await.is_err() {
                        return;
                    }

                    let mut query = vec![0; usize::from(u16::from_be_bytes(length))];
                    if connection.read_exact(&mut query).await.is_err() {
                        return;
                    }

                    let header = [0x03, 0xE8, query[0], query[1]];
                    if connection.write_all(&header).await.is_err() {
                        return;
                    }

                    stalls.fetch_add(1, Ordering::SeqCst);

                    let mut rest = [0u8; 512];
                    while connection.read(&mut rest).await.is_ok_and(|read| read > 0) {}
                });
            }
        });

        (address, ptr_asked, stalled)
    }

    fn query_type(query: &[u8]) -> u16 {
        let question_end = skip_name(query, HEADER_LEN).unwrap() + 4;

        u16::from_be_bytes([query[question_end - 4], query[question_end - 3]])
    }

    fn truncated_reply(query: &[u8]) -> Vec<u8> {
        let question_end = skip_name(query, HEADER_LEN).unwrap() + 4;
        let mut reply = query[..question_end].to_vec();
        reply[2..4].copy_from_slice(&(0x8180 | flags::TC).to_be_bytes());
        reply[6..12].copy_from_slice(&[0; 6]);

        reply
    }

    #[tokio::test]
    async fn a_stalled_tcp_lookup_holds_none_of_the_client_budget() {
        let (router, ptr_asked, stalled) = stalling_router().await;
        let pipeline = pipeline_with_router(router, |config| {
            config.upstream.timeout_ms = 1000;
            config.local.domains = vec!["lan".to_string()];
        });

        assert_eq!(pipeline.device_name(lan_address(1)), None);

        let names = device_names(&pipeline);
        let has_stalled = || stalled.load(Ordering::SeqCst) > 0;
        assert!(wait_until(Duration::from_secs(3), has_stalled).await);
        assert!(wait_until(Duration::from_secs(3), || names.held_bytes() == 1000).await);
        assert_eq!(pipeline.budget().used(), 0);
        assert_eq!(ask_printer(&pipeline).await, ["192.168.1.9"]);

        assert!(wait_until(Duration::from_secs(5), || names.lookups_in_flight() == 0).await);
        assert!(wait_until(Duration::from_secs(3), || names.held_bytes() == 0).await);
        let asked = ptr_asked.load(Ordering::SeqCst);
        assert_eq!(pipeline.device_name(lan_address(1)), None);
        tokio::time::sleep(Duration::from_millis(100)).await;
        assert_eq!(ptr_asked.load(Ordering::SeqCst), asked, "no name is kept");
        assert_eq!(names.lookups_in_flight(), 0);
    }

    #[tokio::test]
    async fn the_local_entry_counts_client_queries_and_lookups_together() {
        let owner = reverse_name(lan_address(1)).to_string();
        let router = fake_router(&[(&owner, "pc.lan.", 600)], false).await;
        let pipeline = pipeline_with_router(router.address, |config| {
            config.local.domains = vec!["lan".to_string()];
        });

        assert_eq!(ask_printer(&pipeline).await, ["192.168.1.9"]);
        assert_eq!(pipeline.device_name(lan_address(1)), None);
        let named = wait_until(Duration::from_secs(5), || {
            pipeline.device_name(lan_address(1)).is_some()
        })
        .await;

        assert!(named);
        assert_eq!(local_tally(&pipeline).answered, 2);
    }

    #[tokio::test]
    async fn the_lookup_name_of_a_private_address_takes_the_local_route() {
        let pipeline = pipeline_with_local(&[], Some("127.0.0.1:9"));

        for private in PRIVATE_CLIENTS {
            let address: IpAddr = private.parse().unwrap();
            let name = reverse_name(address);

            assert_eq!(
                reverse_address(&name),
                Some(address.to_canonical()),
                "{private}"
            );
            assert_eq!(pipeline.route_of(&name), Route::Local, "{private}");
        }
    }

    #[tokio::test]
    async fn device_name_lookups_are_not_client_queries() {
        let owner = reverse_name(lan_address(1)).to_string();
        let router = fake_router(&[(&owner, "pc.lan.", 600)], false).await;
        let pipeline = pipeline_with_router(router.address, |_| {});

        assert_eq!(pipeline.device_name(lan_address(1)), None);
        let named = wait_until(Duration::from_secs(5), || {
            pipeline.device_name(lan_address(1)).as_deref() == Some("pc.lan")
        })
        .await;

        assert!(named);
        assert_eq!(counters(&pipeline).total, 0);
        assert!(pipeline.stats().query_log(10).is_empty());
        assert!(pipeline.stats().snapshot().top_clients.is_empty());
        assert_eq!(local_tally(&pipeline).answered, 1);
    }

    fn tallied(answered: u64) -> Tally {
        Tally {
            answered,
            failed: 1,
            answer_micros: answered * 1000,
        }
    }

    fn two_servers_and_a_router() -> Config {
        let mut config = Config::default();
        config.upstream.servers = vec![
            "udp://192.0.2.1:53".to_string(),
            "tcp://192.0.2.2:53".to_string(),
        ];
        config.local.resolver = Some("192.0.2.53:53".parse().unwrap());

        config
    }

    #[tokio::test]
    async fn saved_tallies_go_back_to_the_servers_with_the_same_label() {
        let before = Pipeline::new(&two_servers_and_a_router(), Arc::new(Policy::new())).unwrap();
        let servers = before.upstreams().current();
        assert!(servers.restore_tally("udp://192.0.2.1:53", tallied(3)));
        assert!(servers.restore_tally("tcp://192.0.2.2:53", tallied(5)));
        let (_, router) = before.local_resolver.as_ref().unwrap();
        assert!(router.restore_tally("udp://192.0.2.53:53", tallied(7)));
        let saved = before.saved_stats();
        let mut config = two_servers_and_a_router();
        config.upstream.servers = vec![
            "tcp://192.0.2.2:53".to_string(),
            "udp://192.0.2.9:53".to_string(),
        ];

        let after = Pipeline::new(&config, Arc::new(Policy::new())).unwrap();
        after.restore_stats(&saved);

        let labels: Vec<&str> = saved
            .upstreams
            .iter()
            .map(|row| row.label.as_str())
            .collect();
        assert_eq!(
            labels,
            [
                "udp://192.0.2.1:53",
                "tcp://192.0.2.2:53",
                "udp://192.0.2.53:53"
            ]
        );
        let tallies: Vec<(String, u64)> = after
            .upstream_tallies()
            .into_iter()
            .map(|server| (server.label, server.tally.answered))
            .collect();
        assert_eq!(
            tallies,
            [
                ("tcp://192.0.2.2:53".to_string(), 5),
                ("udp://192.0.2.9:53".to_string(), 0),
                ("192.0.2.53:53".to_string(), 7),
            ]
        );
    }

    #[tokio::test]
    async fn clearing_the_statistics_zeroes_every_tally_and_the_device_lookups() {
        let owner = reverse_name(lan_address(1)).to_string();
        let router = fake_router(&[(&owner, "pc.lan.", 600)], false).await;
        let pipeline = pipeline_with_router(router.address, |_| {});
        pipeline.device_name(lan_address(1));
        assert!(
            wait_until(Duration::from_secs(5), || local_tally(&pipeline).answered
                == 1)
            .await
        );
        assert!(
            pipeline
                .upstreams()
                .current()
                .restore_tally("udp://127.0.0.1:9", tallied(2))
        );
        pipeline.stats().record_dropped();
        let saved = pipeline.saved_stats();
        assert_eq!(saved.upstreams.last().unwrap().answered, 1);

        pipeline.clear_stats();

        assert_eq!(counters(&pipeline).dropped, 0);
        assert!(
            pipeline
                .upstream_tallies()
                .iter()
                .all(|server| server.tally == Tally::default()),
            "{:?}",
            pipeline.upstream_tallies()
        );
    }

    const OPT_RECORD_LEN: usize = 11;

    fn edns_query(name: &str) -> QuerySpec {
        let mut spec = QuerySpec::new(name, RecordType::A);
        spec.edns = Some((1232, false));

        spec
    }

    /// `reply` with the ID of the query that is being answered.
    fn answering(request: &[u8], mut reply: Vec<u8>) -> Vec<u8> {
        reply[0..2].copy_from_slice(&request[0..2]);

        reply
    }

    fn cached_bytes(pipeline: &Pipeline, spec: &QuerySpec) -> Option<Vec<u8>> {
        let request = spec.bytes();
        let query = Query::parse(&request).unwrap();
        let mut cache = pipeline.cache.lock().unwrap();

        cache
            .get(&CacheKey::new(&query), Instant::now())
            .map(|hit| hit.parts.bytes.to_vec())
    }

    async fn answer_over_udp(pipeline: &Arc<Pipeline>, spec: &QuerySpec) -> Vec<u8> {
        let mut out = Vec::new();
        pipeline
            .answer(spec.bytes(), Protocol::Udp, CLIENT, &mut out)
            .await;

        out
    }

    #[tokio::test]
    async fn the_cache_keeps_no_upstream_opt_and_the_client_gets_only_ours() {
        let (address, _) = scripted_dns(|request| {
            let spec = QuerySpec::new("www.example.com.", RecordType::A);
            let reply = ResponseSpec {
                answers: vec![a("www.example.com.", 300, Ipv4Addr::new(192, 0, 2, 1))],
                edns: Some(4096),
                ..ResponseSpec::default()
            };

            answering(request, reply.bytes(&spec))
        })
        .await;
        let pipeline =
            Pipeline::new(&config_for_upstream(address), Arc::new(Policy::new())).unwrap();
        let spec = edns_query("www.example.com.");

        let first = answer_over_udp(&pipeline, &spec).await;

        let cached = cached_bytes(&pipeline, &spec).unwrap();
        let cached_info = ResponseInfo::parse(&cached).unwrap();
        assert_eq!(cached_info.opt_start, None);
        assert_eq!(cached_info.header.additional_count, 0);

        let mut hit = Vec::new();
        assert_eq!(ask_quickly(&pipeline, &spec, &mut hit), Quick::Replied);
        for reply in [first, hit] {
            let message = parse(&reply);
            assert_eq!(message.answers.len(), 1);
            assert_eq!(message.edns.unwrap().max_payload(), pipeline.udp_size);
            assert_eq!(
                ResponseInfo::parse(&reply).unwrap().header.additional_count,
                1
            );
        }
    }

    #[tokio::test]
    async fn an_opt_before_other_additional_records_is_dropped_before_caching() {
        let (address, _) = scripted_dns(|request| {
            answering(request, response_with_opt_before_other_additionals())
        })
        .await;
        let pipeline =
            Pipeline::new(&config_for_upstream(address), Arc::new(Policy::new())).unwrap();
        let spec = edns_query("www.example.com.");

        let reply = answer_over_udp(&pipeline, &spec).await;

        let cached = cached_bytes(&pipeline, &spec).unwrap();
        let cached_info = ResponseInfo::parse(&cached).unwrap();
        assert_eq!(cached_info.opt_start, None);
        assert_eq!(cached_info.header.additional_count, 3);
        assert_eq!(cached_info.ttl_offsets.len(), 4);

        let message = parse(&reply);
        assert_eq!(message.additionals.len(), 3);
        assert_eq!(message.edns.unwrap().max_payload(), pipeline.udp_size);
        assert_eq!(
            ResponseInfo::parse(&reply).unwrap().header.additional_count,
            4
        );
    }

    #[tokio::test]
    async fn an_edns_client_can_read_a_reply_that_had_bytes_after_its_last_record() {
        let (address, _) = scripted_dns(|request| {
            let spec = QuerySpec::new("www.example.com.", RecordType::A);
            let reply = ResponseSpec {
                answers: vec![a("www.example.com.", 300, Ipv4Addr::new(192, 0, 2, 1))],
                ..ResponseSpec::default()
            };
            let mut bytes = answering(request, reply.bytes(&spec));
            bytes.extend_from_slice(&[0xAB; 7]);

            bytes
        })
        .await;
        let pipeline =
            Pipeline::new(&config_for_upstream(address), Arc::new(Policy::new())).unwrap();
        let spec = edns_query("www.example.com.");

        let first = answer_over_udp(&pipeline, &spec).await;
        let mut hit = Vec::new();
        assert_eq!(ask_quickly(&pipeline, &spec, &mut hit), Quick::Replied);

        for reply in [first, hit] {
            let message = parse(&reply);
            assert_eq!(message.answers.len(), 1);
            assert_eq!(message.edns.unwrap().max_payload(), pipeline.udp_size);
        }
    }

    fn reply_with_extended_rcode(request: &[u8]) -> Vec<u8> {
        let spec = QuerySpec::new("ext.example.com.", RecordType::A);
        let mut reply = ResponseSpec {
            answers: vec![a("ext.example.com.", 300, Ipv4Addr::new(192, 0, 2, 1))],
            edns: Some(4096),
            ..ResponseSpec::default()
        }
        .bytes(&spec);
        let extended_rcode_at = reply.len() - OPT_RECORD_LEN + 5;
        reply[extended_rcode_at] = 1;

        answering(request, reply)
    }

    #[tokio::test]
    async fn an_extended_rcode_reaches_an_edns_client_and_a_client_without_edns_gets_servfail() {
        let (address, _) = scripted_dns(reply_with_extended_rcode).await;
        let pipeline =
            Pipeline::new(&config_for_upstream(address), Arc::new(Policy::new())).unwrap();
        let with_edns = edns_query("ext.example.com.");

        let reply = answer_over_udp(&pipeline, &with_edns).await;

        assert_eq!(reply[reply.len() - OPT_RECORD_LEN + 5], 1);
        assert_eq!(cached_bytes(&pipeline, &with_edns), None);

        let without_edns = QuerySpec::new("ext.example.com.", RecordType::A);
        let reply = answer_over_udp(&pipeline, &without_edns).await;

        assert_eq!(parse(&reply).metadata.response_code, ResponseCode::ServFail);
    }

    #[tokio::test]
    async fn a_record_pointing_into_the_upstream_opt_is_a_servfail_and_is_not_cached() {
        let (address, _) = scripted_dns(|request| {
            let mut reply = response_with_opt_before_other_additionals();
            let second_start = OPT_BEFORE_ADDITIONALS_FIRST_START + 19;
            reply[second_start] = 0xC0;
            reply[second_start + 1] = OPT_BEFORE_ADDITIONALS_OPT_START as u8;

            answering(request, reply)
        })
        .await;
        let pipeline =
            Pipeline::new(&config_for_upstream(address), Arc::new(Policy::new())).unwrap();
        let spec = edns_query("www.example.com.");

        let reply = answer_over_udp(&pipeline, &spec).await;

        assert_eq!(parse(&reply).metadata.response_code, ResponseCode::ServFail);
        assert_eq!(cached_bytes(&pipeline, &spec), None);
    }

    fn version_one_query(name: &str) -> Vec<u8> {
        let mut request = edns_query(name).bytes();
        let version_at = request.len() - OPT_RECORD_LEN + 6;
        request[version_at] = 1;

        request
    }

    fn assert_bad_version(reply: &[u8]) {
        let opt = &reply[reply.len() - OPT_RECORD_LEN..];

        assert_eq!(reply[3] & 0x0F, rcode::NOERROR, "the header RCODE");
        assert_eq!(&reply[6..8], &[0, 0], "no answers");
        assert_eq!(opt[5], 1, "the extended RCODE: BADVERS");
        assert_eq!(opt[6], 0, "our OPT says version 0");
        assert_eq!(&reply[0..2], &edns_query("v1.example.").bytes()[0..2]);
    }

    #[tokio::test]
    async fn an_edns_version_above_zero_is_answered_with_badvers_without_asking_the_upstream() {
        let fake = fake_dns(vec![Ipv4Addr::new(2, 2, 2, 2)], vec![]).await;
        let pipeline =
            Pipeline::new(&config_for_upstream(fake.address), Arc::new(Policy::new())).unwrap();
        let request = version_one_query("v1.example.");

        let mut over_udp = Vec::new();
        let quick = pipeline.answer_quickly(&request, Protocol::Udp, CLIENT, &mut over_udp);
        assert_eq!(quick, Quick::Replied);
        assert_bad_version(&over_udp);

        let mut over_tcp = Vec::new();
        let prepared = pipeline
            .prepare(request.clone(), Protocol::Tcp, CLIENT)
            .await
            .unwrap();
        assert!(pipeline.finish(&prepared, &mut over_tcp).await.is_some());
        assert_bad_version(&over_tcp);

        let mut whole = Vec::new();
        assert!(
            pipeline
                .answer(request, Protocol::Tcp, CLIENT, &mut whole)
                .await
        );
        assert_bad_version(&whole);

        assert_eq!(fake.queries.load(Ordering::SeqCst), 0);
        assert_eq!(counters(&pipeline).total, 0);
    }

    #[tokio::test]
    async fn an_edns_version_zero_query_is_still_resolved() {
        let fake = fake_dns(vec![Ipv4Addr::new(2, 2, 2, 2)], vec![]).await;
        let pipeline =
            Pipeline::new(&config_for_upstream(fake.address), Arc::new(Policy::new())).unwrap();

        let reply = answer_over_udp(&pipeline, &edns_query("v0.example.")).await;

        assert_eq!(answer_addresses(&reply), ["2.2.2.2"]);
        assert_eq!(fake.queries.load(Ordering::SeqCst), 1);
    }

    #[tokio::test]
    async fn a_cache_hit_that_expired_is_gone_and_one_the_budget_cannot_hold_has_no_room() {
        let mut config = offline_config();
        config.cache.optimistic = false;
        config.limits.pending_bytes = 8;
        let pipeline = Pipeline::new(&config, Arc::new(Policy::new())).unwrap();
        let spec = QuerySpec::new("held.example.", RecordType::A);
        let request = spec.bytes();
        let query = Query::parse(&request).unwrap();

        assert_eq!(pipeline.hold_cache_hit(&query).err(), Some(Unheld::Gone));

        insert_aged(&pipeline, &spec, [9, 9, 9, 9], 60, 61).unwrap();
        assert_eq!(pipeline.hold_cache_hit(&query).err(), Some(Unheld::Gone));

        insert_aged(&pipeline, &spec, [9, 9, 9, 9], 60, 0).unwrap();
        assert_eq!(pipeline.hold_cache_hit(&query).err(), Some(Unheld::NoRoom));
    }

    #[tokio::test]
    async fn a_second_hit_finds_the_decision_of_the_first_unchanged() {
        let pipeline = Pipeline::new(&offline_config(), Arc::new(Policy::new())).unwrap();
        let spec = QuerySpec::new("memo.example.", RecordType::A);
        let request = spec.bytes();
        let query = Query::parse(&request).unwrap();
        let token = insert_aged(&pipeline, &spec, [9, 9, 9, 9], 300, 0).unwrap();
        let memo_after = |pipeline: &Pipeline| {
            let mut cache = pipeline.cache.lock().unwrap();
            let hit = cache.get(&CacheKey::new(&query), Instant::now()).unwrap();

            (hit.token, hit.memo.clone(), cache.bytes())
        };
        let mut out = Vec::new();

        ask_quickly(&pipeline, &spec, &mut out);
        let first = memo_after(&pipeline);
        ask_quickly(&pipeline, &spec, &mut out);
        let second = memo_after(&pipeline);

        assert_eq!(first.0, token);
        assert!(first.1.is_some());
        assert_eq!(first, second);
    }
}
