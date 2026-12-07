# Merit Skills Academy — Design System 2026

**Status:** the default site now runs the **Aboard adaptation**. This file documents the earlier editorial system, which remains available at `?theme=editorial` and is archived at `archive/current-design-pre-aboard-2026-12-07/`.
**Active Aboard rules:** [`ABOARD-ADAPTATION.md`](ABOARD-ADAPTATION.md).
**Implementation:** `app/assets/css/main.css` and `nuxt.config.ts`.
**Brand assets:** `public/images/brand/`.

---

## 1. Brand foundation

### Logo

The official lockup is the tilted orange **MERIT** block with **SKILLS ACADEMY** underneath.

| Asset | Use |
|---|---|
| `public/images/brand/merit-mark.png` | Header, mobile menu, error page, compact spaces |
| `public/images/brand/merit-logo-full.svg` | Footer, print, OG/partners, larger brand moments |
| `public/images/brand/favicon-32.png` | Browser favicon |
| `public/images/brand/apple-touch-icon.png` | iOS home screen |

Rules:

- Keep the mark's aspect ratio. Do not redraw, re-letter, stretch, rotate or recolour it.
- Clear space around the mark: at least the height of the letter **M**.
- Minimum header height: 36 px. Minimum footer height: 62 px.
- Do not place the mark on a busy photo without a solid paper/ink panel behind it.
- The logo's orange is the brand orange. Do not replace it with the action orange.
- The wordmark is artwork. Do not set "MERIT" or "SKILLS ACADEMY" in Fraunces or Archivo as a substitute.

### Colour

| Token | Hex | Role |
|---|---|---|
| Brand orange | `#F05822` | Logo, rules, selected states |
| Display orange | `#E04E1C` | Large display type on paper |
| Action orange | `#C2461B` | Buttons, links, small text that needs 4.5:1 |
| Paper | `#FAF6EF` | Page background |
| Paper 2 | `#F1E2D6` | Secondary sections, warm terracotta tint |
| Ink | `#151A1E` | Body text, dark surfaces |
| Deep espresso | `#2A1814` | PPA-PPT / employer sections |
| Clay | `#D5C2B2` | Borders and muted rules |
| Muted | `#5A534B` | Secondary copy on paper |
| On dark | `#FAF6EF` | Text on ink/deep |
| Accent text | `#A83310` (light) / `#F47A4A` (dark) | Small accent text |
| Dark surface | `#1A1310` (light) / `#17110E` (dark) | Header, top bar, footer, dark sections |

Rules:

- `#F05822` is the brand colour. Use it for large type, the logo and accents.
- `#C2461B` is the **action** orange. Use it when white text must pass 4.5:1.
- Never use stock Tailwind `orange-600`, `blue-900`, `slate-*` etc. in new components.
- No decorative gradients. No glow. No purple.
- A functional dark scrim over a hero photograph is allowed for text contrast; it is not a decorative gradient.
- Do not put small orange text on paper. Use `--accent-text` or ink.
- The logo is exempt from text-contrast rules; it is a mark.

### Typography

| Role | Family | Weights | Notes |
|---|---|---|---|
| Display | **Fraunces** | 400, 500, 600 | Headlines, programme names, pull quotes |
| UI/body | **Archivo** | 400, 500, 600 | Body, labels, buttons, tables |
| Brand artwork | Logo file | — | Never re-set in a font |

Rules:

- Two families only. Do not add Poppins, Inter, Montserrat or Playfair.
- Display sizes: `clamp(2rem, 4.2vw, 3.6rem)` for section titles; hero up to `5.8rem`.
- Body: 16 px base, 1.6 line-height, 60–70 ch measure.
- Labels: 10–12 px, 500/600, letter-spacing 0.08–0.11em, uppercase only for short labels.
- No 700 everywhere. Use weight to separate, not to shout.
- Self-host WOFF2 when the site moves off Google Fonts.

---

## 2. Layout

- Max width: **1240 px**.
- Gutter: 24 px desktop, 20 px tablet, 16 px mobile.
- Grid: 12 columns. Components use 2, 3 or 4 column spans; no arbitrary widths.
- Section spacing: **112–128 px** desktop, **64–80 px** mobile.
- Page head: 64 px top, 48 px bottom, 1 px bottom rule.
- Radius: **0–2 px** for cards, inputs and buttons. No 24 px cards.
- Shadows: none. Use 1 px rules, paper/ink contrast and image edges. Modals may use one overlay.
- Borders: 1 px `--line` or `--line-strong`.
- Buttons: min-height 46 px, 2 px radius, sentence case.
- Forms: labels above fields, 46 px min height, visible focus ring.

### Spacing scale

`4 / 8 / 12 / 16 / 24 / 32 / 48 / 64 / 80 / 112 / 128`

Use the scale. Do not invent `mt-[37px]`.

---

## 3. Components

### Header

- Sticky, paper background, 1 px bottom rule.
- Mark + "Merit Skills Academy" + "Pusat Bertauliah · L02145".
- Nav: Programmes, PPA-PPT, About, Employers, Contact.
- One orange CTA: "Check eligibility".
- No dropdown menus in v1. Use the programme index filters.

### Page hero

- Half-screen image band: `min-height: clamp(440px, 58vh, 640px)`.
- Image fills the band; dark overlay from the left; text and CTA sit on the left.
- One eyebrow, one `h1`, one short lede, one primary CTA. No carousel.
- The image is confined to the hero; the section below starts on paper.
- Use `heroes/*.webp`. The current facility images are stand-ins until the dedicated page-hero prompts are generated.

### Footer

