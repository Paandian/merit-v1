# Merit Skills Academy — Website Audit & Redesign Recommendation

**Date:** 7 December 2026
**Audited:** `http://localhost:3000/v1/` and `https://merit.edu.my/v1/`
**Stack found:** Nuxt 4 / Vue 3.5 / Tailwind CSS / Nitro server routes / PM2 on a DigitalOcean Ubuntu droplet
**Auditor:** OpenCode

---

## 0. Verdict

**Redesign the public site and its content. Keep the platform.**

Do not spend weeks polishing the current visual layer. The problem is not only that it looks AI-made. The site is also built on unverified content, half-finished pages, contradictory facts, and an information architecture that does not match how a student or employer actually chooses a training centre.

The stack is not the problem. Nuxt 4 is Vue 3 with server routes, SSR and static generation. It already gives you the Vue SPA model you are comfortable with, plus the SEO a training centre needs. Rewriting it as a separate Vue SPA + Node API would add work and risk without adding capability. Keep Nuxt, keep PM2, keep the DigitalOcean droplet, keep `/v1` for now if the root gateway must stay.

**What the official AI Slop Checker says about the current homepage:** **78% slop**.

| Finding | Weight |
|---|---:|
| "empower / empowering" pitch-deck copy | +13 |
| Unsplash stock photo | +11 |
| Icon + title + one sentence grid, times four | +9 |
| 8 of 8 headings are bold | +8 |
| Stock Tailwind colours (`bg-orange-600`) | +7 |
| Chosen typeface (Lora, Oswald) | −6 |
| **Total** | **78%** |

The checker's positive note is misleading: Lora and Oswald are loaded in the font stylesheet but are not the fonts the page actually uses. Do not try to game that score. The score is a symptom, not the disease.

### The six things that must change first

1. **Unverified content is being published as fact.** The source `resources/ChatGPT - MSA - Profile - Compiled.docx` is a ChatGPT-generated profile containing fabricated-sounding alumni, partnerships, staff bios and claims. It even contains the text "network error" inside the document. This is a trust and legal risk, not a copywriting issue.
2. **The site contradicts itself.** "Founded in 1995", "Established Since 2009", "15+ Years Excellence", and "100% Passing Rate" appear on the same homepage. One of them is wrong; possibly several.
3. **Eight of fifteen routes are unfinished.** Events and Facilities show raw placeholder tokens such as `[Event_Audit_2025]` and `[Facility_Kitchen_01]`. Jobs and Alumni say "Coming soon". PPT, Consultation and Career Path are one paragraph each.
4. **The form does not match the business.** The "Program of Interest" dropdown offers Automotive, Electrical, Administration and Construction on a site that now says it specialises in Food & Beverage, Culinary and Hospitality.
5. **The "No Display" accreditation documents are actually displayed.** SSM, MBIP and MOF images load and become visible when the Accreditation page is scrolled, despite being labelled "No Display" / "P&C". That is a privacy and policy failure.
6. **The design is a generic AI template with a brand colour applied.** Blue + orange, Poppins, dot pattern, `animate-ping` rings, 2.5rem rounded cards, `shadow-2xl`, gradient text, icon-card grid, "Empowering…" copy. The AI Slop Checker caught the same pattern a human sees.

---

## 1. Scoreboard

| Area | Current state | Severity |
|---|---|---|
| AI Slop Checker | 78% (homepage, link mode) | Critical |
| Content accuracy | Contradictory dates and unverified claims | Critical |
| Completeness | 8 of 15 routes thin, stubbed or placeholder-driven | Critical |
| Privacy | Restricted accreditation images visible | Critical |
| Conversion path | Wrong form options, no application flow, no WhatsApp CTA | High |
| Information architecture | Built around internal departments, not buyer journeys | High |
| Accessibility | Lighthouse 72; 6 failing audits | High |
| Performance | 38.3 MB of images; certificates up to 13.79 MB | High |
| SEO | One title for every page; no sitemap, schema or lang | High |
| Visual design | AI template tells throughout | High |
| Bilingual experience | Partial client-side toggle; most content stays English | High |
| Backend | Email only; no database, spam control or lead storage | Medium |
| Deployment | PM2 works; no staging, backups, health checks or CI | Medium |

Lighthouse on the homepage: **Accessibility 72**, **Best Practices 100**, **SEO 100**. The SEO score is misleading: Lighthouse checks a title and meta description, not whether every route has a unique title, a sitemap, structured data or a language attribute.

---

## 2. What is actually there

### Routes

| Route | State | What a visitor sees |
|---|---|---|
| `/` | Live, styled | Hero, four icon cards, about block, form |
| `/about` | Live, thin | Three generic paragraphs, four names, no photos |
| `/accreditation` | Live, overbuilt | 11 certificate cards, 3 empty "No Display" boxes |
| `/events` | Placeholder | Four cards with `[Event_*]` image tokens |
| `/infrastructure/facilities` | Placeholder | Five cards with `[Facility_*]` tokens |
| `/infrastructure/resources` | Placeholder / wrong sector | Automotive and Electrical resources on an F&B site |
| `/programs/slapb` | Thin | Three course cards, no fees, duration, intake or NOSS code |
| `/programs/short-courses` | Thin | Five course cards; "View Schedule" does nothing |
| `/programs/ppt` | Stub | One paragraph |
| `/services/consultation` | Stub | One paragraph |
| `/services/career-path` | Stub | One label |
| `/services/jobs` | Stub | "Coming soon..." |
| `/services/alumni` | Stub | "Coming soon..." |
| `/contact` | Live, incomplete | Heading, then the same blue form block as home |
| `/design-variants` | Internal, public | Six navigation/font experiments, indexable |

### Assets

- 25 images under `public/images`, **38.3 MB** total.
- Largest: `09 - MSC-Cert.png` at **13.79 MB**, 9,925 × 7,016 px, displayed at 192 × 256.
- The hero PNG is **1.64 MB**, 1,024 × 1,024, displayed at roughly 450 px.
- Three hero variants exist: `hero-right.png`, `hero-right-man.png`, `hero-right-two-person.png`; two are unused (about 2.9 MB of dead weight).
- Accreditation source images are mostly 4,958 × 7,016 px. They are loaded raw into 192 × 256 thumbnails.
- No `srcset`, no AVIF/WebP, no `@nuxt/image`, no width/height on the hero.

