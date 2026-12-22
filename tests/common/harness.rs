//! A scripted UDP upstream and a picoguard server on 127.0.0.1 with a random port, for the
//! end-to-end tests of filtering. Nothing leaves the machine.

use std::collections::HashSet;
use std::net::{IpAddr, Ipv4Addr, SocketAddr};
use std::sync::atomic::{AtomicUsize, Ordering};
use std::sync::{Arc, Mutex};
use std::time::Duration;

use hickory_proto::op::{Message, MessageType, OpCode, Query};
use hickory_proto::rr::rdata::A;
use hickory_proto::rr::{Name, RData, Record, RecordType};
use picoguard::config::Config;
use picoguard::filter::engine::{CompiledList, Engine};
use picoguard::filter::parse::ListFormat;
use picoguard::pipeline::Pipeline;
use picoguard::policy::Policy;
use picoguard::server::{self, Listeners};
use tokio::net::UdpSocket;
use tokio::sync::watch;

pub const PATIENT: Duration = Duration::from_secs(3);

/// The upstream's answer to a query: every `(delay, message)` is sent after its delay.
pub type Handler = dyn Fn(&Message) -> Vec<(Duration, Message)> + Send + Sync;

pub struct FakeUpstream {
    pub address: SocketAddr,
    received: Arc<Mutex<Vec<Message>>>,
    in_flight: Arc<AtomicUsize>,
    peak: Arc<AtomicUsize>,
}

impl FakeUpstream {
    /// How many queries reached the upstream, however often one was sent.
    pub fn count(&self) -> usize {
        self.received.lock().unwrap().len()
    }

    /// The queries that reached the upstream, in order.
    pub fn received(&self) -> Vec<Message> {
        self.received.lock().unwrap().clone()
    }

    /// The query that reached the upstream last.
    pub fn last_query(&self) -> Message {
        self.received.lock().unwrap().last().unwrap().clone()
    }

    /// How many queries are waiting for their reply to be sent right now.
    pub fn in_flight(&self) -> usize {
        self.in_flight.load(Ordering::SeqCst)
    }

    /// The most queries that waited for their reply at the same moment.
    pub fn peak(&self) -> usize {
        self.peak.load(Ordering::SeqCst)
    }
}

pub async fn fake_upstream(
    handler: impl Fn(&Message) -> Vec<(Duration, Message)> + Send + Sync + 'static,
) -> FakeUpstream {
    serve(handler, None).await
}

/// As `fake_upstream`, but the replies to a query `holds` names are sent only once the gate
/// opens: a test then knows the query is still waiting however long it takes.
pub async fn fake_upstream_with_gate(
    handler: impl Fn(&Message) -> Vec<(Duration, Message)> + Send + Sync + 'static,
    holds: impl Fn(&Message) -> bool + Send + Sync + 'static,
) -> (FakeUpstream, watch::Sender<bool>) {
    let (open, gate) = watch::channel(false);
    let upstream = serve(handler, Some((Box::new(holds), gate))).await;

    (upstream, open)
}

type Holds = (
    Box<dyn Fn(&Message) -> bool + Send + Sync>,
    watch::Receiver<bool>,
);

async fn serve(
    handler: impl Fn(&Message) -> Vec<(Duration, Message)> + Send + Sync + 'static,
    hold: Option<Holds>,
) -> FakeUpstream {
    let socket = Arc::new(UdpSocket::bind("127.0.0.1:0").await.unwrap());
    let address = socket.local_addr().unwrap();
    let received = Arc::new(Mutex::new(Vec::new()));
    let handler: Arc<Handler> = Arc::new(handler);
    let in_flight = Arc::new(AtomicUsize::new(0));
    let peak = Arc::new(AtomicUsize::new(0));
    let (seen, waiting, highest) = (
        Arc::clone(&received),
        Arc::clone(&in_flight),
        Arc::clone(&peak),
    );

    tokio::spawn(async move {
        let mut exchanges = HashSet::new();
        let mut buffer = [0u8; 4096];
        while let Ok((length, peer)) = socket.recv_from(&mut buffer).await {
            let Ok(query) = Message::from_vec(&buffer[..length]) else {
                continue;
            };

            // The same source port and ID again is the resend of a query that was not answered
            // in time, not another query.
            if !exchanges.insert((peer, query.metadata.id)) {
                continue;
            }

            seen.lock().unwrap().push(query.clone());
            let replies = handler(&query);
            highest.fetch_max(waiting.fetch_add(1, Ordering::SeqCst) + 1, Ordering::SeqCst);
            let (socket, waiting) = (Arc::clone(&socket), Arc::clone(&waiting));
            let mut gate = hold
                .as_ref()
                .filter(|(holds, _)| holds(&query))
                .map(|(_, gate)| gate.clone());
            tokio::spawn(async move {
                if let Some(gate) = gate.as_mut() {
                    let _ = gate.wait_for(|open| *open).await;
                }

                for (delay, reply) in replies {
                    tokio::time::sleep(delay).await;
                    let _ = socket.send_to(&reply.to_vec().unwrap(), peer).await;
                }

                waiting.fetch_sub(1, Ordering::SeqCst);
            });
        }
    });

    FakeUpstream {
        address,
        received,
        in_flight,
        peak,
    }
}

