use std::cell::RefCell;
use std::io;
use std::net::SocketAddr;
use std::time::Duration;

use socket2::{Domain, Protocol, Socket, Type};
use tokio::net::UdpSocket;
use tokio::time::{Instant, timeout_at};

use super::{UpstreamError, is_answer_to, random_u64};

thread_local! {
    // Every query on the runtime thread receives into this one buffer, so no reply maps and
    // unmaps a fresh 64 KiB block. Only the pages a datagram actually fills become resident.
    static RECEIVE_BUFFER: RefCell<Vec<u8>> = const { RefCell::new(Vec::new()) };
}

/// How long an answer may take before the query is sent again, then once more: either datagram
/// may have been lost.
const FIRST_RESEND_AFTER: Duration = Duration::from_millis(500);
const SECOND_RESEND_AFTER: Duration = Duration::from_millis(1500);

/// Sends `request` from a fresh socket (so every query has its own source port) and returns
/// the first datagram that answers it, whichever of the up to three sends of the same bytes it
/// answers. Datagrams with a wrong ID or question are ignored until the deadline. An answer
/// longer than `max_reply` is an error.
pub async fn exchange(
    server: SocketAddr,
    request: &mut [u8],
    max_reply: usize,
    deadline: Instant,
) -> Result<Vec<u8>, UpstreamError> {
    let socket = connected_socket(server)?;

    request[0..2].copy_from_slice(&(random_u64() as u16).to_be_bytes());
    let started = Instant::now();

    for wait_until in [
        started + FIRST_RESEND_AFTER,
        started + SECOND_RESEND_AFTER,
        deadline,
    ] {
        socket.send(request).await?;

        let answer = answer_to(&socket, request, max_reply);
        if let Ok(reply) = timeout_at(wait_until.min(deadline), answer).await {
            return reply;
        }

        if wait_until >= deadline {
            break;
        }
    }

    Err(UpstreamError::Timeout)
}

/// Waits for the datagram that answers `request` and skips any other.
async fn answer_to(
    socket: &UdpSocket,
    request: &[u8],
    max_reply: usize,
) -> Result<Vec<u8>, UpstreamError> {
    loop {
        socket.readable().await?;

        if let Some(reply) = receive_answer(socket, request, max_reply)? {
            return Ok(reply);
        }
    }
}

/// A socket connected to `server` without an explicit bind: connecting picks a random
/// ephemeral source port by itself, and one syscall less is spent on every query.
fn connected_socket(server: SocketAddr) -> io::Result<UdpSocket> {
    let domain = Domain::for_address(server);
    let socket = Socket::new(domain, Type::DGRAM, Some(Protocol::UDP))?;
    socket.set_nonblocking(true)?;
    socket.connect(&server.into())?;

    UdpSocket::from_std(socket.into())
}

/// Reads one datagram if there is one. `None` means nothing to read yet, or a datagram that
/// does not answer `request`.
fn receive_answer(
    socket: &UdpSocket,
    request: &[u8],
    max_reply: usize,
) -> Result<Option<Vec<u8>>, UpstreamError> {
    RECEIVE_BUFFER.with_borrow_mut(|buffer| {
        // Room for one byte more than `max_reply`, so a datagram over the cap is seen as
        // such instead of arriving cut to the buffer size.
        buffer.clear();
        buffer.reserve(max_reply + 1);

        match socket.try_recv_buf(buffer) {
            Ok(_) => {}

            Err(error) if error.kind() == io::ErrorKind::WouldBlock => {
                return Ok(None);
            }

            Err(error) => {
                return Err(error.into());
            }
        }

        if !is_answer_to(request, buffer) {
            return Ok(None);
        }

        if buffer.len() > max_reply {
            return Err(UpstreamError::ReplyTooLarge);
        }

        Ok(Some(buffer.clone()))
    })
}

#[cfg(test)]
mod tests {
    use std::sync::{Arc, Mutex};

    use super::*;
    use crate::upstream::test_dns::{ANSWER_MARKER, answer, query_for};

    const LIMIT: usize = 64 * 1024;
    // Loopback drops UDP datagrams that need fragmenting (over 1472 bytes) on
    // some machines, so the socket tests stay below that.
    const DATAGRAM: usize = 1200;

    /// A UDP server that answers every datagram with a reply of `size` bytes.
    async fn server_replying_with(size: usize) -> SocketAddr {
        server_replying_on("127.0.0.1:0", size).await.unwrap()
    }

    async fn server_replying_on(bind: &str, size: usize) -> io::Result<SocketAddr> {
        let socket = UdpSocket::bind(bind).await?;
        let address = socket.local_addr().unwrap();

        tokio::spawn(async move {
            let mut buffer = [0u8; 512];
            while let Ok((length, peer)) = socket.recv_from(&mut buffer).await {
                let mut reply = answer(&buffer[..length], ANSWER_MARKER, false);
                reply.resize(size, 0);
                let _ = socket.send_to(&reply, peer).await;
            }
        });

        Ok(address)
    }

