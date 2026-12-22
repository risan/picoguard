//! UDP and TCP listeners in front of the pipeline, with the access policy and
//! the connection limits of D21.

use std::io;
use std::net::{IpAddr, SocketAddr};
use std::sync::{Arc, Mutex};
use std::time::Duration;

use socket2::{Domain, Protocol as SocketProtocol, Socket, Type};
use tokio::io::{AsyncRead, AsyncReadExt, AsyncWrite, AsyncWriteExt, BufReader};
use tokio::net::{TcpListener, TcpStream, UdpSocket};
use tokio::sync::{OwnedSemaphorePermit, Semaphore, mpsc};
use tokio::time::timeout;

use crate::budget::{Budget, Charge};
use crate::config::{Cidr, Config, ServerConfig, is_allowed};
use crate::dns::build::Protocol;
use crate::pipeline::{Pipeline, Prepared, Quick};

const UDP_RECEIVE_BUFFER: usize = 4096;
const TCP_BACKLOG: i32 = 128;
const ACCEPT_ERROR_PAUSE: Duration = Duration::from_millis(100);

pub struct Listeners {
    udp: Vec<UdpSocket>,
    tcp: Vec<TcpListener>,
}

impl Listeners {
    /// Opens a UDP socket and a TCP listener on every configured address. An
    /// IPv6 address that cannot be used (a kernel without IPv6, say) is
    /// skipped with a warning; any other failure is an error.
    pub fn bind(server: &ServerConfig) -> Result<Listeners, String> {
        let mut listeners = Listeners {
            udp: Vec::new(),
            tcp: Vec::new(),
        };

        for ip in &server.bind {
            let address = SocketAddr::new(*ip, server.port);

            match bind_both(address) {
                Ok((udp, tcp)) => {
                    listeners.udp.push(udp);
                    listeners.tcp.push(tcp);
                }

                Err(error) if address.is_ipv6() => {
                    log::warn!("skipping {address}: {error}");
                }

                Err(error) => {
                    return Err(format!("cannot listen on {address}: {error}"));
                }
            }
        }

        if listeners.udp.is_empty() {
            return Err("no address to listen on".to_string());
        }

        Ok(listeners)
    }

    pub fn udp_addresses(&self) -> Vec<SocketAddr> {
        self.udp
            .iter()
            .filter_map(|socket| socket.local_addr().ok())
            .collect()
    }

    pub fn tcp_addresses(&self) -> Vec<SocketAddr> {
        self.tcp
            .iter()
            .filter_map(|listener| listener.local_addr().ok())
            .collect()
    }
}

fn bind_both(address: SocketAddr) -> io::Result<(UdpSocket, TcpListener)> {
    Ok((bind_udp(address)?, bind_tcp(address)?))
}

// IPV6_V6ONLY keeps `::` from also taking IPv4, so `0.0.0.0` and `::` can
// share a port.
fn bind_udp(address: SocketAddr) -> io::Result<UdpSocket> {
    let socket = Socket::new(
        Domain::for_address(address),
        Type::DGRAM,
        Some(SocketProtocol::UDP),
    )?;
    if address.is_ipv6() {
        socket.set_only_v6(true)?;
    }

    socket.set_nonblocking(true)?;
    socket.bind(&address.into())?;

    UdpSocket::from_std(socket.into())
}

pub(crate) fn bind_tcp(address: SocketAddr) -> io::Result<TcpListener> {
    let socket = Socket::new(
        Domain::for_address(address),
        Type::STREAM,
        Some(SocketProtocol::TCP),
    )?;
    if address.is_ipv6() {
        socket.set_only_v6(true)?;
    }

    socket.set_reuse_address(true)?;
    socket.set_nonblocking(true)?;
    socket.bind(&address.into())?;
    socket.listen(TCP_BACKLOG)?;

    TcpListener::from_std(socket.into())
}

struct TcpSettings {
    max_connections: usize,
    idle: Duration,
    read_buffer: usize,
    queue_replies: usize,
    queue_bytes: usize,
    write_timeout: Duration,
}

