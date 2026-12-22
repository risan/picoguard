//! The lookup engine: per-list compiled rules, the `$badfilter` index and the decision of
//! plan section 4.5.
//!
//! Plain rules are stored as sets of xxh3-64 hashes of the lowercase name, one set per rule
//! shape and list (plan D3, D4): about 6.2 bytes per rule and no per-entry allocation (see
//! [`HashSet48`]). A lookup hashes the candidate substrings of the input (see
//! [`super::pattern`]) and looks them up in the sets. Everything else is a slow rule with a
//! [`Matcher`].

use std::cell::{Cell, RefCell};
use std::collections::{HashMap, HashSet};
use std::hash::{Hash, Hasher};
#[cfg(test)]
use std::io::{self, Read};
use std::net::IpAddr;
use std::sync::Arc;

use xxhash_rust::xxh3::{Xxh3, xxh3_64};

use super::compile::{COMPILE_PEAK_BYTES_PER_RULE, SEEN_SLOW_RULE_BYTES, slow_rule_cost};
use super::hash_set::HashSet48;
use super::parse::{FastKind, ListFormat, NetworkRule, ParseSummary, Parser, Rule, fast_rule};
use super::pattern::{
    Matcher, PatternError, for_each_exact_candidate, for_each_strict_suffix_candidate,
    for_each_suffix_candidate,
};

pub const TYPE_A: u16 = 1;
pub const TYPE_CNAME: u16 = 5;
pub const TYPE_AAAA: u16 = 28;
pub const TYPE_HTTPS: u16 = 65;

#[cfg(test)]
const READ_PIECE_BYTES: usize = 64 * 1024;

const SUB_BLOCK: usize = 0;
const EXACT_BLOCK: usize = 1;
const SUB_ALLOW: usize = 2;
const EXACT_ALLOW: usize = 3;
const STRICT_BLOCK: usize = 4;
const STRICT_ALLOW: usize = 5;
pub(super) const FAST_KINDS: usize = 6;

fn kind_index(kind: FastKind) -> usize {
    match kind {
        FastKind::SubBlock => SUB_BLOCK,
        FastKind::ExactBlock => EXACT_BLOCK,
        FastKind::SubAllow => SUB_ALLOW,
        FastKind::ExactAllow => EXACT_ALLOW,
        FastKind::StrictSubBlock => STRICT_BLOCK,
        FastKind::StrictSubAllow => STRICT_ALLOW,
    }
}

fn hash(name: &str) -> u64 {
    xxh3_64(name.as_bytes())
}

// ---- Compiled lists ----

/// The low bits of a host entry hold the group (the answer IP) its name maps to; the rest is
/// the hash of the name. One set per list therefore finds a name whatever the number of
/// groups, at about 6.2 bytes per name and group.
pub(super) const HOST_GROUP_BITS: u32 = 10;
const HOST_GROUP_MASK: u64 = (1 << HOST_GROUP_BITS) - 1;

/// The most distinct answer IPs the host rules of one list may have.
pub(super) const MAX_HOST_GROUPS: usize = 1 << HOST_GROUP_BITS;

/// The host rules of one list.
#[derive(Default)]
pub(super) struct HostRules {
    /// The answer IP of each group, in the order the groups first appeared in the list.
    pub(super) ips: Vec<IpAddr>,
    /// The hash of each name, tagged with its group.
    pub(super) entries: HashSet48<HOST_GROUP_BITS>,
}

/// The plain rules of one shape: the hashes of their names.
pub(super) type PlainRules = HashSet48<0>;

impl HostRules {
    fn entry(name_hash: u64, group: usize) -> u64 {
        (name_hash & !HOST_GROUP_MASK) | group as u64
    }

    /// True when every entry names a group that exists.
    pub(super) fn groups_exist(&self) -> bool {
        self.entries
            .all_tags()
            .all(|group| (group as usize) < self.ips.len())
    }

    /// The answer IPs `name_hash` maps to, in the order the groups appeared.
    fn ips_of(&self, name_hash: u64) -> impl Iterator<Item = &IpAddr> {
        self.entries
            .tags_of(name_hash)
            .map(|group| &self.ips[group as usize])
    }
}

pub(super) struct SlowRule {
    pub(super) rule: NetworkRule,
    matcher: Matcher,
    /// Hash of what `$badfilter` compares, so another list's badfilter can find the rule.
    pub(super) identity: u64,
}

impl SlowRule {
    /// Fails when the pattern is a regular expression the `regex` crate rejects.
    pub(super) fn compile(rule: NetworkRule) -> Result<SlowRule, ()> {
        SlowRule::compile_within(rule, usize::MAX).map_err(|_| ())
    }

    /// `compile` with a regex that may hold at most `size_limit` bytes while it is built (see
    /// `Matcher::compile_within`).
    pub(super) fn compile_within(
        rule: NetworkRule,
        size_limit: usize,
    ) -> Result<SlowRule, PatternError> {
        let matcher = Matcher::compile_within(&rule.pattern, size_limit)?;

        Ok(SlowRule {
            identity: identity_hash(&rule),
            matcher,
            rule,
        })
    }

    /// The most that building the matcher held at once.
    pub(super) fn build_bytes(&self) -> usize {
        self.matcher.build_bytes()
    }

    /// What the compiled matcher costs in the slow-rule budget.
    pub(super) fn matcher_cost_bytes(&self) -> usize {
        self.matcher.cost_bytes()
    }
}

/// The rules of one list, ready for lookups. Shared between engines through an `Arc`
/// (plan D6): a refresh of another list does not rebuild it.
pub struct CompiledList {
    pub(super) fast: [PlainRules; FAST_KINDS],
    pub(super) hosts: HostRules,
    pub(super) slow: Vec<SlowRule>,
    pub(super) regex_failed: u64,
    /// What a compile of the same text is charged against the memory budget at its peak
    /// (see `compile_charge`).
    pub(super) compile_charge: usize,
}

impl CompiledList {
    /// Parses and compiles a whole list held in memory.
    pub fn from_text(format: ListFormat, text: &str) -> (CompiledList, ParseSummary) {
        let mut builder = ListBuilder::new();
        let mut parser = Parser::new(format, usize::MAX);
        let mut sink = |rule: Rule<'_>| builder.add(rule);
        parser.push(text.as_bytes(), &mut sink);
        let summary = parser.finish(&mut sink);

        (builder.finish(summary.format), summary)
    }

    /// Parses and compiles a list read in pieces; at most `max_rules` rules are kept.
    #[cfg(test)]
    pub fn from_reader(
        format: ListFormat,
        max_rules: usize,
        mut reader: impl Read,
    ) -> io::Result<(CompiledList, ParseSummary)> {
        let mut builder = ListBuilder::new();
        let mut parser = Parser::new(format, max_rules);
        let mut sink = |rule: Rule<'_>| builder.add(rule);
        let mut piece = vec![0u8; READ_PIECE_BYTES];
        loop {
            let length = reader.read(&mut piece)?;
            if length == 0 {
                break;
            }

            parser.push(&piece[..length], &mut sink);
        }

        let summary = parser.finish(&mut sink);

        Ok((builder.finish(summary.format), summary))
    }

    /// Distinct rules: plain rules, host names and slow rules.
    pub fn rule_count(&self) -> usize {
        self.fast.iter().map(HashSet48::len).sum::<usize>()
            + self.hosts.entries.len()
            + self.slow.len()
    }

    pub fn slow_rule_count(&self) -> usize {
        self.slow.len()
    }

    /// The heap the list holds: the capacities of its sets, and its slow rules as the
    /// slow-rule budget estimates them (plan D6).
    pub fn heap_bytes(&self) -> usize {
        let arrays = self.fast.iter().map(HashSet48::heap_bytes).sum::<usize>()
            + self.hosts.entries.heap_bytes()
            + self.hosts.ips.capacity() * size_of::<IpAddr>()
            + self.slow.capacity() * size_of::<SlowRule>();

        arrays + self.slow.iter().map(slow_rule_cost).sum::<usize>()
    }

    /// What compiling this list again is charged against the memory budget at its peak: every
    /// plain rule of the text, duplicates included, its slow rules, and the most a regex held
    /// while it was built (plan D6). A compile within exactly this many bytes is admitted.
    pub fn compile_charge(&self) -> usize {
        self.compile_charge
    }

    /// Slow rules dropped because their regular expression does not compile.
    pub fn regex_failed(&self) -> u64 {
        self.regex_failed
    }
}

/// Collects the rules of one list. Hashes go straight into arrays; `finish` sorts them and
/// turns them into sets.
pub struct ListBuilder {
    fast: [Vec<u64>; FAST_KINDS],
    host_ips: Vec<IpAddr>,
    /// A name hash with its group in the low bits.
    host_entries: Vec<u64>,
    host_index: HashMap<IpAddr, usize>,
    slow: Vec<SlowRule>,
    regex_failed: u64,
    /// Plain and host rules added, duplicates included.
    plain_added: usize,
}