### Fonts

The stylesheet requests **eight families**:

- Poppins
- Open Sans
- Raleway
- Oswald
- Playfair Display
- Montserrat
- Lora
- Inter

The page actually uses four: Poppins, Open Sans, Playfair Display and Inter. The design-system docs propose more families on top of those.

### Design-system docs

There are **five conflicting MASTER files** in `design-system/`:

| File | Category assigned | Proposed type | Fit for a TVET centre |
|---|---|---|---|
| `merit-skills-academy` | Educational App | Baloo 2 + Comic Neue | No — reads as a children's app |
| `merit-skills-v5` | Creator Economy Platform | Outfit + Work Sans | No — creator-economy template |
| `merit-tvet-center` | Educational App | EB Garamond + Lato, "no dark modes" | Partly, but contradicts current dark mode |
| `merit-tvet-v2` | Space Tech / Aerospace | Space Grotesk + DM Sans | No — wrong sector |
| `merit-tvet-v3` | E-commerce Luxury | Bodoni Moda + Jost | No — luxury retail |

The live site then uses a sixth system: Poppins + Open Sans + Playfair + Inter. This is the root cause of the inconsistency. The design was not decided; it accumulated.

---

## 3. AI Slop findings

### 3.1 Official receipt

Link mode at `https://ai-slop-checker.vercel.app/` returned **78%** with these quotes:

- **Copy, +13:** "Empowering the next generation of culinary and hospitality professionals." The checker calls this "the copy was written by a pitch deck."
- **Stock photos, +11:** one Unsplash image used as the training-centre photo.
- **Icon card grid, +9:** SLaPB, PPT, PPA-PPT, Expert Consultation — icon, title, one sentence, in an even four-column grid.
- **Bold everything, +8:** "8 of 8 headings are bold."
- **Stock Tailwind colours, +7:** `bg-orange-600` on buttons instead of a brand token.
- **Positive, −6:** Lora and Oswald counted as custom type, even though they are not used in the rendered page.

A screenshot-only check scored 17% because it only sees pixels and cannot read the copy, markup or image provenance. The link score is the one that matters.

### 3.2 The tells, with code evidence

| Tell | Evidence in the repo |
|---|---|
| Gradient text | `.merit-gradient-text` uses a blue→orange `linear-gradient` |
| Decorative dot pattern | `.hero-pattern` radial dots across the hero |
| Pulsing rings | `animate-ping` on the hero image, twice |
| Nested cards | White form card inside a blue `rounded-[2.5rem]` panel; image card inside about card |
| Everything is rounded | 28 × `rounded-2xl`, 6 × `rounded-3xl`, 2 × `rounded-[2.5rem]` |
| Shadow everywhere | 11 × `shadow-2xl`, 12 × `shadow-xl` |
| Everything is bold | 122 × `font-bold`; 8 of 8 headings |
| Shouty labels | 62 × `uppercase`, 26 × `tracking-widest` |
| Bouncy hovers | `hover:-translate-y-0.5`, `group-hover:scale-105`, `active:scale-95` |
| Long transition on everything | 25 × `duration-300` |
| Grey text for secondary content | 52 × `text-gray-400`, 26 × `text-gray-500`; Lighthouse finds 2.42:1 and 3.45:1 contrast failures |
| Generic icon-card grid | Four identical cards with a 56 px icon tile and a two-bullet list |
| Stock or synthetic imagery | Unsplash crowd in About; corporate-city hero image that does not show a kitchen, campus or student |
| Fake proof numbers | "100% Passing Rate", "98% Career Placement", "15+ Years Excellence" with no source |
| Decorative shapes | Orange ring around hero, triangle in About, diagonal white triangle in the form panel |
| Duplicate wordmark | Logo image plus "MERIT SKILLS / ACADEMY SDN BHD" text next to it |
| Eight fonts | Only four used, all render-blocking |
| Dark-mode glow | Large blurred blue/orange orbs behind the hero |

### 3.3 Copy tells

Words to remove from the public site unless a specific fact follows:

- empower / empowering
- premier
- excellence
- state-of-the-art
- next generation
- transform
- journey
- world-class
- industry-leading
- passionate
- cutting-edge

These are not banned forever, but they are filler when they replace a number, a name, a date, a code or a step. The checker is right: the homepage has 393 words and three filler words, but the bigger issue is that most of the 393 words could describe any culinary school in the world.

---

## 4. Design audit

### 4.1 Brand and identity

- The logo says "MERIT" in a condensed serif inside an orange parallelogram. Next to it, the site sets "MERIT SKILLS" and "ACADEMY SDN BHD" in Playfair Display. The result looks like two brands placed side by side.
- The header is 96 px tall on desktop for a logo plus a two-line orange wordmark. The wordmark is redundant.
- The orange `#F05822` is a real brand asset. The blue `#1E3A8A` is not in the logo and reads as "generic trust blue". The site would be stronger if orange stayed the signature and blue became a rare accent, not the dominant surface.
- No typographic hierarchy beyond "make it bold". Headings are Poppins bold, except inner pages which inherit Open Sans because they omit `font-heading`. The result is that the homepage and the other pages do not look like the same website.

### 4.2 Layout

- Hero: 7xl headline, two CTAs, three stats, a circular image with a pulsing ring, a dot pattern and a diagonal shape. Five competing focal points.
- Services: four equal cards. This is the exact pattern the checker penalises: icon, title, one sentence, times four.
- About: stock photo in a white rounded card with a blue "Established Since 2009" badge overlapping it. The badge is a second card on top of the first.
- Consultation: blue panel with a white form card inside it, plus a translucent triangle. Nested surfaces, heavy shadow, 2.5rem radius.
- Accreditation: 2.5rem radius cards, huge empty certificate boxes, and three "No Display" cards that look broken. The page is a wall of equal cards rather than a hierarchy: primary JPK accreditation, then partner recognitions, then restricted documents.
- Events: alternating timeline with giant placeholder boxes. The timeline line and the card years do not align cleanly; the cards float far apart.
- Facilities: a five-card grid of grey boxes with raw tokens. There is no photography, no capacity, no equipment list.
- Footer: four columns, but the brand column is twice as wide and the bottom bar has a `md:row` typo (invalid class) instead of `md:flex-row`.
- Inner pages: all start with a 60 px Open Sans heading and a lot of empty vertical space. There is no page-level hero, breadcrumb or section rhythm.