/// Starts serving on the current runtime and returns at once.
pub fn spawn(listeners: Listeners, pipeline: Arc<Pipeline>, config: &Config) {
    let allowed: Arc<[Cidr]> = config.server.allow_from.clone().into();
    let settings = Arc::new(TcpSettings {
        max_connections: config.limits.tcp_max_connections,
        idle: Duration::from_secs(config.limits.tcp_idle_secs),
        read_buffer: config.limits.tcp_read_buffer,
        queue_replies: config.limits.tcp_queue_replies,
        queue_bytes: config.limits.tcp_queue_bytes,
        write_timeout: Duration::from_secs(config.limits.tcp_write_timeout_secs),
    });

    for socket in listeners.udp {
        tokio::spawn(serve_udp(
            socket,
            Arc::clone(&pipeline),
            Arc::clone(&allowed),
        ));
    }

    let connections = Arc::new(Connections::new(settings.max_connections));
    for listener in listeners.tcp {
        tokio::spawn(serve_tcp(
            listener,
            Arc::clone(&pipeline),
            Arc::clone(&allowed),
            Arc::clone(&settings),
            Arc::clone(&connections),
        ));
    }
}

async fn serve_udp(socket: UdpSocket, pipeline: Arc<Pipeline>, allowed: Arc<[Cidr]>) {
    let socket = Arc::new(socket);
    let mut buffer = vec![0u8; UDP_RECEIVE_BUFFER];
    let mut out = Vec::with_capacity(512);

    loop {
        let Ok((length, peer)) = socket.recv_from(&mut buffer).await else {
            tokio::time::sleep(ACCEPT_ERROR_PAUSE).await;

            continue;
        };

        if !is_allowed(&allowed, peer.ip()) {
            continue;
        }

        let request = &buffer[..length];
        match pipeline.answer_quickly(request, Protocol::Udp, peer.ip(), &mut out) {
            Quick::Replied => {
                send_now(&socket, &out, peer);
            }

            Quick::Dropped => {}

            Quick::NeedsUpstream => {
                tokio::spawn(answer_udp(
                    Arc::clone(&pipeline),
                    Arc::clone(&socket),
                    request.to_vec(),
                    peer,
                ));
            }
        }
    }
}

/// UDP replies are never queued (D21): a socket that cannot take the datagram
/// right now loses it, as the network may. Waiting would hold the reply, and
/// the task holding it, outside every limit.
fn send_now(socket: &UdpSocket, reply: &[u8], peer: SocketAddr) -> bool {
    socket.try_send_to(reply, peer).is_ok()
}

async fn answer_udp(
    pipeline: Arc<Pipeline>,
    socket: Arc<UdpSocket>,
    request: Vec<u8>,
    peer: SocketAddr,
) {
    let mut out = Vec::new();

    if pipeline
        .answer(request, Protocol::Udp, peer.ip(), &mut out)
        .await
    {
        send_now(&socket, &out, peer);
    }
}

/// The open TCP connections. One client gets at most half of them, so that a device which
/// keeps connections open leaves some to the others.
struct Connections {
    /// The client of each open connection.
    open: Mutex<Vec<IpAddr>>,
    max: usize,
    max_per_client: usize,
}

/// A held connection; dropping it gives the slot back.
struct ConnectionSlot {
    connections: Arc<Connections>,
    client: IpAddr,
}

impl Connections {
    fn new(max: usize) -> Connections {
        Connections {
            open: Mutex::new(Vec::new()),
            max,
            max_per_client: (max / 2).max(1),
        }
    }

    /// A slot for `client`, or `None` when all are taken or the client holds its share.
    fn admit(self: &Arc<Connections>, client: IpAddr) -> Option<ConnectionSlot> {
        let mut open = self.open.lock().unwrap();
        let held = open.iter().filter(|holder| **holder == client).count();
        if open.len() >= self.max || held >= self.max_per_client {
            return None;
        }

        open.push(client);

        Some(ConnectionSlot {
            connections: Arc::clone(self),
            client,
        })
    }
}

impl Drop for ConnectionSlot {
    fn drop(&mut self) {
        let mut open = self.connections.open.lock().unwrap();
        if let Some(position) = open.iter().position(|holder| *holder == self.client) {
            open.swap_remove(position);
        }
    }
}

async fn serve_tcp(
    listener: TcpListener,
    pipeline: Arc<Pipeline>,
    allowed: Arc<[Cidr]>,
    settings: Arc<TcpSettings>,
    connections: Arc<Connections>,
) {
    loop {
        let Ok((stream, peer)) = listener.accept().await else {
            tokio::time::sleep(ACCEPT_ERROR_PAUSE).await;

            continue;
        };

        // Dropping the stream closes it before a byte is read.
        if !is_allowed(&allowed, peer.ip()) {
            continue;
        }

        let Some(slot) = connections.admit(peer.ip()) else {
            continue;
        };

        // A reply is one small write, so there is nothing to gain from holding it back for
        // more. Without the option the connection works all the same.
        let _ = stream.set_nodelay(true);

        tokio::spawn(serve_connection(
            stream,
            peer.ip(),
            Arc::clone(&pipeline),
            Arc::clone(&settings),
            slot,
        ));
    }
}

