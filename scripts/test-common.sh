#!/bin/sh
# Tests how dist/picoguard-common.sh reads the config: the address and port that install.sh and
# the update installer ask to see whether picoguard answers.
set -eu

cd "$(dirname "$0")/.."
# shellcheck source=dist/picoguard-common.sh
. dist/picoguard-common.sh

CHECK_PATH=$(mktemp)
trap 'rm -f "$CHECK_PATH"' EXIT
failed=0

# $1 names the case, $2 is the target expected; the config comes on standard input.
expect_target() {
    cat >"$CHECK_PATH"
    DNS_HOST=127.0.0.1
    DNS_PORT=53
    read_dns_target

    if [ "$DNS_HOST $DNS_PORT" = "$2" ]; then
        echo "ok $1"
    else
        echo "FAIL $1: expected $2, got $DNS_HOST $DNS_PORT" >&2
        failed=1
    fi
}

expect_target 'an empty config' '127.0.0.1 53' <<'TOML'
TOML

expect_target 'plain values' '127.0.0.1 5353' <<'TOML'
[server]
bind = ["0.0.0.0", "::"]
port = 5353
TOML

expect_target 'no spaces' '192.168.1.2 5353' <<'TOML'
[server]
port=5353
bind=["192.168.1.2"]
TOML

expect_target 'spaces and comments' '192.168.1.2 5353' <<'TOML'
  [ server ]   # the DNS side
	port   =   5353# not 53
  bind = [ '192.168.1.2' ] # "127.0.0.1"
TOML

expect_target 'an array over several lines' '::1 53' <<'TOML'
[server]
bind = [ # both
    # "0.0.0.0",
    "fd00::2",
    "::1", # this one answers here
]
TOML

expect_target 'the configured loopback address' '127.0.0.2 53' <<'TOML'
[server]
bind = ["192.168.1.2", "127.0.0.2"]
TOML

expect_target 'only the server section' '127.0.0.1 53' <<'TOML'
[web]
port = 8080
bind = ["192.168.1.2"]
[server.extra]
port = 99
[server]
udp_port = 54
#port = 55
[local]
port = 56
TOML

expect_target 'a port that is none' '127.0.0.1 53' <<'TOML'
[server]
port = 70000
TOML

exit "$failed"