### 4.3 Dark mode

- Dark mode is a full second design, not a token swap. Every component has manual `dark:` classes.
- The hero uses blurred colour orbs in dark mode, which is a classic AI tell.
- Several dark-mode combinations are low contrast: grey stat labels on near-black, `text-blue-400/60` bullet lists, footer text.
- Dark mode is not referenced by any user need in the brief. For a training centre, it is optional. If it stays, it needs a proper token system and contrast pass. If it goes, the site gets simpler and faster.

### 4.4 Bilingual experience

- `app.vue` provides a client-side `locale` ref and translations via `provide/inject`.
- The toggle changes some navigation and hero strings. Most page content is hard-coded English: course names, bullet lists, program descriptions, form options, accreditation titles, events, facilities.
- The BM nav label for Accreditation is `Pentauliah`, which is not the right word; it should be `Pentauliahan`.
- There is no `lang` attribute on `<html>`, and toggling to BM does not update it. Screen readers will pronounce Malay text as English.
- There is no persistence across reloads or routes? The locale lives in app state, so a full reload resets it.
- There are no `/ms` or `/en` URLs, no hreflang, no BM metadata. For SEO, the BM version does not exist.

**Recommendation:** either commit to a real bilingual site with route-based locales (`/en/...`, `/ms/...`) and translated metadata, or launch English-only and remove the toggle. A half-translated toggle is worse than one honest language.

### 4.5 Motion

- `animate-ping` runs continuously on the hero image. It is distracting and ignores `prefers-reduced-motion`.
- Card hovers lift, scale and change border, shadow and colour at the same time.
- The nav uses a highlighter slide-up on hover; it is distinctive but fights the dropdown and the uppercase tracking.
- The scroll-to-top button has a nested translate on hover.
- There is no purposeful scroll narrative: no reveal system, no image parallax, no chapter transitions. The motion is decoration, not communication.

**Recommendation:** one motion language. 150–250 ms ease-out for UI, a 12–16 px opacity/translate reveal for sections, an image clip reveal on scroll, and a single signature interaction. Respect `prefers-reduced-motion`. Do not use three.js for decoration.

---

## 5. Content and trust audit

### 5.1 The provenance problem

The content source is `resources/ChatGPT - MSA - Profile - Compiled.docx`. It contains:

- "network error" in the middle of the admissions section.
- Named alumni ("John Tan", "Jennifer Lee") and named staff with detailed bios.
- Claims of partnerships with "The Culinary Institute of America" and "Le Cordon Bleu".
- Claims that graduates are "highly sought after", that the centre is "a leading provider", and that programs are "second to none".
- Generic descriptions that could apply to any culinary school.

None of this is verifiable from the repo. The site then added more claims on top: "100% Passing Rate", "98% Career Placement", "5-star management ratings". These are exactly the kind of statements that create legal and reputational exposure if a prospective student or a competitor asks for evidence.

**Action:** the client must supply a verified fact sheet before the redesign copy is written. Every number, name, partnership, date and accreditation claim must have an owner and a source. If it cannot be verified, it does not ship.

### 5.1b Content correction — supplied after the first audit

The client supplied the printed brochure and the current programme list. This is now the working source of truth, and it changes the content plan:

- **Founded in 2003**, not 1995 and not 2009. The brochure states "ditubuhkan pada awal tahun 2003" at Taman Universiti, Johor.
- **JPK Centre L02145**, Pusat Bertauliah. The brochure also lists HRD Corp, PTPK and a Pusat Latihan Kelas A status.
- **Full-time programmes actually listed:**
  - `I561-002-2:2018` F&B Service Operation — SKM Level 2 — 12 months — **active**.
  - `I561-002-3:2018` F&B Operation Supervision — SKM Level 3 — 12 months — **pending verification**.
  - `HT-010-4:2012` F&B Management — SKM Level 4 — **pending verification**.
  - `IT-020-3:2013` Computer System Operation — SKM Level 3 — **pending verification** for full-time.
  - `IT-020-4:2013` Computer System Administration — SKM Level 4 — **pending verification**.
  - `J619-003-3:2023` Computer Network Services — SKM Level 3 — **pending verification**.
  - `J619-004-4:2024` Computer Network — SKM Level 4 — **pending verification**.
- **PPA-PPT is active for:**
  - F&B Service Operation — SKM Level 2.
  - F&B Operation Supervision — SKM Level 3.
  - Computer System Operation — SKM Level 3.
- **The commercial focus is PPA-PPT exam preparation.** The centre runs 3–5 day guidance programmes and then the candidate sits the JPK PPA-PPT assessment. Guidance and exam fees are separate. Experienced candidates can sit the exam directly by paying the JPK fee. The guidance programme itself leads to an internal Merit certificate, not JPK certification.
- **The current site's culinary-arts, pastry and diploma programmes are not in the brochure.** They should be removed until the client confirms they exist and supplies the JPK/NOSS data.
- **Automotive, electrical, administration and construction are not current programme offerings.** Remove them from the enquiry form and the Resources page.
- **The brochure fees are indicative, not necessarily current:** registration RM450 / RM300, tuition RM10,625 / RM8,750, PTPK living allowance RM7,200 / RM5,400, 12 months. Confirm before publishing.

This correction is already reflected in the new programme data (`app/data/programmes.ts`) and the new pages.

### 5.2 Contradictions