/// A reply waiting for the writer. It is decided only when the writer gets to it (D20), so
/// a policy change or the end of a pause while it waits behind a slow client counts. It holds
/// its share of the connection's byte budget and its pipelining slot until it has been written.
struct QueuedReply {
    prepared: Prepared,
    _charge: Option<Charge>,
    _slot: OwnedSemaphorePermit,
}

async fn serve_connection(
    stream: TcpStream,
    client: IpAddr,
    pipeline: Arc<Pipeline>,
    settings: Arc<TcpSettings>,
    connection_slot: ConnectionSlot,
) {
    let (read_half, write_half) = stream.into_split();
    let mut reader = BufReader::with_capacity(settings.read_buffer, read_half);
    let slots = Arc::new(Semaphore::new(settings.queue_replies));
    let queue_budget = Budget::new(settings.queue_bytes);
    let (queue, replies) = mpsc::unbounded_channel();
    let write_timeout = settings.write_timeout;
    let writing = Arc::clone(&pipeline);
    let mut writer = tokio::spawn(async move {
        write_replies(write_half, replies, write_timeout, &writing).await;
        drop(connection_slot);
    });

    loop {
        // At most `queue_replies` queries are in progress or queued, so a
        // client that does not read its replies stops being read from.
        let Ok(slot) = Arc::clone(&slots).acquire_owned().await else {
            break;
        };

        let message = tokio::select! {
            _ = &mut writer => {
                break;
            }

            message = timeout(settings.idle, read_message(&mut reader, settings.read_buffer)) => {
                message
            }
        };
        let Ok(Ok(Some(request))) = message else {
            break;
        };

        tokio::spawn(answer_tcp(
            Arc::clone(&pipeline),
            request,
            client,
            slot,
            queue.clone(),
            Arc::clone(&queue_budget),
        ));
    }
}

/// Reads one length-prefixed message. `None` means the client closed the
/// connection or sent an empty message. The buffer grows with the bytes that
/// arrive, so announcing 64 KiB costs nothing until it is sent.
async fn read_message<R>(reader: &mut R, initial_capacity: usize) -> io::Result<Option<Vec<u8>>>
where
    R: AsyncRead + Unpin,
{
    let mut length = [0u8; 2];
    if reader.read_exact(&mut length).await.is_err() {
        return Ok(None);
    }

    let length = usize::from(u16::from_be_bytes(length));
    let mut message = Vec::with_capacity(length.min(initial_capacity));
    reader.take(length as u64).read_to_end(&mut message).await?;

    if length == 0 || message.len() < length {
        return Ok(None);
    }

    Ok(Some(message))
}

async fn answer_tcp(
    pipeline: Arc<Pipeline>,
    request: Vec<u8>,
    client: IpAddr,
    slot: OwnedSemaphorePermit,
    queue: mpsc::UnboundedSender<QueuedReply>,
    queue_budget: Arc<Budget>,
) {
    let Some(prepared) = pipeline.prepare(request, Protocol::Tcp, client).await else {
        return;
    };

    // A reply the connection's queue cannot hold is replaced by a SERVFAIL of a few dozen
    // bytes, which is not charged.
    let (prepared, charge) = match queue_budget.try_charge(prepared.held_bytes()) {
        Some(charge) => (prepared, Some(charge)),

        None => match pipeline.failure_of(&prepared) {
            Some(failure) => (failure, None),

            None => return,
        },
    };

    let _ = queue.send(QueuedReply {
        prepared,
        _charge: charge,
        _slot: slot,
    });
}

/// The message with its 2-byte length prefix, or `None` when the length does
/// not fit in 16 bits.
fn frame_of(message: &[u8]) -> Option<Vec<u8>> {
    let length = u16::try_from(message.len()).ok()?;
    let mut frame = Vec::with_capacity(message.len() + 2);
    frame.extend_from_slice(&length.to_be_bytes());
    frame.extend_from_slice(message);

    Some(frame)
}

