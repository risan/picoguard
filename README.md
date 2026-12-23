<p align="center">
  <img src="https://raw.githubusercontent.com/risan/picoguard/main/src/web/logo.svg" width="112" height="112" alt="picoguard logo: a tiny knight with rosy cheeks, a red feather and a toy hammer">
</p>

<h1 align="center">picoguard</h1>

<p align="center">
  Block ads, trackers and malware on every device at home, with about 16 MB of memory.<br>
  <a href="https://picoguard.risanb.com">Website</a> ·
  <a href="docs/install.md">Install guide</a> ·
  <a href="docs/configuration.md">Configuration</a> ·
  <a href="https://github.com/risan/picoguard/releases">Releases</a>
</p>

picoguard is a small DNS server for your home network. Your devices ask it for the address of every
site they open, and it refuses the ones that serve ads, trackers or malware. There is nothing to
install on phones, TVs or consoles. It runs on a 256 MB board, an old TV box, a Proxmox container or
a home server, and makes the same block decisions as AdGuard Home on the same lists.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/risan/picoguard/main/assets/dashboard-dark.webp">
  <img src="https://raw.githubusercontent.com/risan/picoguard/main/assets/dashboard.webp" alt="The dashboard: totals, a chart of the last 24 hours, top domains, top blocked domains and top clients">
</picture>

## Contents

- [Quick start](#quick-start)
- [What it blocks](#what-it-blocks)
- [Features](#features)
- [Screenshots](#screenshots)
- [Memory and speed](#memory-and-speed)
- [Coming from AdGuard Home](#coming-from-adguard-home)
- [Documentation](#documentation)
- [License](#license)

## Quick start

**1. Install it.** Run one command on a device that stays on:

| Where | Command |
|---|---|
| Raspberry Pi 2 or newer, another board, or any Linux | `curl -fsSL https://github.com/risan/picoguard/releases/latest/download/install.sh \| sudo sh` |
| Proxmox VE host (makes a small container) | `curl -fsSL https://github.com/risan/picoguard/releases/latest/download/proxmox-lxc.sh \| bash` |
| Docker | [Four commands](#docker) |

The installer asks a few questions; press Enter to take the defaults. At the end it prints the
address of the device and a password. Already root? Leave out `sudo`.

**2. Point your router at it.** In the DHCP settings of your router, set the DNS server to that
address. Devices follow when they reconnect. Give the device a fixed address, so it does not change
([more help](docs/install.md#3-point-your-network-at-picoguard)).

**3. Open the status page** at `http://<address>:8080/` and sign in as `admin` with that password.

**Update:** press **Update** on the status page when it shows a new version, or run the installer
again. Your settings stay, and the old version comes back if the new one does not answer.

### Docker

```sh
git clone https://github.com/risan/picoguard && cd picoguard
cp dist/picoguard.docker.toml picoguard.toml
docker compose run --rm --build picoguard --hash-password   # type a password, copy the line it prints
docker compose up -d
```

Before the last command, open `picoguard.toml` and put the copied line under `[web]`, together with
`user = "admin"`. Without a password the status page shows only the totals. If port 53 is taken, see
[Free port 53](docs/install.md#free-port-53).

## What it blocks

Four lists are on by default, and picoguard keeps them fresh:

| List | Blocks |
|---|---|
| [AdGuard DNS filter](https://github.com/AdguardTeam/AdGuardSDNSFilter) | Ads and trackers |
| [HaGeZi Pro](https://github.com/hagezi/dns-blocklists) | More ads, trackers and app telemetry |
| HaGeZi Threat Intelligence Feeds mini | Malware, phishing and scams |
| [URLhaus](https://gitlab.com/malware-filter/urlhaus-filter) | Hosts that serve malware |

In 52,137 DNS queries of a real home, the first three blocked 2,606 names. The default list of
AdGuard Home blocked 2,225 of them. For other lists, see
[Choose lists for your board](docs/configuration.md#choose-lists-for-your-board).

**What no DNS blocker can do:** remove ads that come from the same address as the content, such as
YouTube video ads.

## Features

- **Status page** with a chart, top domains and clients, and a query log you can search. Block or
  allow a name with one click, ask why a name is blocked, or pause blocking for a while.
- **Catches disguised trackers.** It also checks where a name leads (CNAME and address), and keeps
  Firefox and iCloud Private Relay from going around it.
- **Blocks whole services** such as TikTok or a game, and forces SafeSearch, with one switch each.
- **Encrypted DNS** (DoH and DoT) to several servers, with failover and a cache.
- **Your own names**, such as `nas.lan`, and the device names your router knows.
- **Any common list format:** AdGuard, hosts, plain domains, wildcards, dnsmasq and RPZ.
- **Safe updates.** Releases are signed and checked. A bad list or a failed download never replaces
  a good one.
- **Kind to SD cards.** It writes a list only when it changed, and statistics at most once an hour.
- **Locked down.** It runs as its own user, with port 53 as its only extra right.

Not included: DHCP, settings per device, parental control, DNSSEC validation, a query log on disk,
and serving DoH or DoT to your devices.

## Screenshots

| Query log | Lists and rules |
|---|---|
| ![The query log with search and filters](https://raw.githubusercontent.com/risan/picoguard/main/assets/query-log.webp) | ![Block lists, your own rules and the domain check](https://raw.githubusercontent.com/risan/picoguard/main/assets/lists.webp) |

## Memory and speed

The same lists (about 450,000 rules) and the same 52,137 queries on x86_64:

| | picoguard | numa v0.25.0, another small DNS blocker |
|---|---|---|
| Memory | 16 MB | 45 MB |
| Peak memory | 16 MB | 59 MB |
| CPU time | 8 s | 66 s |

These numbers are from v0.1.0. AdGuard Home used 80 to 93 MB in everyday use in one home, with only
its default list; that was not a controlled test. How we measured: [benchmarks](docs/benchmarks.md).

## Coming from AdGuard Home

On the same lists you get the same decisions: 16 popular lists and 13.5 million queries showed no
difference. [Move from AdGuard Home](docs/adguard-home.md) shows where each setting goes, and the
few cases where picoguard differs on purpose.

## Documentation

- [Install](docs/install.md): every install path, updates, router setup, SD cards, troubleshooting
- [Configuration](docs/configuration.md): every setting, the list formats and the API
- [Move from AdGuard Home](docs/adguard-home.md)
- [Benchmarks](docs/benchmarks.md)
- [Releasing](docs/releasing.md): how releases are built and signed. The SHA-256 fingerprint of the
  release key is `5724aad59c1a5c73be060aaffe293b0b56e5092b71ebb0073e19b1c4238656cf`

To work on picoguard, install Rust and run `scripts/check.sh`. It runs every check and test.

## License

[MIT](LICENSE-MIT) or [Apache 2.0](LICENSE-APACHE), your choice. picoguard is not connected to
AdGuard. The blocklists belong to their authors and are downloaded when picoguard runs.
