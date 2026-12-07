# Deployment kit — Merit Skills Academy website

One runbook for the new subdomain. The existing `merit.edu.my/v1` site is not
touched: it stays on PM2 `merit-v1`, port `3000`. The new site runs beside it on
PM2 `merit-web`, port `3001`.

```text
merit.edu.my/v1            -> 127.0.0.1:3000  (existing, untouched)
<HOST>.merit.edu.my/       -> 127.0.0.1:3001  (this kit)
```

---

## 0. Pick the host

Candidates, in order of fit:

| Host | Why |
|---|---|
| `academy.merit.edu.my` | Reads as "Merit Skills Academy"; matches the brand. **Recommended.** |
| `www.merit.edu.my` | Natural long-term home; already exists as an alias of the apex, so it needs a real vhost. Best when this becomes the main site. |
| `skills.merit.edu.my` | Short, memorable, describes the offer. |
| `learn.merit.edu.my` | Action-oriented; good for course marketing. |
| `v2.merit.edu.my` | Neutral staging name if this is a preview before a rename. |

Whatever you pick, it must appear in every command below as `<HOST>`.

---

## 1. DNS (DigitalOcean)

Add one record:

| Type | Host | Value | TTL |
|---|---|---|---|
| A | `academy` (or chosen name) | `167.99.71.136` | 3600 |

Then confirm propagation from your laptop:

```bash
nslookup academy.merit.edu.my
```

Do not add a CNAME to `merit.edu.my` — that would resolve to the apex and hit
the old vhost.

Existing records (from the DNS export): apex + `mail`, `webmail`, `daftar`,
`mssql`, `panel` A records → `167.99.71.136`; CNAMEs for `www`, `ftp`,
`cf.www`; Google MX; SPF/DKIM/DMARC TXT; DigitalOcean NS. Nothing there needs
to change.

---

## 2. Hestia: create the web domain

Hestia → **WEB** → **Add Web Domain** (user `servai`):

- Domain: `<HOST>`
- IP: `167.99.71.136`
- **Enable SSL** ✅
- **Use Let's Encrypt** ✅
- **Enable automatic HTTPS redirection** ✅
- **HSTS** ✅ (the apex already has it)
- Aliases: leave empty (or add `www.<HOST>` later)
- DNS: leave off — DNS is at DigitalOcean

Save. Hestia creates:

```text
/home/servai/web/<HOST>/public_html     (not used by the app; keeps ACME happy)
/home/servai/conf/web/<HOST>/           (generated configs + custom includes)
```

Wait for the Let's Encrypt cert to be issued before continuing
(`https://<HOST>` should show the Hestia default page). If issuance fails,
fix DNS first — do not switch templates yet.

---

## 3. Put the app on the server

```bash
ssh root@merit.edu.my
su - servai
mkdir -p ~/apps/<HOST>
cd ~/apps/<HOST>
git clone https://github.com/Paandian/merit-v1.git .
cp deploy/env.production.example .env
nano .env          # set the host, port and SMTP values
chmod 600 .env
```

The app lives outside `/home/servai/web/<HOST>/` on purpose: Hestia keeps the
domain folder itself non-writable (`dr-xr-x--x`), and `node_modules` should not
end up inside Hestia backups. `public_html` stays for ACME only.

`.env` must contain:

```dotenv
NODE_ENV=production
PORT=3001
NITRO_HOST=127.0.0.1
NUXT_APP_BASE_URL=/
NUXT_PUBLIC_SITE_URL=https://<HOST>
EMAIL_SMTP_HOST=...
EMAIL_SMTP_PORT=587
EMAIL_SMTP_USER=...
EMAIL_SMTP_PASS=...
EMAIL_FROM="Merit Website <no-reply@merit.edu.my>"
EMAIL_TO=operation@merit.edu.my
```

Check the port is free first:

```bash
ss -ltnp | grep -E ':3000|:3001'   # 3000 = old site, 3001 must be empty
```

Build and start:

```bash
set -a; . ./.env; set +a
npm ci --include=dev
npm run build
pm2 start deploy/ecosystem.config.cjs
pm2 save
curl -I http://127.0.0.1:3001/
```

`curl` should return `HTTP/1.1 200`. If not: `pm2 logs merit-web`.

---

## 4. Point nginx at the app

The default Hestia vhost already owns `location /`, so adding a second one in
`nginx.ssl.conf_custom` fails with `duplicate location "/"`. Use a template.

```bash
# on the repo copy on the server, as root
cd /home/servai/apps/<HOST>
./deploy/hestia/install-template.sh <HOST> 3001
```

The installer reads `/usr/local/hestia/conf/hestia.conf` and picks the right
mode automatically:

| Stack | Port variables | Template dir | Dropdown |
|---|---|---|---|
| `PROXY_SYSTEM=nginx` (nginx → Apache) | `%proxy_port%` / `%proxy_ssl_port%` | `.../web/nginx/` | **Proxy Template** |
| `WEB_SYSTEM=nginx` (standalone + php-fpm) | `%web_port%` / `%web_ssl_port%` | `.../web/nginx/php-fpm/` | Web/Backend template |

