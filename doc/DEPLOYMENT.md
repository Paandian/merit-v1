# Deployment — Merit Skills Academy website

**Status:** live on `https://academy.merit.edu.my/` since 2026-12-08.
**Target:** `https://academy.merit.edu.my/`.
**Existing site:** `https://merit.edu.my/v1/` — to be retired with a 301
redirect to the subdomain (see `deploy/README.md` §6).

The step-by-step runbook is [`deploy/README.md`](../deploy/README.md): part A is
a fresh deployment, part B is a release update (deploy, verify, roll back), plus
a troubleshooting table. This file is the factual summary for future agents.

---

## 1. Verified server facts (2026-12-08)

| Item | Value |
|---|---|
| Droplet IP | `167.99.71.136` |
| DNS | DigitalOcean nameservers (`ns1/ns2/ns3.digitalocean.com`) |
| Panel | HestiaCP 1.10.10, `https://panel.merit.edu.my:8083` |
| Hestia admin | `paandian` |
| Hestia user | `servai` (owns `merit.edu.my`) |
| SSH | `ssh root@merit.edu.my`, then `su - servai` |
| Web server | Nginx standalone + PHP-FPM (backend template `default`) |
| TLS | Let's Encrypt, HSTS on; apex + `www` |
| Node | v20.20.2 (fine for Nuxt 4) |
| PM2 | runs as `servai` only; root has no PM2 daemon |

Existing app (must not be disturbed):

```text
/home/servai/web/merit.edu.my/public_html/v1_app_folder
PM2 name: merit-v1   port 3000   git repo, .env present
nginx: location ^~ /v1/ -> http://127.0.0.1:3000/   (trailing slash strips /v1)
```

Other vhost content: `/journal/` (OJS, PHP 8.3-FPM) on the apex.

---

## 2. Target layout

```text
merit.edu.my/v1              -> 127.0.0.1:3000   existing, untouched
<HOST>.merit.edu.my/         -> 127.0.0.1:3001   new site

/home/servai/web/<HOST>/public_html   Hestia docroot (ACME only)
/home/servai/apps/<HOST>              git checkout + .env (outside docroot)
PM2 name: merit-web
```

DNS: one `A` record `<HOST>` → `167.99.71.136` (TTL 3600). No CNAME to the apex.

---

## 3. Why a Hestia template, not `nginx.ssl.conf_custom`

The generated Hestia vhost already declares `location /`. Adding a second one in
`nginx.ssl.conf_custom` fails with `nginx: [emerg] duplicate location "/"`.
The kit therefore ships `deploy/hestia/merit-node.tpl` + `.stpl` and
`install-template.sh`, which are selected as the domain's NGINX template.
The existing `/v1/` block on the apex keeps working because it uses a distinct
prefix location, so it was never a problem there.

---

## 4. Build configuration

`nuxt.config.ts` now takes the mount point from the environment:

```text
NUXT_APP_BASE_URL      default /v1/     (subdomain deploy: /)
NUXT_PUBLIC_SITE_URL   default https://merit.edu.my
```

Canonical, OG, Twitter and JSON-LD URLs come from `useSiteMeta()` and follow
both values. A default build is still `/v1/`; the subdomain build sets `/`.

---

## 5. Coexisting apps

The apex vhost also serves `merit.edu.my/journal/` (OJS, PHP 8.3-FPM) and
`merit.edu.my/tech`. The new site does not touch either: separate Hestia domain,
separate vhost, separate port and PM2 process. Verify after deploy:

```bash
curl -sS -o /dev/null -w '%{http_code}\n' https://merit.edu.my/journal/
curl -sS -o /dev/null -w '%{http_code}\n' https://merit.edu.my/tech
curl -sS -o /dev/null -w '%{http_code}\n' https://merit.edu.my/v1/
```

## 6. Open items

- [x] Choose the subdomain name — `academy.merit.edu.my`.
- [x] DNS A record → `167.99.71.136` (confirmed by `nslookup`).
- [x] Create the Hestia domain with Let's Encrypt (Issued To: academy.merit.edu.my).
- [x] Deploy the app (PM2 `merit-web`, 127.0.0.1:3001) and switch the Hestia
      Proxy Template to `merit-node`.
- [x] Confirm `/journal` and `/tech` still respond on the apex.
- [ ] SMTP credentials for the enquiry form. The old app's `.env` has no
      `EMAIL_*` values, so it never sent mail; use a Google Workspace app
      password for the sending account (or an SMTP relay) and set all six keys.
- [ ] Full smoke test of every route, dark mode, BM/EN, enquiry and
      accreditation request.
- [ ] Reboot test: confirm `pm2-servai` restores `merit-web` after an actual boot.
- [x] Retire `/v1`: 301 applied, paths preserved, `pm2 delete merit-v1`, `pm2 save`.
- [ ] Lighthouse pass on the live host.

See `deploy/README.md` and `doc/HANDOFF-2026-12-08.md`.
