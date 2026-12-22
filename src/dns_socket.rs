//! The UDP socket the clients ask. On a machine with several addresses, a socket bound to a
//! wildcard address would answer from the address the kernel prefers, and a client drops a
//! reply that does not come from the address it asked. So such a socket has the kernel report
//! where each query was sent to (`IP_PKTINFO`, `IPV6_PKTINFO`), and replies from there.

use std::io::{self, IoSlice};
use std::mem::MaybeUninit;
use std::net::{IpAddr, Ipv4Addr, Ipv6Addr, SocketAddr};
use std::os::fd::AsRawFd;

use socket2::{MaybeUninitSlice, MsgHdr, MsgHdrMut, SockAddr, SockRef};
use tokio::io::Interest;
use tokio::net::UdpSocket;

/// A control message is a `cmsghdr` (its length as a `size_t`, the level and the type), then
/// the data. Header and data both start at a multiple of the size of a `size_t`.
const WORD: usize = size_of::<usize>();
const CONTROL_HEADER: usize = WORD + 8;
/// `in_pktinfo`: the interface, the local address, and the address in the packet's header.
const IPV4_INFO: usize = 12;
/// `in6_pktinfo`: the address, then the interface.
const IPV6_INFO: usize = 20;
/// Room for the header and the larger of the two, as aligned words.
type Control = [u64; 6];

pub struct DnsSocket {
    socket: UdpSocket,
    /// The wildcard address the socket is bound to, when it reports where a query was sent to.
    wildcard: Option<SocketAddr>,
}

/// Where a query came from, and where its reply leaves from.
#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub struct Peer {
    pub address: SocketAddr,
    /// `None` leaves the choice to the kernel.
    local: Option<LocalAddress>,
}

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
struct LocalAddress {
    ip: IpAddr,
    /// Only set for a link-local IPv6 address, which means nothing without its interface.
    interface: u32,
}

impl From<SocketAddr> for Peer {
    fn from(address: SocketAddr) -> Peer {
        Peer {
            address,
            local: None,
        }
    }
}

impl DnsSocket {
    pub fn new(socket: UdpSocket) -> io::Result<DnsSocket> {
        let bound = socket.local_addr()?;
        let mut wildcard = None;

        if bound.ip().is_unspecified() {
            match report_destinations(&socket, bound.is_ipv6()) {
                Ok(()) => wildcard = Some(bound),

                Err(error) => {
                    log::warn!("replies on {bound} may leave from another address: {error}");
                }
            }
        }

        Ok(DnsSocket { socket, wildcard })
    }

    pub fn local_addr(&self) -> io::Result<SocketAddr> {
        self.socket.local_addr()
    }

    pub async fn receive(&self, buffer: &mut [u8]) -> io::Result<(usize, Peer)> {
        let Some(wildcard) = self.wildcard else {
            let (length, address) = self.socket.recv_from(buffer).await?;

            return Ok((length, address.into()));
        };

        self.socket
            .async_io(Interest::READABLE, || {
                receive_with_destination(&self.socket, wildcard, buffer)
            })
            .await
    }

    /// Sends `reply` if the socket can take it right now.
    pub fn try_send(&self, reply: &[u8], peer: Peer) -> bool {
        if let Some(local) = peer.local {
            let sent = self.socket.try_io(Interest::WRITABLE, || {
                send_from(&self.socket, reply, peer.address, local)
            });

            match sent {
                Ok(_) => return true,
                Err(error) if error.kind() == io::ErrorKind::WouldBlock => return false,
                // An address that is gone by now, say: a reply from another one may still do.
                Err(_) => {}
            }
        }

        self.socket.try_send_to(reply, peer.address).is_ok()
    }
}