impl Default for ListBuilder {
    fn default() -> Self {
        ListBuilder::new()
    }
}

impl ListBuilder {
    pub fn new() -> ListBuilder {
        ListBuilder {
            fast: Default::default(),
            host_ips: Vec::new(),
            host_entries: Vec::new(),
            host_index: HashMap::new(),
            slow: Vec::new(),
            regex_failed: 0,
            plain_added: 0,
        }
    }

    /// True when the host rules already have a group for `ip`.
    pub(super) fn has_host_group(&self, ip: IpAddr) -> bool {
        self.host_index.contains_key(&ip)
    }

    /// Adds a rule. A host rule that would start a group past `MAX_HOST_GROUPS` is left out;
    /// the compile worker refuses such a list before it gets here.
    pub fn add(&mut self, rule: Rule<'_>) {
        if !matches!(rule, Rule::Slow(_)) {
            self.plain_added += 1;
        }

        match rule {
            Rule::Host { ip, name } => {
                let group = match self.host_index.get(&ip) {
                    Some(group) => *group,

                    None if self.host_ips.len() < MAX_HOST_GROUPS => {
                        self.host_ips.push(ip);
                        self.host_index.insert(ip, self.host_ips.len() - 1);

                        self.host_ips.len() - 1
                    }

                    None => return,
                };

                self.host_entries.push(HostRules::entry(hash(name), group));
            }
            Rule::Fast { kind, name } => self.fast[kind_index(kind)].push(hash(name)),
            Rule::Slow(rule) => self.add_slow(SlowRule::compile(rule)),
        }
    }

    /// Adds a slow rule that is already compiled, or counts the regex that failed to.
    pub(super) fn add_slow(&mut self, slow: Result<SlowRule, ()>) {
        match slow {
            Ok(slow) => self.slow.push(slow),
            Err(()) => self.regex_failed += 1,
        }
    }

    /// Sorts and deduplicates the arrays and turns them into sets. `format` is the effective
    /// list format.
    pub fn finish(mut self, format: ListFormat) -> CompiledList {
        for hashes in self.fast.iter_mut() {
            sort_dedup(hashes);
        }

        sort_dedup(&mut self.host_entries);
        if format == ListFormat::Rpz {
            self.merge_rpz_pairs();
        }

        self.host_ips.shrink_to_fit();
        self.slow.shrink_to_fit();

        // The compile worker charges each rule as it comes and replaces this.
        let compile_charge = self.plain_added * COMPILE_PEAK_BYTES_PER_RULE
            + self
                .slow
                .iter()
                .map(|slow| slow_rule_cost(slow) + SEEN_SLOW_RULE_BYTES + slow.build_bytes())
                .sum::<usize>();

        // One array at a time, so only the biggest one is held twice.
        let fast = self.fast.map(|hashes| PlainRules::from_sorted(&hashes));
        let hosts = HostRules {
            ips: self.host_ips,
            entries: HashSet48::from_sorted(&self.host_entries),
        };
        drop(self.host_entries);

        CompiledList {
            fast,
            hosts,
            slow: self.slow,
            regex_failed: self.regex_failed,
            compile_charge,
        }
    }

    /// An RPZ zone lists a name and `*.name` separately; both together are `||name^`.
    fn merge_rpz_pairs(&mut self) {
        for (exact, strict, sub) in [
            (EXACT_BLOCK, STRICT_BLOCK, SUB_BLOCK),
            (EXACT_ALLOW, STRICT_ALLOW, SUB_ALLOW),
        ] {
            let common: Vec<u64> = self.fast[exact]
                .iter()
                .copied()
                .filter(|hash| self.fast[strict].binary_search(hash).is_ok())
                .collect();
            if common.is_empty() {
                continue;
            }

            for kind in [exact, strict] {
                self.fast[kind].retain(|hash| common.binary_search(hash).is_err());
                self.fast[kind].shrink_to_fit();
            }

            self.fast[sub].extend(common);
            sort_dedup(&mut self.fast[sub]);
        }
    }
}

fn sort_dedup(hashes: &mut Vec<u64>) {
    hashes.sort_unstable();
    hashes.dedup();
    hashes.shrink_to_fit();
}

/// Hashes the typed identity; `Hash` prefixes every string and list with its length, so
/// no two identities share an input.
fn identity_hash(rule: &NetworkRule) -> u64 {
    let mut hasher = Xxh3::new();
    rule.identity().hash(&mut hasher);

    hasher.finish()
}

/// The fast-path array and hash a rule with this identity would have, if it has one.
fn fast_key(rule: &NetworkRule) -> Option<(usize, u64)> {
    if rule.important
        || rule.restricted_types != 0
        || !rule.modifiers().restricted_clients.is_empty()
        || !rule.modifiers().restricted_ctags.is_empty()
    {
        return None;
    }

    let text = if rule.whitelist {
        format!("@@{}", rule.pattern)
    } else {
        rule.pattern.clone()
    };
    let (kind, name) = fast_rule(&text)?;

    Some((kind_index(kind), hash(name)))
}

// ---- Decisions ----

/// The most answer IPs one name gets from host rules. A hostile list can map one name to
/// hundreds of thousands of addresses; nothing past this is collected or copied.
pub const MAX_HOST_IPS: usize = 256;

/// What the engine decides for one input and record type.
#[derive(Debug, Clone, PartialEq, Eq)]
pub enum Decision {
    Pass,
    /// Blocked. `ips` are the answer IPs of host rules of the checked address family, in
    /// list order without duplicates; empty for network rules and other host rules. At most
    /// `MAX_HOST_IPS + 1` of them: the extra one marks a list that had more (see
    /// [`BlockedAnswer::TooMany`]).
    Block {
        ips: Vec<IpAddr>,
    },
}

/// A [`Decision`] that also says whether an allow rule matched. AdGuard Home does not filter
/// the response to a request that an allow rule matched.
#[derive(Debug, Clone, PartialEq, Eq)]
pub enum Verdict {
    /// An allow rule matched: an allowlist, or an `@@` rule.
    Allow,
    Block {
        ips: Vec<IpAddr>,
    },
    NoMatch,
}

/// The reply AdGuard's default blocking mode builds for a blocked name.
#[derive(Debug, Clone, PartialEq, Eq)]
pub enum BlockedAnswer {
    Ips(Vec<IpAddr>),
    /// NOERROR without records.
    Empty,
    /// NOERROR with the fake SOA.
    NoData,
    /// The host rules gave more than `MAX_HOST_IPS` addresses; no complete answer is built.
    TooMany,
}

/// `query_type` is the type of the original question, `ips` the IPs of a [`Decision::Block`].
pub fn blocked_answer(query_type: u16, ips: &[IpAddr]) -> BlockedAnswer {
    if !matches!(query_type, TYPE_A | TYPE_AAAA | TYPE_HTTPS) {
        return BlockedAnswer::NoData;
    }

    let null_ip = match query_type {
        TYPE_A => Some(IpAddr::from([0, 0, 0, 0])),
        TYPE_AAAA => Some(IpAddr::from([0u16; 8])),
        _ => None,
    };
    if ips.len() > MAX_HOST_IPS {
        return BlockedAnswer::TooMany;
    }

    let answer: Vec<IpAddr> = match (query_type, null_ip) {
        (_, Some(null_ip)) if ips.is_empty() => vec![null_ip],
        (TYPE_A, _) if ips.iter().all(IpAddr::is_ipv4) => ips.to_vec(),
        (TYPE_AAAA, _) => ips.iter().filter(|ip| ip.is_ipv6()).copied().collect(),
        _ => Vec::new(),
    };

    if answer.is_empty() {
        BlockedAnswer::Empty
    } else {
        BlockedAnswer::Ips(answer)
    }
}

/// The strongest matching network rule: important allow, important block, allow, block.
#[derive(Debug, Clone, Copy, PartialEq, Eq, PartialOrd, Ord)]
enum Class {
    Block,
    Allow,
    ImportantBlock,
    ImportantAllow,
}

/// One of the `for_each_*_candidate` walks of [`super::pattern`].
type CandidateWalk = fn(&str, &mut dyn FnMut(&str));

/// The walk of each shape of plain rule, with the kinds that block and allow by it.
const FAST_WALKS: [(CandidateWalk, usize, usize); 3] = [
    (for_each_suffix_candidate, SUB_BLOCK, SUB_ALLOW),
    (for_each_exact_candidate, EXACT_BLOCK, EXACT_ALLOW),
    (for_each_strict_suffix_candidate, STRICT_BLOCK, STRICT_ALLOW),
];

fn class_of(rule: &NetworkRule) -> Class {
    match (rule.whitelist, rule.important) {
        (true, true) => Class::ImportantAllow,
        (false, true) => Class::ImportantBlock,
        (true, false) => Class::Allow,
        (false, false) => Class::Block,
    }
}

