# picoguard

picoguard blocks ads, trackers and malware for your whole network at the DNS level. It is a small
Rust program that fits on a cheap 256 MB ARM board, an old TV box or a tiny Proxmox container. It
makes the same block decisions as AdGuard Home on the same lists, with a fraction of the memory.

## Quick start

Pick one path. Each one asks a few questions, then prints the address to give to your router.

| You have | Run | Details |
|---|---|---|
| A board (TV box, Orange Pi, Raspberry Pi 2+) or any Linux VM | `sudo sh install.sh` | [install.sh](docs/install.md#install-on-a-board-or-vm-with-installsh) |
| A Proxmox VE host | `bash proxmox-lxc.sh` (on the host) | [Proxmox LXC](docs/install.md#install-in-a-proxmox-lxc) |
| A machine that already runs Docker | `docker compose up -d --build` (in a clone of this repository) | [Docker](docs/install.md#run-in-docker) |

One line downloads the installer, which downloads the binary and checks it:

```sh
curl -fsSL https://github.com/risan/picoguard/releases/latest/download/install.sh | sudo sh   # on a board or VM
curl -fsSL https://github.com/risan/picoguard/releases/latest/download/proxmox-lxc.sh | bash  # or: on the Proxmox host, creates an Alpine container
```

To read a script before you run it, download it first:

```sh
curl -fsSLO https://github.com/risan/picoguard/releases/latest/download/install.sh
less install.sh
sudo sh install.sh
```

Then:

1. Set the picoguard address as the DNS server in your router's DHCP settings
   ([how](docs/install.md#3-point-your-network-at-picoguard)).
2. Open the status page at `http://<address>:8080/` and log in as `admin` with the password the
   installer printed.

To update, click **Update** on the status page when it shows a newer release (from v0.3.0 on), or
run `install.sh` again. Both keep your config and put the old version back if the new one does not
answer DNS ([details](docs/install.md#update-picoguard)). To turn the update check off, set
`[update] check = false`.

## What it blocks

The default lists are the [AdGuard DNS filter](https://github.com/AdguardTeam/AdGuardSDNSFilter)
(the AdGuard Home default), [HaGeZi Pro](https://github.com/hagezi/dns-blocklists) (ads, trackers,
telemetry), HaGeZi Threat Intelligence Feeds mini (malware, phishing, scam) and
[URLhaus](https://gitlab.com/malware-filter/urlhaus-filter) (hosts that serve malware; it is also
a default list of uBlock Origin).

We replayed 52,137 real DNS queries from a home network through AdGuard's own matching engine with
each candidate list set (2026-10-26):

| Lists | Names blocked | picoguard memory, empty cache |
|---|---|---|
| AdGuard DNS filter only (the AdGuard Home default) | 2,225 | — |
| HaGeZi Pro + TIF mini | 2,525, but misses 84 that AdGuard blocks | 8.2 MB |
| **AdGuard DNS + HaGeZi Pro + TIF mini (default)** | **2,606, misses none** | **11.4 MB (15 to 16.5 MB with a full cache)** |
| OISD big, OISD small or StevenBlack alone | 450 to 1,135 | — |

The replay and the memory figures above were measured with the first three lists. URLhaus came
after: it has about 19,000 domain rules and 17,000 address rules, and adds about 0.2 MB.

So on the same lists picoguard blocks exactly what AdGuard Home blocks. With its default lists it
blocks more: about 380 extra names, mostly telemetry and trackers. DNS blocking cannot remove ads
that are served from the same names as the content (YouTube video ads, for example); no DNS
blocker can.

picoguard also keeps devices from skipping it: it answers the names that make Firefox and iCloud
Private Relay switch to encrypted DNS of their own, and the DDR names of `resolver.arpa` (the
`block_bypass_signals` key, on by default).

Six list formats are read and detected per list: adblock/AdGuard DNS syntax, hosts, plain
domains, wildcard domains, dnsmasq and RPZ. To change lists, see
[Choose lists for your board](docs/configuration.md#choose-lists-for-your-board).

## Memory and speed

On the same lists (about 450k rules), the same 10,000-entry cache and the same replay of 52,137
real queries (x86_64 container, 2026-10-25):

| | picoguard | numa v0.25.0 (another small DNS blocker) |
|---|---|---|
| Steady memory (RSS) | 16.2 MB | 45.3 MB |
| Peak memory | 16.3 MB | 58.5 MB |
| CPU for the replay | 8.4 s | 66.1 s |

These are v0.1.0 figures. A later change keeps each cache entry in one allocation, which saves
up to about 5 MB with a full cache, depending on the run.

For a rough idea, AdGuard Home v0.107.79 with only the AdGuard DNS filter was seen at 80–93 MB in
everyday use (a different workload, so not a benchmark). Details and method:
[docs/benchmarks.md](docs/benchmarks.md).

## Replacing AdGuard Home

What stays the same:

- The block and allow decisions on the same lists. This was checked on 16 popular lists and
  13.5 million queries against AdGuard's own engine, with zero differences.
- Blocked names get `0.0.0.0` / `::` like AdGuard Home's default blocking mode. CNAME targets and
  answer addresses are checked too (this catches CNAME cloaking).
- Encrypted upstreams (DoH, DoT) with several servers, a cache, local names via your router, and a
  status page with the query log and a pause button.

Move your settings from `AdGuardHome.yaml` to `/etc/picoguard/picoguard.toml`:

| AdGuard Home | picoguard |
|---|---|
| `filters` | `[[lists]]` with `url` |
| `whitelist_filters` | `[[allowlists]]` |
| `user_rules` | `rules = [...]` |
| `upstream_dns` | `[upstream] servers` |
| `local_ptr_upstreams`, private domains | `[local] resolver` |

Not included: DHCP (your router does it), serving DoH/DoT to your devices, per-client settings,
parental control, query log on disk (the statistics are saved, the log is not), DNSSEC validation,
editing the other settings from the web page (edit the TOML file). Blocked services use AdGuard's catalog from its HostlistsRegistry,
downloaded at run time and never shipped with picoguard.

For redundancy, run two picoguard instances (for example two containers, or a board and a
container) and give both addresses to your router as primary and secondary DNS.

## Features

- DNS on UDP and TCP port 53, for all record types.
- Encrypted upstreams: DoH and DoT, load balanced with failover, bootstrapped from fixed IPs. On
  CPUs without hardware AES it prefers ChaCha20-Poly1305.
- Lists download on a schedule with ETag / If-Modified-Since, and a new list takes effect without
  a restart. A failed download, a list that is too big, or a list that blocks everything keeps the
  last good copy.
- Status page: totals and list status for everyone on the LAN; query log, top lists, upstream
  servers (answers, failures, average time) and pause only with the password. Block or Allow a
  name from the query log (saved on the device, beside the config file, never in it), and Check a
  name: which list and rule decide it. Change the upstream servers and the cache from the
  Settings tab, and add, turn off, remove and reschedule lists from the Lists tab; they apply at
  once, without a restart, and are saved the same way. A list that would pass the memory budget
  (`[limits] memory_mb`) is refused before it is used.
- DNS rewrites: answer a name (or every name under it) with your own addresses or with another
  name's addresses, also for names under your local domains. SafeSearch: one switch forces safe
  search on Google, Bing and DuckDuckGo and restricted mode on YouTube. Both from the config file
  or the Settings tab.
- Blocked services: switch off a whole service (TikTok, YouTube, a game, ...) from the Settings
  tab or the config file; picoguard blocks every name it uses, from AdGuard's catalog of services,
  downloaded at run time and refreshed daily.
- The status page shows the version and, once a day, whether a newer release exists, and installs
  it with one click: the release is checked against a built-in signature key, a small root
  installer swaps the binary, and the old version comes back if the new one does not answer DNS.
  Turn the check and the button off with `[update] check = false`.
- Statistics that last: the chart shows 24 hours, 7, 30 or 90 days, counted in your time zone. The
  counters, history, top lists and upstream tallies are saved to `stats.json`, so a restart or an
  update keeps them, and "Clear statistics" and "Clear query log" start again. The query log is in
  memory only.
- Almost no disk writes: the routine writes are the last good copy of a list, only when it
  changed, and `stats.json`, at most once an hour and only when the statistics changed (plus once
  when picoguard stops). Both can be turned off. Changes made on the status page are written only
  when you make them.
- Hardened service: its own system user, port 53 as the only privilege, and a systemd sandbox.
- Static binaries for ARMv7, ARM64 and x86_64 Linux. One TOML file for all settings.

## Documentation

- [docs/install.md](docs/install.md): the three install paths, a manual install, pointing your
  network at picoguard, making the SD card last, troubleshooting.
- [docs/configuration.md](docs/configuration.md): every config key, the list formats, and which
  lists fit 256 MB, 512 MB and 1 GB.
- [docs/benchmarks.md](docs/benchmarks.md): measurements and method.
- [docs/releasing.md](docs/releasing.md): how a release is made and signed. The release public key
  (`dist/release-key.der`) has the SHA-256 fingerprint
  `5724aad59c1a5c73be060aaffe293b0b56e5092b71ebb0073e19b1c4238656cf`.
- [dist/](dist/): example config, systemd unit, OpenRC script, Docker config.
- [tools/README.md](tools/README.md): the AdGuard Home oracle tools behind the compatibility tests.

## Status

Version 0.8.0 is released. Measured on x86_64 so far; numbers from a real ARM board
are still to come.

## Known differences from AdGuard Home

picoguard makes the same block/pass decision as AdGuard Home v0.107.79 on the same lists
(checked against the AdGuard Home binary, see `tools/README.md`), with these exceptions. The
first four are on purpose, for safety on a small board.

- A hosts line with a real address (`203.0.113.7 name`) in a downloaded list (`url`) blocks the
  name like `0.0.0.0 name` instead of answering with that address, so a compromised list cannot
  redirect names. AdGuard Home answers with the address. Set `allow_redirects = true` on the list
  to get that back; lists with `path` and the `rules` key always answer with the address.
- A list in `[[lists]]` that blocks any of three made-up names (`||*^`, `/./`) is refused and the
  last good copy stays; AdGuard Home would install it and block everything.
- A list with more than `max_rules` rules (default 1.5 million) or more slow rules than
  `slow_rule_budget` allows is refused and the last good copy stays. AdGuard Home has no limit.
- Wildcard, dnsmasq and RPZ files are read by what their format means. AdGuard Home reads every
  file as adblock syntax and so blocks much less with them (nothing at all with dnsmasq and RPZ
  files). Adblock-format lists, the common case, give the same result in both.
- Overlapping `$badfilter` rules. urlfilter v0.23.4 brings a rule back when two badfilter
  rules match the same name, so the badfilter stops working. picoguard disables every
  targeted rule.
- `$denyallow=name.*` (a top-level-domain wildcard) checks the suffix against a short built-in
  list of public suffixes, where urlfilter uses the full ICANN list.
- `$dnsrewrite` and `$respgeo` rules are counted and ignored, and `$client` / `$ctag` rules
  match as for a client without a name or tag (restrictions with `~` apply, permitted values
  never do).
- IP addresses of a host rule that appears on several lines of one list are answered grouped
  by address, not in line order.
- Non-ASCII input names are compared after lowercase only. Go folds case with the Unicode
  simple folding table (`σ` and `ς`, `ſ` and `s` match each other in a `(?i)` rule); picoguard
  does not. DNS names arrive as ASCII (punycode), so this only affects rules written in Unicode.

## License

Licensed under either of

- Apache License, Version 2.0 ([LICENSE-APACHE](LICENSE-APACHE))
- MIT license ([LICENSE-MIT](LICENSE-MIT))

at your option.