/// A response to `query` with the given answers and no flags beyond RD and RA.
pub fn reply_to(query: &Message, answers: Vec<Record>) -> Message {
    let mut reply = Message::new(query.metadata.id, MessageType::Response, OpCode::Query);
    reply.metadata.recursion_desired = query.metadata.recursion_desired;
    reply.metadata.recursion_available = true;
    reply.add_query(query.queries[0].clone());
    reply.add_answers(answers);

    reply
}

/// Polls `condition` every 5 ms for up to 5 s and panics naming `what` when it never holds.
pub async fn until(what: &str, mut condition: impl FnMut() -> bool) {
    for _ in 0..1000 {
        if condition() {
            return;
        }

        tokio::time::sleep(Duration::from_millis(5)).await;
    }

    panic!("{what} did not happen within 5 s");
}

pub fn name(text: &str) -> Name {
    Name::from_ascii(text).unwrap()
}

pub fn a_record(owner: &str, ttl: u32, address: [u8; 4]) -> Record {
    Record::from_rdata(name(owner), ttl, RData::A(A(Ipv4Addr::from(address))))
}

/// An upstream that answers every A question with `address` after `delay`.
pub async fn answering_upstream(address: [u8; 4], delay: Duration) -> FakeUpstream {
    fake_upstream(move |query| {
        let owner = query.queries[0].name().to_string();

        vec![(delay, reply_to(query, vec![a_record(&owner, 300, address)]))]
    })
    .await
}

/// An upstream that receives every query and never replies.
pub async fn silent_upstream() -> FakeUpstream {
    fake_upstream(|_| Vec::new()).await
}

pub fn engine_of(main: &[&str], allow: &[&str]) -> Arc<Engine> {
    let compile = |text: &&str| Arc::new(CompiledList::from_text(ListFormat::Adblock, text).0);

    Arc::new(Engine::new(
        main.iter().map(compile).collect(),
        allow.iter().map(compile).collect(),
    ))
}

#[derive(Clone)]
pub struct Running {
    pub udp: SocketAddr,
    pub tcp: SocketAddr,
    pub policy: Arc<Policy>,
    pub pipeline: Arc<Pipeline>,
}

pub fn config_for(upstream: &FakeUpstream) -> Config {
    let mut config = Config::default();
    config.server.bind = vec![IpAddr::V4(Ipv4Addr::LOCALHOST)];
    config.server.port = 0;
    config.upstream.servers = vec![format!("udp://{}", upstream.address)];
    config.upstream.timeout_ms = 1500;

    config
}

pub async fn start(config: &Config, engine: Arc<Engine>) -> Running {
    start_with_policy(config, Arc::new(Policy::with_engine(engine))).await
}

pub async fn start_with_policy(config: &Config, policy: Arc<Policy>) -> Running {
    let pipeline = Pipeline::new(config, Arc::clone(&policy)).unwrap();
    let listeners = Listeners::bind(&config.server).unwrap();
    let udp = listeners.udp_addresses()[0];
    let tcp = listeners.tcp_addresses()[0];
    server::spawn(listeners, Arc::clone(&pipeline), config);

    Running {
        udp,
        tcp,
        policy,
        pipeline,
    }
}

/// Sends one UDP query (RD set, no EDNS) and returns the reply.
pub async fn ask(server: &Running, text: &str, rtype: RecordType) -> Message {
    let mut query = Message::query();
    query.metadata.id = 0x2222;
    query.metadata.recursion_desired = true;
    query.add_query(Query::query(name(text), rtype));

    let socket = UdpSocket::bind("127.0.0.1:0").await.unwrap();
    socket
        .send_to(&query.to_vec().unwrap(), server.udp)
        .await
        .unwrap();
    let mut buffer = vec![0u8; 8192];
    let (length, _) = tokio::time::timeout(PATIENT, socket.recv_from(&mut buffer))
        .await
        .unwrap_or_else(|_| panic!("no reply to {text} {rtype}"))
        .unwrap();

    Message::from_vec(&buffer[..length]).unwrap()
}