/// A plain rule in adblock form; an RPZ `*.d` is `||*.d^`.
fn fast_text(kind: usize, name: &str) -> String {
    match kind {
        SUB_BLOCK => format!("||{name}^"),
        EXACT_BLOCK => format!("|{name}^"),
        SUB_ALLOW => format!("@@||{name}^"),
        EXACT_ALLOW => format!("@@|{name}^"),
        STRICT_BLOCK => format!("||*.{name}^"),
        _ => format!("@@||*.{name}^"),
    }
}

const URL_PREFIX: &str = "http://";

/// What is asked of the rules: the lowercased host behind `http://`, the form url rules match.
struct Query<'a> {
    url: &'a str,
    record_type: u16,
    is_ip: bool,
}

impl Query<'_> {
    fn host(&self) -> &str {
        &self.url[URL_PREFIX.len()..]
    }
}

thread_local! {
    static URL_BUFFER: RefCell<String> = const { RefCell::new(String::new()) };
}

/// Calls `decide` with the query for `input`. The url is built in a buffer each thread keeps,
/// so a check allocates nothing once the buffer has grown to the longest input.
fn with_query<R>(
    input: &str,
    record_type: u16,
    is_ip: bool,
    decide: impl FnOnce(&Query<'_>) -> R,
) -> R {
    URL_BUFFER.with_borrow_mut(|buffer| {
        buffer.clear();
        buffer.push_str(URL_PREFIX);
        if input.is_ascii() {
            buffer.push_str(input);
            buffer[URL_PREFIX.len()..].make_ascii_lowercase();
        } else {
            buffer.push_str(&input.to_lowercase());
        }

        decide(&Query {
            url: buffer,
            record_type,
            is_ip,
        })
    })
}

/// What restricts a rule to some record types or names.
#[derive(Clone)]
struct Condition {
    permitted: Vec<u16>,
    restricted: Vec<u16>,
    denyallow: Vec<String>,
}

impl Condition {
    fn of(rule: &NetworkRule) -> Condition {
        let modifiers = rule.modifiers();

        Condition {
            permitted: modifiers.dns_permitted.clone(),
            restricted: modifiers.dns_restricted.clone(),
            denyallow: modifiers.denyallow.clone(),
        }
    }

    fn holds(&self, query: &Query<'_>) -> bool {
        conditions_hold(&self.permitted, &self.restricted, &self.denyallow, query)
    }
}

fn conditions_hold(
    permitted: &[u16],
    restricted: &[u16],
    denyallow: &[String],
    query: &Query<'_>,
) -> bool {
    if restricted.contains(&query.record_type) {
        return false;
    }

    if !permitted.is_empty() && !permitted.contains(&query.record_type) {
        return false;
    }

    // urlfilter never lets a `$denyallow` rule match an IP address: IPs only come from
    // answer records, and the rule says nothing about them.
    denyallow.is_empty()
        || (!query.is_ip && !is_domain_or_subdomain_of_any(query.host(), denyallow))
}

fn is_domain_or_subdomain_of_any(domain: &str, domains: &[String]) -> bool {
    domains.iter().any(|top| {
        domain == top
            || (domain.len() > top.len() + 1
                && domain.ends_with(top.as_str())
                && domain.as_bytes()[domain.len() - top.len() - 1] == b'.')
            || matches_tld_wildcard(domain, top)
    })
}

/// `$denyallow=google.*` stands for `google.` followed by a public suffix. urlfilter checks
/// the suffix against the ICANN part of the public suffix list; this build has a short list
/// of suffixes instead (see [`icann_suffix`]).
fn matches_tld_wildcard(domain: &str, wildcard: &str) -> bool {
    let Some(stem) = wildcard
        .strip_suffix('*')
        .filter(|stem| stem.ends_with('.'))
    else {
        return false;
    };

    let inside =
        domain.starts_with(stem) || domain.find(&format!(".{stem}")).is_some_and(|at| at > 0);
    if !inside {
        return false;
    }

    icann_suffix(domain).is_some_and(|suffix| domain.ends_with(&format!("{stem}{suffix}")))
}

const GENERIC_TLDS: &[&str] = &[
    "com",
    "net",
    "org",
    "edu",
    "gov",
    "mil",
    "int",
    "info",
    "biz",
    "name",
    "pro",
    "mobi",
    "asia",
    "tel",
    "travel",
    "jobs",
    "museum",
    "coop",
    "aero",
    "cat",
    "xxx",
    "post",
    "arpa",
    "app",
    "dev",
    "page",
    "xyz",
    "online",
    "site",
    "shop",
    "store",
    "tech",
    "top",
    "club",
    "cloud",
    "blog",
    "link",
    "live",
    "news",
    "one",
    "vip",
    "work",
    "world",
    "email",
    "website",
    "space",
    "media",
    "network",
    "digital",
    "systems",
    "solutions",
    "agency",
    "group",
    "company",
    "services",
    "today",
    "life",
    "fun",
    "icu",
    "bio",
    "art",
    "design",
    "studio",
    "global",
    "zone",
    "ltd",
    "inc",
    "llc",
];

const SECOND_LEVELS: &[&str] = &[
    "co", "com", "org", "net", "gov", "edu", "ac", "or", "ne", "go", "mil", "sch", "nic",
];

/// An approximation of the ICANN public suffix of a name: a country code, optionally with a
/// common second level (`co.uk`), or one of the common generic top-level domains.
fn icann_suffix(domain: &str) -> Option<&str> {
    let mut labels = domain.rsplit('.');
    let last = labels.next()?;
    let country = last.len() == 2 && last.bytes().all(|b| b.is_ascii_lowercase());
    if !country {
        return GENERIC_TLDS.contains(&last).then_some(last);
    }

    match labels.next() {
        Some(second) if SECOND_LEVELS.contains(&second) && domain.matches('.').count() >= 2 => {
            Some(&domain[domain.len() - second.len() - last.len() - 1..])
        }
        _ => Some(last),
    }
}

// ---- Slow-rule index ----

/// How many leading bytes of a shortcut key the index.
const KEY_BYTES: usize = 4;

/// Finds the slow rules whose shortcut can occur in a URL, like urlfilter's shortcut table:
/// a rule is filed under the first [`KEY_BYTES`] bytes of its shortcut, and a check looks up
/// every window of that length in the URL. Rules with a shorter shortcut are always tried.
/// A bitmap of the keys answers most windows before the search of `keyed` is paid for.
#[derive(Default)]
struct SlowIndex {
    /// `(key, list, rule)` sorted by key.
    keyed: Vec<(u32, u32, u32)>,
    always: Vec<(u32, u32)>,
    key_bits: Box<[u64]>,
    key_bits_shift: u32,
}

/// Bits of the key bitmap per keyed rule: about one window in sixteen that matches no key
/// still goes on to the search.
const KEY_BITS_PER_RULE: usize = 16;

fn key_of(bytes: &[u8]) -> u32 {
    u32::from_le_bytes([bytes[0], bytes[1], bytes[2], bytes[3]])
}

/// Where a key is in the bitmap: the top bits of a multiplicative hash.
fn key_slot(key: u32, shift: u32) -> usize {
    (key.wrapping_mul(0x9E37_79B1) >> shift) as usize
}

impl SlowIndex {
    fn new(lists: &[Arc<CompiledList>]) -> SlowIndex {
        let mut index = SlowIndex::default();
        for (list_at, list) in lists.iter().enumerate() {
            for (rule_at, slow) in list.slow.iter().enumerate() {
                let (list_at, rule_at) = (list_at as u32, rule_at as u32);
                let shortcut = slow.matcher.shortcut().as_bytes();
                if shortcut.len() < KEY_BYTES {
                    index.always.push((list_at, rule_at));
                } else {
                    index.keyed.push((key_of(shortcut), list_at, rule_at));
                }
            }
        }

        index.keyed.sort_unstable();
        index.keyed.shrink_to_fit();
        index.always.shrink_to_fit();

        let slots = (index.keyed.len() * KEY_BITS_PER_RULE)
            .next_power_of_two()
            .clamp(64, 1 << 16);
        index.key_bits_shift = 32 - slots.trailing_zeros();
        let mut key_bits = vec![0u64; slots / 64];
        for &(key, _, _) in &index.keyed {
            let slot = key_slot(key, index.key_bits_shift);
            key_bits[slot / 64] |= 1 << (slot % 64);
        }

        index.key_bits = key_bits.into_boxed_slice();

        index
    }

    /// Calls `f` with the list position and the rule of every slow rule whose shortcut starts
    /// with some window of `url`, and of the rules without a usable shortcut. A rule may be
    /// offered more than once.
    fn for_each_candidate<'a>(
        &self,
        lists: &'a [Arc<CompiledList>],
        url: &str,
        f: &mut dyn FnMut(usize, &'a SlowRule),
    ) {
        for &(list, rule) in &self.always {
            f(list as usize, &lists[list as usize].slow[rule as usize]);
        }

        if self.keyed.is_empty() {
            return;
        }

        for window in url.as_bytes().windows(KEY_BYTES) {
            let key = key_of(window);
            let slot = key_slot(key, self.key_bits_shift);
            if self.key_bits[slot / 64] & (1 << (slot % 64)) == 0 {
                continue;
            }

            let first = self.keyed.partition_point(|entry| entry.0 < key);
            for &(found, list, rule) in &self.keyed[first..] {
                if found != key {
                    break;
                }

                f(list as usize, &lists[list as usize].slow[rule as usize]);
            }
        }
    }
}

// ---- Rule sets ----

/// The rules of one urlfilter `DNSEngine`: a set of lists and the `$badfilter` index
/// built across them (plan D7).
struct RuleSet {
    lists: Vec<Arc<CompiledList>>,
    has_fast: [bool; FAST_KINDS],
    has_slow: bool,
    slow_index: SlowIndex,
    /// Hash of a plain rule's name, per array, that an unconditional badfilter disables.
    disabled_fast: [HashSet<u64>; FAST_KINDS],
    conditional_fast: [HashMap<u64, Vec<Condition>>; FAST_KINDS],
    disabled_slow: HashSet<u64>,
    conditional_slow: HashMap<u64, Vec<Condition>>,
}

impl RuleSet {
    fn new(lists: Vec<Arc<CompiledList>>) -> RuleSet {
        let mut set = RuleSet {
            has_fast: std::array::from_fn(|kind| lists.iter().any(|l| !l.fast[kind].is_empty())),
            has_slow: lists.iter().any(|list| !list.slow.is_empty()),
            slow_index: SlowIndex::new(&lists),
            lists,
            disabled_fast: Default::default(),
            conditional_fast: Default::default(),
            disabled_slow: HashSet::new(),
            conditional_slow: HashMap::new(),
        };

        let mut badfilters = Vec::new();
        for list in &set.lists {
            badfilters.extend(list.slow.iter().filter(|slow| slow.rule.badfilter));
        }

        let mut unconditional = Vec::new();
        let mut conditional = Vec::new();
        for slow in badfilters {
            let fast = fast_key(&slow.rule);
            if slow.rule.is_conditional() {
                conditional.push((slow.identity, fast, Condition::of(&slow.rule)));
            } else {
                unconditional.push((slow.identity, fast));
            }
        }

        for (identity, fast) in unconditional {
            set.disabled_slow.insert(identity);
            if let Some((kind, name)) = fast {
                set.disabled_fast[kind].insert(name);
            }
        }

        for (identity, fast, condition) in conditional {
            set.conditional_slow
                .entry(identity)
                .or_default()
                .push(condition.clone());
            if let Some((kind, name)) = fast {
                set.conditional_fast[kind]
                    .entry(name)
                    .or_default()
                    .push(condition);
            }
        }

        set
    }

    fn fast_hit(&self, kind: usize, name: u64, query: &Query<'_>) -> bool {
        let present = self.lists.iter().any(|list| list.fast[kind].contains(name));
        if !present || self.disabled_fast[kind].contains(&name) {
            return false;
        }

        let overridden = self.conditional_fast[kind]
            .get(&name)
            .is_some_and(|conditions| conditions.iter().any(|c| c.holds(query)));

        !overridden
    }

    fn slow_disabled(&self, slow: &SlowRule, query: &Query<'_>) -> bool {
        self.disabled_slow.contains(&slow.identity)
            || self
                .conditional_slow
                .get(&slow.identity)
                .is_some_and(|conditions| conditions.iter().any(|c| c.holds(query)))
    }

    /// The strongest network rule that matches, after `$badfilter`.
    fn class(&self, query: &Query<'_>) -> Option<Class> {
        let best = Cell::new(None::<Class>);
        let note = |class: Class| best.set(best.get().max(Some(class)));

        for (candidates, block, allow) in FAST_WALKS {
            if !self.has_fast[block] && !self.has_fast[allow] {
                continue;
            }

            candidates(query.host(), &mut |candidate| {
                let name = hash(candidate);
                if self.has_fast[block] && self.fast_hit(block, name, query) {
                    note(Class::Block);
                }

                if self.has_fast[allow] && self.fast_hit(allow, name, query) {
                    note(Class::Allow);
                }
            });
        }

        if !self.has_slow {
            return best.get();
        }

        self.slow_index
            .for_each_candidate(&self.lists, query.url, &mut |_, slow| {
                if self.slow_matches(slow, query) {
                    note(class_of(&slow.rule));
                }
            });

        best.get()
    }

    /// Whether `slow` decides `query`: no badfilter itself, its conditions hold, its pattern
    /// matches and no badfilter disables it.
    fn slow_matches(&self, slow: &SlowRule, query: &Query<'_>) -> bool {
        let rule = &slow.rule;
        let modifiers = rule.modifiers();
        let allowed = conditions_hold(
            &modifiers.dns_permitted,
            &modifiers.dns_restricted,
            &modifiers.denyallow,
            query,
        );

        !rule.badfilter
            && allowed
            && slow.matcher.is_match(query.host(), query.url)
            && !self.slow_disabled(slow, query)
    }

    /// The list position and text of a rule of `class` that matches `query`, in the first
    /// list that holds one. Plain rules are rebuilt from the candidate that hit; slow rules
    /// come through the index like a check, so no other slow rule is looked at.
    fn find(&self, query: &Query<'_>, class: Class) -> Option<(usize, String)> {
        let mut best: Option<(usize, String)> = None;
        let kinds = match class {
            Class::Block => [SUB_BLOCK, EXACT_BLOCK, STRICT_BLOCK],
            Class::Allow => [SUB_ALLOW, EXACT_ALLOW, STRICT_ALLOW],
            Class::ImportantBlock | Class::ImportantAllow => [FAST_KINDS; 3],
        };

        for kind in kinds {
            let candidates: CandidateWalk = match kind {
                SUB_BLOCK | SUB_ALLOW => for_each_suffix_candidate,
                EXACT_BLOCK | EXACT_ALLOW => for_each_exact_candidate,
                STRICT_BLOCK | STRICT_ALLOW => for_each_strict_suffix_candidate,
                _ => continue,
            };

            candidates(query.host(), &mut |candidate| {
                let name = hash(candidate);
                if !self.fast_hit(kind, name, query) {
                    return;
                }

                let first = self
                    .lists
                    .iter()
                    .position(|list| list.fast[kind].contains(name));
                if let Some(list) = first
                    && best.as_ref().is_none_or(|(at, _)| list < *at)
                {
                    best = Some((list, fast_text(kind, candidate)));
                }
            });
        }

        if self.has_slow {
            let mut slow_best: Option<(usize, &SlowRule)> = None;
            self.slow_index
                .for_each_candidate(&self.lists, query.url, &mut |list, slow| {
                    let earlier = slow_best.is_none_or(|(at, _)| list < at)
                        && best.as_ref().is_none_or(|(at, _)| list < *at);
                    if earlier && class_of(&slow.rule) == class && self.slow_matches(slow, query) {
                        slow_best = Some((list, slow));
                    }
                });

            if let Some((list, slow)) = slow_best {
                best = Some((list, slow.rule.text()));
            }
        }

        best
    }

    /// The first list with a host rule for `host`, and the first address it gives the name.
    fn host_rule(&self, host: &str) -> Option<(usize, IpAddr)> {
        let name = hash(host);

        self.lists
            .iter()
            .enumerate()
            .find_map(|(at, list)| list.hosts.ips_of(name).next().map(|ip| (at, *ip)))
    }

    /// The answer IPs of the host rules that match `host`, or `None` without a match. Only
    /// addresses of the family asked for are collected, and collecting stops one past
    /// `MAX_HOST_IPS`.
    fn host_rules(&self, host: &str, record_type: u16) -> Option<Vec<IpAddr>> {
        let name = hash(host);
        let wanted = |ip: &IpAddr| match record_type {
            TYPE_A => ip.is_ipv4(),
            TYPE_AAAA => ip.is_ipv6(),
            _ => false,
        };
        let mut matched = false;
        let mut ips = Vec::new();

        for ip in self.lists.iter().flat_map(|list| list.hosts.ips_of(name)) {
            matched = true;
            if !wanted(ip) {
                if !matches!(record_type, TYPE_A | TYPE_AAAA) {
                    break;
                }

                continue;
            }

            if !ips.contains(ip) {
                ips.push(*ip);
            }

            if ips.len() > MAX_HOST_IPS {
                break;
            }
        }

        matched.then_some(ips)
    }
}

// ---- The engine ----

/// The rule sets of the configured lists. Engines that differ only in their pinned sets share
/// one copy.
struct ListSets {
    main: RuleSet,
    allow: RuleSet,
    services: RuleSet,
}

/// The decision engine: the main lists (user rules included) and the allowlists, which
/// form a separate engine that is asked first (plan 4.5), and the two pinned sets of the rules
/// added from the status page. The lists of the blocked services count with the main lists, but
/// only for the name that was asked: a service often shares a CDN with names that have nothing
/// to do with it. Any `pinned_allow` match allows, before everything else; any
/// `pinned_block` match counts as an `$important` block. The services and each pinned set have
/// their own `$badfilter` index, so no list can disable them.
pub struct Engine {
    lists: Arc<ListSets>,
    pinned_block: RuleSet,
    pinned_allow: RuleSet,
}

impl Engine {
    pub fn new(main: Vec<Arc<CompiledList>>, allow: Vec<Arc<CompiledList>>) -> Engine {
        Engine::with_services(main, allow, Vec::new())
    }

    /// An engine that also blocks the names of `services`, the lists of the blocked services.
    pub fn with_services(
        main: Vec<Arc<CompiledList>>,
        allow: Vec<Arc<CompiledList>>,
        services: Vec<Arc<CompiledList>>,
    ) -> Engine {
        Engine {
            lists: Arc::new(ListSets {
                main: RuleSet::new(main),
                allow: RuleSet::new(allow),
                services: RuleSet::new(services),
            }),
            pinned_block: RuleSet::new(Vec::new()),
            pinned_allow: RuleSet::new(Vec::new()),
        }
    }

    /// This engine's lists with other pinned sets. The list rule sets are shared, not rebuilt.
    pub fn with_pinned(
        &self,
        block: Vec<Arc<CompiledList>>,
        allow: Vec<Arc<CompiledList>>,
    ) -> Engine {
        Engine {
            lists: Arc::clone(&self.lists),
            pinned_block: RuleSet::new(block),
            pinned_allow: RuleSet::new(allow),
        }
    }

    /// Decides for a record of an answer: `input` is its target name, or the text of its IP
    /// address when `input_is_ip`, and `record_type` its type (CNAME, A, AAAA, HTTPS). The
    /// blocked services do not count here.
    pub fn check(&self, input: &str, record_type: u16, input_is_ip: bool) -> Decision {
        match self.decide(input, record_type, input_is_ip, false) {
            Verdict::Block { ips } => Decision::Block { ips },
            Verdict::Allow | Verdict::NoMatch => Decision::Pass,
        }
    }

    /// Decides for the name that was asked, with the type of the question. Tells a rule that
    /// allows it from no rule at all.
    pub fn verdict(&self, input: &str, record_type: u16, input_is_ip: bool) -> Verdict {
        self.decide(input, record_type, input_is_ip, true)
    }

    fn decide(
        &self,
        input: &str,
        record_type: u16,
        input_is_ip: bool,
        with_services: bool,
    ) -> Verdict {
        if input.is_empty() {
            return Verdict::NoMatch;
        }

        with_query(input, record_type, input_is_ip, |query| {
            self.verdict_of(query, with_services)
        })
    }

    fn verdict_of(&self, query: &Query<'_>, with_services: bool) -> Verdict {
        let host = query.host();
        let record_type = query.record_type;

        if self.pinned_allow.class(query).is_some() {
            return Verdict::Allow;
        }

        let lists = &*self.lists;
        if lists.allow.class(query).is_some() || lists.allow.host_rules(host, record_type).is_some()
        {
            return Verdict::Allow;
        }

        let pinned_block = self
            .pinned_block
            .class(query)
            .map(|_| Class::ImportantBlock);
        let services = with_services.then_some(&lists.services);
        let service_class = services.and_then(|services| services.class(query));
        match lists.main.class(query).max(service_class).max(pinned_block) {
            Some(Class::Allow | Class::ImportantAllow) => Verdict::Allow,
            Some(Class::Block | Class::ImportantBlock) => Verdict::Block { ips: Vec::new() },
            None => lists
                .main
                .host_rules(host, record_type)
                .or_else(|| services?.host_rules(host, record_type))
                .map_or(Verdict::NoMatch, |ips| Verdict::Block { ips }),
        }
    }

    /// Which rule decides `input`, step by step as `verdict` decides: the rule in the first
    /// list, in engine order, that holds a matching rule of the deciding class. `None` when no
    /// rule matches. Nothing is kept for it: plain rules are rebuilt from the name that hit,
    /// slow rules from their parsed form.
    pub fn explain(&self, input: &str, record_type: u16, input_is_ip: bool) -> Option<Explanation> {
        if input.is_empty() {
            return None;
        }

        with_query(input, record_type, input_is_ip, |query| {
            self.explanation_of(query)
        })
    }

    fn explanation_of(&self, query: &Query<'_>) -> Option<Explanation> {
        let host = query.host();
        let found = |allowed: bool, side: Side, found: Option<(usize, String)>| {
            found.map(|(list, rule)| Explanation {
                allowed,
                side,
                list,
                rule,
            })
        };
        let host_rule = |allowed: bool, side: Side, (list, ip): (usize, IpAddr)| Explanation {
            allowed,
            side,
            list,
            rule: format!("{ip} {host}"),
        };

        if let Some(class) = self.pinned_allow.class(query) {
            return found(
                true,
                Side::PinnedAllow,
                self.pinned_allow.find(query, class),
            );
        }

        let lists = &*self.lists;
        if let Some(class) = lists.allow.class(query) {
            return found(true, Side::Allowlists, lists.allow.find(query, class));
        }

        if let Some(rule) = lists.allow.host_rule(host) {
            return Some(host_rule(true, Side::Allowlists, rule));
        }

        let main = lists.main.class(query);
        let class = main.max(lists.services.class(query));
        let pinned_block_decides = class.is_none_or(|class| class <= Class::ImportantBlock)
            && self.pinned_block.class(query).is_some();
        if pinned_block_decides {
            let (list, rule) = self.pinned_block.find(query, Class::Block)?;

            return Some(Explanation {
                allowed: false,
                side: Side::PinnedBlock,
                list,
                rule: format!("{rule}$important"),
            });
        }

        let Some(class) = class else {
            return lists
                .main
                .host_rule(host)
                .map(|rule| host_rule(false, Side::Main, rule))
                .or_else(|| {
                    let rule = lists.services.host_rule(host)?;

                    Some(host_rule(false, Side::Services, rule))
                });
        };

        let allowed = matches!(class, Class::Allow | Class::ImportantAllow);
        if main == Some(class) {
            found(allowed, Side::Main, lists.main.find(query, class))
        } else {
            found(allowed, Side::Services, lists.services.find(query, class))
        }
    }
}

/// Which rule set decided, in the order `verdict` asks them.
#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum Side {
    /// Allows from the status page.
    PinnedAllow,
    Allowlists,
    /// Blocks from the status page.
    PinnedBlock,
    /// The user's `rules` and the blocklists.
    Main,
    /// The lists of the blocked services.
    Services,
}

