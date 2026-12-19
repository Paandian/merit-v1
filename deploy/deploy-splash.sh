#!/usr/bin/env bash
# =============================================================================
# Merit Skills Academy - deploy the apex gateway splash
# =============================================================================
# Run on the droplet as the site user (servai), from the app directory:
#   cd ~/apps/academy.merit.edu.my && ./deploy/deploy-splash.sh
#
# What it updates:
#   splash/current/index.html  -> public_html/index.html
#   splash/current/assets/*    -> public_html/assets/*
#
# It never touches /journal, /tech, /v1_app_folder or any other apex content.
# A timestamped backup of the previous index.html and assets/ is kept under
# ~/backups/splash/.
#
# Options:
#   --dry-run       Show what would be deployed without changing anything.
#   --help          Show this help.
#
# Env overrides (for tests or a different host):
#   SPLASH_DEST_ROOT    default /home/servai/web/merit.edu.my/public_html
#   SPLASH_BACKUP_ROOT  default $HOME/backups/splash
#   SPLASH_URL          default https://merit.edu.my/
#   SKIP_HTTP_CHECK=1   skip the final curl check
# =============================================================================

set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
APP_DIR="$(cd "$SCRIPT_DIR/.." && pwd)"
SRC_DIR="$APP_DIR/splash/current"
SRC_INDEX="$SRC_DIR/index.html"
SRC_ASSETS="$SRC_DIR/assets"

DEST_ROOT="${SPLASH_DEST_ROOT:-/home/servai/web/merit.edu.my/public_html}"
DEST_INDEX="$DEST_ROOT/index.html"
DEST_ASSETS="$DEST_ROOT/assets"
BACKUP_ROOT="${SPLASH_BACKUP_ROOT:-$HOME/backups/splash}"
SPLASH_URL="${SPLASH_URL:-https://merit.edu.my/}"

DRY_RUN=0

say() { printf '\n==> %s\n' "$1"; }
die() { printf 'ERROR: %s\n' "$1" >&2; exit 1; }

usage() {
  sed -n '2,26p' "${BASH_SOURCE[0]}" | sed 's/^# \{0,1\}//'
}

for arg in "$@"; do
  case "$arg" in
    --dry-run) DRY_RUN=1 ;;
    -h|--help) usage; exit 0 ;;
    *) die "Unknown option: $arg (try --help)" ;;
  esac
done

if [ "$(id -u)" -eq 0 ]; then
  die "Run as the site user (servai), not root. Root would change file ownership."
fi

[ -f "$SRC_INDEX" ] || die "Source index missing: $SRC_INDEX"
[ -d "$SRC_ASSETS" ] || die "Source assets folder missing: $SRC_ASSETS"
[ -d "$DEST_ROOT" ] || die "Destination web root missing: $DEST_ROOT"
[ -w "$DEST_ROOT" ] || die "Destination is not writable by $(id -un): $DEST_ROOT"

# Verify every relative asset/... path referenced in the HTML exists in the source.
missing=0
refs="$(grep -oE 'assets/[A-Za-z0-9._/-]+' "$SRC_INDEX" | sort -u || true)"
while IFS= read -r rel; do
  [ -n "$rel" ] || continue
  if [ ! -f "$SRC_DIR/$rel" ]; then
    printf 'ERROR: referenced asset missing: %s\n' "$rel" >&2
    missing=1
  fi
done <<< "$refs"
[ "$missing" -eq 0 ] || die "splash/current is incomplete; refusing to deploy"

STAMP="$(date -u +%Y%m%dT%H%M%SZ)"
BACKUP_DIR="$BACKUP_ROOT/$STAMP"
SRC_HASH="$(sha256sum "$SRC_INDEX" | awk '{print $1}')"

say "Source  $SRC_DIR (index sha256 ${SRC_HASH:0:12}…)"
say "Target  $DEST_ROOT"
say "Backup  $BACKUP_DIR"

if [ "$DRY_RUN" -eq 1 ]; then
  say "Dry run — no files changed"
  printf 'Would copy: %s -> %s\n' "$SRC_INDEX" "$DEST_INDEX"
  printf 'Would copy: %s/* -> %s/*\n' "$SRC_ASSETS" "$DEST_ASSETS"
  exit 0
fi

say "Backup"
mkdir -p "$BACKUP_DIR"
if [ -f "$DEST_INDEX" ]; then
  cp -a "$DEST_INDEX" "$BACKUP_DIR/index.html"
  printf 'Saved previous index.html\n'
fi
if [ -d "$DEST_ASSETS" ]; then
  cp -a "$DEST_ASSETS" "$BACKUP_DIR/assets"
  printf 'Saved previous assets/\n'
fi

say "Copy assets"
mkdir -p "$DEST_ASSETS"
cp -a "$SRC_ASSETS/." "$DEST_ASSETS/"

say "Install index.html (atomic replace)"
TMP_INDEX="$(mktemp "$DEST_ROOT/.index.html.XXXXXX")"
cp "$SRC_INDEX" "$TMP_INDEX"
chmod 644 "$TMP_INDEX"
mv -f "$TMP_INDEX" "$DEST_INDEX"

say "Verify files"
cmp -s "$SRC_INDEX" "$DEST_INDEX" || die "index.html verification failed"
while IFS= read -r -d '' file; do
  rel="${file#./}"
  cmp -s "$SRC_ASSETS/$rel" "$DEST_ASSETS/$rel" || die "asset verification failed: $rel"
done < <(cd "$SRC_ASSETS" && find . -type f -print0)
printf 'index.html and all source assets match on disk\n'

if [ "${SKIP_HTTP_CHECK:-0}" != "1" ]; then
  say "Verify live URL"
  CODE="$(curl -sS -o /dev/null -w '%{http_code}' "$SPLASH_URL" || true)"
  printf '%s -> HTTP %s\n' "$SPLASH_URL" "${CODE:-000}"
  [ "$CODE" = "200" ] || die "Live check failed. Files are copied; inspect nginx and the URL."
fi

say "Done"
printf 'Deployed %s -> %s\n' "$SRC_DIR" "$DEST_ROOT"
printf 'Backup: %s\n' "$BACKUP_DIR"
printf 'index sha256: %s\n' "$SRC_HASH"
