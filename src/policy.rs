//! The rules in force right now: the filter engine, how filtering is switched on or off,
//! and a generation number that changes whenever a decision made earlier may be stale
//! (plan D20). Every filtering step takes the view that is current when it runs.

use std::cell::RefCell;
use std::fmt::{Display, Write};
use std::net::IpAddr;
use std::sync::{Arc, Mutex};
use std::time::{Duration, Instant};

use crate::dns::build::ReplyParts;
use crate::dns::wire::{Query, RData, Records, Section};
use crate::filter::engine::{
    Decision, Engine, Explanation, TYPE_A, TYPE_AAAA, TYPE_CNAME, TYPE_HTTPS, Verdict,
};

/// The policy at one moment.
#[derive(Clone)]
pub struct PolicyView {
    pub generation: u64,
    pub paused: bool,
    engine: Arc<Engine>,
}

impl PolicyView {
    /// Step 2: the decision for the question of a client query. While paused everything
    /// passes. `Verdict::Allow` means an allow rule matched: AdGuard Home then skips step 6.
    pub fn check_request(&self, query: &Query<'_>) -> Verdict {
        let name = &query.question.name;
        if self.paused || name.is_root() {
            return Verdict::NoMatch;
        }

        with_text(name, |text| {
            self.engine.verdict(text, query.question.qtype, false)
        })
    }

    /// Step 6: the decision for an upstream reply. The records of the answer section are
    /// checked in order and the first blocked one decides. The blocked services judge only the
    /// name that was asked, not its answer. While paused everything passes.
    pub fn check_response(&self, parts: ReplyParts<'_>) -> Decision {
        if self.paused {
            return Decision::Pass;
        }

        let message = parts.bytes;
        let Ok(records) = Records::new(message) else {
            return Decision::Pass;
        };

        for record in records {
            let Ok(record) = record else {
                break;
            };

            if record.section != Section::Answer {
                break;
            }

            let Ok(data) = record.data(message) else {
                continue;
            };

            let decision = match data {
                // AdGuard Home checks an empty host name for a root target, which matches
                // nothing.
                RData::Cname(target) if target.is_root() => Decision::Pass,
                RData::Cname(target) => {
                    with_text(&target, |text| self.engine.check(text, TYPE_CNAME, false))
                }
                RData::A(address) => self.check_address(IpAddr::V4(address), TYPE_A),
                RData::Aaaa(address) => self.check_address(IpAddr::V6(address), TYPE_AAAA),
                RData::Https(hints) => hints
                    .map(|address| self.check_address(address, TYPE_HTTPS))
                    .find(|decision| *decision != Decision::Pass)
                    .unwrap_or(Decision::Pass),
                _ => Decision::Pass,
            };

            if decision != Decision::Pass {
                return decision;
            }
        }

        Decision::Pass
    }

    fn check_address(&self, address: IpAddr, record_type: u16) -> Decision {
        with_text(go_printed(address), |text| {
            self.engine.check(text, record_type, true)
        })
    }
}

thread_local! {
    static TEXT: RefCell<String> = const { RefCell::new(String::new()) };
}

/// Calls `check` with the text of `value`, which is written into a buffer each thread keeps,
/// so a check allocates nothing once the buffer has grown to the longest text.
fn with_text<R>(value: impl Display, check: impl FnOnce(&str) -> R) -> R {
    TEXT.with_borrow_mut(|buffer| {
        buffer.clear();
        write!(buffer, "{value}").expect("a String takes any text");

        check(buffer)
    })
}

/// The address as Go's `net.IP.String` prints it, which is the text AdGuard Home matches
/// rules against: an IPv4-mapped IPv6 address prints as dotted IPv4.
fn go_printed(address: IpAddr) -> IpAddr {
    match address {
        IpAddr::V6(v6) => v6.to_ipv4_mapped().map_or(address, IpAddr::V4),
        IpAddr::V4(_) => address,
    }
}

/// Where "now" comes from when the policy is evaluated, so a test can move time by hand.
pub type Clock = Arc<dyn Fn() -> Instant + Send + Sync>;

struct State {
    generation: u64,
    paused_until: Option<Instant>,
    engine: Arc<Engine>,
}

pub struct Policy {
    state: Mutex<State>,
    clock: Clock,
}

impl Default for Policy {
    fn default() -> Policy {
        Policy::new()
    }
}

impl Policy {
    /// A policy without rules: everything passes.
    pub fn new() -> Policy {
        Policy::with_engine(Arc::new(Engine::new(Vec::new(), Vec::new())))
    }

    pub fn with_engine(engine: Arc<Engine>) -> Policy {
        Policy::with_clock(engine, Arc::new(Instant::now))
    }