| Claim | Where | Problem |
|---|---|---|
| Founded 1995 | About page, source docx | Brochure says 2003; both 1995 and 2009 are wrong |
| Established Since 2009 | Homepage About card | Brochure says 2003 |
| 15+ Years Excellence | Hero | Implies ~2010; conflicts with 2003 |
| 100% Passing Rate | Hero | No cohort, year, level or source |
| 98% Career Placement | Homepage About | No definition of placement, cohort or source |
| 5-star management ratings | Events | No audit body, year or certificate |
| F&B / Culinary / Hospitality focus | Homepage, About, Programs | Contradicted by automotive/electrical resources and form options |
| "Premier community college" | About | Is it a community college, an academy, or a training centre? Pick one. |

### 5.3 Programs

The three "full-time" programs are labels, not products:

- Diploma in Food and Beverage Management
- Certificate in Culinary Arts
- Advanced Certificate in Pastry and Baking

Missing for each:

- JPK/NOSS code and level
- Duration and total hours
- Full-time / part-time / weekend mode
- Intake dates
- Entry requirements (SPM? age? experience?)
- Fees, payment schedule, PTPK/HRD Corp eligibility
- Modules and assessment method
- Career outcomes and progression
- Campus and equipment used
- Brochure PDF and apply CTA

The short-course list includes wine tasting, molecular gastronomy, bartending and sustainable agriculture. These may be real, but they read like a generic hospitality school catalogue. "View Schedule" has no destination. A prospective student cannot book, enquire or download anything from a course card.

### 5.4 Accreditation

- 11 entries, but the hierarchy is flat. JPK SLaPB and PPA-PPT are the most important; CompTIA, FeMAC, SME Corp and MSC are partner recognitions; SSM, MBIP and MOF are restricted documents.
- Three "No Display" cards render a 192 × 256 image element. After scrolling, the images load and are visible. The label says no display, but the UI displays them. Fix immediately: do not render the `<img>` at all for `noDisplay` entries.
- Entries with `code: ''` still render an empty blue pill.
- Some entries have no `enSummary`/`bmSummary`, so the card falls back to a shorter description.
- The modal is an image viewer, not a document viewer. It does not show issue date, validity, scope or issuer metadata in a structured way.
- `@contextmenu.prevent` is not security. It only inconveniences honest users.

### 5.5 Facilities and events

- Facilities: five cards, zero photographs, raw `[Facility_*]` tokens. A training centre's facilities are its strongest sales asset. This is the page that most needs real images and a capacity/equipment list.
- Events: four milestone cards, all with `[Event_*]` tokens. The 2025 audit card claims a 5-star rating without evidence. The timeline mixes a quality audit with a 2010 diploma launch and a 2005 campus opening; these are not the same kind of event.
- No news, no upcoming open day, no intake calendar, no student work.

### 5.6 Contact

- The page is a heading plus the same blue form block from the homepage.
- No address, no map, no opening hours, no WhatsApp click-to-chat, no parking/transport notes.
- The form's program options are Automotive / Electrical / Administration / Construction / Other.
- Inputs use placeholders instead of labels. There is no privacy notice, no consent checkbox, no expected response time and no alternative contact channel.
- Errors surface via `alert()`. Success resets after five seconds. There is no inline validation, no focus management and no `aria-live`.

### 5.7 Copy and tone

The site speaks in brochure language: "Empowering the next generation", "premier accredited center", "Excellence in Culinary & Hospitality Education", "Start Your Culinary Journey Today." It never gives a specific reason to choose this centre in Skudai over the one down the road.

Replace with specifics:

- "JPK Centre L02145, Skudai, Johor."
- "Since 1995." (if verified)
- "12 weeks, 3 days a week, 9am–4pm."
- "RM X, or claim under HRD Corp."
- "Next intake: 12 January 2027."
- "Taught by [name], [credential]."
- "Assessment at our PPA-PPT centre, L02145."

---

## 6. UX and information architecture

### 6.1 Who the site is for

There are at least four audiences, and the current site serves none of them properly:

1. **School leaver / parent** — needs programmes, fees, intake, campus, outcomes, safety, hostel/transport.
2. **Experienced kitchen or hospitality worker** — needs RPEL/PPT eligibility, documents, process, assessment dates, cost, recognition.
3. **Employer / HR** — needs HRD Corp claimable training, in-house programmes, assessment services, contact.
4. **Accreditation verifier / partner** — needs current certificates, scope, validity, a way to verify.

The navigation is organised by internal structure (About / Programs / Services / Infrastructure), not by these journeys. "Infrastructure" is not a word a 17-year-old or a parent uses. "Services" contains Jobs and Alumni, which are not services.

### 6.2 Navigation issues

- Desktop nav switches to the mobile menu below 1280 px (`xl`). Many 1280 px laptops have a scrollbar, leaving 1265 CSS px, so they get the hamburger. Use `lg` (1024) or adjust the breakpoint.
- Dropdowns open on click, not hover; they do not close on outside click or Escape; they have no `aria-expanded`.
- The mobile menu is a fixed panel with no focus trap, no Escape handling and no body scroll lock.
- "Enroll Now" scrolls to the form on the homepage. On inner pages it links to `/v1/#consultation`, which lands on the homepage form, not a dedicated application flow.
- The top bar has Facebook/LinkedIn icons with `href="#"`; they are dead.
- The footer has the same dead social links.
- `/design-variants` is public and indexable.

### 6.3 Missing journeys

- Apply / enrol
- Check RPEL eligibility
- Download brochure / prospectus
- See fees and funding
- See intake calendar
- Book a campus visit
- WhatsApp an advisor
- Verify a certificate
- Employer training enquiry
- FAQ
- Privacy / PDPA notice
- Search (optional; the site is small)
- 404 page with useful links

---

## 7. Accessibility

Lighthouse accessibility score: **72**. Failing audits:

1. **`html-has-lang`** — `<html class="light">` has no `lang`.
2. **`button-name`** — the theme toggle button has no accessible name.
3. **`link-name`** — four icon-only links with `href="#"` and no accessible name (top bar and footer social links).
4. **`select-name`** — the program dropdown has no associated `<label>`.
5. **`heading-order`** — footer `<h4>` follows an `<h2>`; the hierarchy skips levels.
6. **`color-contrast`** — at least 10 failures:
   - Orange `#F05822` on white: **3.42:1** (header wordmark, section labels, nav CTA, submit button)
   - `#7889b9` on white: **3.45:1** (service bullet lists)
   - `#9ca3af` on `#f9fafb`: **2.42:1** (footer bottom bar)