- Dark surface (`--dark-surface`), on-dark text.
- Full logo + "Pusat Bertauliah · L02145".
- Columns: Programmes, Centre, Contact.
- Real links only. No `href="#"`.

### Buttons

| Class | Use |
|---|---|
| `.btn--primary` | Ink background, paper text; default action |
| `.btn--orange` | Action orange, white text; main conversion |
| `.btn--ghost` | 1 px border, transparent; secondary |
| `.btn--light` | Paper background, dark text; on deep |
| `.btn--outline-light` | Paper outline; on deep |

No hover lift, no scale. Change colour/border only.

### Programme row

- Code | title + one-line summary | level | duration | status | arrow.
- Wraps on mobile; code above title; meta below.
- Status is a dot + uppercase label, never a pill.

### Credential card

- 170 × 240 px document thumbnail (blurred for public).
- Issuer label, title, code, one-sentence scope, "View document".
- No rounded card, no shadow.

### Forms

- Labels, not placeholders.
- Consent checkbox, privacy note, inline error/success.
- WhatsApp fallback beside the form.
- Honeypot + rate limit server-side.
- Success message includes response expectation.

### Motion

- UI: 160–200 ms ease-out.
- Section reveal: opacity + 16 px translate, once, 600 ms.
- Image: slow scale 1 → 1.025 on hover only where it does not shift layout.
- No `animate-ping`, no bounce, no scroll-jacking.
- Respect `prefers-reduced-motion`.
- Three.js only for a real 360° campus/kitchen tour or floor plan, never decoration.

---

## 4. Imagery

- Real campus, kitchen, lab, students and documents first.
- No Unsplash, no generic corporate montage, no AI-generated UI.
- Generated images are placeholders until the real photo shoot; label them `Illustrative` in the caption until replaced.
- Aspect ratios: 4:5 portrait, 3:2 editorial, 16:9 hero.
- Compression: AVIF/WebP, 1600 px and 800 px, lazy-load below the fold.
- Alt text describes the scene, not the marketing idea.

Page heroes are 16:9 with the subject on the right and the left third quiet for the overlay and headline. The home portrait is 4:5. The current page heroes use the facility images as stand-ins; dedicated slots are in `public/images/site/heroes/`.

The ComfyUI prompt pack is in `resources/design/prompt-templates/MSA-IMAGE-PROMPTS.md` and the image slots are in `public/images/site/`.

---

## 5. Content rules

- Facts over adjectives.
- Use numbers, codes, dates and names: `L02145`, `I561-002-2:2018`, `SKM Level 2`, `12 months`, `3–5 days`.
- Avoid: empower, premier, excellence, world-class, state-of-the-art, next generation, transform, journey.
- State status honestly: active, pending verification, not offered.
- Do not publish unverified staff, alumni, partners or pass rates.
- Write for three readers: school leaver, experienced worker, employer.

---

## 6. Accessibility

Target WCAG 2.2 AA.

- One `h1` per page; sequential headings.
- Visible `:focus-visible` ring on every control.
- 4.5:1 for normal text, 3:1 for large text and UI boundaries.
- Labels for every input.
- `aria-expanded` on menu buttons; Escape closes; focus moves into the menu.
- No motion without `prefers-reduced-motion`.
- Alt text for meaningful images; empty alt for decorative.
- Test at 390, 768, 1024 and 1440 px.
- Lighthouse accessibility must stay 100 on core pages.

---

## 7. Adapting a GradientDeck DESIGN.md

**Choose any DESIGN.md whose layout, type and motion you like. Do not filter by orange.** We will remap the palette to the corporate system.

When you send it, we will:

1. Keep the **layout, type scale, spacing, interaction and motion** that make the design distinctive.
2. Replace its colour tokens with:
   - brand orange `#F05822`
   - action orange `#C2461B`
   - paper `#FAF6EF`
   - ink `#151A1E`
   - deep espresso `#2A1814`
   - clay `#D5C2B2`
3. Remove gradients, glows, neon, purple/blue tech palettes and stock Tailwind colours.
4. Check every text/background pair at 4.5:1.
5. Keep the official logo and wordmark artwork untouched.
6. Update `app/assets/css/main.css` tokens first, then components; never hardcode hex in a page.
7. Re-run Lighthouse and the AI Slop Checker.

If a DESIGN.md's identity depends on a colour that fights the brand, we keep its structure and change the colour, not the other way around.

---

## 8. Do not

- Do not use the old `design-system/merit-*` palettes. They are archived.
- Do not add a third font.
- Do not use `rounded-3xl`, `rounded-[2.5rem]`, `shadow-2xl`, `animate-ping`.
- Do not use `bg-orange-600` or other stock Tailwind colour classes.
- Do not use icon-card grids as the main page structure.
- Do not use gradients for text or backgrounds.
- Do not publish a placeholder as if it were real.
- Do not hide a pending programme's status.

---

## 9. File map

| File | Purpose |
|---|---|
| `app/assets/css/main.css` | Tokens, base styles, components, responsive rules |
| `nuxt.config.ts` | Tailwind colour/font mapping, fonts, favicon |
| `app/components/` | Header, footer, hero, programme table, PPA, campus, enquiry |
| `app/data/site-content.ts` | EN/BM copy |
| `app/data/programmes.ts` | Programme facts and statuses |
| `public/images/brand/` | Official logo assets |
| `public/images/site/` | Campus/editorial images |
| `public/images/accreditation/` | Document thumbnails (blurred for public) |
| `resources/design/prompt-templates/MSA-IMAGE-PROMPTS.md` | ComfyUI prompt pack |
| `doc/website-audit-2026-12.md` | Audit and rationale |



