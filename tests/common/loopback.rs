//! TCP clients with source addresses of their own. All of 127.0.0.0/8 is this machine, and
//! picoguard limits the connections of one address.

use std::net::{Ipv4Addr, SocketAddr};

use tokio::net::{TcpSocket, TcpStream};

/// A connection to `server` from 127.0.0.`host`.
pub async fn connect_from(host: u8, server: SocketAddr) -> TcpStream {
    let socket = TcpSocket::new_v4().unwrap();
    let source = Ipv4Addr::new(127, 0, 0, host);
    socket.bind(SocketAddr::from((source, 0))).unwrap();

    socket.connect(server).await.unwrap()
}