Additional issues not caught by Lighthouse:

- No skip link.
- No visible focus styles on nav links and many buttons.
- Inputs use `outline-none`; the focus ring is a colour change only.
- The mobile menu is not a dialog; focus can move behind it.
- The dropdown menu is not keyboard-operable beyond the trigger.
- Form errors use `alert()`, not an inline message or live region.
- Decorative SVG shapes are not hidden from assistive technology.
- The hero image alt "Success at Merit Skills Academy" describes a marketing idea, not the image.
- The certificate modal has no `role="dialog"`, no `aria-modal`, no focus trap and no Escape handler.
- `prefers-reduced-motion` is not respected for `animate-ping`, `smooth` scrolling or hover transforms.
- The language toggle changes text without changing `lang`.

Target: **WCAG 2.2 AA**, Lighthouse accessibility **100**, keyboard test on every page, screen-reader pass on the form and nav.

---

## 8. Performance

The site is not enormous in JavaScript, but the image payload is careless.

| Asset | Size | Displayed at |
|---|---:|---|
| `09 - MSC-Cert.png` | 13.79 MB | 192 × 256 |
| `03 - PTPK - 2028.png` | 3.70 MB | 192 × 256 |
| `08 - MBIP - 2026.jpg` | 2.85 MB | 192 × 256 |
| `02 - TP_Certificate...png` | 2.15 MB | 192 × 256 |
| `01 - Sijil Pentauliahan MT - T3.png` | 1.83 MB | 192 × 256 |
| `hero-right.png` | 1.64 MB | ~450 px |

Other issues:

- 8 Google font families requested; 4 used.
- No `srcset`, `sizes`, AVIF/WebP or responsive widths.
- No width/height on the hero image; layout shift risk.
- Accreditation page lazy-loads images, but once scrolled it downloads tens of megabytes of full-resolution scans.
- Two unused hero variants (about 2.9 MB) are shipped in `public/`.
- No explicit cache headers or CDN strategy in the repo.
- The build runs on the production droplet (`nuxt build` in `deploy.sh`), which is risky on a small DigitalOcean instance.
- PM2 runs a single fork; fine for this traffic, but there is no health check or zero-downtime reload.

Targets:

- LCP under 2.0 s on a mid-range phone over 4G.
- Homepage image payload under 400 KB.
- Accreditation thumbnails under 60 KB each; full document only on demand.
- Self-host 2 font families, 4–5 files, `font-display: swap`, preload the display face.
- Build in CI or locally, deploy the `.output` artifact; do not compile on the droplet.

---

## 9. SEO

Current state:

- **Every route has the same `<title>`**: "Merit Skills Academy | Excellence in TVET & RPEL Malaysia". There is no `useHead`/`useSeoMeta` anywhere in `app/pages`.
- No per-page description, canonical, OG title, OG image or Twitter image.
- `og:image` is a relative path `/images/hero-right.png`. Under the `/v1` baseURL and a root-level Nginx proxy, this can resolve to the wrong origin/path.
- `<html>` has no `lang`.
- No `sitemap.xml` (returns 404).
- `robots.txt` allows everything but does not point to a sitemap.
- No structured data: `EducationalOrganization`, `LocalBusiness`, `Course`, `FAQPage`, `BreadcrumbList`.
- No hreflang or BM URLs.
- No 404 page; Nuxt's default is used.
- No `og:url`, `og:site_name`, `twitter:image`.
- No analytics, Search Console verification or conversion tracking visible in the repo.
- `/design-variants` can be indexed.

Targets:

- Unique title/description/OG per route.
- `EducationalOrganization` + `LocalBusiness` on home/contact; `Course` on each programme; `FAQPage` on FAQ; `BreadcrumbList` on inner pages.
- XML sitemap generated at build; robots points to it.
- Canonical strategy for `/v1`: decide whether `/v1` is the canonical public URL or a temporary preview. A versioned public path is not ideal for long-term SEO. If the root gateway stays, make `/v1` canonical and keep the root page as a gateway. If the site moves to root later, plan 301s.
- `lang="en"` / `lang="ms"` per route, hreflang pairs.
- Noindex the internal design page or remove it.
- 404 with links to programmes, RPEL, contact.

---

## 10. Technical and backend

### What is good

- Nuxt 4 + Vue 3 + Tailwind is a sensible stack.
- Nitro server routes give you a Node API without a second service.
- PM2 config is reasonable: single fork, auto-restart, memory limit, logs.
- `deploy.sh` covers pull, install, build, restart, save.
- `baseURL: '/v1/'` is correctly set for subdirectory hosting.
- The consultation endpoint validates name/WhatsApp and does not leak internal errors.
- Accreditation data is structured enough to migrate.
- The repo has a changelog and architecture note.

### What to fix

**Backend**

- No database. Leads exist only as emails; if SMTP fails or the inbox rule drops it, the lead is gone.
- No rate limiting, honeypot, CAPTCHA or IP throttling on the public POST endpoint.
- No lead status, source, UTM or consent record.
- `sendInquiryEmail` interpolates user input into HTML without escaping. A malicious `name` can inject markup/links into the internal email. Escape or use a template that escapes.
- `.env.example` does not list the `EMAIL_*` variables that `mailer.ts` needs. A fresh deploy can boot with a broken form.
- No admin UI, no content model, no audit log.
- No MySQL schema, migration or backup plan.

**Frontend**

- i18n is a hand-rolled `provide/inject` with no routing, persistence or metadata.
- Header breakpoint is `xl` (1280) for desktop navigation.
- Dark mode is a manual class plus `@nuxtjs/color-mode`; double sources of truth.
- No `useHead`/`useSeoMeta`; all pages share the root metadata.
- No error boundary, loading state or empty state patterns.
- No component library or tokens; styles are repeated inline across pages.
- `design-variants.vue` is 37 KB of internal experiments shipped to production.
- `AppConsultation` is used inside `contact.vue` with nested `max-w-7xl`/padding, producing double gutters.
- Footer uses `md:row` instead of `md:flex-row`.
- No tests, lint script, typecheck script or CI.