/// The rule that decides a name, from [`Engine::explain`].
#[derive(Debug, Clone, PartialEq, Eq)]
pub struct Explanation {
    pub allowed: bool,
    pub side: Side,
    /// The position of the deciding list within its side.
    pub list: usize,
    pub rule: String,
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn a_slow_rule_keeps_its_rare_modifiers_off_the_inline_struct() {
        assert!(
            std::mem::size_of::<SlowRule>() <= 128,
            "{} bytes",
            std::mem::size_of::<SlowRule>()
        );
    }

    fn engine(main: &[(&str, ListFormat)], allow: &[&str]) -> Engine {
        let compile = |text: &str, format| Arc::new(CompiledList::from_text(format, text).0);

        Engine::new(
            main.iter()
                .map(|(text, format)| compile(text, *format))
                .collect(),
            allow
                .iter()
                .map(|text| compile(text, ListFormat::Adblock))
                .collect(),
        )
    }

    fn adblock(text: &str) -> Engine {
        engine(&[(text, ListFormat::Adblock)], &[])
    }

    fn blocked(engine: &Engine, input: &str, record_type: u16) -> bool {
        matches!(
            engine.check(input, record_type, input.parse::<IpAddr>().is_ok()),
            Decision::Block { .. }
        )
    }

    fn ips(addresses: &[&str]) -> Vec<IpAddr> {
        addresses.iter().map(|a| a.parse().unwrap()).collect()
    }