/// Has the kernel put the destination of every datagram into the control data of `recvmsg`.
#[allow(unsafe_code)]
fn report_destinations(socket: &UdpSocket, is_ipv6: bool) -> io::Result<()> {
    let (level, option) = if is_ipv6 {
        (libc::IPPROTO_IPV6, libc::IPV6_RECVPKTINFO)
    } else {
        (libc::IPPROTO_IP, libc::IP_PKTINFO)
    };
    let on: libc::c_int = 1;

    // SAFETY: the descriptor stays open during the call, and the pointer and the length
    // describe `on`, which the kernel only reads.
    let result = unsafe {
        libc::setsockopt(
            socket.as_raw_fd(),
            level,
            option,
            (&raw const on).cast(),
            size_of_val(&on) as libc::socklen_t,
        )
    };

    if result == 0 {
        Ok(())
    } else {
        Err(io::Error::last_os_error())
    }
}

/// `bytes` as `MsgHdrMut` wants them. Only for `recvmsg`.
#[allow(unsafe_code)]
fn for_recvmsg(bytes: &mut [u8]) -> &mut [MaybeUninit<u8>] {
    // SAFETY: both types have the same layout, and the kernel writes nothing but initialized
    // bytes into the slice, so `bytes` is as valid afterwards as it is now.
    unsafe { &mut *(std::ptr::from_mut(bytes) as *mut [MaybeUninit<u8>]) }
}

fn receive_with_destination(
    socket: &UdpSocket,
    wildcard: SocketAddr,
    buffer: &mut [u8],
) -> io::Result<(usize, Peer)> {
    // The kernel overwrites it with the client's address, which has the same family.
    let mut address = SockAddr::from(wildcard);
    let mut control: Control = Default::default();
    let control = bytemuck::cast_slice_mut(&mut control);
    let mut data = [MaybeUninitSlice::new(for_recvmsg(buffer))];
    let mut message = MsgHdrMut::new()
        .with_addr(&mut address)
        .with_buffers(&mut data)
        .with_control(for_recvmsg(control));

    let length = SockRef::from(socket).recvmsg(&mut message, 0)?;
    let control_len = message.control_len();

    let address = address
        .as_socket()
        .ok_or_else(|| io::Error::from(io::ErrorKind::InvalidData))?;
    let local = control.get(..control_len).and_then(destination);

    Ok((length, Peer { address, local }))
}

fn send_from(
    socket: &UdpSocket,
    reply: &[u8],
    to: SocketAddr,
    local: LocalAddress,
) -> io::Result<usize> {
    let mut control: Control = Default::default();
    let control = bytemuck::cast_slice_mut(&mut control);
    let control_len = write_source(control, local);
    let to = SockAddr::from(to);
    let data = [IoSlice::new(reply)];
    let message = MsgHdr::new()
        .with_addr(&to)
        .with_buffers(&data)
        .with_control(&control[..control_len]);

    SockRef::from(socket).sendmsg(&message, 0)
}

/// The address a datagram was sent to, from the control data of `recvmsg`. Its first message is
/// the only one, as the socket has no other option that adds one.
fn destination(control: &[u8]) -> Option<LocalAddress> {
    let length = usize::from_ne_bytes(*control.first_chunk()?);
    let message = control.get(..length)?;
    let level = i32::from_ne_bytes(*message.get(WORD..)?.first_chunk()?);
    let kind = i32::from_ne_bytes(*message.get(WORD + 4..)?.first_chunk()?);
    let info = message.get(CONTROL_HEADER..)?;

    match (level, kind) {
        // The local address, not the one in the header: that may be a broadcast address, which
        // no reply can leave from. For any other packet both are the same.
        (libc::IPPROTO_IP, libc::IP_PKTINFO) => {
            let octets: [u8; 4] = *info.get(4..)?.first_chunk()?;

            Some(LocalAddress {
                ip: Ipv4Addr::from(octets).into(),
                interface: 0,
            })
        }

        (libc::IPPROTO_IPV6, libc::IPV6_PKTINFO) => {
            let octets: [u8; 16] = *info.first_chunk()?;
            let ip = Ipv6Addr::from(octets);
            if ip.is_multicast() {
                return None;
            }

            let interface = u32::from_ne_bytes(*info.get(16..)?.first_chunk()?);

            Some(LocalAddress {
                ip: ip.into(),
                interface: if ip.is_unicast_link_local() {
                    interface
                } else {
                    0
                },
            })
        }

        _ => None,
    }
}