/// The frame to write for `prepared`, decided now, with its charge on the pending-bytes
/// budget. A reply that cannot be framed or does not fit is replaced by a SERVFAIL, which is
/// not charged. The query is counted with the reply that is chosen.
async fn frame_for(
    pipeline: &Arc<Pipeline>,
    prepared: &Prepared,
) -> Option<(Vec<u8>, Option<Charge>)> {
    let mut out = Vec::new();

    if let Some(finished) = pipeline.finish(prepared, &mut out).await
        && let Some(frame) = frame_of(&out)
        && let Some(charge) = pipeline.budget().try_charge(frame.len())
    {
        pipeline.count(prepared, finished);

        return Some((frame, Some(charge)));
    }

    let failure = pipeline.failure_of(prepared)?;
    let _ = pipeline.finish(&failure, &mut out).await;

    Some((frame_of(&out)?, None))
}

/// Writes queued replies in order, deciding each one when its turn comes. A write that takes
/// longer than `write_timeout`, or fails, ends the connection: the receiver is dropped and
/// with it everything still queued.
async fn write_replies<W>(
    mut writer: W,
    mut replies: mpsc::UnboundedReceiver<QueuedReply>,
    write_timeout: Duration,
    pipeline: &Arc<Pipeline>,
) where
    W: AsyncWrite + Unpin,
{
    while let Some(reply) = replies.recv().await {
        let Some((frame, _charge)) = frame_for(pipeline, &reply.prepared).await else {
            continue;
        };
        let written = timeout(write_timeout, writer.write_all(&frame)).await;

        if !matches!(written, Ok(Ok(()))) {
            return;
        }
    }
}

#[cfg(test)]
mod tests {
    use hickory_proto::op::ResponseCode;
    use tokio::io::duplex;

    use super::*;
    use crate::dns::test_util::parse;
    use crate::filter::engine::{CompiledList, Engine};
    use crate::filter::parse::ListFormat;
    use crate::policy::Policy;
    use crate::upstream::test_dns::{FakeDns, fake_dns, query_for};

    const CLIENT: IpAddr = IpAddr::V4(std::net::Ipv4Addr::new(192, 168, 1, 10));

    fn ipv6_available() -> bool {
        std::net::UdpSocket::bind("[::1]:0").is_ok()
    }

    fn free_port() -> u16 {
        std::net::UdpSocket::bind("127.0.0.1:0")
            .unwrap()
            .local_addr()
            .unwrap()
            .port()
    }

    fn server_config(bind: &[&str], port: u16) -> ServerConfig {
        ServerConfig {
            bind: bind
                .iter()
                .map(|address| address.parse().unwrap())
                .collect(),
            port,
            ..ServerConfig::default()
        }
    }

    #[test]
    fn one_client_gets_at_most_half_of_the_connections_and_at_least_one() {
        let client = |number: u8| IpAddr::from([192, 168, 1, number]);
        let connections = Arc::new(Connections::new(4));

        let first = connections.admit(client(1)).unwrap();
        let _second = connections.admit(client(1)).unwrap();
        assert!(connections.admit(client(1)).is_none());

        let _third = connections.admit(client(2)).unwrap();
        let _fourth = connections.admit(client(3)).unwrap();
        assert!(connections.admit(client(4)).is_none(), "all taken");

        drop(first);
        assert!(connections.admit(client(1)).is_some());

        let single = Arc::new(Connections::new(1));
        let held = single.admit(client(1));
        assert!(held.is_some());
        assert!(single.admit(client(2)).is_none());
    }

    #[tokio::test]
    async fn wildcard_ipv4_and_ipv6_share_one_port() {
        if !ipv6_available() {
            return;
        }

        // A port that was free a moment ago can be taken by a test running beside this one
        // (UDP or TCP): draw again.
        let mut attempts = Vec::new();
        let listeners = loop {
            let result = Listeners::bind(&server_config(&["0.0.0.0", "::"], free_port()));
            match result {
                Ok(listeners) => break listeners,

                Err(error) if attempts.len() < 20 => {
                    attempts.push(error);
                }

                Err(error) => panic!("{error}; earlier: {attempts:?}"),
            }
        };

        assert_eq!(listeners.udp_addresses().len(), 2);
        assert_eq!(listeners.tcp_addresses().len(), 2);
    }

