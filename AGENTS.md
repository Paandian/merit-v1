# AGENTS.md — Merit Skills Academy website

Instructions for coding agents working in this repo. Read this before changing
the site.

**Start here:** [`doc/HANDOFF-2026-12-19.md`](doc/HANDOFF-2026-12-19.md) ·
**Backlog:** [`doc/TASKS.md`](doc/TASKS.md) · **Architecture:** [`doc/architecture.md`](doc/architecture.md)

Previous handoffs: [`doc/HANDOFF-2026-12-08.md`](doc/HANDOFF-2026-12-08.md),
[`doc/HANDOFF-2026-12-07.md`](doc/HANDOFF-2026-12-07.md).

---

## 1. What this project is

Nuxt 4 / Vue 3 / Nitro site for Merit Skills Academy Sdn Bhd, a JPK-accredited
TVET centre (L02145) in Skudai, Johor. Live at `https://academy.merit.edu.my/`;
the build mount point is env-driven (`NUXT_APP_BASE_URL`, default `/v1/` for
legacy builds).

Current programme scope: F&B and computer systems. The IA is multi-school ready,
but do not market unverified schools or programmes.

---

## 2. Commands

```powershell
npm install
npm run dev          # dev server
npm run build        # production build
npm run start        # runs the built Nitro server (port 3000)
node .output/server/index.mjs
```

If port 3000 is occupied:

```powershell
$c = Get-NetTCPConnection -LocalPort 3000 -State Listen
Stop-Process -Id $c.OwningProcess -Force
```

Convert new PNG masters to WebP:

```powershell
powershell -ExecutionPolicy Bypass -File public\images\site\heroes\convert-generated.ps1
```

Deploy the **academy app** (on the droplet, as `servai`):

```bash
cd ~/apps/<HOST> && ./deploy/deploy.sh
```

Deploy the **apex splash** (`https://merit.edu.my/` root index; only when
`splash/current/` changes):

```bash
cd ~/apps/<HOST> && ./deploy/deploy-splash.sh
```

`deploy.sh` does not publish the splash; `deploy-splash.sh` does not touch the
academy app. Edit splash content only under `splash/current/` (never FTP the
live file). The mount point and public origin are build-time:
`NUXT_APP_BASE_URL` (default `/v1/`) and `NUXT_PUBLIC_SITE_URL`. See
`deploy/README.md` and `splash/README.md`.

---

## 3. Architecture map

- `app/app.vue` — shell, theme switch, locale, SEO.
- `app/assets/css/main.css` — the whole design system and Aboard theme.
- `app/components/` — header, footer, home sections, page hero, forms.
- `app/data/site-content.ts` — EN/BM copy.
- `app/data/programmes.ts` — programme codes, levels, statuses.
- `app/data/facilities.ts` — facilities.
- `app/data/home-hero.ts` — three home hero slides and captions.
- `app/composables/useSiteMeta.ts` — absolute canonical/OG URLs for the deploy target.
- `app/pages/` — routes.
- `server/api/consultation.post.ts` — enquiry endpoint.
- `deploy/` — production kit: PM2, Hestia nginx templates, `deploy.sh` (app), `deploy-splash.sh` (apex splash).
- `splash/current/` — the only published apex splash (`index.html` + `assets/`); `splash/variants/` is reference only.
- `splash/README.md` — splash source and deploy/backup rules.
- `resources/private/accreditation/` — originals; never publish.
- `archive/` — rollback copies; gitignored.

---

## 4. Design rules

- Default theme is **Aboard adaptation**, class `.theme-aboard`.
- Editorial fallback is `?theme=editorial` and must stay noindex.
- Display: **Fraunces 300**. Do not bold it.
- Body: **Work Sans 16px / 1.65**.
- Labels/metadata: **IBM Plex Mono**, uppercase, letter-spaced.
- Palette: bone `#FFFEFB`, linen `#F3F2EE`, corporate orange `#F05822`,
  action `#C2461B`, warm graphite `#1A1310`.
- No green surfaces. No Deep Forest.
- No shadows, no glows, no decorative gradients. Scrims over photography are
  allowed and required for legibility.
- One action colour per view.
- Pill nav, pill CTAs, 12px cards, 1px hairlines.
- Home hero: full-bleed, no rounded corners, warm-black overlay, proof strip
  over the image.
- Vertical section labels only at 1420px and wider.

