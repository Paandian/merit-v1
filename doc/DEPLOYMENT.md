# Deployment — Merit Skills Academy website

**Status:** new subdomain not deployed yet (as of 2026-12-08).
**Target:** `https://<HOST>.merit.edu.my/` (to be chosen; recommended
`academy.merit.edu.my`).
**Existing site:** `https://merit.edu.my/v1/` — leave running.

The step-by-step runbook is [`deploy/README.md`](../deploy/README.md). This file
is the factual summary for future agents.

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
/home/servai/web/<HOST>/app           git checkout + .env (outside docroot)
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

## 5. Open items

- [ ] Choose the subdomain name.
- [ ] Add the DNS record and create the Hestia domain (SSL first).
- [ ] SMTP credentials for the enquiry form (app password).
- [ ] Deploy the app, switch the Hestia template, smoke test.
- [ ] Decide whether `/v1/` is retired later; if so, add a redirect.

See `deploy/README.md` for the exact commands.