    #[tokio::test]
    async fn an_address_in_use_is_an_error_that_names_it() {
        let taken = std::net::UdpSocket::bind("127.0.0.1:0").unwrap();
        let port = taken.local_addr().unwrap().port();

        let error = Listeners::bind(&server_config(&["127.0.0.1"], port))
            .err()
            .unwrap();

        assert!(error.contains(&format!("127.0.0.1:{port}")), "{error}");
    }

    #[tokio::test]
    async fn an_unusable_ipv6_address_is_skipped_when_another_one_works() {
        let unassigned = "2001:db8:ffff::1";

        let listeners = Listeners::bind(&server_config(&["127.0.0.1", unassigned], 0)).unwrap();

        assert_eq!(listeners.udp_addresses().len(), 1);
    }

    #[tokio::test]
    async fn having_no_usable_address_is_an_error() {
        let error = Listeners::bind(&server_config(&["2001:db8:ffff::1"], 0))
            .err()
            .unwrap();

        assert!(error.contains("no address"), "{error}");
    }

    #[tokio::test]
    async fn a_reply_the_socket_is_not_ready_for_is_dropped_not_waited_for() {
        let std_socket = std::net::UdpSocket::bind("127.0.0.1:0").unwrap();
        std_socket.set_nonblocking(true).unwrap();
        let receiver_that_never_reads = std::net::UdpSocket::bind("127.0.0.1:0").unwrap();
        let peer = receiver_that_never_reads.local_addr().unwrap();
        // A full send buffer cannot be forced on every kernel (a GitHub runner's loopback
        // never pushes back), but a socket the reactor has not yet seen as writable takes
        // the same would-block path. Nothing awaits before the first send.
        let socket = UdpSocket::from_std(std_socket).unwrap();

        assert!(
            !send_now(&socket, &[0u8; 1000], peer),
            "a socket that is not ready drops"
        );

        socket.writable().await.unwrap();

        assert!(
            send_now(&socket, &[0u8; 1000], peer),
            "a ready socket sends"
        );
        assert!(
            !send_now(&socket, &vec![0u8; 70_000], peer),
            "a datagram the socket refuses is dropped"
        );
    }

    #[test]
    fn a_message_is_framed_only_when_its_length_fits_in_16_bits() {
        let largest = vec![7u8; 65_535];

        let frame = frame_of(&largest).unwrap();

        assert_eq!(frame.len(), 65_537);
        assert_eq!(frame[..2], [0xFF, 0xFF]);
        assert_eq!(frame_of(&[1, 2, 3]).unwrap(), [0, 3, 1, 2, 3]);
        assert!(frame_of(&vec![7u8; 65_536]).is_none());
    }

    fn queued(prepared: Prepared) -> QueuedReply {
        let slot = Arc::new(Semaphore::new(1)).try_acquire_owned().unwrap();

        QueuedReply {
            prepared,
            _charge: None,
            _slot: slot,
        }
    }

    fn fixed(reply: Vec<u8>) -> QueuedReply {
        queued(Prepared::fixed(reply))
    }

    /// A pipeline whose upstream answers every A question with 1.2.3.4.
    async fn pipeline_over(policy: &Arc<Policy>) -> (Arc<Pipeline>, FakeDns) {
        let upstream = fake_dns(vec!["1.2.3.4".parse().unwrap()], Vec::new()).await;
        let mut config = Config::default();
        config.upstream.servers = vec![format!("udp://{}", upstream.address)];

        (
            Pipeline::new(&config, Arc::clone(policy)).unwrap(),
            upstream,
        )
    }

    fn blocking(rules: &str) -> Arc<Engine> {
        let (list, _) = CompiledList::from_text(ListFormat::Adblock, rules);

        Arc::new(Engine::new(vec![Arc::new(list)], Vec::new()))
    }

    /// Writes `replies` to a peer that starts reading only when this is awaited, so the
    /// writer is stuck on the first frame until then, and returns the messages it got.
    async fn written_to_a_slow_peer(
        pipeline: &Arc<Pipeline>,
        replies: mpsc::UnboundedReceiver<QueuedReply>,
    ) -> Vec<Vec<u8>> {
        let (writer, mut peer) = duplex(8);
        let mut received = Vec::new();
        let (_, read) = tokio::join!(
            write_replies(writer, replies, Duration::from_secs(5), pipeline),
            peer.read_to_end(&mut received)
        );
        read.unwrap();

        let mut messages = Vec::new();
        let mut rest = &received[..];
        while !rest.is_empty() {
            let length = usize::from(u16::from_be_bytes([rest[0], rest[1]]));
            messages.push(rest[2..2 + length].to_vec());
            rest = &rest[2 + length..];
        }

        messages
    }