    #[test]
    fn a_name_with_more_addresses_than_the_cap_is_cut_one_past_it() {
        let many_v4: String = (0..600)
            .map(|index| format!("10.0.{}.{} big.example\n", index / 256, index % 256))
            .collect();
        let many_v6: String = (0..400)
            .map(|index| format!("2001:db8::{index:x} big.example\n"))
            .collect();
        let engine = adblock(&format!("{many_v4}{many_v6}1.1.1.1 few.example\n"));

        let Decision::Block { ips: v4 } = engine.check("big.example", TYPE_A, false) else {
            panic!("blocked");
        };
        let Decision::Block { ips: v6 } = engine.check("big.example", TYPE_AAAA, false) else {
            panic!("blocked");
        };

        assert_eq!(v4.len(), MAX_HOST_IPS + 1);
        assert!(v4.iter().all(IpAddr::is_ipv4));
        assert_eq!(v6.len(), MAX_HOST_IPS + 1);
        assert!(v6.iter().all(IpAddr::is_ipv6));
        assert_eq!(
            engine.check("big.example", TYPE_HTTPS, false),
            Decision::Block { ips: Vec::new() }
        );
        assert_eq!(
            engine.check("few.example", TYPE_A, false),
            Decision::Block {
                ips: ips(&["1.1.1.1"])
            }
        );
    }

