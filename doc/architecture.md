# Architecture — Merit Skills Academy website

**Updated:** 2026-12-08
**Repo:** `merit-v1`
**Live:** `https://academy.merit.edu.my/`
**Base path:** `/` on the subdomain; `NUXT_APP_BASE_URL` defaults to `/v1/` for legacy builds
**Default theme:** Aboard adaptation

---

## 1. Stack

- Nuxt 4.3.1, Vue 3.5.28, Nitro 2.13.1
- Tailwind CSS plus a hand-written token/component layer in `app/assets/css/main.css`
- `@nuxtjs/color-mode`
- Nitro server route for the enquiry form: `server/api/consultation.post.ts`
- PM2 + Nginx on a DigitalOcean droplet
- MySQL is planned for leads/admin, not wired yet
- No external i18n library; a small provide/inject locale system

---

## 2. Repository layout

```text
app/
  app.vue                 shell, theme switch, locale, SEO
  assets/css/main.css     tokens, components, Aboard theme, hero, motion
  components/             header, footer, hero, page sections, forms
  composables/            useSiteContent, useLocalized
  data/                   site content, programmes, facilities, home hero
  pages/                  routes
  plugins/                reveal directive
server/api/               consultation endpoint
public/images/            brand, site heroes, facilities
resources/design/         prompt pack, Aboard reference, logo sources
resources/private/        accreditation originals (not public)
design-system/merit-2026/ design rules and Aboard mapping
doc/                      changelog, handoff, tasks, audit, profile
archive/                  pre-Aboard and pre-redesign copies (gitignored)
```

---

## 3. Routes

Current public routes:

- `/` — home
- `/programmes` — programme index
- `/programmes/[slug]` — programme detail
- `/programmes/rpel-ppt` — PPA-PPT
- `/about` — profile and campus
- `/facilities` — facilities and floor plan
- `/events` — events and visits
- `/employers` — employer training
- `/contact` — contact and enquiry
- `/privacy` — privacy notice
- `/accreditation` — blurred public previews
- 404 — branded error page

Legacy route folders (`infrastructure/`, `programs/`, `services/`) remain but are legacy/noindex. Do not link to them from the new IA; rebuild or remove them.

Theme variants:

- `?theme=editorial` — archived editorial design, noindex
- Default (no query) — Aboard adaptation, indexable

---

## 4. Components

- `AppTopBar.vue` — contact strip above the nav.
- `AppHeader.vue` — transparent full-width nav at rest; condenses into a centred pill on scroll. Mobile menu teleported to body.
- `AppHero.vue` — full-bleed home hero, three-image crossfade.
- `AppPageHero.vue` — half-screen image hero used on every subpage.
- `AppPathways.vue`, `AppProgrammes.vue`, `AppRpel.vue`, `AppCampus.vue`, `AppPartners.vue`, `AppAbout.vue`, `AppConsultation.vue` — home sections.
- `AppFooter.vue` — full logo footer.
- `AppScrollTop.vue` — back-to-top control.
- `AppAccreditation...` — blurred preview cards and request modal.

Reveal behaviour lives in `app/plugins/reveal.client.ts` and `reveal.server.ts`; `v-reveal` supports `{ delay }`.

---

## 5. Data

- `app/data/site-content.ts` — EN/BM copy, hero text, nav labels, home proof.
- `app/data/programmes.ts` — programme codes, levels, durations, statuses, modules.
- `app/data/facilities.ts` — facility cards and image paths.
- `app/data/home-hero.ts` — three home hero slides, short labels and captions.
- `app/data/events.ts` (or page-local data) — events and milestones.

`useSiteContent()` returns a computed of the localised content object. Locale is provided from `app.vue` and persisted in `localStorage` as `merit-locale`.

---

## 6. Theme and motion

- Default theme class: `.theme-aboard` on the app shell.
- Dark mode: `@nuxtjs/color-mode` sets `.dark` on `<html>`; `html.dark .theme-aboard` in `main.css` re-maps the tokens and `color-scheme`. Any new token must be added there too.
- Editorial fallback: no class, via `?theme=editorial`.
- Tokens: bone/linen/ember/warm graphite, corporate orange.
- Type: Fraunces 300 display; Work Sans body; IBM Plex Mono labels.
- Header rest/scroll states: `.site-header` / `.is-scrolled`.
- Home hero: `.hero__figure--fade`, `.hero__fade`, `.hero__legend`; 6s hold, 2s dissolve, 18s cycle.
- Hero entrance and section reveal animations respect `prefers-reduced-motion`.

Do not reintroduce:
- the green Deep Forest surface
- the removed `section--pine` class
- hover-pause on the hero loop
- the triptych experiment

---

## 7. Images

- PNG masters and WebP derivatives live side by side under `public/images/site/`.
- The site reads `.webp`; never point templates at the PNG masters.
- Converter: `public/images/site/heroes/convert-generated.ps1` or `resources/design/prompt-templates/convert-generated.ps1`.
- Accreditation originals are in `resources/private/accreditation/`; public previews are pre-blurred single pages.
- Prompt pack: `resources/design/prompt-templates/MSA-IMAGE-PROMPTS.md`.

---

## 8. Enquiry form

`server/api/consultation.post.ts` validates the payload and sends mail through SMTP.

Required env:

```text
EMAIL_SMTP_HOST
EMAIL_SMTP_PORT
EMAIL_SMTP_USER
EMAIL_SMTP_PASS
EMAIL_FROM
EMAIL_TO
```

Without these, the form fails in production. Test locally with `.env`.

---

## 9. Deployment

- `npm run build`
- PM2 runs `.output/server/index.mjs` on `127.0.0.1:3000` for the legacy `/v1/` site
- New subdomain site runs beside it on `127.0.0.1:3001`, PM2 name `merit-web`
- Nginx proxies `https://merit.edu.my/v1/` (apex vhost) and the subdomain root
- HestiaCP manages both; the subdomain needs a custom nginx template (`deploy/hestia/`)
- `app.baseURL` comes from `NUXT_APP_BASE_URL` (default `/v1/`, subdomain `/`)
- `deploy/` holds the kit; `deploy.sh` + `ecosystem.config.cjs` at the root are the legacy `/v1/` path

See `doc/DEPLOYMENT.md` and `deploy/README.md`.

---

## 10. Current constraints

- No database yet; content is static data.
- Locale switching is inline, not route-based; no hreflang yet.
- Fees, intakes, staff, partners, hostel, floor plan and accreditation validity await client confirmation.
- The site is responsive and Lighthouse-clean, but only the main routes are fully redesigned.

See `doc/TASKS.md` and `doc/HANDOFF-2026-12-07.md`.
