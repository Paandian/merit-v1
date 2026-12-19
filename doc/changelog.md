# Changelog - Merit Skills Academy

## [2026-12-19] - Splash made a proper deployable

### Changed
- `splash/current/` is now the single canonical source for the apex gateway
  (`https://merit.edu.my/`), promoted from `splash/20261209/post` which matched
  the live index exactly.
- `splash/20261209/pre` moved to `splash/variants/20261209-pre/`; older splash
  files moved to `splash/variants/legacy/`.
- Added `splash/README.md` and `deploy/README.md` §B6 documenting the separate
  deploy flow.

### Added
- `deploy/deploy-splash.sh` — validates asset references, backs up the previous
  apex `index.html` + `assets/` under `~/backups/splash/<UTC timestamp>/`,
  copies `splash/current` to the Hestia apex docroot, verifies files on disk,
  and curls `https://merit.edu.my/` for HTTP 200. Never touches `/journal`,
  `/tech`, or other apex paths.
- Production run result: backup at
  `/home/servai/backups/splash/20261219T142323Z/`; live index sha256
  `d89c7170…` matches source; `https://merit.edu.my/` → 200; `/journal/`
  untouched; `/tech` still responds.

### Rule
- Splash content is edited only in `splash/current/` in the repo, committed and
  pushed, then deployed with `./deploy/deploy-splash.sh`. `deploy.sh` does not
  publish the splash.

## [2026-12-19] - Production sync to 0aa1917 and ACME template fix

### Deployed
- `./deploy/deploy.sh` fast-forwarded production from `94cb6e5` to
  `0aa1917` (`14bd4d0 splash-screen-update`, docs and Hestia template fix).
- Build completed, PM2 `merit-web` reloaded, health check returned HTTP 200.
- Live checks: `/`, `/programmes`, `/accreditation`, `/contact` → 200; footer
  Merit Techlab credit and both SKM samples present.
- `merit-pos` is a separate PM2 app and was not touched.

### Fixed
- Removed `location ^~ /.well-known/acme-challenge/` from
  `deploy/hestia/merit-node.tpl` and `.stpl`; Hestia's regex include answers
  ACME challenges. Live templates were already patched and vhosts rebuilt.
- `deploy/README.md` now documents the ACME override trap and a Let's Encrypt
  404 troubleshooting row.

### Note
- `splash/20261209/{pre,post}` is in the repo but not served by `deploy.sh`;
  static publishing destination is an open task.
- Closeout handoff: `doc/HANDOFF-2026-12-19.md`.

## [2026-12-08] - SMTP live and deploy environment fix

### Fixed
- `deploy.sh` sourced `.env` and then ran `pm2 startOrReload --update-env`, which cached an empty `EMAIL_SMTP_PASS` in PM2. Node’s `--env-file` will not override an existing empty variable, so the mailer kept seeing no password.
- Removed `--update-env`; PM2 now relies on `node --env-file` for `.env`. Increased the health-check window to 15 × 2s.
- Fresh PM2 start cleared the cached environment.

### Verified
- Live enquiry POST returned `200` with `success: true`.
- PM2 log: `Inquiry email sent: <02f488dc-...@merit.edu.my>`.
- Host/port reachable; nodemailer installed; `EMAIL_FROM` matches the Workspace account.

### Security
- The exposed app password was revoked and replaced. Final live test after rotation returned `200`; PM2 logged `Inquiry email sent: <bbd6d127-...@merit.edu.my>`.

## [2026-12-08] - Production release: accreditation samples, footer credit, map modal

### Deployed
- Production fast-forwarded from `2fb277e` → `2757fff` → `94cb6e5` with `deploy/deploy.sh`.
- Build completed on the droplet; PM2 `merit-web` reloaded and is online on `127.0.0.1:3001`.
- Live checks passed:
  - `/`, `/accreditation`, `/contact` → 200
  - both SKM sample PNGs → 200
  - blurred certificate URL → 404
  - home footer contains the Merit Techlab credit
  - accreditation page has two samples and zero listing images
  - live enquiry POST → 200 after the deploy-script fix

### Note
- The original deploy health check was too short; it now allows 30 seconds. The first-run false alarm is resolved.
- The stale root-owned `~/web/app` clone was removed; the real app is `~/apps/academy.merit.edu.my`.

