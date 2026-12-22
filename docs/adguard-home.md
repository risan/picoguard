# Move from AdGuard Home

On the same lists, picoguard makes the same block and allow decisions as AdGuard Home. This was
checked against AdGuard's own engine on 16 popular lists and 13.5 million queries, with no
difference. Blocked names get `0.0.0.0` and `::`, as in AdGuard Home's default blocking mode.

## Where your settings go

Copy your settings from `AdGuardHome.yaml` to `/etc/picoguard/picoguard.toml`:

| AdGuard Home | picoguard |
|---|---|
| `filters` | `[[lists]]` with `url` |
| `whitelist_filters` | `[[allowlists]]` |
| `user_rules` | `rules = [...]` |
| `upstream_dns` | `[upstream] servers` |
| `local_ptr_upstreams`, private domains | `[local] resolver` |

[configuration.md](configuration.md) explains each key. Lists, upstream servers, rewrites, SafeSearch
and blocked services can also be set on the status page.

Not included: DHCP (your router does it), serving DoH or DoT to your devices, settings per client,
parental control, a query log on disk, and DNSSEC validation.

You can keep AdGuard Home as the second DNS server of your network while you move, or run two
picoguard instances and give both addresses to your router.

## Known differences

picoguard was compared with the AdGuard Home v0.107.79 binary (see
[tools/README.md](../tools/README.md)). It differs in these cases. The first four are on purpose, for
safety on a small board.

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

