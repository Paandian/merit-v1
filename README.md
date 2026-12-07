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

The site is configured for the `/v1/` base path:

```text
http://localhost:3000/v1/
```

## Production

```bash
npm run build
npm run start
```

The PM2 process runs `.output/server/index.mjs` on `127.0.0.1:3000`. Nginx proxies `https://merit.edu.my/v1/` to that process.

`deploy.sh` and `ecosystem.config.cjs` are still the deployment path.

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
- `/accreditation` — blurred public previews; verified copies on request
- `/employers` — employer training
- `/contact` — contact and enquiry
- `/privacy` — privacy notice

Legacy pages under `infrastructure/`, `programs/` and `services/` are marked `noindex` until they are rebuilt or removed.

## Design system

The active system is [`design-system/merit-2026/MASTER.md`](design-system/merit-2026/MASTER.md). The Aboard adaptation notes live in [`design-system/merit-2026/ABOARD-ADAPTATION.md`](design-system/merit-2026/ABOARD-ADAPTATION.md).
Aboard is the default theme at `http://localhost:3000/v1/`, including the full-bleed home hero and vertical section labels. The previous editorial design is still available at `?theme=editorial` (noindex) and archived in `archive/current-design-pre-aboard-2026-12-07/`. Three replacement home-hero prompts are in `resources/design/prompt-templates/MSA-IMAGE-PROMPTS.md` (5.12–5.14).

- Display: Fraunces
- Body/UI: Archivo
- Palette: brand orange `#F05822`, action orange `#C2461B`, display orange `#E04E1C`, paper `#FAF6EF`, secondary `#F1E2D6`, ink `#151A1E`, deep espresso `#2A1814`, clay `#D5C2B2`
- Tokens and components: `app/assets/css/main.css`
- No gradients, glows, pulsing rings or nested cards
- Real brochure photography lives in `public/images/site/`

## Brand, images and profile

- Official logo assets: `public/images/brand/`
- Facility PNG masters + WebP: `public/images/site/facilities/`
- Page hero stand-ins: `public/images/site/heroes/`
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

- Verify fees, intakes, staff, partner claims, hostel and accreditation validity
- Replace facility placeholders with generated/actual photographs
- Add MySQL lead storage and an admin view
- Rebuild or remove the remaining legacy pages
- Add route-based EN/BM bilingual pages and hreflang