### Still open
- Rotate the SMTP app password that appeared in local tool output, then re-test.

## [2026-12-08] - Accreditation: listing only + dummy SKM sample

### Changed
- Accreditation page is now a **listing only**. Certificate images, blurred previews, PDFs and download links are removed.
- Verification is by JPK with centre code `L02145`, or by viewing originals at the MSA office.
- Blurred previews moved from `public/images/accreditation/blurred/` to `resources/private/accreditation/blurred/`; direct public URLs now return 404.
- All `pdf`/`img` paths removed from the accreditation data.

### Added
- Prominent **dummy SKM samples**: “The SKM is issued by JPK”, with full-time
  and PPT examples, `SAMPLE — DUMMY DATA` badges, explanatory bullets and a
  click-to-view full dialog over a blurred backdrop.
- Sample assets: `public/images/accreditation/sample-skm-certificate.png` and
  `sample-skm-ppt-certificate.png`.

### Updated
- `doc/accreditation-page-advice.md` rewritten as the final policy.
- `doc/TASKS.md` — accreditation done; follow-ups are the JPK link, validity wording and future sample refresh.

### Verified
- `/v1/accreditation` renders with zero certificate images in the listing.
- Sample opens in the dialog; backdrop blur and scroll lock work.
- Certificate preview URL returns 404.
- Build passes.

## [2026-12-08] - Merit Techlab credit, map modal and accreditation advice

### Added
- `AppBrandCredit.vue` — approved Version 3 Contour/Ember “Built by Merit Techlab” credit in the footer. No link, 18px desktop / 16px mobile, ember contour preserved.
- Contact map is now a button: opens a full-view dialog with a blurred backdrop, close button, Escape/outside-click handling, body scroll lock and “Open in Google Maps”.
- `doc/accreditation-page-advice.md` — recommended accreditation page structure, blurring policy and sample-SKM guidance.

### Updated
- `doc/TASKS.md` — footer/map done; accreditation redesign added to Next.

### Verified
- Build passes.
- Footer credit renders on light and dark surfaces, no link and no hover.
- Map dialog opens, blurs the backdrop, locks scroll and focuses the close button.
- 390px contact/footer: no horizontal overflow.

## [2026-12-08] - Deployment runbook completed: fresh + release

### Changed
- `deploy/README.md` rewritten as two explicit procedures:
  - **A. Fresh deployment** — prerequisites, DNS, Hestia domain + TLS, clone and
    `.env`, first build, PM2 boot unit (`pm2 startup` as root + `pm2 save`),
    nginx template selection, smoke test, optional old-path retirement.
  - **B. Release update** — pre-flight on the dev machine, `.env` backup,
    `deploy.sh`, verification, one-release and whole-site rollback,
    config-only changes (env, base URL, template, port).
  - Added a troubleshooting table and the lessons from this launch.
- `deploy/deploy.sh` now works as both the first-run bootstrap and the update
  command, retries the health check, and prints the deployed commit and time.

### Verified
- No runtime code changed; the runbook matches the commands actually used on
  `167.99.71.136`.

## [2026-12-08] - Production launch on academy.merit.edu.my

### Added
- Live site at `https://academy.merit.edu.my/` on the DigitalOcean droplet
  `167.99.71.136` (HestiaCP, user `servai`).
- Hestia nginx Proxy Template `merit-node` (`deploy/hestia/`), installed with
  mode detection: `%proxy_port%` when nginx fronts Apache, `%web_port%` when
  nginx is standalone.
- PM2 `merit-web` on `127.0.0.1:3001`, `.env` via `node --env-file`,
  `pm2-servai.service` enabled for boot.
- `deploy/hestia/v1-redirect.conf_custom` — 301 from `/v1` and `/v1/*` to the
  new host, paths preserved.

### Changed
- `/v1` retired: old `merit-v1` PM2 process deleted, port 3000 free; the old
  app folder is kept on disk as a rollback copy.
- `doc/DEPLOYMENT.md`, `doc/TASKS.md` and `AGENTS.md` now describe the live
  deployment; `doc/HANDOFF-2026-12-08.md` is the current handoff.