    fn soon() -> Instant {
        Instant::now() + Duration::from_secs(2)
    }

    fn receive_buffer_address_and_capacity() -> (usize, usize) {
        RECEIVE_BUFFER.with_borrow(|buffer| (buffer.as_ptr() as usize, buffer.capacity()))
    }

    /// A UDP server that loses the first `lost` datagrams and answers every other one. The
    /// datagrams it received, with when each came, are in the returned list.
    async fn server_losing(lost: usize) -> (SocketAddr, Received) {
        let socket = UdpSocket::bind("127.0.0.1:0").await.unwrap();
        let address = socket.local_addr().unwrap();
        let received = Received::default();
        let recorder = Arc::clone(&received);

        tokio::spawn(async move {
            let mut buffer = [0u8; 512];
            while let Ok((length, peer)) = socket.recv_from(&mut buffer).await {
                let request = buffer[..length].to_vec();
                let reply = answer(&request, ANSWER_MARKER, false);
                recorder
                    .lock()
                    .unwrap()
                    .push((Instant::now(), peer, request));
                if recorder.lock().unwrap().len() > lost {
                    let _ = socket.send_to(&reply, peer).await;
                }
            }
        });

        (address, received)
    }

    type Received = Arc<Mutex<Vec<(Instant, SocketAddr, Vec<u8>)>>>;

    #[tokio::test]
    async fn a_lost_datagram_is_sent_again_from_the_same_socket_with_the_same_id() {
        let (server, received) = server_losing(1).await;
        let started = Instant::now();

        let reply = exchange(server, &mut query_for("example.com."), LIMIT, soon()).await;

        assert!(reply.is_ok(), "{reply:?}");
        assert!(started.elapsed() >= FIRST_RESEND_AFTER);
        let received = received.lock().unwrap();
        assert_eq!(received.len(), 2);
        assert_eq!(received[0].1, received[1].1, "the source address");
        assert_eq!(received[0].2, received[1].2, "the bytes, the ID included");
    }

    #[tokio::test]
    async fn a_silent_server_gets_three_datagrams_and_the_deadline_holds() {
        let (server, received) = server_losing(usize::MAX).await;
        let started = Instant::now();

        let result = exchange(server, &mut query_for("example.com."), LIMIT, soon()).await;

        assert!(matches!(result, Err(UpstreamError::Timeout)), "{result:?}");
        assert!(started.elapsed() >= Duration::from_millis(1990));
        let received = received.lock().unwrap();
        assert_eq!(received.len(), 3);
        assert!(received[2].0 - started >= SECOND_RESEND_AFTER);
    }

    #[tokio::test]
    async fn an_ipv6_server_is_queried_too() {
        let Ok(server) = server_replying_on("[::1]:0", DATAGRAM).await else {
            return;
        };

        let reply = exchange(server, &mut query_for("example.com."), LIMIT, soon())
            .await
            .unwrap();

        assert_eq!(reply.len(), DATAGRAM);
    }

    #[tokio::test]
    async fn queries_share_one_receive_buffer_that_holds_the_cap_and_one_byte_more() {
        let server = server_replying_with(DATAGRAM).await;

        exchange(server, &mut query_for("example.com."), LIMIT, soon())
            .await
            .unwrap();
        let (address, capacity) = receive_buffer_address_and_capacity();
        exchange(server, &mut query_for("example.org."), LIMIT, soon())
            .await
            .unwrap();

        assert!(capacity > LIMIT);
        assert_eq!(receive_buffer_address_and_capacity(), (address, capacity));
    }

    #[tokio::test]
    async fn a_returned_reply_owns_exactly_its_bytes_and_survives_the_next_query() {
        let server = server_replying_with(DATAGRAM).await;

        let first = exchange(server, &mut query_for("example.com."), LIMIT, soon())
            .await
            .unwrap();
        let copy = first.clone();
        exchange(server, &mut query_for("other.example."), LIMIT, soon())
            .await
            .unwrap();

        assert_eq!(first.capacity(), first.len());
        assert_eq!(first, copy);
    }

    #[tokio::test]
    async fn a_reply_one_byte_over_the_cap_is_rejected_not_cut_short() {
        let server = server_replying_with(DATAGRAM).await;

        let result = exchange(server, &mut query_for("example.com."), DATAGRAM - 1, soon()).await;

        assert!(
            matches!(result, Err(UpstreamError::ReplyTooLarge)),
            "{result:?}"
        );
    }

    #[tokio::test]
    async fn a_reply_exactly_at_the_cap_is_accepted() {
        let server = server_replying_with(DATAGRAM).await;

        let reply = exchange(server, &mut query_for("example.com."), DATAGRAM, soon())
            .await
            .unwrap();

        assert_eq!(reply.len(), DATAGRAM);
    }
}
