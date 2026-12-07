#!/usr/bin/env bash
# Installs the merit-node Hestia nginx template (HTTP + HTTPS) for this app.
#
# Run as root:
#   sudo ./deploy/hestia/install-template.sh <host> [port]
#   e.g. sudo ./deploy/hestia/install-template.sh academy.merit.edu.my 3001
#
# Detects the server mode from /usr/local/hestia/conf/hestia.conf:
#   - nginx in front of Apache  -> proxy template, listens on %proxy_port%
#   - nginx standalone + php-fpm -> web template, listens on %web_port%
# The template is only installed into the matching directory, and stale copies
# from a previous run are removed from the other one.
#
# Then select "merit-node" in the domain's Proxy / Web template dropdown
# and save. Verify with: nginx -t

set -euo pipefail

HOST="${1:?usage: install-template.sh <host> [port]}"
PORT="${2:-3001}"
SRC="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
HESTIA_CONF=/usr/local/hestia/conf/hestia.conf

if [ "$(id -u)" -ne 0 ]; then
  echo "Run as root (sudo)." >&2
  exit 1
fi

hestia_value() {
  sed -n "s/^$1='\\([^']*\\)'.*/\\1/p" "$HESTIA_CONF"
}

PROXY_SYSTEM="$(hestia_value PROXY_SYSTEM)"
WEB_SYSTEM="$(hestia_value WEB_SYSTEM)"

if [ "$PROXY_SYSTEM" = "nginx" ]; then
  LISTEN_VAR='%proxy_port%'
  SSL_VAR='%proxy_ssl_port%'
  DIR=/usr/local/hestia/data/templates/web/nginx
  MODE="nginx proxy (Apache backend)"
elif [ "$WEB_SYSTEM" = "nginx" ]; then
  LISTEN_VAR='%web_port%'
  SSL_VAR='%web_ssl_port%'
  DIR=/usr/local/hestia/data/templates/web/nginx/php-fpm
  MODE="nginx standalone (+ php-fpm)"
else
  echo "Unsupported Hestia web stack: WEB_SYSTEM=${WEB_SYSTEM:-?} PROXY_SYSTEM=${PROXY_SYSTEM:-?}" >&2
  exit 1
fi

[ -d "$DIR" ] || { echo "Template directory not found: $DIR" >&2; exit 1; }

# Remove copies from the other mode so only one merit-node exists.
for other in \
  /usr/local/hestia/data/templates/web/nginx \
  /usr/local/hestia/data/templates/web/nginx/php-fpm; do
  [ "$other" = "$DIR" ] && continue
  rm -f "$other/merit-node.tpl" "$other/merit-node.stpl"
done

install_one() {
  local src="$1" dst="$2"
  sed -e "s|__LISTEN_PORT__|${LISTEN_VAR}|g" \
      -e "s|__SSL_LISTEN_PORT__|${SSL_VAR}|g" \
      -e "s|__APP_PORT__|${PORT}|g" \
      "$src" > "$dst"
  chmod 644 "$dst"
}

install_one "$SRC/merit-node.tpl" "$DIR/merit-node.tpl"
install_one "$SRC/merit-node.stpl" "$DIR/merit-node.stpl"

echo "Mode: $MODE"
echo "Listening on: ${LISTEN_VAR} / ${SSL_VAR} -> 127.0.0.1:${PORT}"
echo "Installed: $DIR/merit-node.tpl + merit-node.stpl"
echo
echo "Next: Hestia -> Web -> ${HOST} -> edit -> Proxy/Web template -> merit-node -> Save."
echo "Then: nginx -t && systemctl reload nginx"