### Verified
- `https://academy.merit.edu.my/` → 200; `/v1/programmes` → 301 to the new
  host; `/journal/` → 200; `/tech` → 301 `/tech/` (unchanged).
- Only `merit-web` remains in PM2; port 3001 is the only app listener.

### Pending
- SMTP app password and the end-to-end enquiry-form test.
- Reboot test, full route sweep, live Lighthouse.

## [2026-12-08] - Deployment kit for the subdomain launch

### Added
- `deploy/` kit: `deploy.sh` (pull → install → build → PM2 reload → health check), `ecosystem.config.cjs` (PM2 `merit-web` on port 3001, loads `.env` via `node --env-file`), `env.production.example`.
- `deploy/hestia/merit-node.tpl` / `.stpl` + `install-template.sh` — Hestia nginx templates that proxy the host root to Node. A `location /` in `nginx.ssl.conf_custom` fails with `duplicate location "/"`, so this is the supported path.
- `deploy/README.md` — DNS, Hestia, build, switch-over, smoke test, updates, rollback.

### Changed
- `nuxt.config.ts`: `app.baseURL` now comes from `NUXT_APP_BASE_URL` (default `/v1/`), plus `runtimeConfig.public.siteUrl` from `NUXT_PUBLIC_SITE_URL`.
- `app/composables/useSiteMeta.ts`: absolute URL helper for canonical, OG/Twitter and JSON-LD.
- `app.vue`, `pages/index.vue`, `pages/programmes/[slug].vue`: no more hardcoded `merit.edu.my/v1` URLs.
- `deploy.sh`: minimum Node raised to 20; `.env.example` documents the two new keys.

### Verified
- Default build still serves `/v1/` and emits `https://merit.edu.my/v1/…` canonical/OG.
- Root build (`NUXT_APP_BASE_URL=/`, `NUXT_PUBLIC_SITE_URL=https://academy.merit.edu.my`) serves `/_nuxt/…`, `/images/…` and emits matching absolute URLs on home and programme detail.
- `npm run build` passes in both modes.

## [2026-12-07] - Dark/bright toggle fixed, deployment prep

### Fixed
- The top-bar theme button did nothing. `@nuxtjs/color-mode` puts `.dark` on `<html>`, but the Aboard shell re-declares the whole token set on `.theme-aboard`, so the dark tokens were overridden inside the shell. Added an `html.dark .theme-aboard` token block: warm graphite surfaces, no green cast, one accent.
- `color-scheme` now flips with the theme, so native controls (scrollbars, selects) follow.
- Sticky pill header keeps its translucent background in dark mode.

### Verified
- Toggle round-trip: light → dark → light; `html.dark` applied; `--paper` changes `#fffefb` → `#14100d`.
- Persistence: preference survives reload through `nuxt-color-mode` localStorage.
- Home, programmes index and PPA-PPT checked in dark mode; no invisible sections.
- Lighthouse 100 / 100 / 100 (accessibility, best practices, SEO) on the home in dark mode.
- `npm run build` passes.

### Added
- `doc/DEPLOYMENT.md` — deploy runbook with the current knowns and the open server questions.

## [2026-12-07] - Project closeout: docs, task board and agent guide

### Added
- `AGENTS.md` — coding-agent instructions, design guardrails, content-truth rules and definition of done.
- `doc/TASKS.md` — living Now / Next / Later / Done board.
- Refreshed `doc/architecture.md` and `doc/app-update-summary.md` to match the current Nuxt/Aboard build.

### Updated
- `doc/HANDOFF-2026-12-07.md` — hero loop, accent timings, verification log, pending work and commit list.
- `README.md` — current design tokens, hero loop, docs links and next steps.
- No runtime changes in this pass.

## [2026-12-07] - Three-image hero loop is now the default home

### Changed
- The home hero now crossfades all three generated scenes by default: F&B → computer systems → PPA-PPT.
- Timing: 6 seconds per scene, 2-second dissolve, 18-second cycle. All three images preload.
- Hover pause removed — the loop was stopping whenever the pointer rested over the hero, which made it look frozen.
- Triptych code and styles removed. It is not a usable option.