    pub fn with_clock(engine: Arc<Engine>, clock: Clock) -> Policy {
        Policy {
            clock,
            state: Mutex::new(State {
                generation: 0,
                paused_until: None,
                engine,
            }),
        }
    }

    /// The moment the policy is evaluated at.
    pub fn now(&self) -> Instant {
        (self.clock)()
    }

    /// Pausing is judged against the deadline, so it ends without an event.
    pub fn view(&self, now: Instant) -> PolicyView {
        let state = self.state.lock().unwrap();

        PolicyView {
            generation: state.generation,
            paused: state.paused_until.is_some_and(|deadline| now < deadline),
            engine: Arc::clone(&state.engine),
        }
    }

    /// The engine in force, for a change that builds on it. Drop the clone off the DNS thread
    /// once it may be the last one.
    pub(crate) fn engine(&self) -> Arc<Engine> {
        Arc::clone(&self.state.lock().unwrap().engine)
    }

    /// Which rule of the engine in force decides `name` asked as `A`, whether or not
    /// filtering is paused.
    pub fn explain(&self, name: &str) -> Option<Explanation> {
        let engine = self.engine();

        engine.explain(name, TYPE_A, false)
    }

    /// Puts `engine` in force and starts a new generation, so no earlier decision is reused.
    /// Returns the engine it replaces: send it to the compile worker to be dropped there,
    /// never drop it on the DNS thread (plan D20).
    pub fn swap_engine(&self, engine: Arc<Engine>) -> Arc<Engine> {
        let mut state = self.state.lock().unwrap();
        state.generation += 1;

        std::mem::replace(&mut state.engine, engine)
    }

    /// How much longer filtering stays off, if it is off at `now`.
    pub fn pause_remaining(&self, now: Instant) -> Option<Duration> {
        let deadline = self.state.lock().unwrap().paused_until?;

        deadline
            .checked_duration_since(now)
            .filter(|left| !left.is_zero())
    }

    pub fn pause(&self, duration: Duration, now: Instant) {
        let mut state = self.state.lock().unwrap();
        state.paused_until = Some(now + duration);
        state.generation += 1;
    }

    pub fn resume(&self) {
        let mut state = self.state.lock().unwrap();
        state.paused_until = None;
        state.generation += 1;
    }
}

#[cfg(test)]
mod tests {
    use hickory_proto::rr::RecordType;

    use super::*;
    use crate::dns::test_util::{self, QuerySpec, ResponseSpec};
    use crate::dns::wire::ResponseInfo;
    use crate::filter::engine::CompiledList;
    use crate::filter::parse::ListFormat;

    fn engine(rules: &str) -> Arc<Engine> {
        let (list, _) = CompiledList::from_text(ListFormat::Adblock, rules);

        Arc::new(Engine::new(vec![Arc::new(list)], Vec::new()))
    }

    #[test]
    fn the_time_left_of_a_pause_counts_down_to_nothing() {
        let policy = Policy::new();
        let start = Instant::now();

        assert_eq!(policy.pause_remaining(start), None);

        policy.pause(Duration::from_secs(60), start);

        assert_eq!(
            policy.pause_remaining(start + Duration::from_secs(20)),
            Some(Duration::from_secs(40))
        );
        assert_eq!(
            policy.pause_remaining(start + Duration::from_secs(60)),
            None
        );

        policy.pause(Duration::from_secs(60), start);
        policy.resume();

        assert_eq!(policy.pause_remaining(start), None);
    }

    #[test]
    fn pausing_lasts_until_the_deadline_and_expiry_changes_nothing() {
        let policy = Policy::new();
        let start = Instant::now();

        policy.pause(Duration::from_secs(60), start);

        let during = policy.view(start + Duration::from_secs(59));
        let after = policy.view(start + Duration::from_secs(60));
        assert!(during.paused);
        assert!(!after.paused);
        assert_eq!(during.generation, after.generation);
    }

    #[test]
    fn pause_and_resume_each_start_a_new_generation() {
        let policy = Policy::new();
        let start = Instant::now();

        policy.pause(Duration::from_secs(60), start);
        let paused = policy.view(start);
        policy.resume();
        let resumed = policy.view(start);

        assert_eq!(paused.generation, 1);
        assert_eq!(resumed.generation, 2);
        assert!(!resumed.paused);
    }

    #[test]
    fn pausing_again_extends_the_deadline() {
        let policy = Policy::new();
        let start = Instant::now();

        policy.pause(Duration::from_secs(10), start);
        policy.pause(Duration::from_secs(100), start);

        assert!(policy.view(start + Duration::from_secs(50)).paused);
    }

    #[test]
    fn explain_ignores_pause() {
        let policy = Policy::with_engine(engine("||ads.example^\n"));
        let now = Instant::now();
        policy.pause(Duration::from_secs(60), now);

        let explained = policy.explain("ads.example").unwrap();

        assert_eq!(
            request_decision(&policy.view(now), "ads.example.", RecordType::A),
            Verdict::NoMatch
        );
        assert!(!explained.allowed);
        assert_eq!(explained.rule, "||ads.example^");
    }

