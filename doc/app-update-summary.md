# Project status — Merit Skills Academy website

**Last updated:** 2026-12-07

For the full state, commands, pending facts and rollback paths, read
[`doc/HANDOFF-2026-12-07.md`](HANDOFF-2026-12-07.md). The living backlog is
[`doc/TASKS.md`](TASKS.md).

---

## What this is

A Nuxt 4 / Nitro website for Merit Skills Academy Sdn Bhd, a JPK-accredited
training centre (L02145) in Skudai, Johor.

Current programme scope:

- F&B Service Operation — SKM Level 2 — active
- F&B Operation Supervision — SKM Level 3 — PPA-PPT active, full-time pending
- Computer System Operation — SKM Level 3 — PPA-PPT active, full-time pending
- F&B Management L4, Computer System Administration L4, Computer Network Services L3, Computer Network L4 — pending

The information architecture is multi-school ready but only F&B and computer
systems are marketed today.

---

## Current state

- **Default theme:** Aboard adaptation (Fraunces 300, Work Sans body, IBM Plex Mono labels, bone/linen/ember/warm graphite).
- **Home hero:** full-bleed, no rounded corners, warm-black overlay, proof strip over the image.
- **Hero rotation:** three generated scenes crossfade F&B → computer systems → PPA-PPT, 6s hold, 2s dissolve, 18s cycle.
- **Header:** transparent full-width at rest; pill fades in first, then shrinks over 620ms on scroll.
- **Section labels:** vertical mono labels on the home at 1420px+.
- **Dark mode:** top-bar sun/moon toggle; warm graphite surfaces, cream ink, same orange accent.
- **Editorial fallback:** `?theme=editorial` (noindex), archived at `archive/current-design-pre-aboard-2026-12-07/`.
- **Build:** passing.
- **Lighthouse:** 100 / 100 / 100 on home and core pages.
- **Mobile:** 390px checked, no horizontal overflow.
- **Production:** **live** at `https://academy.merit.edu.my/` since 2026-12-08 (HestiaCP, PM2 `merit-web`, port 3001). `/v1` 301-redirects to it.
- **Email:** SMTP credentials still to be added; the enquiry form is untested live.

---

## Pages

Home, programmes index and detail, PPA-PPT, about, facilities, events,
employers, contact, privacy, accreditation, branded 404.

---

## Content truth

Confirmed: L02145, founded 2003, official address, programme codes and statuses,
PPA-PPT active areas, official logo and colour.

Still pending client confirmation: floor plan, fees, intakes, staff, partners,
hostel/transport, accreditation validity.

Accreditation previews are pre-blurred; originals are private.

---

## Images

Three generated hero scenes are live:

```text
public/images/site/heroes/
  home-hero-service.webp
  home-hero-network.webp
  home-hero-assessment.webp
```

Masters are PNG; the site reads WebP. The slide order and captions live in
`app/data/home-hero.ts`.

Prompt pack and wiring: `resources/design/prompt-templates/MSA-IMAGE-PROMPTS.md`.

---

## Next

1. SMTP app password and enquiry-form test on the live host.
2. Reboot test, full route sweep, live Lighthouse.
3. MySQL + admin for programmes, events, enquiries, accreditation requests.
4. Route-based BM/EN pages and hreflang.
5. Collect the remaining client facts.

See `doc/TASKS.md` and `doc/HANDOFF-2026-12-08.md` for detail.

---

## History

Earlier notes in this file described the February–April 2026 culinary/hospitality
site and the splash-screen experiments. That version is superseded by the
December 2026 rebuild. The original site is archived at
`archive/website-before-redesign-2026-12-07/` with git tag
`pre-redesign-2026-12-07`.
