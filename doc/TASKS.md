# Task board - Merit Skills Academy

**Updated:** 2026-12-19
**Legend:** `[ ]` open · `[~]` in progress · `[x]` done

---

## Now

- [x] **SMTP + enquiry form — live and working.**
  - [x] Google Workspace app password created
  - [x] `EMAIL_SMTP_HOST/PORT/USER/PASS/FROM/TO` set on the droplet
  - [x] PM2 restarted with a clean environment
  - [x] live form POST → 200, `Inquiry email sent` in `pm2 logs`
  - [x] rotate the app password and re-test after rotation
  - [x] final live test: `200`, `Inquiry email sent` in PM2 log
- [x] **Production synced to `0aa1917` (2026-12-19)** — build, PM2 reload and
      health check 200; live `/`, `/programmes`, `/accreditation`, `/contact` 200;
      footer credit and two SKM samples present. ACME Hestia templates patched
      and live vhosts verified.
- [ ] **Reboot test.** `systemctl is-enabled pm2-servai` is done; confirm after an
      actual reboot that `merit-web` restores (`pm2 list`) and the site answers.
- [ ] **Full live smoke test** on `https://academy.merit.edu.my/`:
  - `[ ]` every route: home, programmes, programme detail, PPA-PPT, about,
        facilities, events, employers, contact, privacy, accreditation, 404
  - `[ ]` dark/bright toggle and persistence
  - `[ ]` BM/EN toggle
  - `[ ]` canonical / OG / JSON-LD show `academy.merit.edu.my`
  - `[ ]` no console errors, no `_nuxt` 404s
  - `[ ]` Lighthouse 100 accessibility / best-practices / SEO on `/` and `/programmes`
- [ ] **Client facts:** confirm fees, intakes, staff, partners, hostel/transport,
      floor plan and accreditation validity. Do not publish guesses.

## Next

- [ ] **Accreditation follow-up** per `doc/accreditation-page-advice.md`:
  - `[ ]` confirm whether a direct JPK/DSD verification link should be added
  - `[ ]` confirm if the SLaPB validity should ever be stated publicly
  - `[ ]` refresh the dummy SKM sample if JPK changes the certificate format
- [ ] **MySQL + admin**
  - `[ ]` schema: programmes, events, enquiries, accreditation requests
  - `[ ]` wire `/api/consultation` to store leads as well as send mail
  - `[ ]` admin auth and roles
  - `[ ]` migrate static programme/facility/event data
  - `[ ]` admin CRUD for events and programmes
- [ ] **Route-based bilingual EN/BM**
  - `[ ]` decide `/ms/` vs `/bm/`
  - `[ ]` move inline locale state to routes
  - `[ ]` hreflang and canonical per language
  - `[ ]` language persistence and switcher
- [ ] **Legacy pages:** rebuild or remove `infrastructure/`, `programs/`,
      `services/`, `design-variants`.

## Later / optional

- [ ] Full-bleed dark documentary bands for the home PPA and employer sections
      (approved as a direction, not built).
- [ ] Real floor plan once the campus drawing is final.
- [ ] Replace remaining facility images with actual campus photography.
- [ ] Accessibility and Lighthouse pass after admin/i18n work.
- [ ] Remove the archived editorial theme once the client is fully signed off.
- [ ] Delete `public_html/v1_app_folder` on the server once the redirect has
      been live for a few weeks (rollback copy).

## Done

- [x] **Apex splash workflow fixed:** canonical source is `splash/current/`
      (promoted from `20261209/post`); `20261209/pre` moved to
      `splash/variants/`; legacy splash variants archived under `variants/`.
- [x] **`deploy-splash.sh` added and tested on production:**
      `https://merit.edu.my/` still 200; index `d89c7170…` matches source;
      backup saved at `~/backups/splash/20261219T142323Z/`; `/journal` and
      `/tech` untouched.
- [x] **Production runtime synced** to `0aa1917` (previously `94cb6e5`):
      footer credit, map modal, two SKM samples, listing-only accreditation,
      Hestia ACME fix live. Live checks passed 2026-12-19.
- [x] **ACME template fix:** removed `^~ /.well-known/acme-challenge/` from
      `merit-node.tpl/.stpl`; live templates patched and Hestia vhosts rebuilt.
- [x] **SMTP/enquiry form** verified live; exposed app password rotated and
      final test returned 200 with `Inquiry email sent` in PM2 log.
- [x] **Earlier production synced** to `94cb6e5` — footer credit, map modal,
      two SKM samples, listing-only accreditation live. Live `200` checks passed.
- [x] **Server folder cleanup** — stale `~/web/app` removed; only Hestia
      docroots remain under `~/web`, the app lives in `~/apps/<HOST>`.
- [x] Full visual audit and AI-slop review (`doc/website-audit-2026-12.md`).
- [x] Rebuilt home, programmes, PPA-PPT, about, facilities, events, employers,
      contact, privacy, accreditation, 404.
- [x] Official logo, corporate orange and corrected address.
- [x] Factual profile rewrite and verification log.
- [x] Generated facility/page-hero images and PNG → WebP pipeline.
- [x] **Accreditation page final policy:** listing only — no certificate
      images, previews, PDFs or download links. Verification is by JPK or at the
      office.
- [x] **Dummy SKM samples** added — full-time and PPT — with a clear
      `SAMPLE — DUMMY DATA` badge and a full-view dialog; dummy data only.
- [x] Blurred certificate previews moved out of `public/` to
      `resources/private/accreditation/blurred/`; direct public URLs now 404.
- [x] Aboard adaptation approved and made default.
- [x] Full-bleed home hero and vertical section labels.
- [x] Three-image hero crossfade loop (6s hold, 2s dissolve).
- [x] Header rest/scroll transition staged and slowed.
- [x] PPA-PPT bright-mode visibility fix.
- [x] 100/100/100 Lighthouse on home and core pages; 390px overflow check.
- [x] **Merit Techlab credit** added to the footer (`AppBrandCredit.vue`), 18px
      desktop / 16px mobile, no link, ember contour preserved.
- [x] **Contact map** clickable, opens a full-view modal with a blurred backdrop,
      Escape/close/outside-click handling and body scroll lock.
- [x] Dark/bright toggle working — `html.dark .theme-aboard` token override,
      `color-scheme` follows the theme.
- [x] Deployment kit (`deploy/`) with env-driven base URL, PM2 config,
      Hestia nginx templates and runbook.
- [x] **Production launch — `https://academy.merit.edu.my/` live.**
  - [x] DigitalOcean A record → `167.99.71.136`
  - [x] Hestia web domain + Let's Encrypt (ECDSA, HSTS)
  - [x] app at `/home/servai/apps/academy.merit.edu.my`, PM2 `merit-web` on
        `127.0.0.1:3001`
  - [x] Hestia Proxy Template `merit-node`
  - [x] `pm2-servai` systemd unit enabled for boot
- [x] **`/v1` retired** — 301 to `https://academy.merit.edu.my/` with paths
      preserved; `merit-v1` deleted from PM2; port 3000 free.
- [x] `/journal` (OJS) and `/tech` confirmed unaffected on the apex.