**Privacy / legal**

- "No Display" accreditation images are rendered and visible. Fix now.
- No privacy notice or consent for lead data. Malaysia's PDPA applies to name, phone, email and message data.
- No data retention or deletion process.
- No cookie/analytics consent (there is no analytics, so this is only a future concern).
- Unverified alumni/partnership claims create reputational and possibly legal risk.

**Deployment**

- No staging environment.
- No Nginx config in the repo.
- No HTTPS/cert renewal notes.
- No database backup/restore drill.
- No uptime/error monitoring.
- Build on the production droplet; a 1 GB droplet can OOM during `nuxt build`.
- If MySQL is added to the same 1 GB droplet, memory pressure will get worse. Plan a 2 GB droplet or managed MySQL.

---

## 11. Keep, patch, or rebuild?

| Option | Work | Result | Verdict |
|---|---|---|---|
| **Keep and polish** | Fix colours, fonts, spacing, a few sections | Still 50–60% slop; content and IA problems remain; unfinished pages remain | No |
| **Patch** | Remove worst tells, finish placeholders, fix form/meta | Better, but the underlying template and structure are still generic; you will be bored again in three months | Only as a 2–3 day interim |
| **Full redesign** | New IA, content, design system, templates, real images, MySQL/API | A site that looks like a real training centre and converts; keeps Nuxt/PM2/DO | **Recommended** |
| **Rewrite the stack** | Separate Vue SPA + Node REST + MySQL | More work, loses SSR/SEO, no capability gain | No |

### Recommendation

**Full redesign of the public site, content and IA. Keep the Nuxt 4 / Nitro / PM2 / DigitalOcean platform.**

This is a redesign, not a reskin. The visual layer is maybe 30% of the problem. The other 70% is content truth, programme data, photography, page completeness, IA and conversion.

If the site must stay live while the redesign happens, do a **2–3 day Phase 0 hotfix** first:

- Remove `/design-variants` from production.
- Remove or replace every `[Event_*]`, `[Facility_*]`, `[Resource_*]` token.
- Remove "100% Passing Rate", "98% Career Placement", "5-star" and the 2009/1995 contradiction until verified.
- Fix the form options to the real programmes; add labels, consent and inline errors.
- Do not render `noDisplay` accreditation images.
- Compress the hero and accreditation thumbnails.
- Add `lang`, per-page titles, canonical, sitemap and a 404.
- Fix the 6 Lighthouse accessibility failures.
- Fix the `xl` nav breakpoint.
- Remove the dead `#` social links or point them to real profiles.
- Add the `EMAIL_*` variables to `.env.example`.

That hotfix is not the redesign. It stops the bleeding while the real work is built.

---

## 12. Recommended direction

### 12.1 Positioning

Working line: **"Real skills. National recognition."**

Supporting line for RPEL: **"Your experience already counts."**

The site should feel like a working trade school with a serious credential, not a SaaS startup or a luxury hotel. The proof is the kitchen, the assessor, the certificate code and the graduate, not the adjective.

### 12.2 Three-word feel

Recommended: **grounded, crafted, exact.**

- Grounded: Johor, real campus, real people, no floating glow.
- Crafted: hands, knives, dough, heat, service, detail.
- Exact: JPK codes, levels, dates, fees, steps.

### 12.3 Type

**Primary pairing: Fraunces + Archivo.**

- Fraunces for display headlines and pull quotes. It has warmth, optical size and a bit of character without looking like a startup.
- Archivo for body, UI, tables and labels. Sturdy, legible, good at small sizes.
- Two families, five files maximum. Self-host the WOFF2 files. Preload the display face.
- Use 3 weights: 400, 500, 600. Stop using 700 everywhere.
- Fallback if the client wants a more institutional feel: **IBM Plex Serif + IBM Plex Sans**.

Do not use Poppins, Inter, Montserrat or Playfair as the default. They are not bad fonts; they are the default fonts of AI-generated sites.

### 12.4 Colour

A small, deliberate palette. No gradients.

| Token | Hex | Use |
|---|---|---|
| Paper | `#FAF6EF` | Page background, warm white |
| Paper 2 | `#F1E2D6` | Secondary sections, warm terracotta tint |
| Ink | `#151A1E` | Body text, dark sections |
| Brand Orange | `#F05822` | Logo, rules, selected states |
| Display Orange | `#E04E1C` | Large display type on paper |
| Action Orange | `#C2461B` | Buttons and small text at 4.5:1 |
| Deep espresso | `#2A1814` | Secondary sections (RPEL, employer) |
| Clay | `#D5C2B2` | Borders, dividers, muted labels |
| White | `#FFFFFF` | Cards only when needed |

Rules:

- Orange is an accent, not a surface. Do not fill half the page with it.
- Primary CTA: ink background, paper text. Secondary CTA: 1 px ink border, transparent. Orange for the one action you want repeated (WhatsApp / apply).
- Check every orange-on-paper combination; `#F05822` on `#FAF6EF` is 2.99:1, so use `#C2461B` for action/small text and `#E04E1C` for large display type.
- No stock Tailwind colours in components. Define tokens in one place.

### 12.5 Layout and spacing

- 12-column grid, max width **1240 px**, 24 px gutters, 16 px mobile.
- Section spacing: **112–128 px** desktop, **64–72 px** mobile. Consistent, not arbitrary `py-24` everywhere.
- Type scale: 12 / 14 / 16 / 18 / 24 / 32 / 48 / 64 / 80. Line-height 1.05–1.15 for display, 1.55–1.65 for body.
- Measure: 60–70 characters for body copy. No full-width paragraphs.
- Radius: **0–2 px** for cards and images. 999 px only for status dots, not for every badge.
- Shadows: none. Use 1 px rules, paper/ink contrast and image edges. A modal may have one shadow.
- Borders: 1 px `Clay` or `Ink` at 15% opacity.
- Buttons: 44 px minimum height, 2 px radius, sentence case, no uppercase tracking.
- Icons: one set (Lucide or custom), 1.5 px stroke, 20/24 px. No emoji. No icon tile unless the icon carries meaning.

