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

# Nginx standalone + PHP-FPM keeps its vhost templates in nginx/php-fpm on 1.10;
# nginx+Apache keeps them in nginx/. Install into both when present so the
# template shows up in whichever dropdown this panel uses.
DIRS=()
for d in /usr/local/hestia/data/templates/web/nginx/php-fpm /usr/local/hestia/data/templates/web/nginx; do
  [ -d "$d" ] && DIRS+=("$d")
done

if [ "${#DIRS[@]}" -eq 0 ]; then
  echo "No Hestia nginx template directory found." >&2
  exit 1
fi

for DIR in "${DIRS[@]}"; do
  for ext in tpl stpl; do
    sed "s/__APP_PORT__/${PORT}/g" "$SRC/merit-node.$ext" > "$DIR/merit-node.$ext"
    chmod 644 "$DIR/merit-node.$ext"
  done
  echo "Installed merit-node.tpl / merit-node.stpl in: $DIR (port ${PORT})"
done

echo
echo "Next: Hestia -> Web -> ${HOST} -> edit -> pick 'merit-node' in the NGINX"
echo "template dropdown (Backend Template or Proxy Template, whichever lists it), save."
echo "Then: nginx -t && systemctl reload nginx"
