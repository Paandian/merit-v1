# Deployment — Merit Skills Academy website

**Status:** not yet deployed as of 2026-12-07.
**Target:** `https://merit.edu.my/v1/` (Nuxt base URL is `/v1/`).
**Server:** DigitalOcean droplet, Nginx in front, PM2 running Nitro.

Anything marked **TBD** is not verified yet. Do not guess server details.

---

## 1. What runs where

```text
Browser
  └─ https://merit.edu.my/v1/…          Nginx (TLS)
       └─ proxy_pass http://127.0.0.1:3000
            └─ PM2 "merit-v1" → node .output/server/index.mjs
```

- The app is not served at the domain root; `/v1/` is part of `app.baseURL`.
- Nginx must pass the original path **without stripping** `/v1/`, because the
  build routes under `/v1/`.
- Nitro listens on `NITRO_HOST=127.0.0.1`, `PORT=3000` (see
  `ecosystem.config.cjs`).

---

## 2. Knowns

| Item | Value |
|---|---|
| Repo | `https://github.com/Paandian/merit-v1.git` |
| Branch | `main` |
| App dir on server | `/var/www/merit-v1` (per `deploy.sh`) |
| PM2 app name | `merit-v1` |
| Port | `3000` (loopback only) |
| Node | Nuxt 4 needs **Node 20.19+ or 22.x** — `deploy.sh` currently only checks 18, see §7 |
| Build | `npm run build` → `.output/` |
| Restart | `pm2 restart merit-v1` |
| Logs | `./logs/output.log`, `./logs/error.log`; `pm2 logs merit-v1` |

---

## 3. Open questions for the server owner

Fill these in before touching production:

- [ ] Droplet public IP, region, OS image.
- [ ] SSH user and key path.
- [ ] Is `merit.edu.my` apex or `www` the canonical host? Who redirects?
- [ ] Current DNS records (A / AAAA / CNAME / CAA / MX / TXT).
- [ ] Is TLS already issued (Certbot/Let's Encrypt)? Where do the certs live?
- [ ] Current Nginx site file (full contents) and whether it is a PHP or Node
      vhost today.
- [ ] Existing app currently on `3000` or other ports; `pm2 list`.
- [ ] Firewall: 80/443 open, 3000 closed externally.
- [ ] Where `.env` lives on the server and whether SMTP is configured.
- [ ] Does the enquiry mailer need SPF/DKIM/DMARC entries for `merit.edu.my`?
- [ ] MySQL present? (Not needed for this deploy; it is future work.)

---

## 4. Pre-flight (local)

```powershell
git status                 # should be clean
npm run build              # must pass
```

Commit and push first. `deploy.sh` runs `git pull origin main`, so anything
uncommitted will not reach the server.

---

## 5. First deploy

```bash
# as the deploy user
sudo mkdir -p /var/www && sudo chown "$USER":"$USER" /var/www
git clone https://github.com/Paandian/merit-v1.git /var/www/merit-v1
cd /var/www/merit-v1
cp .env.example .env       # then fill SMTP values, save, chmod 600
chmod +x deploy.sh
./deploy.sh
```

`deploy.sh` pulls, installs, builds, starts/restarts PM2 and saves the process
list.

Then confirm the app answers locally:

```bash
curl -I http://127.0.0.1:3000/v1/
pm2 status
```

---

## 6. Nginx

Sketch — adapt to the existing vhost, do not paste blind:

```nginx
location /v1/ {
    proxy_pass http://127.0.0.1:3000;
    proxy_http_version 1.1;
    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;
    proxy_set_header Upgrade $http_upgrade;
    proxy_set_header Connection "upgrade";
}
```

Notes:

- Do **not** add a trailing slash to `proxy_pass` (it would strip `/v1/`).
- Nuxt already serves hashed assets under `/v1/_nuxt/`; cache those long, keep
  HTML uncached.
- If the root site is something else, keep it and only add the `/v1/` block.
- Test before reload: `sudo nginx -t && sudo systemctl reload nginx`.

---

## 7. Fix `deploy.sh` before first run

`NODE_MIN_VERSION=18` is below what Nuxt 4 requires (20.19+). Either upgrade
the check or confirm the droplet already has Node 22 LTS:

```bash
node -v   # expect v20.19+ or v22.x
```

---

## 8. Smoke test after deploy

1. `https://merit.edu.my/v1/` renders, hero images load, no `/_nuxt` 404s.
2. Navigate every route: programmes, a programme detail, PPA-PPT, about,
   facilities, events, employers, contact, privacy, accreditation, 404.
3. Dark/bright toggle changes the page and survives a reload.
4. BM/EN toggle switches copy.
5. Enquiry form posts to `/v1/api/consultation` and mail arrives at
   `EMAIL_TO`.
6. Accreditation request flow opens and submits.
7. View source: canonical URLs, JSON-LD, robots meta; `/v1/?theme=editorial`
   is `noindex`.
8. No console errors; no mixed content.
9. Lighthouse on `/v1/` and `/v1/programmes`.

---

## 9. Rollback

```bash
cd /var/www/merit-v1
git log --oneline -5
git checkout <previous-good-sha>
npm ci
npm run build
pm2 restart merit-v1
```

Previous release also exists as git tags on the repo (`pre-redesign-2026-12-07`).
Local rollback copies (not on the server): `archive/`.

---

## 10. Updates after the first deploy

```bash
cd /var/www/merit-v1 && ./deploy.sh
```

Then repeat §8, at minimum the home page, one programme page and the enquiry
form.