    #[test]
    fn the_same_address_in_several_lists_counts_once() {
        let compile = |text: &str| Arc::new(CompiledList::from_text(ListFormat::Adblock, text).0);
        let engine = Engine::new(
            vec![
                compile("1.2.3.4 a.example\n"),
                compile("1.2.3.4 a.example\n"),
            ],
            Vec::new(),
        );

        assert_eq!(
            engine.check("a.example", TYPE_A, false),
            Decision::Block {
                ips: ips(&["1.2.3.4"])
            }
        );
    }

    /// A hosts list with `groups` distinct IPv4 answer IPs and 3000 names; the first name
    /// maps to the first IP only.
    fn hosts_list_with_groups(groups: usize) -> Engine {
        let text: String = (0..3000)
            .map(|index| {
                let group = index % groups;

                format!(
                    "10.{}.{}.{} name{index}.example\n",
                    group / 65_536,
                    group / 256 % 256,
                    group % 256
                )
            })
            .collect();

        adblock(&text)
    }

    /// The time `lookups` queries take, the best of a few rounds.
    fn time_of(
        engine: &Engine,
        lookups: usize,
        record_type: u16,
        name: impl Fn(usize) -> String,
    ) -> std::time::Duration {
        (0..5)
            .map(|_| {
                let started = std::time::Instant::now();
                for index in 0..lookups {
                    std::hint::black_box(engine.check(&name(index), record_type, false));
                }

                started.elapsed()
            })
            .min()
            .unwrap()
    }

    #[test]
    fn a_lookup_costs_the_same_with_one_host_group_or_the_most_groups() {
        const LOOKUPS: usize = 20_000;
        let one_group = hosts_list_with_groups(1);
        let most_groups = hosts_list_with_groups(1024);
        let unrelated = |index| format!("other{index}.example");
        let listed_for_ipv4_only = |index| format!("name{}.example", index % 3000);

        for (what, record_type, name) in [
            (
                "unrelated names",
                TYPE_A,
                &unrelated as &dyn Fn(usize) -> String,
            ),
            ("opposite family", TYPE_AAAA, &listed_for_ipv4_only),
        ] {
            let baseline = time_of(&one_group, LOOKUPS, record_type, name);
            let with_groups = time_of(&most_groups, LOOKUPS, record_type, name);

            assert!(
                with_groups < baseline * 4,
                "{what}: {with_groups:?} with 1024 groups against {baseline:?} with one"
            );
        }
    }

    #[test]
    fn blocked_answer_gives_up_past_the_cap_instead_of_copying() {
        let at_cap: Vec<IpAddr> = (0..MAX_HOST_IPS as u32)
            .map(|index| IpAddr::from(index.to_be_bytes()))
            .collect();
        let mut past_cap = at_cap.clone();
        past_cap.push(IpAddr::from([9, 9, 9, 9]));

        assert_eq!(
            blocked_answer(TYPE_A, &at_cap),
            BlockedAnswer::Ips(at_cap.clone())
        );
        assert_eq!(blocked_answer(TYPE_A, &past_cap), BlockedAnswer::TooMany);
        assert_eq!(blocked_answer(TYPE_AAAA, &past_cap), BlockedAnswer::TooMany);
    }

    #[test]
    fn plain_rules_are_sorted_deduplicated_and_counted() {
        let (list, summary) = CompiledList::from_text(
            ListFormat::Adblock,
            "||b.example^\n||a.example^\n||b.example^\n0.0.0.0 h.example h.example\n||x.example^$dnstype=A\n",
        );
        assert_eq!(summary.counters.block_sub, 3);
        assert_eq!(list.rule_count(), 4);
        assert_eq!(list.slow_rule_count(), 1);
        assert_eq!(list.fast[SUB_BLOCK].len(), 2);
        assert!(list.fast[SUB_BLOCK].contains(hash("a.example")));
        assert!(list.fast[SUB_BLOCK].contains(hash("b.example")));
    }

    #[test]
    fn a_list_read_in_small_pieces_is_the_same_list() {
        struct Dribble<'a>(&'a [u8]);

