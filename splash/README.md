# Apex splash / gateway (`www.merit.edu.my`)

This folder holds the static gateway page that is the **index of `https://merit.edu.my/`** (the apex domain), separate from the Nuxt academy app at `https://academy.merit.edu.my/`.

The live splash links to:

- Academy — currently `/v1`, which 301-redirects to `https://academy.merit.edu.my/`
- `https://www.mantap.work`
- `/tech`
- `/journal`

## Active source — edit here only

```text
splash/current/
  index.html
  assets/
    logo.png
    hero-bg.png
    card-journal.png
    card-mantap.png
    card-technovation.png
    v1/...
```

Only **`splash/current/`** is deployed. Files under `splash/variants/` are kept for reference and are never published.

## How to change the splash

1. Edit `splash/current/index.html` and/or add assets under `splash/current/assets/` in this repo.
2. Commit and push `main`.
3. On the droplet, pull and deploy the splash only:

   ```bash
   ssh root@merit.edu.my
   su - servai
   cd ~/apps/academy.merit.edu.my
   git pull --ff-only origin main
   ./deploy/deploy-splash.sh
   ```

   The splash script deploys from `splash/current/` only. It does **not** need `npm run build` or a PM2 reload.

Preview without changing production:

```bash
./deploy/deploy-splash.sh --dry-run
```

If `splash/current` changed only, `./deploy/deploy.sh` also pulls the repo but does not publish the splash. Run `./deploy/deploy-splash.sh` explicitly after the pull (or after `deploy.sh`) whenever the splash changed.

## What the splash deploy does

`deploy/deploy-splash.sh`:

- checks that every relative `assets/...` reference in `splash/current/index.html` exists;
- backs up the previous `public_html/index.html` and `public_html/assets/` to
  `/home/servai/backups/splash/<UTC timestamp>/`;
- copies `splash/current/index.html` to
  `/home/servai/web/merit.edu.my/public_html/index.html` atomically;
- copies `splash/current/assets/*` to
  `/home/servai/web/merit.edu.my/public_html/assets/`;
- compares the deployed files on disk; and
- checks `https://merit.edu.my/` returns HTTP 200.

It never touches `/journal`, `/tech`, `/v1_app_folder`, `misc`, or other apex content.

Do **not** run it as root; run as `servai` so file ownership stays correct.

## Variants

- `splash/variants/20261209-pre/` — the "pre" variant from 2026-12-09 (not live).
- `splash/variants/legacy/` — older splash experiments (`index.html`, `v2.html`, `v3.html`, `stitch/`).

The live version on 2026-12-19 matched the former `splash/20261209/post`; that folder was promoted to `splash/current/`.

## Notes

- The splash is a static page at the Hestia apex docroot; it is not part of the Nuxt/Node build.
- It currently uses browser-loaded Google Fonts and Tailwind CDN (`cdn.tailwindcss.com`). That is fine for the online apex page; the academy app itself does not depend on it.
- Do not edit the production `public_html/index.html` directly by FTP. If an emergency server-side fix is unavoidable, copy the change back into `splash/current/` and commit it so the repo stays the source of truth.

## Backup / rollback

Backups are timestamped under `/home/servai/backups/splash/`. To roll back manually, copy the previous `index.html` and `assets/` from the chosen backup folder back to `/home/servai/web/merit.edu.my/public_html/`.
