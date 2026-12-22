# shellcheck disable=SC2034,SC2154 # DNS_HOST, DNS_PORT, CHECK_PATH and INIT belong to the script that sources this
# Shared by install.sh and the update installer (dist/picoguard-update.sh): the DNS address
# of a config and the picoguard service. install.sh holds this text too, and scripts/check.sh
# fails when the two differ.

is_port() {
    case $1 in
        ''|*[!0-9]*) return 1 ;;
    esac

    [ "$1" -ge 1 ] && [ "$1" -le 65535 ]
}

# Prints the value of key $2 in section [$1] of the config $3, without spaces and comments.
# Enough TOML for a port, a boolean and an array of addresses, which may span several lines.
toml_value() {
    awk -v header="[$1]" -v key="$2=" '
        { sub(/#.*/, ""); gsub(/[ \t\r]/, "") }
        in_array { printf "%s", $0; if (/\]/) { exit }; next }
        /^\[/ { in_section = ($0 == header); next }
        in_section && index($0, key) == 1 {
            value = substr($0, length(key) + 1)
            printf "%s", value
            if (value !~ /^\[/ || value ~ /\]/) { exit }
            in_array = 1
        }' "$3"
}

# Prints the strings of an array, one per line. TOML has two kinds of string quotes.
toml_strings() {
    toml_value "$@" | tr -d "[]\"'" | tr ',' '\n'
}

# Where to ask picoguard: the port and an address of [server] bind that this machine can reach.
read_dns_target() {
    port=$(toml_value server port "$CHECK_PATH")

    if is_port "$port"; then
        DNS_PORT=$port
    fi

    ipv4_loopback=
    ipv6_loopback=
    first_address=

    for address in $(toml_strings server bind "$CHECK_PATH"); do
        first_address=${first_address:-$address}

        case $address in
            0.0.0.0) ipv4_loopback=${ipv4_loopback:-127.0.0.1} ;;
            127.*) ipv4_loopback=${ipv4_loopback:-$address} ;;
            ::|::1) ipv6_loopback=::1 ;;
        esac
    done

    DNS_HOST=${ipv4_loopback:-${ipv6_loopback:-${first_address:-$DNS_HOST}}}
}

service_active() {
    case $INIT in
        systemd) systemctl is-active --quiet picoguard ;;
        openrc) rc-service picoguard status >/dev/null 2>&1 ;;
    esac
}

# Closing fd 9 keeps a lock the caller holds there (install.sh and the update installer take
# one) from being inherited by the service: OpenRC's supervise-daemon keeps its inherited
# descriptors for as long as it lives, which would hold the lock until a reboot.
restart_service() {
    case $INIT in
        systemd) systemctl restart picoguard 9>&- ;;
        openrc) rc-service picoguard restart 9>&- ;;
    esac
}
