#!/usr/bin/env bash
# =============================================================================
# Merit Skills Academy — deploy / update the production site
# =============================================================================
# Run on the droplet as the site user:
#   cd ~/apps/<HOST> && ./deploy/deploy.sh
#
# First run also works after `git clone` + `.env`: it installs, builds and
# starts PM2. After that it is the release-update command.
# Full procedures (fresh + release + rollback): deploy/README.md.
# =============================================================================

set -euo pipefail

APP_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$APP_DIR"

say() { printf '\n==> %s\n' "$1"; }

if [ ! -f .env ]; then
  echo "ERROR: .env is missing. Copy deploy/env.production.example to .env and fill it in." >&2
  exit 1
fi

if ! command -v pm2 >/dev/null 2>&1; then
  echo "ERROR: pm2 is not on PATH for this user." >&2
  exit 1
fi

# The build needs the same mount point and origin as runtime.
set -a
# shellcheck disable=SC1091
. ./.env
set +a

say "Pull  ($(git rev-parse --abbrev-ref HEAD) @ $(git rev-parse --short HEAD))"
git pull --ff-only origin main

say "Install"
npm ci --include=dev

say "Build  (base ${NUXT_APP_BASE_URL:-/v1/} → ${NUXT_PUBLIC_SITE_URL:-https://merit.edu.my})"
npm run build

say "Reload PM2"
mkdir -p logs
# Do not use --update-env here. deploy.sh has sourced .env, and PM2 would cache
# EMAIL_SMTP_PASS (including an empty value), shadowing Node's --env-file.
pm2 startOrReload deploy/ecosystem.config.cjs
pm2 save

say "Health check"
URL="http://127.0.0.1:${PORT:-3001}${NUXT_APP_BASE_URL:-/v1/}"
code=""
for _ in $(seq 1 15); do
  code="$(curl -sS -o /dev/null -w '%{http_code}' "$URL" || true)"
  [ "$code" = "200" ] && break
  sleep 2
done
printf '%s -> HTTP %s\n' "$URL" "${code:-no response}"
[ "$code" = "200" ] || { echo "WARNING: expected 200. Check: pm2 logs ${PM2_APP_NAME:-merit-web}" >&2; exit 1; }

say "Done  ($(git rev-parse --short HEAD) on $(date -u '+%Y-%m-%dT%H:%M:%SZ'))"
