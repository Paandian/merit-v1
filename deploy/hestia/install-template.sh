#!/usr/bin/env bash
# Installs the merit-node Hestia nginx template (HTTP + HTTPS) for this app.
#
# Run as root:
#   sudo ./deploy/hestia/install-template.sh <host> [port]
#   e.g. sudo ./deploy/hestia/install-template.sh academy.merit.edu.my 3001
#
# Then select "merit-node" in the domain's NGINX template dropdown in Hestia
# and save. Verify with: nginx -t

set -euo pipefail

HOST="${1:?usage: install-template.sh <host> [port]}"
PORT="${2:-3001}"
SRC="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

if [ "$(id -u)" -ne 0 ]; then
  echo "Run as root (sudo)." >&2
  exit 1
fi

# Nginx standalone + PHP-FPM keeps its vhost templates here on 1.10.
DIR=/usr/local/hestia/data/templates/web/nginx/php-fpm
[ -d "$DIR" ] || DIR=/usr/local/hestia/data/templates/web/nginx

for ext in tpl stpl; do
  sed "s/__APP_PORT__/${PORT}/g" "$SRC/merit-node.$ext" > "$DIR/merit-node.$ext"
  chmod 644 "$DIR/merit-node.$ext"
done

echo "Installed merit-node.tpl / merit-node.stpl in:"
echo "  $DIR  (port ${PORT})"
echo
echo "Next: Hestia -> Web -> ${HOST} -> edit -> NGINX template -> merit-node -> Save."
echo "Then: nginx -t && systemctl reload nginx"
