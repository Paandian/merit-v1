# Task board — Merit Skills Academy

**Updated:** 2026-12-07
**Legend:** `[ ]` open · `[~]` in progress · `[x]` done

---

## Now

- [~] **Subdomain launch.** DNS record + Hestia domain + `deploy/` kit. Runbook: `deploy/README.md`; facts: `doc/DEPLOYMENT.md`.
  - [ ] choose the host name
  - [ ] add the DigitalOcean A record (`167.99.71.136`)
  - [ ] create the Hestia web domain with Let's Encrypt
  - [ ] deploy to port 3001 as PM2 `merit-web`
  - [ ] switch the Hestia nginx template to `merit-node`
- [ ] **Production deploy:** DigitalOcean, PM2, Nginx `/v1/` proxy, `.env` SMTP values, then smoke-test `/v1/`, enquiry and accreditation request. Runbook: `doc/DEPLOYMENT.md`.
- [ ] **Client facts:** confirm fees, intakes, staff, partners, hostel/transport, floor plan and accreditation validity. Do not publish guesses.
- [ ] **SMTP:** fill `.env` values and test the enquiry form end-to-end.
- [ ] **Commit the deployment-kit changes** (env-driven baseURL, `useSiteMeta`, `deploy/`, docs).

## Next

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
- [ ] **Legacy pages:** rebuild or remove `infrastructure/`, `programs/`, `services/`, `design-variants`.

## Later / optional

- [ ] Full-bleed dark documentary bands for the home PPA and employer sections (approved as a direction, not built).
- [ ] Real floor plan once the campus drawing is final.
- [ ] Replace remaining facility images with actual campus photography when available.
- [ ] Accessibility and Lighthouse pass after admin/i18n work.
- [ ] Remove the archived editorial theme once the client is fully signed off.

## Done

- [x] Full visual audit and AI-slop review (`doc/website-audit-2026-12.md`).
- [x] Rebuilt home, programmes, PPA-PPT, about, facilities, events, employers, contact, privacy, accreditation, 404.
- [x] Official logo, corporate orange and corrected address.
- [x] Factual profile rewrite and verification log.
- [x] Generated facility/page-hero images and PNG → WebP pipeline.
- [x] Accreditation documents blurred; originals private.
- [x] Aboard adaptation approved and made default.
- [x] Full-bleed home hero and vertical section labels.
- [x] Three-image hero crossfade loop (6s hold, 2s dissolve).
- [x] Header rest/scroll transition staged and slowed.
- [x] PPA-PPT bright-mode visibility fix.
- [x] 100/100/100 Lighthouse on home and core pages; 390px overflow check.
- [x] Handoff, architecture, status, changelog, agent guide and prompt pack updated.
- [x] Dark/bright toggle working — `html.dark .theme-aboard` token override, `color-scheme` follows the theme.