    fn first_address(message: &[u8]) -> String {
        parse(message).answers[0].data.to_string()
    }

    #[tokio::test]
    async fn replies_are_written_in_order() {
        let policy = Arc::new(Policy::new());
        let (pipeline, _upstream) = pipeline_over(&policy).await;
        let (queue, replies) = mpsc::unbounded_channel();
        queue.send(fixed(vec![1, 2, 3])).unwrap();
        queue.send(fixed(vec![4, 5])).unwrap();
        drop(queue);

        let messages = written_to_a_slow_peer(&pipeline, replies).await;

        assert_eq!(messages, [vec![1, 2, 3], vec![4, 5]]);
    }

    #[tokio::test]
    async fn a_client_that_stops_reading_hits_the_write_deadline_and_frees_the_queue() {
        let policy = Arc::new(Policy::new());
        let (pipeline, _upstream) = pipeline_over(&policy).await;
        let (writer, _peer_that_never_reads) = duplex(8);
        let (queue, replies) = mpsc::unbounded_channel();
        queue.send(fixed(vec![0; 1000])).unwrap();
        queue.send(fixed(vec![0; 1000])).unwrap();
        let started = std::time::Instant::now();

        write_replies(writer, replies, Duration::from_millis(100), &pipeline).await;

        assert!(started.elapsed() < Duration::from_secs(2));
        assert!(queue.send(fixed(vec![1])).is_err(), "receiver was dropped");
    }

    #[tokio::test]
    async fn a_queued_upstream_reply_is_filtered_when_it_is_written_not_when_it_arrived() {
        let policy = Arc::new(Policy::new());
        let (pipeline, _upstream) = pipeline_over(&policy).await;
        let (queue, replies) = mpsc::unbounded_channel();
        queue.send(fixed(vec![0; 1000])).unwrap();
        for name in ["ads.example.", "fine.example."] {
            let prepared = pipeline
                .prepare(query_for(name), Protocol::Tcp, CLIENT)
                .await;
            queue.send(queued(prepared.unwrap())).unwrap();
        }

        // The upstream replies have arrived and passed; now the policy changes while the
        // writer is stuck behind the first frame.
        policy.swap_engine(blocking("||ads.example^\n"));
        drop(queue);
        let messages = written_to_a_slow_peer(&pipeline, replies).await;

        assert_eq!(first_address(&messages[1]), "0.0.0.0");
        assert_eq!(first_address(&messages[2]), "1.2.3.4");
    }

    #[tokio::test]
    async fn a_queued_cache_hit_is_filtered_when_it_is_written() {
        let policy = Arc::new(Policy::new());
        let (pipeline, _upstream) = pipeline_over(&policy).await;
        let mut out = Vec::new();
        assert!(
            pipeline
                .answer(query_for("ads.example."), Protocol::Tcp, CLIENT, &mut out)
                .await
        );
        assert_eq!(first_address(&out), "1.2.3.4");
        let (queue, replies) = mpsc::unbounded_channel();
        queue.send(fixed(vec![0; 1000])).unwrap();
        let prepared = pipeline
            .prepare(query_for("ads.example."), Protocol::Tcp, CLIENT)
            .await;
        queue.send(queued(prepared.unwrap())).unwrap();

        policy.swap_engine(blocking("||ads.example^\n"));
        drop(queue);
        let messages = written_to_a_slow_peer(&pipeline, replies).await;

        assert_eq!(first_address(&messages[1]), "0.0.0.0");
    }

    /// A clock that only moves when `advance` says so.
    #[derive(Clone)]
    struct ManualClock(Arc<std::sync::Mutex<std::time::Instant>>);

    impl ManualClock {
        fn new() -> ManualClock {
            ManualClock(Arc::new(std::sync::Mutex::new(std::time::Instant::now())))
        }

        fn policy(&self, engine: Arc<Engine>) -> Arc<Policy> {
            let clock = self.clone();

            Arc::new(Policy::with_clock(
                engine,
                Arc::new(move || *clock.0.lock().unwrap()),
            ))
        }

        fn advance(&self, by: Duration) {
            *self.0.lock().unwrap() += by;
        }
    }

