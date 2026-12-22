//! A UDP socket on a wildcard address, which looks up and sets the address of every datagram,
//! allocates no more per query than a socket on one address. This file has its own test binary
//! so that the counting allocator sees only this one test.

// The allocator wrappers only forward to `System`, so each unsafe call upholds the
// `GlobalAlloc` contract exactly as the caller did.
#![allow(unsafe_code, clippy::undocumented_unsafe_blocks)]

use std::alloc::{GlobalAlloc, Layout, System};
use std::cell::Cell;
use std::net::{IpAddr, Ipv4Addr, SocketAddr, UdpSocket};
use std::sync::Arc;
use std::time::Duration;

use hickory_proto::op::{Message, Query};
use hickory_proto::rr::{Name, RecordType};
use picoguard::config::Config;
use picoguard::pipeline::Pipeline;
use picoguard::policy::Policy;
use picoguard::server::{self, Listeners};

struct CountingAllocator;

thread_local! {
    // Per thread: the server runs on the test's thread, its client on another one.
    static ALLOCATIONS: Cell<usize> = const { Cell::new(0) };
}

fn count() {
    ALLOCATIONS.with(|allocations| allocations.set(allocations.get() + 1));
}

unsafe impl GlobalAlloc for CountingAllocator {
    unsafe fn alloc(&self, layout: Layout) -> *mut u8 {
        count();

        unsafe { System.alloc(layout) }
    }

    unsafe fn dealloc(&self, pointer: *mut u8, layout: Layout) {
        unsafe { System.dealloc(pointer, layout) };
    }

    unsafe fn realloc(&self, pointer: *mut u8, layout: Layout, new_size: usize) -> *mut u8 {
        count();

        unsafe { System.realloc(pointer, layout, new_size) }
    }
}

#[global_allocator]
static ALLOCATOR: CountingAllocator = CountingAllocator;

const QUERIES: usize = 500;

/// Asks `server` `queries` times from another thread, one after the other.
async fn ask(server: SocketAddr, queries: usize) {
    let client = std::thread::spawn(move || {
        let mut message = Message::query();
        // Answered with REFUSED at once, without an upstream.
        let name = Name::from_ascii("version.bind.").unwrap();
        message.add_query(Query::query(name, RecordType::TXT));
        let query = message.to_vec().unwrap();
        let client = UdpSocket::bind("127.0.0.1:0").unwrap();
        client
            .set_read_timeout(Some(Duration::from_secs(5)))
            .unwrap();
        client.connect(server).unwrap();
        let mut reply = [0u8; 512];

        for _ in 0..queries {
            client.send(&query).unwrap();
            client.recv(&mut reply).unwrap();
        }
    });

    while !client.is_finished() {
        tokio::time::sleep(Duration::from_millis(5)).await;
    }

    client.join().unwrap();
}

async fn allocations_with(bind: Ipv4Addr) -> usize {
    let mut config = Config::default();
    config.server.bind = vec![IpAddr::V4(bind)];
    config.server.port = 0;
    config.stats.query_log_entries = 10;
    let pipeline = Pipeline::new(&config, Arc::new(Policy::new())).unwrap();
    let listeners = Listeners::bind(&config.server).unwrap();
    let port = listeners.udp_addresses()[0].port();
    let server = SocketAddr::from((Ipv4Addr::LOCALHOST, port));
    server::spawn(listeners, pipeline, &config);
    ask(server, 50).await;

    let before = ALLOCATIONS.with(Cell::get);
    ask(server, QUERIES).await;

    ALLOCATIONS.with(Cell::get) - before
}

#[tokio::test]
async fn a_wildcard_socket_allocates_nothing_more_per_query() {
    let one_address = allocations_with(Ipv4Addr::LOCALHOST).await;
    let wildcard = allocations_with(Ipv4Addr::UNSPECIFIED).await;

    assert!(
        wildcard < one_address + QUERIES / 2,
        "{wildcard} allocations against {one_address} for {QUERIES} queries"
    );
}
