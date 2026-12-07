# Aboard adaptation for Merit Skills Academy

**Source:** `resources/design/aboard-com-design-md-full.md`
**Preview:** `http://localhost:3000/v1/` (Aboard is now the default theme)
**Current design backup:** `archive/current-design-pre-aboard-2026-12-07/`

---

## 1. What Aboard gets right for Merit

Aboard is a strong direction for a TVET centre because it does not look like a SaaS landing page:

- **Editorial, not marketing.** Serif display at weight 300, mono body and hairline rules make the page read like a prospectus or technical dossier.
- **Documentary photography.** Full-bleed image bands with dark scrims suit the campus, labs and assessment story.
- **One action colour.** Ember orange is used only for CTAs, active states and live status. That is exactly what a training centre needs: one obvious next step.
- **Thin components.** Pill nav, 12px cards, 1px borders and no shadows make the interface recede behind the content.
- **A clear light/dark rhythm.** Bone-white reading sections alternate with near-black documentary bands. That is a better fit than the current cream/green rhythm.

## 2. What we should not copy literally

| Aboard choice | MSA adjustment | Why |
|---|---|---|
| Ember `#DE4C00` | Corporate orange `#F05822`; action `#C2461B` | Keep the official brand colour; darker action orange passes 4.5:1 |
| Deep Forest `#040C06` | Warm graphite `#1A1310` | The client asked to remove the green cast |
| Tobias (commercial) | **Fraunces 300** | Free, variable, already in the brand; same editorial restraint. Cormorant Garamond is the fallback if you want a lighter, more classical face |
| Atkinson Hyperlegible Mono | **IBM Plex Mono** | Google-hosted and reliable; closer to the technical readout feel. Atkinson can be licensed later if you want the exact face |
| Work Sans | **Work Sans** | Keep for nav, buttons and micro-UI; it is the utility face |
| Full-viewport home hero | **Half-screen / 70vh hero** | The client wants the hero image confined to the hero area, not a full-screen takeover |
| Mono body for everything | **Work Sans body; IBM Plex Mono labels only** | Mono body read like a terminal on the long programme pages. Work Sans 16px keeps the editorial calm; mono stays for eyebrows, codes, metadata and form labels |
| 30px nav pill | **30px nav pill** | Keep; it is the clearest Aboard signature |
| 12px cards, 8px tags, 9999px buttons | Keep | These are the component rules that make the system feel designed |

## 3. Proposed token mapping

| Aboard token | Aboard value | MSA value | Use |
|---|---|---|---|
| Ember Orange | `#DE4C00` | `#F05822` | Brand accents, large display, logo |
| Soft Ember | `#EFA680` | `#EFA680` | Hover borders, quiet tags |
| Bone White | `#FFFEFB` | `#FFFEFB` | Page canvas |
| Linen | `#F3F2EE` | `#F3F2EE` | Secondary sections and cards |
| Hairline Gray | `#E5E7EB` | `#E5E7EB` | Borders and dividers |
| Stone Border | `#C1BDBA` | `#C1BDBA` | Stronger borders |
| Warm Taupe | `#A49784` | `#A49784` | Nav tint and muted surfaces |
| Graphite | `#333833` | `#333833` | Strong dark borders |
| Warm Graphite | `#271503` | `#271503` | Body text and headings |
| Deep Forest | `#040C06` | `#1A1310` | Dark documentary bands |
| Action orange | — | `#C2461B` | Buttons and small text at 4.5:1 |

## 4. Typography

- **Display:** Fraunces 300. Do not bold it. Keep the current display sizes; the lighter weight is the change.
- **Body:** Work Sans 400, 16px, line-height 1.65, max-width 66ch. This is the deliberate departure from Aboard: mono body was tiring on programme pages.
- **UI:** Work Sans 400/500 for nav, buttons, filters and labels.
- **Labels:** IBM Plex Mono 10–12px, letter-spacing 0.05em, uppercase for short labels only.
- **No fourth family.** Do not add Poppins, Inter, Montserrat or Playfair.

## 5. Layout

- 1200px max width; 8px base unit; 64px section gaps; 120px large sections.
- Floating nav pill: 30px radius, translucent bone/taupe, 1px border, no shadow.
- Page heroes: full-bleed image with warm-black scrim; left text at 52–58vh.
- Light/dark rhythm: bone reading sections; warm graphite documentary bands for PPA/employer sections.
- Two-column editorial sections: heading left, mono body right.
- Cards: 12px radius, 1px hairline, linen fill, 24px padding. No shadows.
- Buttons: 9999px pill, ember/corporate orange, white text. One action colour.

## 6. What is implemented now

Aboard is the **default theme** at:

```text
http://localhost:3000/v1/
```

The editorial design remains available at `/v1/?theme=editorial` (noindex) and is archived at `archive/current-design-pre-aboard-2026-12-07/`.

Implemented on the existing structure:

- bone/linen/ember/warm-graphite palette; no green cast
- Fraunces 300 headings
- Work Sans body at 16px; IBM Plex Mono for eyebrows, codes, metadata and form labels
- Work Sans nav, pill buttons, 12px cards, hairline rules, no shadows
- floating nav: transparent and full-width at rest, then condenses into a centred translucent pill on scroll (88px → 58px, nav gap 28px → 20px, logo 44px → 36px)
- **full-bleed home hero**: edge-to-edge documentary image, warm-black scrim, no rounded corners, proof strip over the image
- **vertical section labels** on the home at 1420px and wider
- hero entrance sequence: eyebrow, title, lede and actions rise in sequence; image fades and settles
- on-scroll reveal on sections, pathway rows, programme rows and cards with small stagger delays
- `prefers-reduced-motion` disables all of it

## 7. What comes next

The approved full-bleed hero and section labels are now the default home.

Still open:

1. Replace the home hero portrait with one of the three generated hero options in `resources/design/prompt-templates/MSA-IMAGE-PROMPTS.md` (5.12–5.14).
2. Convert the home PPA and employer sections to full-bleed dark documentary bands, if still wanted.
3. Pending content facts: floor plan, fees, intakes, staff, partners, hostel, accreditation validity.
4. MySQL/admin, full BM/EN routes, deployment.

## 8. Risk

Mono body was the biggest risk, and it read as too technical on the programme pages. It is now removed from body copy. Mono stays only for labels, codes, metadata and form labels. Do not split the difference with three body faces.

The remaining risk is motion: entrance and reveal animations must stay short and must never leave content hidden. The reveal plugin already falls back to visible under `prefers-reduced-motion`, and hero copy is visible even before the observer runs.