**Dark mode.** The top-bar sun/moon button toggles `@nuxtjs/color-mode`, which
puts `.dark` on `<html>`. Because `.theme-aboard` re-declares the token set on
the app shell, any new token must also be mapped in the `html.dark
.theme-aboard` block or the toggle silently stops working. Dark palette: warm
graphite surfaces (`#14100d` page, `#1c1714` cards), cream ink, same single
orange accent. No green cast.

**Do not reintroduce:** `section--pine`, the green section, the triptych hero,
hover-pause on the hero loop, or rounded home-hero corners.

---

## 5. Motion

- Hero entrance: staggered rise/stand-up; image fades and settles.
- Scroll reveal: 700ms, `translateY` + small `scaleY`, stagger delays.
- Header: background fades in first (260ms), then geometry shrinks (620ms,
  90–110ms delay).
- Home hero loop: 6s hold, 2s dissolve, 18s cycle.
- All motion must respect `prefers-reduced-motion`.

Never leave content permanently hidden if JavaScript/IntersectionObserver fails.
`reveal.client.ts` reveals in-view elements immediately and falls back under
reduced motion.

---

## 6. Content truth

Source of truth: brochure + client's December 2026 programme list.

Confirmed: L02145, founded 2003, official address, programme codes/statuses,
PPA-PPT active areas.

Do not invent or publish:

- fees or intakes
- staff names or bios
- partner logos or claims
- hostel/transport details
- accreditation validity dates or numbers
- floor-plan details

Pending facts are listed in `doc/TASKS.md`. If a page needs a number that is not
confirmed, use a holding line or omit it.

Address everywhere:

> No. 36A & 38A, Jalan Pulai 22, Taman Pulai Utama, 81300 Skudai, Johor.

---

## 7. Images

- PNG masters and WebP derivatives sit together under `public/images/site/`.
- The site reads **WebP**. Never point a template at a PNG master.
- Home hero slides: `home-hero-service|network|assessment.webp`.
- Prompt pack: `resources/design/prompt-templates/MSA-IMAGE-PROMPTS.md`.
- Accreditation certificates: **never publish, preview or link the files**.
  The accreditation page is a listing only; verification is by JPK or at the
  office. The only public certificate images are the clearly labelled
  `sample-skm-certificate.png` and `sample-skm-ppt-certificate.png`, both with
  dummy data.

---

## 8. Enquiry form

Needs `.env` SMTP values. Without them the production form fails. Do not commit
`.env`.

Required keys: `EMAIL_SMTP_HOST`, `EMAIL_SMTP_PORT`, `EMAIL_SMTP_USER`,
`EMAIL_SMTP_PASS`, `EMAIL_FROM`, `EMAIL_TO`.

---

## 9. Definition of done

For a UI change:

1. `npm run build` passes.
2. Check 390 / 768 / 1024 / 1440 widths; no horizontal overflow.
3. Keyboard focus and reduced-motion behaviour still work.
4. Lighthouse accessibility/best-practices/SEO remain 100 on the touched page.
5. Content is factually safe per §6.
6. Update `doc/changelog.md` and, if the task board changed, `doc/TASKS.md`.

For deployment: build, `pm2 restart`, then smoke-test `/v1/`, the enquiry form
and the accreditation request flow.

---

## 10. Current status

**Live:** `https://academy.merit.edu.my/` on the DigitalOcean droplet
`167.99.71.136` (HestiaCP 1.10.10, user `servai`, PM2 `merit-web` on
`127.0.0.1:3001`). The old `merit.edu.my/v1` 301-redirects to it.

The Aboard redesign, hero loop, Merit Techlab footer credit, contact map modal
and listing-only accreditation page with two dummy SKM samples are live
(`0aa1917`, server repo pulled to `9dd04c9` for the splash workflow). SMTP
works; the password was rotated and the final live test passed. The Hestia
ACME template fix is live and the server templates are patched. The server
`.env` is not in git; the real app is `~/apps/academy.merit.edu.my` (not
`~/web`). `merit-pos` is a separate PM2 app — do not touch it from this repo.
The apex splash is `splash/current/`, deployed via `./deploy/deploy-splash.sh`
(backup at `~/backups/splash/`); `splash/variants/` is never deployed.

Next: full live smoke test, reboot test, MySQL/admin and route-based BM/EN.
See `doc/TASKS.md` and `doc/HANDOFF-2026-12-19.md`.