### Added
- Hero legend stays visible (`F&B / IT / PPA-PPT`) with the active item marked; the caption follows the active scene.
- `app/data/home-hero.ts` now holds the three slides and captions in one place.

### Verified
- Loop advances on its own with the pointer over the hero.
- 390px and desktop: no horizontal overflow.
- Build passes. Lighthouse expected unchanged (previously 100/100/100).

## [2026-12-07] - Three-image hero blend previews

### Added
- Crossfade hero preview at `?hero=fade`: service → computer systems → PPA-PPT, 7s per slide, 1.6s crossfade, hover pauses, `prefers-reduced-motion` holds the first image.
- Soft-seam triptych preview at `?hero=triptych`: three vertical panels blended with gradient masks.
- Hero legend (`F&B / IT / PPA-PPT`) and a caption that follows the active slide.
- WebP derivatives for the three generated hero masters.

### Note
- Both variants are `noindex`. The default home still uses the approved single portrait until a blend is chosen.
- Crossfade is the recommended option: the triptych crops each composition too aggressively and competes with the headline.

### Verified
- Lighthouse 100/100/100 on the crossfade preview.
- 390px: no horizontal overflow; text remains legible over the scrim.
- Build passes.

## [2026-12-07] - Full-bleed home hero approved and made default

### Changed
- The full-bleed home hero and vertical section labels are now the default home, not a preview. The `?preview=structural` flag is gone.
- The hero image slot is centralised in `app/data/home-hero.ts` so the chosen generated image can be swapped in one line.
- Home hero is edge-to-edge with no rounded corners, warm-black overlay, proof strip over the image and a caption chip.

### Added
- Three full-bleed home-hero prompts in `MSA-IMAGE-PROMPTS.md`: 5.12 service in motion, 5.13 network hands-on, 5.14 assessment in focus.
- Alt text entries for the three options.
- Wiring note for `app/data/home-hero.ts`.

### Documentation
- `doc/HANDOFF-2026-12-07.md` — complete project state, decisions, pending facts and next steps.
- Aboard adaptation, README and changelog updated.

### Verified
- Default home now renders the full-bleed hero (no query flag).
- `?theme=editorial` still renders the archived editorial design (noindex).
- Build passes. Lighthouse 100/100/100 on home and PPA-PPT.

## [2026-12-07] - Structural preview, PPA visibility fix and smoother header

### Added
- `?preview=structural` — noindex preview of the full-bleed home hero (image edge-to-edge, warm-black scrim, no rounded corners, proof strip over the image) and vertical section labels on desktop.
- Default home layout is unchanged; the preview only applies when the query flag is present.

### Fixed
- PPA-PPT page used the removed `section--pine` class, so the dark section had no background while its text stayed bone-coloured. It now uses `section--deep`; route text, labels, note and the light CTA are visible again in bright mode.

### Changed
- Header scroll motion is now staged and slower: the pill background fades in over 260ms, then the height, width, padding, nav gap and logo animate over 620ms with a 90–110ms delay and an ease-in-out curve. It no longer snaps to the compact state.

### Verified
- Lighthouse 100/100/100 on the structural preview and the PPA-PPT page.
- 390px preview: no horizontal overflow.
- Header samples confirm the pill appears before the geometry starts shrinking.

## [2026-12-07] - Aboard becomes the default; motion and spacing pass

### Changed
- Header now matches Aboard's rest/scroll behaviour: at the top it is transparent, full-width and pill-less; on scroll it condenses into a centred translucent pill (88px → 58px, nav gap 28px → 20px, logo 44px → 36px). The topbar scrolls away naturally.
- Aboard is now the default theme at `/v1/`. The editorial design is available at `/v1/?theme=editorial` (noindex).
- Body copy switched from IBM Plex Mono to **Work Sans 16px / 1.65**. Mono is now reserved for eyebrows, programme codes, metadata and form labels. This resolves the long-page readability problem.
- Pathway and programme-row hover bands now extend into the container gutter with a pseudo-element, so text stays aligned with the section heading instead of being indented.