On this droplet the first row applies. In Hestia → Web → `<HOST>` → edit, open
the **Proxy Template** dropdown (below *Backend Template PHP-FPM*), choose
**merit-node**, save.

Hestia rebuilds the vhost. Verify:

```bash
sudo nginx -t
sudo systemctl reload nginx
```

The app should now answer on `https://<HOST>/`.

Only a `merit-node.tpl`/`.stpl` pair is added to the template directory; nothing
existing is modified, and Hestia upgrades do not touch that folder.

---

## 5. Smoke test

1. `https://<HOST>/` — home renders, hero images load, no `_nuxt` 404s.
2. Every route: `/programmes`, a programme detail, `/programmes/rpel-ppt`,
   `/about`, `/facilities`, `/events`, `/employers`, `/contact`, `/privacy`,
   `/accreditation`, and a 404 URL.
3. Dark/bright toggle changes the page and survives a reload.
4. BM/EN toggle switches copy.
5. Enquiry form posts and the email arrives at `EMAIL_TO`.
6. View source: canonical/OG/JSON-LD show `https://<HOST>/…`, not
   `merit.edu.my/v1`.
7. `https://<HOST>/robots.txt` and `sitemap` if present.
8. No console errors, no mixed content.
9. Lighthouse on `/` and `/programmes`.
10. Old site still fine: `https://merit.edu.my/v1/`.
11. Coexisting apps untouched: `https://merit.edu.my/journal/` (OJS) and
    `https://merit.edu.my/tech` return the same as before the deploy.

Why they are safe: the new site gets its own Hestia domain and vhost, its own
port (3001) and its own PM2 process. Nothing under
`conf/web/merit.edu.my/` is edited, no apex nginx directive changes, and the
`merit-node` template is only applied to the new domain.

---

## 6. Retire the old `/v1` site

Once `https://<HOST>/` is signed off and smoke-tested, point the old path at the
new host so existing links and bookmarks keep working:

1. Edit the apex vhost custom include as root:
   `/home/servai/conf/web/merit.edu.my/nginx.ssl.conf_custom`
2. Replace the `/v1/` proxy block with the contents of
   `deploy/hestia/v1-redirect.conf_custom`. Leave the `/journal/` block alone.
3. Check and reload:

```bash
nginx -t && systemctl reload nginx

curl -I https://merit.edu.my/v1/
curl -I https://merit.edu.my/v1/programmes
# both: 301 -> https://<HOST>/...
```

4. Only after the redirects work, stop the old app so port 3000 is free:

```bash
su - servai
pm2 delete merit-v1
pm2 save
```

Keep `public_html/v1_app_folder` on disk for a while as a rollback (it is not
served once PM2 is gone). The redirect is a permanent 301, which is what search
engines need; the new build already emits `https://<HOST>/…` canonicals.

---

## 7. Future updates

```bash
ssh root@merit.edu.my
su - servai
cd ~/apps/<HOST>
./deploy/deploy.sh
```

It pulls `main`, installs, builds with the values in `.env`, reloads PM2 and
prints a health check. No config edits needed after the first setup.

To roll back one release:

```bash
git log --oneline -5
git checkout <previous-sha>
set -a; . ./.env; set +a
npm ci --include=dev && npm run build
pm2 restart merit-web
```

---

## 8. Notes and gotchas

- **Never edit generated files** in `conf/web/<HOST>/nginx.conf` or
  `nginx.ssl.conf`; Hestia overwrites them. Only `*_custom` includes and
  templates persist.
- **ACME**: both template files serve `/.well-known/acme-challenge/` from
  `public_html`, so renewals survive the proxy.
- **baseURL**: the app is built with `NUXT_APP_BASE_URL=/`. If it were mounted
  under a path, nginx must not strip that path (`proxy_pass` without a trailing
  slash).
- **Do not run `npm`/`pm2` as root.** Hestia's `servai` owns the app and the
  PM2 daemon (`root` shows no PM2 processes).
- **Node**: 20.20.2 on the server — fine for Nuxt 4. PM2 loads `.env` through
  `node --env-file`, because Nitro does not read `.env` in production.
- **Ports**: keep 3000 for the old `/v1` app until it is retired. If the new app
  moves ports, update `.env`, the Hestia template and the nginx template stay in
  sync through `install-template.sh <HOST> <port>`.
- **Backups**: Hestia's backup covers `public_html`; the app and `.env` live in
  `~/apps/<HOST>`. Add that folder to your backup set or keep the repo +
  `.env` escrowed.

---

## 9. Files in this kit

```text
deploy/
  README.md                    this runbook
  deploy.sh                    pull → install → build → PM2 reload → health check
  ecosystem.config.cjs         PM2 app "merit-web", port from .env
  env.production.example       .env template
  hestia/
    merit-node.tpl             HTTP vhost template (proxy to Node)
    merit-node.stpl            HTTPS vhost template (proxy to Node)
    install-template.sh        detects proxy/standalone and installs with the right ports
    v1-redirect.conf_custom    apex snippet: 301 /v1/* -> the new host
```