        impl Read for Dribble<'_> {
            fn read(&mut self, buffer: &mut [u8]) -> io::Result<usize> {
                let length = self.0.len().min(buffer.len()).min(3);
                buffer[..length].copy_from_slice(&self.0[..length]);
                self.0 = &self.0[length..];

                Ok(length)
            }
        }

        let text = "||a.example^\n0.0.0.0 h.example\n/x[0-9]/\n||b.example^$important\n";
        let (whole, _) = CompiledList::from_text(ListFormat::Adblock, text);
        let (pieces, summary) =
            CompiledList::from_reader(ListFormat::Adblock, 3, Dribble(text.as_bytes())).unwrap();

        assert_eq!(whole.rule_count(), 4);
        assert_eq!(pieces.rule_count(), 3);
        assert_eq!(summary.counters.over_cap, 1);
    }

    #[test]
    fn the_verdict_tells_an_allow_rule_from_no_rule() {
        let engine = engine(
            &[("@@||ok.example^\n||bad.example^\n", ListFormat::Adblock)],
            &["||listed.example^\n"],
        );
        let verdict = |name| engine.verdict(name, TYPE_A, false);
        assert_eq!(verdict("ok.example"), Verdict::Allow);
        assert_eq!(verdict("sub.ok.example"), Verdict::Allow);
        assert_eq!(verdict("listed.example"), Verdict::Allow);
        assert_eq!(verdict("bad.example"), Verdict::Block { ips: Vec::new() });
        assert_eq!(verdict("other.example"), Verdict::NoMatch);
        assert_eq!(verdict(""), Verdict::NoMatch);
    }

    #[test]
    fn rpz_name_and_wildcard_pair_becomes_one_subdomain_rule() {
        let zone = "$TTL 3600\na.example CNAME .\n*.a.example CNAME .\nonly.example CNAME .\n*.sub.example CNAME .\nok.example CNAME rpz-passthru.\n*.ok.example CNAME rpz-passthru.\n";
        let (list, _) = CompiledList::from_text(ListFormat::Rpz, zone);
        assert_eq!(list.fast[SUB_BLOCK].len(), 1);
        assert_eq!(list.fast[EXACT_BLOCK].len(), 1);
        assert_eq!(list.fast[STRICT_BLOCK].len(), 1);
        assert_eq!(list.fast[SUB_ALLOW].len(), 1);

        let engine = Engine::new(vec![Arc::new(list)], Vec::new());
        assert!(blocked(&engine, "a.example", TYPE_A));
        assert!(blocked(&engine, "x.a.example", TYPE_A));
        assert!(blocked(&engine, "only.example", TYPE_A));
        assert!(!blocked(&engine, "x.only.example", TYPE_A));
        assert!(!blocked(&engine, "sub.example", TYPE_A));
        assert!(blocked(&engine, "x.sub.example", TYPE_A));
        assert!(!blocked(&engine, "ok.example", TYPE_A));
        assert!(!blocked(&engine, "www.ok.example", TYPE_A));
    }

    #[test]
    fn an_rpz_passthru_wins_over_every_block_it_covers_even_a_more_specific_one() {
        let zone = "*.example.com CNAME rpz-passthru.\nads.example.com CNAME .\n*.ads.example.com CNAME .\n*.example.org CNAME .\nok.example.org CNAME rpz-passthru.\n";
        let (list, _) = CompiledList::from_text(ListFormat::Rpz, zone);
        let engine = Engine::new(vec![Arc::new(list)], Vec::new());

        assert!(!blocked(&engine, "ads.example.com", TYPE_A));
        assert!(!blocked(&engine, "x.ads.example.com", TYPE_A));
        assert!(blocked(&engine, "x.example.org", TYPE_A));
        assert!(!blocked(&engine, "ok.example.org", TYPE_A));
    }

    #[test]
    fn explicit_formats_through_the_engine() {
        let engine = engine(
            &[
                ("*.w.example\nv.example\n", ListFormat::Wildcard),
                (
                    "local=/d.example/\naddress=/e.example/#\n",
                    ListFormat::Dnsmasq,
                ),
                ("127.0.0.1 h.example\n", ListFormat::Hosts),
                ("plain.example\n", ListFormat::Domains),
            ],
            &[],
        );
        for name in [
            "w.example",
            "x.w.example",
            "v.example",
            "d.example",
            "s.d.example",
            "e.example",
        ] {
            assert!(blocked(&engine, name, TYPE_A), "{name}");
        }

        assert_eq!(
            engine.check("h.example", TYPE_A, false),
            Decision::Block {
                ips: ips(&["127.0.0.1"])
            }
        );
        assert!(blocked(&engine, "plain.example", TYPE_A));
        assert!(!blocked(&engine, "x.plain.example", TYPE_A));
    }

    #[test]
    fn failing_regexes_are_counted_and_skipped() {
        let (list, summary) = CompiledList::from_text(ListFormat::Adblock, "/(?=x)/\n/ok[0-9]/\n");
        assert_eq!(list.regex_failed(), 1);
        assert_eq!(list.slow_rule_count(), 1);
        assert_eq!(summary.counters.regex_rules, 2);
    }

    /// A page list as the scheduler builds it: one plain rule per name, no text parsed.
    fn page_list(names: &[&str], kind: FastKind) -> Vec<Arc<CompiledList>> {
        if names.is_empty() {
            return Vec::new();
        }

        let mut builder = ListBuilder::new();
        for name in names {
            builder.add(Rule::Fast { kind, name });
        }

        vec![Arc::new(builder.finish(ListFormat::Adblock))]
    }

    fn pinned(main: &[&str], allow: &[&str], block: &[&str], page_allow: &[&str]) -> Engine {
        let main: Vec<(&str, ListFormat)> = main
            .iter()
            .map(|text| (*text, ListFormat::Adblock))
            .collect();

        engine(&main, allow).with_pinned(
            page_list(block, FastKind::SubBlock),
            page_list(page_allow, FastKind::SubAllow),
        )
    }

    fn null_block() -> Verdict {
        Verdict::Block { ips: Vec::new() }
    }

    #[test]
    fn a_pinned_block_beats_allows_but_not_important_allows_or_allowlists() {
        let engine = pinned(
            &["@@||a.example^\n@@||b.example^$important\n"],
            &["||e.example^\n"],
            &["a.example", "b.example", "d.example", "e.example"],
            &[],
        );
        let verdict = |name| engine.verdict(name, TYPE_A, false);

        assert_eq!(verdict("a.example"), null_block());
        assert_eq!(verdict("sub.a.example"), null_block());
        assert_eq!(verdict("d.example"), null_block());
        assert_eq!(verdict("b.example"), Verdict::Allow);
        assert_eq!(verdict("e.example"), Verdict::Allow);
        assert_eq!(verdict("other.example"), Verdict::NoMatch);
    }

    #[test]
    fn a_pinned_allow_beats_every_block() {
        let engine = pinned(
            &["||x.example^$important\n||x.example^\n"],
            &[],
            &["y.example"],
            &["x.example", "y.example"],
        );

        for name in ["x.example", "sub.x.example", "y.example", "sub.y.example"] {
            assert_eq!(
                engine.verdict(name, TYPE_A, false),
                Verdict::Allow,
                "{name}"
            );
        }
    }

    #[test]
    fn no_list_badfilter_reaches_the_pinned_sets() {
        let engine = pinned(
            &["||x.example^$important,badfilter\n||x.example^$badfilter\n||y.example^$important\n"],
            &["@@||y.example^$badfilter\n||y.example^$badfilter\n"],
            &["x.example"],
            &["y.example"],
        );

        assert_eq!(engine.verdict("x.example", TYPE_A, false), null_block());
        assert_eq!(engine.verdict("y.example", TYPE_A, false), Verdict::Allow);
    }

    #[test]
    fn a_pinned_block_answers_with_the_null_ip_over_host_rules() {
        let engine = pinned(&["1.2.3.4 h.example\n"], &[], &["h.example"], &[]);

        assert_eq!(engine.verdict("h.example", TYPE_A, false), null_block());
    }

    #[test]
    fn the_pinned_sets_also_check_answer_names_and_addresses() {
        let engine = pinned(&[], &[], &["cdn.example", "1.2.3.4"], &[]);

        assert!(matches!(
            engine.check("x.cdn.example", TYPE_CNAME, false),
            Decision::Block { .. }
        ));
        assert!(matches!(
            engine.check("1.2.3.4", TYPE_A, true),
            Decision::Block { .. }
        ));
    }

    /// An engine with one main list and the lists of two blocked services.
    fn with_services(main: &str) -> Engine {
        let compile = |text: &str| Arc::new(CompiledList::from_text(ListFormat::Adblock, text).0);

        Engine::with_services(
            vec![compile(main)],
            Vec::new(),
            vec![
                compile("||chat.example^\n"),
                compile(
                    "||shop.example^\n||cdn.example^\nplain.example\n/^shop[0-9]+\\.example$/\n",
                ),
            ],
        )
    }

    #[test]
    fn a_service_blocks_the_name_asked_but_no_answer_that_points_at_it() {
        let engine = with_services("||ads.example^\n");

        for name in ["chat.example", "www.shop.example", "shop7.example"] {
            assert_eq!(engine.verdict(name, TYPE_A, false), null_block(), "{name}");
            assert_eq!(
                engine.check(name, TYPE_CNAME, false),
                Decision::Pass,
                "{name}"
            );
        }

        assert_eq!(
            engine.verdict("plain.example", TYPE_A, false),
            Verdict::Block {
                ips: ips(&["0.0.0.0"])
            }
        );
        assert_eq!(
            engine.check("plain.example", TYPE_CNAME, false),
            Decision::Pass
        );
        assert!(blocked(&engine, "ads.example", TYPE_CNAME));
        assert_eq!(engine.verdict("x.example", TYPE_A, false), Verdict::NoMatch);
    }

    #[test]
    fn allow_rules_beat_a_service_and_a_badfilter_of_a_list_does_not_undo_it() {
        let engine = with_services(
            "@@||ok.shop.example^\n||shop.example^$badfilter\n||chat.example^\n1.2.3.4 www.cdn.example\n",
        );
        let allowed_on_the_page =
            engine.with_pinned(Vec::new(), page_list(&["cdn.example"], FastKind::SubAllow));
        let explain = |name| engine.explain(name, TYPE_A, false);

        assert_eq!(
            engine.verdict("ok.shop.example", TYPE_A, false),
            Verdict::Allow
        );
        assert_eq!(engine.verdict("shop.example", TYPE_A, false), null_block());
        assert_eq!(
            allowed_on_the_page.verdict("cdn.example", TYPE_A, false),
            Verdict::Allow
        );
        assert_eq!(
            explain("ok.shop.example"),
            explained(true, Side::Main, 0, "@@||ok.shop.example^")
        );
        assert_eq!(
            explain("www.shop.example"),
            explained(false, Side::Services, 1, "||shop.example^")
        );
        assert_eq!(
            explain("chat.example"),
            explained(false, Side::Main, 0, "||chat.example^")
        );
        assert_eq!(
            explain("www.cdn.example"),
            explained(false, Side::Services, 1, "||cdn.example^")
        );
        assert_eq!(
            explain("plain.example"),
            explained(false, Side::Services, 1, "0.0.0.0 plain.example")
        );
    }

    #[test]
    fn with_pinned_shares_the_list_rule_sets() {
        let engine = adblock("||ads.example^\n/tr[a-z]{2}k/\n");
        let changed = engine.with_pinned(
            page_list(&["b.example"], FastKind::SubBlock),
            page_list(&["a.example"], FastKind::SubAllow),
        );

        assert!(Arc::ptr_eq(&engine.lists, &changed.lists));
        assert!(blocked(&changed, "ads.example", TYPE_A));
        assert!(blocked(&changed, "b.example", TYPE_A));
        assert!(!blocked(&engine, "b.example", TYPE_A));
    }

    fn candidates(engine: &Engine, host: &str) -> usize {
        let mut count = 0;
        let url = format!("http://{host}");
        engine.lists.main.slow_index.for_each_candidate(
            &engine.lists.main.lists,
            &url,
            &mut |_, _| count += 1,
        );

        count
    }

    #[test]
    fn the_key_bitmap_never_hides_a_rule_whose_key_is_in_the_url() {
        // 4,000 keys in a bitmap of 65,536 bits, and urls made from the same few letters,
        // so windows both collide with keys and hit them.
        let letters = b"abcdefghij";
        let key = |n: usize| -> String {
            (0..4)
                .map(|i| letters[n / 10usize.pow(i) % 10] as char)
                .collect()
        };
        let text: String = (0..4000).map(|n| format!("*{}*\n", key(n))).collect();
        let engine = adblock(&text);
        let rules = &engine.lists.main.lists;
        assert_eq!(rules[0].slow_rule_count(), 4000);

        let mut state = 0x2545_f491_4f6c_dd1d_u64;
        for _ in 0..300 {
            let mut url = String::from("http://");
            for _ in 0..30 {
                state = state
                    .wrapping_mul(6364136223846793005)
                    .wrapping_add(1442695040888963407);
                url.push(letters[(state >> 33) as usize % 10] as char);
            }

            let mut found = HashSet::new();
            engine
                .lists
                .main
                .slow_index
                .for_each_candidate(rules, &url, &mut |_, slow| {
                    found.insert(slow.rule.pattern.clone());
                });

            let expected: HashSet<String> = (0..4000)
                .filter(|&n| url.contains(&key(n)))
                .map(|n| format!("*{}*", key(n)))
                .collect();
            assert_eq!(found, expected, "{url}");
        }
    }

    fn explained(allowed: bool, side: Side, list: usize, rule: &str) -> Option<Explanation> {
        Some(Explanation {
            allowed,
            side,
            list,
            rule: rule.to_string(),
        })
    }

    #[test]
    fn explain_reports_the_first_list_with_a_rule_of_the_deciding_class() {
        let engine = engine(
            &[
                ("@@||ok.ads.example^\n", ListFormat::Adblock),
                ("||ads.example^\n||dup.example^\n", ListFormat::Adblock),
                (
                    "||dup.example^\n||x.example^$important\n@@||x.example^\n",
                    ListFormat::Adblock,
                ),
                (
                    "/^track[0-9]+\\.example$/\n||ad*.wild.example^\n0.0.0.0 host.example\n",
                    ListFormat::Adblock,
                ),
            ],
            &[],
        );
        let explain = |name| engine.explain(name, TYPE_A, false);

        assert_eq!(
            explain("sub.ads.example"),
            explained(false, Side::Main, 1, "||ads.example^")
        );
        assert_eq!(
            explain("ok.ads.example"),
            explained(true, Side::Main, 0, "@@||ok.ads.example^")
        );
        assert_eq!(
            explain("dup.example"),
            explained(false, Side::Main, 1, "||dup.example^")
        );
        assert_eq!(
            explain("x.example"),
            explained(false, Side::Main, 2, "||x.example^$important")
        );
        assert_eq!(
            explain("track12.example"),
            explained(false, Side::Main, 3, "/^track[0-9]+\\.example$/")
        );
        assert_eq!(
            explain("adx.wild.example"),
            explained(false, Side::Main, 3, "||ad*.wild.example^")
        );
        assert_eq!(
            explain("host.example"),
            explained(false, Side::Main, 3, "0.0.0.0 host.example")
        );
        assert_eq!(explain("other.example"), None);
    }

    #[test]
    fn explain_rebuilds_every_plain_rule_kind() {
        let engine = engine(
            &[
                (
                    "a.example CNAME .\n*.b.example CNAME .\nc.example CNAME rpz-passthru.\n*.d.example CNAME rpz-passthru.\ne.example CNAME .\n*.e.example CNAME .\n",
                    ListFormat::Rpz,
                ),
                (
                    "|f.example^\n@@|g.example^\n||g.example^\n",
                    ListFormat::Adblock,
                ),
            ],
            &[],
        );
        let explain = |name| engine.explain(name, TYPE_A, false);

        assert_eq!(
            explain("a.example"),
            explained(false, Side::Main, 0, "|a.example^")
        );
        assert_eq!(
            explain("x.b.example"),
            explained(false, Side::Main, 0, "||*.b.example^")
        );
        assert_eq!(
            explain("c.example"),
            explained(true, Side::Main, 0, "@@|c.example^")
        );
        assert_eq!(
            explain("x.d.example"),
            explained(true, Side::Main, 0, "@@||*.d.example^")
        );
        assert_eq!(
            explain("x.e.example"),
            explained(false, Side::Main, 0, "||e.example^")
        );
        assert_eq!(
            explain("f.example"),
            explained(false, Side::Main, 1, "|f.example^")
        );
        assert_eq!(
            explain("g.example"),
            explained(true, Side::Main, 1, "@@|g.example^")
        );
    }

    #[test]
    fn find_is_offered_no_unrelated_slow_rule() {
        let unrelated: String = (0..20_000)
            .map(|number| format!("||unrelated-{number:05}*.invalid^\n"))
            .collect();
        let engine = engine(
            &[
                (&unrelated, ListFormat::Adblock),
                ("||target.example^\n", ListFormat::Adblock),
            ],
            &[],
        );

        assert_eq!(candidates(&engine, "target.example"), 0);
        assert_eq!(
            engine.explain("target.example", TYPE_A, false),
            explained(false, Side::Main, 1, "||target.example^")
        );
    }

    #[test]
    fn explain_tells_the_allowlists_and_the_pinned_sets_apart() {
        let listed = pinned(&[], &["||mine.example^\n"], &[], &[]);
        let both = pinned(&[], &["||mine.example^\n"], &[], &["mine.example"]);
        let page_block = pinned(&["@@||b.example^\n"], &[], &["b.example"], &[]);
        let important_allow = pinned(&["@@||b.example^$important\n"], &[], &["b.example"], &[]);

        assert_eq!(
            listed.explain("mine.example", TYPE_A, false),
            explained(true, Side::Allowlists, 0, "||mine.example^")
        );
        assert_eq!(
            both.explain("mine.example", TYPE_A, false),
            explained(true, Side::PinnedAllow, 0, "@@||mine.example^")
        );
        assert_eq!(
            page_block.explain("b.example", TYPE_A, false),
            explained(false, Side::PinnedBlock, 0, "||b.example^$important")
        );
        assert_eq!(
            important_allow.explain("b.example", TYPE_A, false),
            explained(true, Side::Main, 0, "@@||b.example^$important")
        );
    }

    #[test]
    fn a_check_looks_only_at_slow_rules_whose_shortcut_can_occur() {
        let mut rules = String::new();
        for number in 0..500 {
            rules.push_str(&format!("||t{number:04}.example^$important\n"));
        }

        rules.push_str("/^sh[a-z]rt/\n*$denyallow=ok.example\n");
        let engine = adblock(&rules);
        assert_eq!(engine.lists.main.lists[0].slow_rule_count(), 502);
        // The regex has a one-letter shortcut and the `*` rule none: both are always tried.
        assert_eq!(candidates(&engine, "clean.example"), 2);
        assert!(candidates(&engine, "t0123.example") <= 12);
        assert!(candidates(&engine, "sub.t0499.example") <= 12);
        assert!(blocked(&engine, "t0123.example", TYPE_A));
        assert!(blocked(&engine, "sub.t0499.example", TYPE_A));
        assert!(blocked(&engine, "short.example", TYPE_A));
        assert!(!blocked(&engine, "t0500.ok.example", TYPE_A));
    }

    #[test]
    fn indexed_slow_rules_decide_like_a_scan_of_every_rule() {
        let rules = "||ads.\n.banner.\n/tr[a-z]{2}k/\n||x.example^$dnstype=A\n@@||good.ads.example^$important\n|lone\n*.cdn.\nping^\n";
        let engine = adblock(rules);
        let list = &engine.lists.main.lists[0];
        for host in [
            "ads.example",
            "good.ads.example",
            "a.banner.net",
            "track.example",
            "x.example",
            "lone.example",
            "a.lone.example",
            "img.cdn.example",
            "ping.example",
            "pingpong.example",
            "clean.example",
        ] {
            let url = format!("http://{host}");
            let query = Query {
                url: &url,
                record_type: TYPE_A,
                is_ip: false,
            };
            let scanned = list
                .slow
                .iter()
                .any(|slow| !slow.rule.whitelist && slow.matcher.is_match(host, &url));
            let important_allow = list.slow.iter().any(|slow| {
                slow.rule.whitelist && slow.rule.important && slow.matcher.is_match(host, &url)
            });
            let expected = scanned && !important_allow;
            let decided = !matches!(
                engine.lists.main.class(&query),
                None | Some(Class::Allow | Class::ImportantAllow)
            );
            assert_eq!(decided, expected, "{host}");
        }
    }

    #[test]
    fn a_name_with_many_groups_gives_every_address_in_the_order_they_appeared() {
        let mut text = String::new();
        for group in 0..40 {
            text.push_str(&format!("10.0.0.{group} multi.example\n"));
            for name in 0..30 {
                text.push_str(&format!("10.0.0.{group} filler{name}.example\n"));
            }
        }

        let (list, _) = CompiledList::from_text(ListFormat::Hosts, &text);
        let ips = |name: &str| -> Vec<String> {
            list.hosts
                .ips_of(hash(name))
                .map(IpAddr::to_string)
                .collect()
        };

        assert_eq!(list.hosts.ips.len(), 40);
        assert!(list.hosts.groups_exist());
        assert_eq!(
            ips("multi.example"),
            (0..40)
                .map(|group| format!("10.0.0.{group}"))
                .collect::<Vec<_>>()
        );
        assert_eq!(ips("filler7.example").len(), 40);
        assert!(ips("absent.example").is_empty());
    }
}