### Added
- Condensing header: transparent and full-width at rest; on scroll it becomes a centred translucent pill. 88px → 58px, nav gap 28px → 20px, logo 44px → 36px, all at 300ms.
- Hero entrance sequence: eyebrow, title, lede and actions rise in order; hero image fades and settles. Page heroes use the same sequence.
- Softer on-scroll reveal (`scaleY(0.985)`, 700ms) with the existing stagger delays.
- `prefers-reduced-motion` turns all entrance and reveal motion off.
- New generated masters and WebP derivatives: `programme-fnb`, `programme-it`, refreshed `surau`.

### Verified
- Lighthouse 100/100/100 on home and facilities.
- 390px iframe check: no horizontal overflow.
- New programme heroes and surau image serve with 200 responses.

## [2026-12-07] - Aboard preview, hero conversion fix and current-design archive

### Added
- `design-system/merit-2026/ABOARD-ADAPTATION.md` — advice and token mapping for the Aboard style reference.
- Aboard theme preview at `/v1/?theme=aboard`: bone/linen/ember/warm-graphite palette, Fraunces 300 headings, IBM Plex Mono body, Work Sans UI, floating pill nav, pill buttons, 12px cards.
- `archive/current-design-pre-aboard-2026-12-07/` — source + screenshots of the editorial design before Aboard.
- `programme-fnb.png` and `programme-it.png` prompts in `MSA-IMAGE-PROMPTS.md` (section 5.10 / 5.11).
- `public/images/site/heroes/convert-generated.ps1` — the converter now works from the heroes folder.

### Fixed
- The conversion script previously looked for `public/public/...` when run from `public/images/site/heroes`; it now walks up to `package.json` and converts both facilities and heroes. Your new hero PNGs produced `.webp` files.
- Home hero now uses the generated `home-portrait.webp`.
- Page heroes use the generated `heroes/*.webp` set.
- Theme preview is `noindex, nofollow`.

### Note
- Aboard is currently a **preview skin**, not the default. The current editorial design remains at `/v1/` and is archived. The full structural Aboard changes (full-bleed home hero, sidebar labels) are listed in the adaptation doc and wait for approval.

## [2026-12-07] - Mockup pass 2: page heroes, palette and generated images

### Added
- `AppPageHero.vue`: half-screen image hero with a dark overlay, eyebrow, title, description and CTA. Used on programmes, PPA-PPT, facilities, events, about, accreditation, employers and contact.
- `public/images/site/heroes/` stand-in images and dedicated hero paths for the next generated set.
- `resources/design/prompt-templates/convert-generated.ps1` — PNG master → WebP conversion.
- Home hero now reads `heroes/home-portrait.webp`; the current file is a converted brochure stand-in.
- Prompt pack expanded with page-hero prompts, home portrait prompt and PNG→WebP wiring.

### Changed
- Palette moved away from cream + green: paper `#FAF6EF`, secondary `#F1E2D6` (terracotta tint), deep section `#2A1814` (espresso), clay `#D5C2B2`.
- PPA/employer section class changed from `section--pine` to `section--deep`.
- Facility cards now use the generated PNG masters; the site reads WebP derivatives.
- Home campus block now uses the generated lecture-room and F&B lab images.
- Page heroes currently use generated facility stand-ins; the prompt pack lists the dedicated 16:9 replacements.

### Fixed
- Dynamic facility and accreditation image URLs now respect the `/v1/` base path through `useAsset()`.
- Facilities page no longer repeats the student group image after the hero.
- Lighthouse remains 100 / 100 / 100 on home (light and dark), facilities, events and accreditation.

## [2026-12-07] - Brand, design system, facilities and content pass

### Added
- Official brand assets in `public/images/brand/` from `resources/design/Logo/`: MERIT mark, full lockup, favicon and Apple touch icon.
- `design-system/merit-2026/MASTER.md` and a root `design-system/README.md` marking the old generated systems as archived.
- `app/data/facilities.ts` and a rebuilt `/facilities` page with the real room list.
- Branded facility placeholders in `public/images/site/facilities/`.
- `resources/design/prompt-templates/MSA-IMAGE-PROMPTS.md` — ComfyUI prompt pack for the facility images.
- Rebuilt `/events` page: assessment dates, campus visits, verified milestones and a factual news empty state.
- `doc/MSA-Profile-2026.md` — factual profile rewrite.
- `doc/MSA-Profile-2026-verification.md` — internal log of confirmed, corrected and pending facts.