/// Writes the control data for a reply from `local` and returns its length. Interface 0 leaves
/// the route to the kernel.
fn write_source(control: &mut [u8], local: LocalAddress) -> usize {
    let mut info = [0u8; IPV6_INFO];
    let (level, kind, info_len) = match local.ip {
        IpAddr::V4(ip) => {
            info[4..8].copy_from_slice(&ip.octets());

            (libc::IPPROTO_IP, libc::IP_PKTINFO, IPV4_INFO)
        }

        IpAddr::V6(ip) => {
            info[..16].copy_from_slice(&ip.octets());
            info[16..].copy_from_slice(&local.interface.to_ne_bytes());

            (libc::IPPROTO_IPV6, libc::IPV6_PKTINFO, IPV6_INFO)
        }
    };

    let length = CONTROL_HEADER + info_len;
    control[..WORD].copy_from_slice(&length.to_ne_bytes());
    control[WORD..WORD + 4].copy_from_slice(&level.to_ne_bytes());
    control[WORD + 4..CONTROL_HEADER].copy_from_slice(&kind.to_ne_bytes());
    control[CONTROL_HEADER..length].copy_from_slice(&info[..info_len]);

    length.next_multiple_of(WORD)
}

#[cfg(test)]
mod tests {
    use super::*;

    #[tokio::test]
    async fn a_reply_the_socket_is_not_ready_for_is_dropped_not_waited_for() {
        let std_socket = std::net::UdpSocket::bind("127.0.0.1:0").unwrap();
        std_socket.set_nonblocking(true).unwrap();
        let receiver_that_never_reads = std::net::UdpSocket::bind("127.0.0.1:0").unwrap();
        let peer = receiver_that_never_reads.local_addr().unwrap();
        // A full send buffer cannot be forced on every kernel (a GitHub runner's loopback
        // never pushes back), but a socket the reactor has not yet seen as writable takes
        // the same would-block path. Nothing awaits before the first send.
        let socket = DnsSocket::new(UdpSocket::from_std(std_socket).unwrap()).unwrap();

        assert!(
            !socket.try_send(&[0u8; 1000], peer.into()),
            "a socket that is not ready drops"
        );

        socket.socket.writable().await.unwrap();

        assert!(
            socket.try_send(&[0u8; 1000], peer.into()),
            "a ready socket sends"
        );
        assert!(
            !socket.try_send(&vec![0u8; 70_000], peer.into()),
            "a datagram the socket refuses is dropped"
        );
    }

    fn control_for(local: LocalAddress) -> Vec<u8> {
        let mut control = vec![0; size_of::<Control>()];
        let length = write_source(&mut control, local);
        control.truncate(length);

        control
    }

    fn local(ip: &str, interface: u32) -> LocalAddress {
        LocalAddress {
            ip: ip.parse().unwrap(),
            interface,
        }
    }

    #[test]
    fn only_a_link_local_address_keeps_its_interface() {
        for (received, expected) in [
            (local("fe80::1", 3), Some(local("fe80::1", 3))),
            (local("2001:db8::1", 3), Some(local("2001:db8::1", 0))),
            (local("ff02::1", 3), None),
            (local("192.0.2.1", 0), Some(local("192.0.2.1", 0))),
        ] {
            assert_eq!(destination(&control_for(received)), expected);
        }
    }

    #[test]
    fn missing_cut_or_other_control_data_names_no_address() {
        let control = control_for(local("fe80::1", 3));
        let mut other_type = control.clone();
        other_type[WORD + 4] ^= 0xFF;

        assert_eq!(destination(&[]), None);
        assert_eq!(destination(&other_type), None);
        for length in 0..CONTROL_HEADER + IPV6_INFO {
            assert_eq!(destination(&control[..length]), None, "{length} bytes");
        }
    }
}
