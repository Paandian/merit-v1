# Merit Skills Academy — Website

Nuxt 4 / Vue 3 website for Merit Skills Academy Sdn Bhd, a JPK-accredited training centre (L02145) in Skudai, Johor.

## Stack

- Nuxt 4 (Vue 3) with SSR
- Tailwind CSS
- Nuxt server routes (Nitro)
- PM2 + Nginx on the DigitalOcean droplet
- MySQL is planned for lead storage and the admin view

## Local development

```bash
npm install
npm run dev
```

The local dev server is configured for the `/v1/` base path:

```text
http://localhost:3000/v1/
```

## Production

**Live:** <https://academy.merit.edu.my/> — DigitalOcean droplet, HestiaCP,
PM2 `merit-web` on `127.0.0.1:3001`. The old `merit.edu.my/v1` 301-redirects to
the subdomain.

The mount point is build-time env:

```bash
NUXT_APP_BASE_URL=/ NUXT_PUBLIC_SITE_URL=https://academy.merit.edu.my npm run build
```

Updates and first-time setup: [`deploy/README.md`](deploy/README.md).

The apex gateway/splash at `https://merit.edu.my/` is a separate static
deployable. Edit `splash/current/` only and deploy it separately:

```bash
cd ~/apps/academy.merit.edu.my && ./deploy/deploy-splash.sh
```

See [`splash/README.md`](splash/README.md). `deploy.sh` does not publish the splash.

```bash
cd ~/apps/academy.merit.edu.my && ./deploy/deploy.sh
```

`deploy.sh` and `ecosystem.config.cjs` at the repository root are the legacy
`/v1/` path and are no longer used.

## Content source of truth

The printed brochure and the client's December 2026 programme list are the source of truth. Do not use `resources/ChatGPT - MSA - Profile - Compiled.docx` as published copy; it contains unverified claims and invented-looking details.

Confirmed facts currently used:

- Founded 2003, Taman Pulai Utama, Skudai, Johor
- JPK Centre L02145
- F&B Service Operation `I561-002-2:2018` — SKM Level 2 — active
- F&B Operation Supervision `I561-002-3:2018` — SKM Level 3 — PPA-PPT active, full-time pending
- Computer System Operation `IT-020-3:2013` — SKM Level 3 — PPA-PPT active, full-time pending
- Other F&B/IT programmes are marked pending verification in `app/data/programmes.ts`
- PPA-PPT guidance is 3–5 days; guidance and JPK exam fees are separate
- Fees, intakes, staff and partner claims still need client confirmation before publishing

See `doc/website-audit-2026-12.md` for the full audit and rationale.

## Key routes

- `/` — home
- `/programmes` — programme index
- `/programmes/[slug]` — programme detail
- `/programmes/rpel-ppt` — PPA-PPT
- `/about` — about and campus
- `/facilities` — F&B mockup lab, lecture room, computer lab and support spaces
- `/events` — assessment dates, campus visits and verified milestones
- `/accreditation` — listing only; no public certificate files, plus a dummy SKM sample and verification route
- `/employers` — employer training
- `/contact` — contact and enquiry
- `/privacy` — privacy notice

Legacy pages under `infrastructure/`, `programs/` and `services/` are marked `noindex` until they are rebuilt or removed.

## Design system

The active system is [`design-system/merit-2026/ABOARD-ADAPTATION.md`](design-system/merit-2026/ABOARD-ADAPTATION.md). [`design-system/merit-2026/MASTER.md`](design-system/merit-2026/MASTER.md) documents the archived editorial fallback.

Aboard is the default theme at `http://localhost:3000/v1/`, including the full-bleed home hero and vertical section labels. The home hero crossfades all three generated scenes (F&B → computer systems → PPA-PPT) on an 18-second loop. The previous editorial design is still available at `?theme=editorial` (noindex) and archived in `archive/current-design-pre-aboard-2026-12-07/`. Hero prompts are in `resources/design/prompt-templates/MSA-IMAGE-PROMPTS.md` (5.12–5.14).

- Display: Fraunces 300
- Body/UI: Work Sans; IBM Plex Mono for labels and metadata
- Palette: bone `#FFFEFB`, linen `#F3F2EE`, corporate orange `#F05822`, action `#C2461B`, warm graphite `#1A1310`
- Pill nav, pill CTAs, 12px cards, hairline rules, no shadows
- Tokens and components: `app/assets/css/main.css`
- Hero slides and captions: `app/data/home-hero.ts`

## Documentation

- [`doc/HANDOFF-2026-12-19.md`](doc/HANDOFF-2026-12-19.md) - current handoff: deployment, state, pending facts, commands
- [`doc/HANDOFF-2026-12-08.md`](doc/HANDOFF-2026-12-08.md) - previous handoff (history)
- [`doc/TASKS.md`](doc/TASKS.md) — living task board
- [`AGENTS.md`](AGENTS.md) — instructions and guardrails for future agents
- [`doc/changelog.md`](doc/changelog.md) — change history


## Brand, images and profile

- Official logo assets: `public/images/brand/`
- Home hero slides: `public/images/site/heroes/home-hero-service|network|assessment.webp`
- Facility PNG masters + WebP: `public/images/site/facilities/`
- Page hero images: `public/images/site/heroes/`
- PNG → WebP conversion: `resources/design/prompt-templates/convert-generated.ps1`
- ComfyUI prompt pack: `resources/design/prompt-templates/MSA-IMAGE-PROMPTS.md`
- Factual profile: `doc/MSA-Profile-2026.md`
- Verification log: `doc/MSA-Profile-2026-verification.md`

## Environment

Copy `.env.example` to `.env` and fill in the SMTP values before testing the enquiry form.

```text
EMAIL_SMTP_HOST=
EMAIL_SMTP_PORT=587
EMAIL_SMTP_USER=
EMAIL_SMTP_PASS=
EMAIL_FROM=
EMAIL_TO=
```

## Next

- Add SMTP credentials and smoke-test the enquiry form on the live site
- Verify fees, intakes, staff, partner claims, hostel, floor plan and accreditation validity
- Add MySQL lead storage and an admin view
- Add route-based EN/BM bilingual pages and hreflang
- Rebuild or remove the remaining legacy pages
- Deploy to DigitalOcean and smoke-test the enquiry form

See `doc/TASKS.md` for the current board and `doc/HANDOFF-2026-12-19.md` for the latest state.