### Changed
- Palette anchored to the corporate orange `#F05822`; action orange `#C2461B` for accessible buttons and small text.
- Header and footer now use the official MERIT mark and full lockup instead of the typed wordmark.
- Contact address corrected to **No. 36A & 38A, Jalan Pulai 22, Taman Pulai Utama, 81300 Skudai, Johor.**
- Campus list now reflects the current rooms: F&B Mockup Lab, Lecture Room, Computer Training Lab, Resource Room, Surau and Discussion Area.
- Accreditation previews are pre-blurred; public originals were moved out of `public/` to `resources/private/accreditation/`. Public pages show blurred thumbnails only.
- The facilities page and header/footer/sitemap now link to `/facilities` and `/events`.

### Removed
- The old typed MERIT brand block from the header/footer.
- Public access to unblurred certificate images and thumbnails.
- Placeholder event tokens and the old unverified event timeline.

### Pending
- Replace facility placeholders with generated/actual images using the prompt pack.
- Confirm fees, intake dates, staff, partner list, hostel and accreditation validity.
- Full BM/EN routes.
- MySQL lead storage and admin.

## [2026-12-07] - Redesign foundation, content correction and trust fixes

### Added
- New design foundation in `app/assets/css/main.css`: Fraunces + Archivo, paper/ink/orange/pine palette, 1240px grid, 1px rules, restrained motion and reduced-motion support.
- New home page sections: hero, three audience pathways, programme table, PPA-PPT, campus, industry partners, about strip and enquiry form.
- New pages: `/programmes`, `/programmes/[slug]`, `/programmes/rpel-ppt`, `/employers`, `/privacy` and a branded 404 page.
- Real brochure photography extracted to `public/images/site/` for the hero, classroom, practical room, students, partner wall and location map.
- `app/data/programmes.ts` with the actual JPK programme list and statuses.
- `app/data/site-content.ts` with EN/BM copy for the new sections.
- `public/sitemap.xml` and a robots file pointing to it.
- Rate limiting, consent validation, honeypot handling and HTML escaping for the enquiry endpoint.

### Changed
- Content corrected to the brochure and client brief: founded **2003**, not 1995/2009; JPK Centre **L02145**; F&B Service Operation **I561-002-2:2018** (Level 2, active); F&B Operation Supervision **I561-002-3:2018** (Level 3, PPA-PPT active, full-time pending); Computer System Operation **IT-020-3:2013** (Level 3, PPA-PPT active); other programmes marked pending verification.
- The enquiry form now asks for F&B, PPA-PPT, Computer Systems, Employer or Other — no automotive/electrical/administration/construction.
- Header and footer rebuilt around the real programmes and contact details.
- Accreditation page rebuilt; public documents use compressed 1000px thumbnails.
- "No Display" accreditation entries are removed from the page and their images are no longer rendered.
- Legacy unfinished pages are `noindex` until they are rebuilt.
- `design-variants` moved out of the public pages directory to `doc/design-variants.vue.txt`.

### Fixed
- Missing `<html lang>`, unnamed icon buttons/links, unlabelled select and low-contrast text on the new pages.
- Enquiry form error handling: inline error/success states, labels, consent and WhatsApp fallback.
- Privacy leak where SSM/MBIP/MOF images were visible despite "No Display".
- 13.79 MB certificate PNGs displayed as 192×256 thumbnails; compressed versions now load instead.
- Mobile menu now teleports to `<body>`, locks scroll, closes on Escape and navigates correctly.
- Footer/header brand links no longer have mismatched accessible names.
- Lighthouse on the new home: Accessibility **100**, Best Practices **100**, SEO **100**.

### Pending
- Rebuild or remove the remaining legacy pages: Events, Facilities, Resources, short courses and the old service stubs.
- Verify current fees, intake dates, staff and partner claims with the client before publishing.
- Replace brochure crops with original campus/kitchen photography.
- MySQL lead storage and an admin view (the API still sends email only).
- Full route-based EN/BM bilingual experience.

## [2026-02-13] - Production Deployment Setup

