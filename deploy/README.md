# Deployment runbook

Two complete procedures:

- **A. Fresh deployment** — a new host/domain, or rebuilding the server from
  scratch. Start at [A0](#a0-prerequisites).
- **B. Release update** — every normal code change after the site is live.
  Start at [B1](#b1-before-you-touch-the-server).
- **B6. Apex splash** — the static gateway at `https://merit.edu.my/` (the
  splash). It is **not** part of the Nuxt app and is not touched by
  `deploy.sh`; update it with `deploy/deploy-splash.sh`.

**Current production** (2026-12-19):

```text
Site            https://academy.merit.edu.my/
Apex gateway    https://merit.edu.my/  (static splash at public_html root)
Droplet         167.99.71.136  (HestiaCP 1.10.10)
Hestia user     servai
App             /home/servai/apps/academy.merit.edu.my
App user        servai
PM2 app         merit-web          127.0.0.1:3001
Boot unit       pm2-servai.service (enabled)
nginx           Proxy Template "merit-node"
Old path        merit.edu.my/v1 -> 301 -> academy host
```

Commands below use `servai` and `academy.merit.edu.my`; substitute
`<HOST>`/`<USER>` when the names differ. **All app commands run as the Hestia
user, never root.** Root is only for nginx templates and systemd.

---

# A. Fresh deployment

## A0. Prerequisites

On the droplet:

```bash
node -v          # 20.19+ or 22.x  (Nuxt 4 minimum)
npm -v
git --version
curl --version
pm2 -v           # global PM2; install with: sudo npm i -g pm2
systemctl is-active nginx apache2
```

- HestiaCP installed and reachable (`https://panel.<domain>:8083`).
- A Hestia user owns the site (here `servai`) and can log in over SSH.
- The repo is readable (public, or add a deploy key for the site user).
- DNS control for the parent domain (DigitalOcean in this setup).
- SMTP credentials if the enquiry form must send mail.

Ports: pick a free loopback port for this app. Current production uses `3001`;
check with `ss -ltnp`.

## A0.1 Directory layout on the droplet

Do not confuse the Hestia document root with the running app.

```text
/home/<USER>/apps/<HOST>/          real app (git clone, .env, .output, PM2 cwd)
/home/<USER>/web/<HOST>/           Hestia domain folder
  public_html/                     ACME/placeholder only; nginx proxies to Node
/home/<USER>/web/<APEX>/           apex docroot; serves /journal and /tech
/home/<USER>/web/app/              stale clone from the first attempt (root-owned)
```

- `.env` lives **only** in `/home/<USER>/apps/<HOST>/.env`; it is gitignored.
- `~/web/app` is not referenced by PM2 or nginx. Remove it only after checking
  `git status` inside it; never delete the real app directory or the apex docroot.
- Hestia domain folders are read-only by design.

## A1. DNS

Add one record at the DNS provider:

| Type | Host | Value | TTL |
|---|---|---|---|
| A | `<HOST>` (e.g. `academy`) | droplet IPv4 | 3600 |

```bash
nslookup <HOST>
```

No CNAME to the apex — that resolves to the parent vhost.

If you also want `www.<HOST>`, add its A/CNAME before creating the Hestia domain,
otherwise Let's Encrypt fails with
`DNS record for www.<HOST> doesn't exist`.

## A2. Hestia web domain + TLS

Hestia → **WEB** → **Add Web Domain** (the site user):

- Domain `<HOST>`, IP = droplet IP
- SSL ✅ · Let's Encrypt ✅ · HTTPS redirect ✅ · HSTS ✅
- Aliases: empty (or only names that already resolve)
- DNS: off when DNS is external

Wait until `https://<HOST>` serves the Hestia placeholder page. Hestia creates:

```text
/home/<USER>/web/<HOST>/public_html      ACME/docroot only
/home/<USER>/conf/web/<HOST>/            generated configs + custom includes
```

The domain folder itself is non-writable by design (`dr-xr-x--x`). Do not fight
it; the app goes in `~/apps/<HOST>`.

## A3. Clone the app and configure `.env`

```bash
ssh root@<SERVER>
su - <USER>
mkdir -p ~/apps/<HOST>
cd ~/apps/<HOST>
git clone <REPO_URL> .
cp deploy/env.production.example .env
nano .env
chmod 600 .env
```

`.env`:

```dotenv
NODE_ENV=production
PORT=3001
NITRO_HOST=127.0.0.1
NUXT_APP_BASE_URL=/
NUXT_PUBLIC_SITE_URL=https://<HOST>
EMAIL_SMTP_HOST=smtp.gmail.com
EMAIL_SMTP_PORT=587
EMAIL_SMTP_USER=<sender@domain>
EMAIL_SMTP_PASS=<app password>
EMAIL_FROM="Merit Website <sender@domain>"
EMAIL_TO=<inbox@domain>
```

Notes:

- `NUXT_APP_BASE_URL=/` for a subdomain root. Use `/v1/` only for a path mount.
- Both `NUXT_*` values are build-time **and** runtime; keep them in `.env` so
  `deploy.sh` builds with the same values the app runs with.
- `EMAIL_FROM` must be the authenticated sender (or a verified alias),
  otherwise Gmail rewrites the header.

Check the port is free:

```bash
ss -ltnp | grep ":${PORT:-3001}"    # no output = free
```

## A4. First build, PM2, boot unit

```bash
cd ~/apps/<HOST>
set -a; . ./.env; set +a
npm ci --include=dev
npm run build
pm2 start deploy/ecosystem.config.cjs
pm2 save
curl -I "http://127.0.0.1:${PORT:-3001}/"      # expect 200
```

If the app is not online: `pm2 logs merit-web --lines 50`.

Enable start-on-boot **once per server** (as root, because it writes systemd):

```bash
# root
command -v pm2 || $(su - <USER> -c 'command -v pm2')
pm2 startup systemd -u <USER> --hp /home/<USER>
systemctl is-enabled pm2-<USER>          # enabled
```

Then, as the site user:

```bash
su - <USER>
pm2 save
```

`pm2 save` is mandatory — `pm2 resurrect` restores from
`/home/<USER>/.pm2/dump.pm2`, not from memory.

## A5. Point nginx at the app

A `location /` in `nginx.ssl.conf_custom` fails with
`duplicate location "/"` because Hestia's vhost already defines it. Use the
template instead.

```bash
# root
cd /home/<USER>/apps/<HOST>
./deploy/hestia/install-template.sh <HOST> 3001
```

The installer reads `/usr/local/hestia/conf/hestia.conf` and chooses:

| Stack | Port variables | Template dir | Dropdown |
|---|---|---|---|
| `PROXY_SYSTEM=nginx` (nginx → Apache) | `%proxy_port%` / `%proxy_ssl_port%` | `.../web/nginx/` | **Proxy Template** |
| `WEB_SYSTEM=nginx` (standalone + php-fpm) | `%web_port%` / `%web_ssl_port%` | `.../web/nginx/php-fpm/` | Web/Backend template |

Then Hestia → Web → `<HOST>` → edit → select **merit-node** in that dropdown →
Save. Hestia regenerates and reloads nginx.

Verify:

```bash
nginx -t && systemctl reload nginx
curl -I https://<HOST>/                     # 200
```

If the template is not listed, check the installer output for the directory and
compare with the dropdown you opened; PHP-FPM pool templates
(`default`, `no-php`, `PHP_8_3`, `socket`) are a different list.

## A6. Smoke test

Run in this order:

```bash
curl -sS -o /dev/null -w '%{http_code}\n' https://<HOST>/
curl -sS -o /dev/null -w '%{http_code}\n' https://<HOST>/programmes
curl -sS -o /dev/null -w '%{http_code}\n' https://<HOST>/programmes/rpel-ppt
curl -sS -o /dev/null -w '%{http_code}\n' https://<HOST>/this-does-not-exist   # 404
```

Browser checklist:

1. Home hero images and fonts load; no `_nuxt` 404s in the console.
2. Every route: home, programmes, a programme detail, PPA-PPT, about,
   facilities, events, employers, contact, privacy, accreditation.
3. Dark/bright toggle works and survives a reload.
4. BM/EN toggle switches copy.
5. Enquiry form submits and mail arrives at `EMAIL_TO`; accreditation request
   flow works.
6. View source: canonical, OG, Twitter and JSON-LD use `https://<HOST>/…`.
7. No console errors, no mixed content.
8. Lighthouse on `/` and `/programmes` (target 100/100/100).
9. Reboot once and confirm `pm2-<USER>` restores the app.

## A7. Retire an old path (optional)

Only when the new site is signed off. For the legacy `/v1` site on the apex:

1. Root edits `/home/<USER>/conf/web/<APEX>/nginx.ssl.conf_custom`.
2. Replace the old `location ^~ /v1/ { proxy_pass … }` block with
   `deploy/hestia/v1-redirect.conf_custom`; leave other blocks untouched.
3. `nginx -t && systemctl reload nginx`, then:

```bash
curl -I https://<APEX>/v1/                 # 301 -> new host
curl -I https://<APEX>/v1/programmes       # 301 -> new host/programmes
```

4. Stop the old app, keep its files for rollback:

```bash
su - <USER>
pm2 delete <old-app>
pm2 save
```

---

# B. Release update

## B1. Before you touch the server

On the development machine:

```bash
git status                 # commit or stash; the server uses git pull --ff-only
npm run build              # must pass
git push origin main
```

Note the commit you are deploying (`git rev-parse --short HEAD`). Database
migrations do not exist yet; when they do, add a step here.

## B2. Deploy

```bash
ssh root@<SERVER>
su - <USER>
cd ~/apps/<HOST>

cp -a .env .env.bak.$(date +%F-%H%M)     # keep the last known-good config
./deploy/deploy.sh
```

`deploy.sh` does, in order:

1. `git pull --ff-only origin main`
2. `npm ci --include=dev`
3. `npm run build` with the values from `.env`
4. `pm2 startOrReload deploy/ecosystem.config.cjs` (no `--update-env`; the
   process reads `.env` through `node --env-file`)
5. `pm2 save`
6. health check on `http://127.0.0.1:<PORT><BASE_URL>` (up to 30s)

It aborts on a failed build or a health check that is not 200.

The build writes `.output/` in place while the old process is still serving, so
expect a short window (seconds) where a lazily-loaded chunk can 404. Deploy
outside peak hours for anything large.

## B3. Verify

```bash
pm2 list                                   # merit-web online, restarts not climbing
curl -I https://<HOST>/                    # 200
pm2 logs merit-web --lines 30              # no errors
```

Then the browser checks for whatever changed, plus the full smoke test
([A6](#a6-smoke-test)) after a framework or dependency upgrade.

## B4. Roll back

**One release back:**

```bash
cd ~/apps/<HOST>
git log --oneline -5
git checkout <previous-sha>
set -a; . ./.env; set +a
npm ci --include=dev && npm run build
pm2 restart merit-web
curl -I https://<HOST>/
```

Return to the branch afterwards: `git checkout main` (the next `deploy.sh`
needs a branch to pull into).

**Config-only rollback** (`.env`):

```bash
cp -a .env.bak.<timestamp> .env
pm2 restart merit-web
```
PM2 passes `.env` to Node through `--env-file`, so a restart re-reads it. Do not
add `--update-env`: it copies the shell’s environment into PM2 and can shadow the
file with stale or empty values.

**Whole-site rollback to the old `/v1` app:** restore the old
`location ^~ /v1/` proxy block in the apex `nginx.ssl.conf_custom`, reload
nginx, then start the old PM2 app from
`/home/<USER>/web/<APEX>/public_html/v1_app_folder`.

## B5. Config-only changes

| Change | Action |
|---|---|
| `.env` values (SMTP, port, host) | edit, then `pm2 restart merit-web` (no `--update-env`) |
| `NUXT_PUBLIC_SITE_URL` / `NUXT_APP_BASE_URL` | edit `.env`, then `./deploy/deploy.sh` (build-time) |
| nginx template (`deploy/hestia/*`) | re-run `install-template.sh`, then Save the template in Hestia (or `v-rebuild-web-domain <USER> <HOST>`) |
| app port | update `.env` `PORT`, re-run `install-template.sh <HOST> <newport>`, Save/rebuild the domain, restart PM2 |
| new domain | repeat [A1](#a1-dns)–[A5](#a5-point-nginx-at-the-app); one PM2 app can serve several hosts only if their vhosts both proxy to it |

## B6. Apex splash (`https://merit.edu.my/`)

The splash/gateway is a **separate static deployable** at the Hestia apex
docroot. `deploy.sh` never touches it.

```text
Source (repo):  ~/apps/academy.merit.edu.my/splash/current/{index.html,assets/}
Live target:    /home/servai/web/merit.edu.my/public_html/{index.html,assets/}
Backup target:  /home/servai/backups/splash/<UTC timestamp>/
```

Update flow (as `servai`):

```bash
cd ~/apps/academy.merit.edu.my
git pull --ff-only origin main
./deploy/deploy-splash.sh --dry-run   # optional preview
./deploy/deploy-splash.sh
```

- Edit only `splash/current/` in the repo. `splash/variants/` is never deployed.
- The script verifies every `assets/...` reference exists, backs up the previous
  `index.html` + `assets/`, copies both, compares files on disk, and checks
  `https://merit.edu.my/` returns 200.
- It never touches `/journal`, `/tech`, `/v1_app_folder` or other apex content.
- Run as `servai`, never root (ownership). Do not edit `public_html/index.html`
  directly by FTP; if you must patch on the server, copy the change back to
  `splash/current/` and commit it.
- Rollback: copy the previous `index.html` and `assets/` from the timestamped
  backup folder back to `public_html/`.
- Detail: `splash/README.md`.

---

# C. Troubleshooting

| Symptom | Cause / fix |
|---|---|
| `502 Bad Gateway` | app down or wrong port. `pm2 list`, `pm2 logs merit-web`, `ss -ltnp \| grep <port>`, check `PORT` in `.env` vs the template. |
| Site works on `127.0.0.1:<port>` but not through nginx | template not selected, or wrong `listen` variable for the stack (see [A5](#a5-point-nginx-at-the-app)). |
| `nginx: [emerg] duplicate location "/"` | a `location /` was added to `*_custom`; use the template instead. |
| `_nuxt` assets 404 | build used a different base path than the vhost. Rebuild with `NUXT_APP_BASE_URL=/` and make sure `proxy_pass` has no trailing slash. |
| Let's Encrypt: `DNS record for … doesn't exist` | alias without DNS. Clear the alias or add the record, then retry. |
| Let's Encrypt: HTTP 404 on `/.well-known/acme-challenge/...` | Check `merit-node.tpl/.stpl` for a `location ^~ /.well-known/acme-challenge/` block — it overrides Hestia's regex challenge include. Remove it from the templates, reinstall, rebuild the domain (`v-rebuild-web-domain <USER> <HOST>`), and retry. |
| `Permission denied (publickey)` | you nested `ssh root@…` inside an existing shell. |
| `Permission denied` when creating files under `web/<HOST>` | Hestia domain dir is read-only; use `~/apps/<HOST>`. |
| Commands after `su - <USER>` vanish | the password prompt consumed the pasted lines. Run commands one block at a time, or already be that user. |
| PM2 list empty as root | PM2 runs per user; use `su - <USER> -c 'pm2 list'`. |
| Apps missing after reboot | `systemctl is-enabled pm2-<USER>`; then `su - <USER>` → `pm2 resurrect` → `pm2 save`. |
| `npm ci` fails on Node version | install Node 20.19+/22.x. |
| Enquiry form 500 | missing/invalid SMTP values; `pm2 logs merit-web`. `EMAIL_FROM` must match the authenticated sender. |

---

# D. Gotchas

- **Never edit generated** `conf/web/<HOST>/nginx.conf` or `nginx.ssl.conf`;
  Hestia overwrites them. Only `*_custom` and templates persist.
- **ACME / Let's Encrypt:** Hestia answers HTTP-01 challenges with its regex
  include (`nginx.conf_letsencrypt` / `nginx.ssl.conf_letsencrypt`). Never add a
  `location ^~ /.well-known/acme-challenge/` block to `merit-node.tpl/.stpl` —
  a `^~` prefix location overrides that regex include and returns 404, breaking
  certificate issuance and renewal. (Fixed 2026-12-19: the buggy block that had
  been in both templates was removed; the live server copy was patched and
  `academy.merit.edu.my` rebuilt/verified.)
- **Nitro does not read `.env` in production**; PM2 passes `--env-file`.
- **Do not run `npm`/`pm2` as root**; use the site user. Root only for templates
  and systemd.
- **`npm run build` needs devDependencies** (`tailwindcss`, `color-mode`), hence
  `npm ci --include=dev`.
- **Hestia backups** cover `public_html`; the app and `.env` live in
  `~/apps/<HOST>`. Include that folder in your own backup or escrow the repo +
  `.env`.
- **Template upgrades**: custom files in
  `/usr/local/hestia/data/templates/web/nginx{/php-fpm}` survive Hestia updates;
  don't edit Hestia's `default.*`.

---

# E. Files in this kit

```text
deploy/
  README.md                    this runbook (fresh + release + splash)
  deploy.sh                    pull → install → build → PM2 reload → health check
  deploy-splash.sh             deploy splash/current → apex public_html + backup + verify
  ecosystem.config.cjs         PM2 app "merit-web", port from .env
  env.production.example       .env template
  hestia/
    merit-node.tpl             HTTP vhost template (proxy to Node)
    merit-node.stpl            HTTPS vhost template (proxy to Node)
    install-template.sh        detects proxy/standalone, installs with the right ports
    v1-redirect.conf_custom    apex snippet: 301 /v1/* -> the new host
```

App source lives in the repo; the apex splash source is `splash/current/` (see
`splash/README.md`).