    #[tokio::test]
    async fn a_queued_reply_is_filtered_again_when_a_pause_ends_while_it_waits() {
        let clock = ManualClock::new();
        let policy = clock.policy(blocking("||ads.example^\n"));
        let (pipeline, _upstream) = pipeline_over(&policy).await;
        policy.pause(Duration::from_secs(300), policy.now());
        let (queue, replies) = mpsc::unbounded_channel();
        queue.send(fixed(vec![0; 1000])).unwrap();
        let prepared = pipeline
            .prepare(query_for("ads.example."), Protocol::Tcp, CLIENT)
            .await;
        queue.send(queued(prepared.unwrap())).unwrap();
        drop(queue);
        assert!(
            policy.view(policy.now()).paused,
            "the reply must have arrived during the pause"
        );

        clock.advance(Duration::from_secs(300));
        assert!(!policy.view(policy.now()).paused);
        let messages = written_to_a_slow_peer(&pipeline, replies).await;

        assert_eq!(first_address(&messages[1]), "0.0.0.0");
    }

    fn asked(upstream: &FakeDns) -> usize {
        upstream.queries.load(std::sync::atomic::Ordering::SeqCst)
    }

    #[tokio::test]
    async fn a_queued_cache_hit_is_answered_after_its_entry_is_evicted() {
        let policy = Arc::new(Policy::new());
        let upstream = fake_dns(vec!["1.2.3.4".parse().unwrap()], Vec::new()).await;
        let mut config = Config::default();
        config.upstream.servers = vec![format!("udp://{}", upstream.address)];
        config.cache.max_entries = 1;
        let pipeline = Pipeline::new(&config, Arc::clone(&policy)).unwrap();
        let mut out = Vec::new();
        pipeline
            .answer(query_for("kept.example."), Protocol::Tcp, CLIENT, &mut out)
            .await;
        let (queue, replies) = mpsc::unbounded_channel();
        queue.send(fixed(vec![0; 1000])).unwrap();
        let prepared = pipeline
            .prepare(query_for("kept.example."), Protocol::Tcp, CLIENT)
            .await;
        queue.send(queued(prepared.unwrap())).unwrap();

        // Another question takes the only cache slot while the writer is stuck.
        pipeline
            .answer(query_for("other.example."), Protocol::Tcp, CLIENT, &mut out)
            .await;
        drop(queue);
        let messages = written_to_a_slow_peer(&pipeline, replies).await;

        assert_eq!(first_address(&messages[1]), "1.2.3.4");
        assert_eq!(asked(&upstream), 2, "the held answer needs no new query");
    }

    #[tokio::test]
    async fn a_queued_reply_blocked_at_preparation_is_resolved_when_the_block_ends() {
        let policy = Arc::new(Policy::with_engine(blocking("||ads.example^\n")));
        let (pipeline, upstream) = pipeline_over(&policy).await;
        let (queue, replies) = mpsc::unbounded_channel();
        queue.send(fixed(vec![0; 1000])).unwrap();
        let prepared = pipeline
            .prepare(query_for("ads.example."), Protocol::Tcp, CLIENT)
            .await;
        queue.send(queued(prepared.unwrap())).unwrap();
        assert_eq!(asked(&upstream), 0, "a blocked question is not asked");

        policy.swap_engine(blocking("||other.example^\n"));
        drop(queue);
        let messages = written_to_a_slow_peer(&pipeline, replies).await;

        assert_eq!(first_address(&messages[1]), "1.2.3.4");
        assert_eq!(asked(&upstream), 1);
    }

    #[tokio::test]
    async fn a_resumed_reply_is_checked_against_the_policy_of_the_moment() {
        let policy = Arc::new(Policy::with_engine(blocking("||ads.example^\n")));
        let (pipeline, _upstream) = pipeline_over(&policy).await;
        let (queue, replies) = mpsc::unbounded_channel();
        queue.send(fixed(vec![0; 1000])).unwrap();
        let prepared = pipeline
            .prepare(query_for("ads.example."), Protocol::Tcp, CLIENT)
            .await;
        queue.send(queued(prepared.unwrap())).unwrap();

        policy.swap_engine(blocking("||1.2.3.4^\n"));
        drop(queue);
        let messages = written_to_a_slow_peer(&pipeline, replies).await;

        assert_eq!(first_address(&messages[1]), "0.0.0.0");
    }