### Added
- **`deploy.sh`**: One-command deployment script — pulls latest code, installs dependencies, builds Nuxt, and starts/restarts PM2 process.
- **`ecosystem.config.cjs`**: PM2 process configuration — runs `.output/server/index.mjs` on port 3000 (localhost only), with auto-restart, memory limits, and log rotation.
- **`.env.example`**: Template for environment variables (PORT, NODE_ENV, future DB credentials).

### Changed
- **`nuxt.config.ts`**: Added `app.baseURL: '/v1/'` so all routes, assets, and links are prefixed for deployment at `merit.edu.my/v1/`.

## [2026-02-13] - Gateway Splash Screen Development

### Added
- **Splash V1** (`splash/index.html`): Clean corporate card layout with light/dark mode, Merit brand colors, Playfair Display + Inter typography.
- **Splash V2** (`splash/v2.html`): Dark OLED glassmorphism with animated gradient orbs, gold accents, Cormorant + Montserrat typography.
- **Splash V3** (`splash/v3.html`): Apple-style Bento Grid, light airy aesthetic, Bodoni Moda + Jost typography.
- **Stitch V1** (`splash/stitch/v1.html`): Original Google Stitch-generated design (user-placed, untouched).
- **Stitch V2** (`splash/stitch/v2.html`): Fixed light mode contrast, replaced Material Symbols with inline SVGs, responsive grid, dark/light toggle, corrected "Impact Report" wording.
- **Stitch V3** (`splash/stitch/v3.html`): Extended V2 with abstract background images behind hero and cards (CSS background-image with overlay divs for readability).
- **Stitch V4** (`splash/stitch/v4.html`): Glossy glass effect redesign with full-page background image, frosted glass hero panel and cards with shine stripes, `backdrop-filter: blur(24px) saturate(180%)`.
- **Image assets** (`splash/stitch/assets/`): Generated abstract images for hero background and 3 pathway cards.
- **Hosting architecture documented**: Splash screen at `merit.edu.my/`, TVET Nuxt site at `merit.edu.my/tvet/`, each pathway independently deployed.

### Fixed
- **Broken image placeholders in V3/V4**: Replaced `<img>` tags with CSS `background-image` so missing images gracefully show fallback colors instead of browser broken-image icons.
- **V4 spotlight hover jerkiness**: Ported smooth `opacity` and `filter` transition properties from V3's `.pathway-card` into V4's `.glass-card` class for fluid spotlight blur effect.

### Pending — User Action
- **Background image regeneration**: Current `hero-bg.png` and 3 card PNGs (`card-mantap.png`, `card-technovation.png`, `card-journal.png`) contain hard geometric box/polygon shapes that look out of place behind frosted glass panels. Image generation prompts provided for all 4 assets — smoother atmospheric textures with soft glowing accents, no hard edges. User to regenerate and replace files in `splash/stitch/assets/`.

## [2026-02-12] - Navigation Redesign & Font Licensing Fix

### Added
- **Design Variants Page:** Created `app/pages/design-variants.vue` with 6 font + hover-effect combinations (Variants A–F) for side-by-side comparison in light and dark modes.
- **Google Fonts Extended:** Added Montserrat, Lora, and Inter to the Google Fonts stylesheet in `nuxt.config.ts`.
- **Tailwind Font Families:** Added `font-nav-d` (Montserrat), `font-nav-e` (Lora), `font-nav-f` (Inter) to theme config.

### Changed
- **Navigation Structure:** Consolidated top-level nav from 7 items to 4: About Us (dropdown), Programs (dropdown), Services (dropdown), Contact (no dropdown).
  - About Us dropdown: Accreditation, Events, Facilities, Resources.
  - Programs dropdown: SLaPB, Short Courses, PPT Guidance.
  - Services dropdown: Consultation, Career Path, Job Opportunity, Alumni.
  - "Contact Us" shortened to "Contact".
- **Navigation Font & Hover (Variant F):** Applied Inter font with background slide-up fill hover effect (highlighter-style) to `AppHeader.vue`.
- **Dark Mode Hover:** Adjusted hover background to `rgba(240, 88, 34, 0.2)` for visibility on dark slate backgrounds.
- **Hover Height:** Reduced slide-up hover background from 100% to 75% for a more refined effect.
- **Brand Font Replacement:** Replaced `Bernard MT Condensed` (commercial, unlicensed) with `Playfair Display` (Google Fonts, SIL Open Font License) across the entire site via the `font-brand` Tailwind mapping in `nuxt.config.ts`.
- **SVG Logo Resource:** Updated `resources/MSA Logo - simplified.svg` font references from Bernard MT Condensed to Playfair Display.