### 12.6 Components

Instead of icon cards, use:

- **Programme rows / tickets**: code, title, level, duration, intake, fee, CTA. A table on desktop, stacked cards on mobile. This is the single most useful component on the site.
- **Proof strip**: JPK L02145, HRD Corp, PTPK, since 1995 (verified), Skudai. Small, factual, no giant numbers.
- **Process steps**: 01 Apply, 02 Assess, 03 Train, 04 Certify. Numbered, with real durations.
- **Image plates**: full-bleed or 4:5 photos with a caption naming the room, the course and the people.
- **Document cards**: issuer, scope, certificate number, issued, valid until, view/download. Restricted documents are not rendered at all.
- **Quote block**: one student or graduate, name, programme, year, current role. No stock portraits.
- **Sticky enquiry bar**: WhatsApp + call + apply, on mobile.

### 12.7 Imagery

The current hero is a corporate-city montage. The About photo is a crowd from Unsplash. Neither shows the product.

Shot list for a half-day or one-day shoot:

1. Wide hero: students working at a professional range, steam/flame, instructor in frame.
2. Hands: knife on board, dough, piping bag, plating tweezers.
3. Assessment: candidate, assessor, checklist, certificate.
4. Classroom: students at workstations, screen, notes.
5. Campus exterior with signage, Jalan Pulai context.
6. Facilities: kitchen line, pastry bench, library, garden, lounge.
7. Team portraits: 4–8 people, same background/light, name and role.
8. Employer/industry: partner chef, service pass, restaurant.
9. Detail: certificate close-up, JPK code, stamp, document.
10. Graduate: at work, uniform, name, role, year.

Specs: 3:2 and 4:5, natural colour, no heavy filters, no fake blur. Compress to AVIF/WebP, 1600 px and 800 px variants, LQIP placeholder.

If a shoot is impossible, use the best real phone photos and treat them consistently (duotone or warm grade). Do not use Unsplash. A real slightly imperfect photo beats a perfect stock photo on a trust page.

### 12.8 Motion and 3D

- UI transitions: 150–200 ms ease-out.
- Section reveal: opacity 0→1, translateY 12→0, 400 ms, once.
- Image reveal: `clip-path` wipe on scroll, once.
- One signature interaction: a sticky "kitchen pass" programme rail, or a full-bleed image that pins while the copy changes. Use it once, not on every section.
- No `animate-ping`, no floating blobs, no bouncy buttons, no scroll-jacking.
- `prefers-reduced-motion`: disable all transforms and smooth scrolling.
- **Three.js:** not in v1. A generic 3D blob or particle field would make the site more AI-looking, not less. If you want 3D later, build something useful: a 360° campus/kitchen tour, an interactive floor plan, or a "what you'll cook" module viewer. Only if you have the assets and a performance budget.

### 12.9 Information architecture

Recommended sitemap:

```
/                         Home
/programmes               Programme index (filter by pathway)
  /programmes/full-time   SLaPB / certificate / diploma
  /programmes/short-courses
  /programmes/rpel-ppt    RPEL / PPT certification
  /programmes/[slug]      Programme detail
/admissions               How to apply, entry requirements, fees, intakes
  /admissions/fees
  /admissions/intakes
/rpel                     RPEL hub (if not under programmes)
  /rpel/eligibility       Eligibility checker
  /rpel/process
  /rpel/assessment-dates
/about                    Story, campus, team
  /about/accreditation
  /about/facilities
  /about/news
/employers                HRD Corp / in-house training / assessment
/contact                  Map, hours, WhatsApp, form
/faq
/privacy
/404
```

Keep the existing URLs as 301 redirects if you change them. If the root gateway must stay, keep `/v1` and make it canonical; plan a future move to a stable path or subdomain.

### 12.10 Page blueprints

**Home**

1. Utility bar: address, phone, WhatsApp, language. Not a 12 px blue strip; make it useful.
2. Header: logo, Programmes, RPEL, About, Employers, Contact, one CTA.
3. Hero: eyebrow "JPK Centre L02145 · Skudai, Johor"; H1 "Real skills. National recognition."; 2 CTAs; one real photo; proof strip.
4. "Who are you?" three pathways: school leaver, experienced worker, employer.
5. Featured programmes: 3–4 rows with real data.
6. How it works: 4 steps.
7. Facilities / campus: 3–4 image plates.
8. Student/graduate proof: one quote, one placement, one certificate.
9. Accreditation strip: logos + link.
10. Visit / enquiry: address, map, WhatsApp, form.
11. Footer: real links, real social, privacy.

**Programme detail**

- Title, code, level, duration, mode, intake, fee, funding.
- Who it's for, entry requirements, what you'll learn, modules, assessment, outcomes.
- Real image(s).
- Sticky apply/enquire.
- FAQ.
- Related programmes.

**RPEL / PPT**

- "Do you have experience but no certificate?"
- Eligibility checker (years, role, documents).
- 4-step process with durations.
- Fees and funding.
- Assessment dates.
- Documents checklist.
- FAQ.
- WhatsApp CTA.

**Accreditation**

- Primary: JPK SLaPB and PPA-PPT, with scope and validity.
- Partner recognitions: HRD Corp, PTPK, CompTIA, FeMAC, SME Corp, MSC.
- Restricted documents: no image, no preview; a short note explaining why.
- A "verify a certificate" lookup if the client has a register.

**Contact**

- Address, map embed, opening hours, phone, WhatsApp, email.
- Form with correct programme options, labels, consent, inline errors.
- "Visiting the campus" notes: parking, transport, nearest landmark.

### 12.11 Content model and MySQL

Tables:

