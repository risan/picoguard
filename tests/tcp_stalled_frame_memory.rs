//! Memory held by TCP clients that announce a large frame and then stall. This file has its
//! own test binary so that the counting allocator sees only this one test.

use std::io::ErrorKind;
use std::net::{IpAddr, Ipv4Addr};
use std::sync::Arc;
use std::time::Duration;

use picoguard::config::Config;
use picoguard::pipeline::Pipeline;
use picoguard::policy::Policy;
use picoguard::server::{self, Listeners};
use tokio::io::AsyncWriteExt;
use tokio::net::UdpSocket;

const SETTLE: Duration = Duration::from_millis(500);

#[path = "common/counting.rs"]
mod counting;

use counting::live;

#[path = "common/loopback.rs"]
mod loopback;

use loopback::connect_from;

#[global_allocator]
static ALLOCATOR: counting::Counting = counting::Counting;

#[tokio::test]
async fn tcp_clients_announcing_a_big_frame_and_stalling_hold_only_the_read_buffer() {
    let silent_upstream = UdpSocket::bind("127.0.0.1:0").await.unwrap();
    let mut config = Config::default();
    config.server.bind = vec![IpAddr::V4(Ipv4Addr::LOCALHOST)];
    config.server.port = 0;
    config.upstream.servers = vec![format!("udp://{}", silent_upstream.local_addr().unwrap())];
    let connections = config.limits.tcp_max_connections;
    let pipeline = Pipeline::new(&config, Arc::new(Policy::new())).unwrap();
    let listeners = Listeners::bind(&config.server).unwrap();
    let tcp = listeners.tcp_addresses()[0];
    server::spawn(listeners, pipeline, &config);
    tokio::task::yield_now().await;
    let before = live();

    let mut clients = Vec::new();
    for number in 0..connections {
        // One address may hold only half of the connections.
        let mut stream = connect_from(1 + (number % 2) as u8, tcp).await;
        stream.write_all(&u16::MAX.to_be_bytes()).await.unwrap();
        stream.write_all(&[0; 16]).await.unwrap();
        clients.push(stream);
    }

    tokio::time::sleep(SETTLE).await;

    let mut byte = [0u8; 1];
    let open = clients
        .iter()
        .filter(|client| {
            client
                .try_read(&mut byte)
                .is_err_and(|error| error.kind() == ErrorKind::WouldBlock)
        })
        .count();
    assert_eq!(open, connections, "connections that were admitted");

    let held = live().saturating_sub(before);
    let announced = connections * usize::from(u16::MAX);
    // A buffer sized by the announced length would hold all of `announced`; the read buffer
    // and the connection's own state come to about a fifth of that.
    assert!(
        held < announced / 2,
        "{held} bytes held by {connections} stalled frames of {announced} announced bytes"
    );
    drop(clients);
}