### Fixed
- **Font Licensing:** Removed dependency on unlicensed Bernard MT Condensed font. All fonts used in the browser are now free/open-source (Google Fonts). The existing logo PNG is unaffected as it's a rasterized image.

## [2026-02-12] - SEO, Backend Infrastructure & Multi-page Routing

### Added
- **Multi-page Architecture:** Refactored project into `app/pages/` structure with `NuxtPage` routing.
- **Dynamic Content Scraping:** Extracted and integrated academic data from `MSA - Profile - Compiled.docx` focusing on F&B and Hospitality.
- **Comprehensive Menu System:** Added dropdowns for Programs (SLaPB, Short Courses, PPT) and Infrastructure (Facilities, Resources).
- **Events Timeline:** Replaced "Updates" with a professional historical events timeline page.
- **Backend API:** Created `/server/api/consultation.post.ts` for handling form submissions with basic validation.
- **Enhanced SEO:** Added comprehensive Meta tags, OpenGraph, and Twitter cards to `nuxt.config.ts`.
- **Infrastructure Pages:** Created dedicated pages for Facilities and Resources with image placeholders.

### Changed
- **Content Shift:** Pivoted site focus from general TVET to specialized **Food & Beverage, Culinary Arts, and Hospitality**.
- **Mobile UX:** Solidified mobile menu background and increased contrast for better readability.
- **Header/Footer:** Updated logo links to use `<NuxtLink>` for SPA navigation and refreshed footer quick links.
- **i18n:** Updated all English and BM keys to reflect official F&B terminology (e.g., Center Code L02145).

### Fixed
- **DevTools Overlay:** Disabled Nuxt DevTools to clean up the UI and resolve extraneous prop warnings in the console.
- **Navigation logic:** Fixed mobile menu slide-in background transparency and backdrop blur.

## [2026-02-12] - Componentization & Form Enhancement

### Added
- Created `app/components/` directory for modular UI.
- Extracted sections into `AppTopBar`, `AppHeader`, `AppHero`, `AppServices`, `AppAbout`, `AppConsultation`, and `AppFooter`.
- Implemented `provide/inject` pattern for centralized i18n and theme logic in `app.vue`.
- Added reactive form state and submission feedback in `AppConsultation`.
- Expanded i18n coverage for the "Our Expertise" section.

### Changed
- Migrated project to Nuxt 4 architecture (using `app/` directory).
- Cleaned up `nuxt.config.ts` by removing duplicate module declarations.
- Refined dark mode transitions and accessibility.

## [2026-02-12] - Project Initialization & Framework Setup

### Added
- Initialized Nuxt 3 project structure.
- Integrated Tailwind CSS module.
- Configured brand theme in `tailwind.config.js` (via `nuxt.config.ts`).
- Added official brand logo to `public/images/`.
- Created `/sample-designs` to archive v1-v5 HTML iterations.
- Created `/final` for the pure HTML version of v4.
- Established `/doc` for project tracking.

### Changed
- Migrated v4 HTML/CSS logic into `app.vue`.
- Updated color palette to match official Merit Skills Academy branding.
- Optimized font loading for better performance.

### Fixed
- Resolved build errors related to missing public assets.
- Corrected Tailwind color mapping in the configuration.

## [2026-04-21] - Accreditation Page & Asset Updates

### Added
- Full Accreditation page entries and UI for displaying accreditation thumbnails and summaries.

### Changed
- Added first-page thumbnails for accreditation documents under public/images/accreditation and applied centered diagonal watermark (MERIT.SKILLS.ACADEMY).
- PPA-PPT entry uses a dedicated approval-letter thumbnail.
- Localized accreditation summaries added (English & Bahasa) and Vision & Mission updated to TVET-focused copy.

### Removed
- Temporary thumbnail generation scripts and helper packages used during asset processing (cleanup to reduce repo size).