    #[tokio::test]
    async fn a_resumed_query_that_gets_no_answer_ends_in_servfail_within_the_upstream_timeout() {
        let policy = Arc::new(Policy::with_engine(blocking("||ads.example^\n")));
        let silent = std::net::UdpSocket::bind("127.0.0.1:0").unwrap();
        let mut config = Config::default();
        config.upstream.servers = vec![format!("udp://{}", silent.local_addr().unwrap())];
        config.upstream.timeout_ms = 200;
        let pipeline = Pipeline::new(&config, Arc::clone(&policy)).unwrap();
        let (queue, replies) = mpsc::unbounded_channel();
        let prepared = pipeline
            .prepare(query_for("ads.example."), Protocol::Tcp, CLIENT)
            .await;
        queue.send(queued(prepared.unwrap())).unwrap();
        policy.swap_engine(blocking("||other.example^\n"));
        drop(queue);
        let started = std::time::Instant::now();

        let messages = written_to_a_slow_peer(&pipeline, replies).await;

        assert_eq!(
            parse(&messages[0]).metadata.response_code,
            ResponseCode::ServFail
        );
        assert!(started.elapsed() < Duration::from_secs(3));
    }

    fn counters_of(pipeline: &Pipeline) -> crate::stats::Counters {
        pipeline.stats().snapshot().counters
    }

    #[tokio::test]
    async fn a_reply_the_connection_queue_cannot_hold_is_counted_once_as_an_error() {
        let policy = Arc::new(Policy::new());
        let (pipeline, _upstream) = pipeline_over(&policy).await;
        let (queue, replies) = mpsc::unbounded_channel();
        let slot = Arc::new(Semaphore::new(1)).try_acquire_owned().unwrap();

        answer_tcp(
            Arc::clone(&pipeline),
            query_for("full.example."),
            CLIENT,
            slot,
            queue,
            Budget::new(1),
        )
        .await;
        let messages = written_to_a_slow_peer(&pipeline, replies).await;

        assert_eq!(
            parse(&messages[0]).metadata.response_code,
            ResponseCode::ServFail
        );
        let counters = counters_of(&pipeline);
        assert_eq!((counters.total, counters.errors), (1, 1));
        assert_eq!(counters.upstream, 0);
    }

    #[tokio::test]
    async fn a_reply_whose_frame_does_not_fit_the_budget_is_counted_as_the_servfail_it_became() {
        let policy = Arc::new(Policy::new());
        let (pipeline, _upstream) = pipeline_over(&policy).await;
        let prepared = pipeline
            .prepare(query_for("tight.example."), Protocol::Tcp, CLIENT)
            .await
            .unwrap();
        let capacity = Config::default().limits.pending_bytes;
        let _all_but_one_byte = pipeline
            .budget()
            .try_charge(capacity - pipeline.budget().used() - 1)
            .unwrap();

        let (frame, charge) = frame_for(&pipeline, &prepared).await.unwrap();

        assert!(charge.is_none(), "a SERVFAIL is not charged");
        assert_eq!(
            parse(&frame[2..]).metadata.response_code,
            ResponseCode::ServFail
        );
        let counters = counters_of(&pipeline);
        assert_eq!((counters.total, counters.errors), (1, 1));
        assert_eq!(counters.upstream, 0);
    }

    #[tokio::test]
    async fn messages_are_read_with_their_length_prefix() {
        let mut bytes = Vec::new();
        bytes.extend_from_slice(&3u16.to_be_bytes());
        bytes.extend_from_slice(&[7, 8, 9]);
        bytes.extend_from_slice(&2u16.to_be_bytes());
        bytes.extend_from_slice(&[1, 2]);
        let mut reader = &bytes[..];

        let first = read_message(&mut reader, 2048).await.unwrap();
        let second = read_message(&mut reader, 2048).await.unwrap();
        let end = read_message(&mut reader, 2048).await.unwrap();

        assert_eq!(first, Some(vec![7, 8, 9]));
        assert_eq!(second, Some(vec![1, 2]));
        assert_eq!(end, None);
    }

    #[tokio::test]
    async fn empty_and_cut_off_messages_end_the_connection() {
        let empty = 0u16.to_be_bytes();
        let mut cut_off = 10u16.to_be_bytes().to_vec();
        cut_off.extend_from_slice(&[1, 2, 3]);

        assert_eq!(read_message(&mut &empty[..], 2048).await.unwrap(), None);
        assert_eq!(read_message(&mut &cut_off[..], 2048).await.unwrap(), None);
    }
}