    #[test]
    fn swapping_the_engine_starts_a_new_generation_and_returns_the_old_engine() {
        let first = engine("||a.example^\n");
        let policy = Policy::with_engine(Arc::clone(&first));

        let old = policy.swap_engine(engine("||b.example^\n"));

        assert!(Arc::ptr_eq(&old, &first));
        assert_eq!(policy.view(Instant::now()).generation, 1);
    }

    fn request_decision(view: &PolicyView, name: &str, rtype: RecordType) -> Verdict {
        let packet = QuerySpec::new(name, rtype).bytes();
        let query = Query::parse(&packet).unwrap();

        view.check_request(&query)
    }

    #[test]
    fn requests_are_checked_by_name_and_type_until_paused() {
        let policy = Policy::with_engine(engine("||ads.example^$dnstype=A\n"));
        let now = Instant::now();
        let view = policy.view(now);

        assert!(matches!(
            request_decision(&view, "x.ads.example.", RecordType::A),
            Verdict::Block { .. }
        ));
        assert_eq!(
            request_decision(&view, "x.ads.example.", RecordType::AAAA),
            Verdict::NoMatch
        );
        assert_eq!(
            request_decision(&view, ".", RecordType::A),
            Verdict::NoMatch
        );

        policy.pause(Duration::from_secs(5), now);
        assert_eq!(
            request_decision(&policy.view(now), "x.ads.example.", RecordType::A),
            Verdict::NoMatch
        );
    }

    fn reply(
        answers: Vec<hickory_proto::rr::Record>,
        additionals: Vec<hickory_proto::rr::Record>,
    ) -> Vec<u8> {
        ResponseSpec {
            answers,
            additionals,
            ..ResponseSpec::default()
        }
        .bytes(&QuerySpec::new("q.example.", RecordType::A))
    }

    fn response_decision(view: &PolicyView, reply: &[u8]) -> Decision {
        view.check_response(ReplyParts {
            bytes: reply,
            ttl_offsets: &[],
            extended_rcode: 0,
        })
    }

    fn ip(text: &str) -> std::net::Ipv4Addr {
        text.parse().unwrap()
    }

    #[test]
    fn a_junk_answer_record_does_not_hide_a_cname_to_a_blocked_name() {
        let policy = Policy::with_engine(engine("||tracker.example^\n||203.0.113.7^\n"));
        let view = policy.view(Instant::now());
        // An HTTPS record whose data ends before the target name it needs.
        let junk = test_util::https("q.example.", 60, &[], &[]);
        let cloak = test_util::cname("q.example.", 60, "cdn.tracker.example.");
        let mut bytes = reply(vec![junk, cloak], Vec::new());
        let length_and_rdata = [0, 3, 0, 1, 0];
        let length_at = bytes
            .windows(length_and_rdata.len())
            .position(|window| window == length_and_rdata)
            .unwrap();
        bytes[length_at + 1] = 2;
        bytes.remove(length_at + 4);
        assert!(ResponseInfo::parse(&bytes).is_ok());

        assert!(matches!(
            response_decision(&view, &bytes),
            Decision::Block { .. }
        ));
    }

    #[test]
    fn a_name_whose_answer_points_at_a_blocked_service_passes() {
        let (list, _) =
            CompiledList::from_text(ListFormat::Adblock, "||cdn.example^\n||203.0.113.7^\n");
        let policy = Policy::with_engine(Arc::new(Engine::with_services(
            Vec::new(),
            Vec::new(),
            vec![Arc::new(list)],
        )));
        let view = policy.view(Instant::now());
        let answers = vec![
            test_util::cname("q.example.", 60, "x.cdn.example."),
            test_util::a("x.cdn.example.", 60, ip("203.0.113.7")),
        ];

        assert_eq!(
            request_decision(&view, "q.example.", RecordType::A),
            Verdict::NoMatch
        );
        assert_eq!(
            response_decision(&view, &reply(answers, Vec::new())),
            Decision::Pass
        );
        assert!(matches!(
            request_decision(&view, "x.cdn.example.", RecordType::A),
            Verdict::Block { .. }
        ));
    }

    #[test]
    fn only_the_answer_section_is_checked() {
        let policy = Policy::with_engine(engine("||203.0.113.7^\n"));
        let view = policy.view(Instant::now());
        let answer = test_util::a("q.example.", 60, ip("8.8.8.8"));
        let extra = test_util::a("extra.example.", 60, ip("203.0.113.7"));

        assert_eq!(
            response_decision(&view, &reply(vec![answer], vec![extra])),
            Decision::Pass
        );
    }
}