| Table | Key fields |
|---|---|
| `programmes` | id, slug, title, pathway, noss_code, level, duration, mode, intake, fee, funding, entry_requirements, outcomes, modules, assessment, campus, hero_image, brochure, status, sort_order |
| `accreditations` | id, issuer, title, scope, cert_no, issued_at, valid_until, document_path, is_public, summary_en, summary_ms, sort_order |
| `events` | id, slug, title, date, excerpt, body, image, category, is_published |
| `people` | id, name, role, bio, photo, credentials, sort_order |
| `faqs` | id, question_en, answer_en, question_ms, answer_ms, category, sort_order |
| `leads` | id, name, phone, email, programme_id, pathway, message, locale, consent, source, utm, status, created_at |
| `employer_leads` | id, company, contact_name, phone, email, message, consent, status, created_at |
| `media` | id, filename, alt_en, alt_ms, width, height, mime, bytes, path |
| `admin_users` | id, email, password_hash, role, last_login |
| `audit_log` | id, user_id, action, entity, entity_id, created_at |

Use MySQL 8, `mysql2` connection pool, Drizzle ORM and `zod` validation. Migrations in the repo. Seed data from a verified fact sheet, not the ChatGPT docx.

API routes:

- `POST /api/leads`
- `POST /api/employer-leads`
- `GET /api/programmes`
- `GET /api/programmes/:slug`
- `POST /api/rpel-check`
- `GET /api/accreditations`
- Admin CRUD behind auth
- `GET /api/health`

Lead handling:

1. Validate with `zod`.
2. Check honeypot + rate limit + Turnstile (optional).
3. Write the lead to MySQL first.
4. Send the email notification; if email fails, the lead is still stored and visible in admin.
5. Return a clear success message with expected response time.
6. Store consent and source.

Security:

- Escape all user input in email HTML (or use a templating function that escapes).
- Hash admin passwords with argon2/bcrypt.
- CSRF protection for admin mutations.
- Rate limit public POSTs by IP + phone.
- Do not expose `.env`.
- Log admin actions.

### 12.12 Deployment

Keep:

- DigitalOcean Ubuntu droplet
- Nginx reverse proxy `/v1/` → `127.0.0.1:3000`
- PM2 `merit-v1`
- `deploy.sh`

Add:

- **Staging**: `staging.merit.edu.my` or `/v1-staging`, separate PM2 process/DB.
- **Build off-server**: GitHub Actions or local build, upload `.output`; if building on the droplet, add swap and monitor memory.
- **MySQL**: managed DB or a 2 GB droplet. Daily `mysqldump` + offsite copy; test restore.
- **Nginx**: cache `/_nuxt/*` and images; Brotli/gzip; HTTP/2; security headers; correct `baseURL` routing.
- **Health check**: `/api/health`; PM2 `pm2 reload` for zero downtime.
- **Monitoring**: uptime + error tracking (Sentry or similar) + PM2 logs.
- **Backups**: code (git), DB, uploads.
- **Secrets**: `.env` on server, `.env.example` complete including `EMAIL_*`.

---

## 13. Roadmap

Assumes one designer/developer working full-time with client availability for content and photos.

| Phase | Work | Duration |
|---|---|---:|
| **0. Stop the bleeding** | Remove placeholders/design page; fix form options, no-display images, contrast, lang, titles, sitemap; compress images | 2–3 days |
| **1. Truth & direction** | Verified fact sheet, programme data, IA, wireframes, design tokens, photo brief | 1 week |
| **2. Core templates** | Home, programme index/detail, RPEL, contact/enquiry | 2 weeks |
| **3. Trust pages** | About, accreditation, facilities, employers, FAQ, news | 1–1.5 weeks |
| **4. Data layer** | MySQL schema, API, admin, lead storage, email, security | 1.5–2 weeks |
| **5. Bilingual** | Route-based EN/BM, translated metadata, language switcher | 1 week (if in scope) |
| **6. QA & launch** | A11y, performance, SEO, content QA, redirects, PM2 deploy | 1 week |

**Total: 6–8 weeks** for the full redesign. If bilingual and CMS admin are both in scope, plan 8–10 weeks.

If the client cannot supply verified content and photos, the timeline is not real. The design cannot fix missing facts.

---

## 14. Risks and decisions

### Risks

1. **Unverified content** — the biggest risk. Do not publish the ChatGPT profile as fact.
2. **No real photography** — without it, the redesign will still look generic, just with better type.
3. **Bilingual scope** — a half-translated toggle is worse than English-only. Decide.
4. **3D/scroll spectacle** — can consume weeks and hurt mobile performance. Keep it optional and purposeful.
5. **SEO migration** — changing URLs without 301s will lose whatever ranking exists.
6. **Droplet capacity** — MySQL + Nuxt build on 1 GB is tight. Plan resources.
7. **PDPA** — lead data needs consent, purpose, retention and access control.
8. **Accreditation privacy** — fix the no-display leak immediately.

### Decisions needed

1. **Scope:** Is the site F&B / culinary / hospitality only, or does the centre also deliver automotive, electrical, administration and construction? The form and resources page suggest the latter; the homepage and About suggest the former.
2. **Feel:** grounded/crafted/exact, or a different three-word direction?
3. **Language:** full bilingual EN/BM, BM-first, or English-only?
4. **Content owner:** who verifies dates, programmes, fees, staff, partnerships and stats?
5. **Photography:** can we shoot on campus? When?
6. **Backend scope:** leads only, or a full CMS for programmes/events/accreditation?
7. **Launch constraint:** must the current site stay live during the rebuild?

---

## 15. Next step

Before any code is written, confirm the scope. The current site is internally inconsistent about whether it is an F&B academy or a broad TVET centre. That decision changes the navigation, the programme model, the homepage and the photography brief.

Once scope is confirmed, the next step is a **one-week truth-and-direction sprint**:

- Verified fact sheet and programme data.
- Final IA and page list.
- Two design directions in Figma or static HTML, one recommended.
- Photo shot list and shoot date.
- MySQL schema and API contract.

Then build the home page and one programme detail page as the first vertical slice. Do not build all 15 pages before the core template is approved.

---

*This audit was produced from the local source, the rendered site, the official AI Slop Checker result, Lighthouse, and a manual review of every route. The score is a tool, not a verdict. The verdict is that the current site is not yet a credible digital front door for a JPK-accredited training centre.*



