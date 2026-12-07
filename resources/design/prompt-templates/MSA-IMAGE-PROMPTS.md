# ComfyUI Image Prompts — Merit Skills Academy 2026

**Status:** v1, 2026-12-07
**Workflow:** ComfyUI, image-to-image optional, no text rendering.
**Use with:** `design-system/merit-2026/MASTER.md` and `app/data/facilities.ts`.

This pack covers the facility image slots that currently use branded placeholders.
Generate the image, save it as PNG at the exact path below, and run
`convert-generated.ps1` to produce the WebP file the site reads. The site points at
the `.webp` files; the PNG is the master.

```powershell
powershell -ExecutionPolicy Bypass -File resources/design/prompt-templates/convert-generated.ps1
```

The current facility and page-hero images are generated stand-ins. The real
brochure photography remains in use for the student group and partner wall until
the client photo shoot replaces them.

---

## 1. What we are making

A quiet, credible Malaysian training centre: natural daylight, cream walls, warm
wood, practical furniture, a small amount of orange only where it occurs in the
room. Architectural editorial photography, not a hotel advert and not a render.

The image must look like a real room a student would walk into, not a showroom.

### Hard rules for every image

- No text, letters, numbers, logos, signage, watermarks or fake certificates.
- No fake software UI, browser windows, desktop icons or wall posters with writing.
- No people in room shots. Empty, unoccupied rooms are cleaner and avoid uncanny faces.
  **Exception:** the three full-bleed home hero options in 5.12–5.14 deliberately show students in action. For those, remove `people, person, student, teacher, hands, fingers, face, portrait` from the negative prompt and follow the specific note under each prompt.
- No fake food, no plastic plants, no clutter.
- Straight verticals and horizontals. No fisheye.
- One room, one clear viewpoint. Do not merge two rooms into one.
- Realistic materials: linen, wood, laminate, painted plaster, glass, metal.
- Soft daylight from a window; practical ceiling lights may be on.
- No HDR halo, no oversaturation, no plastic CGI look.
- Keep the orange small: an orange service cloth, an orange chair, an orange
  folder, a strip on a noticeboard. Do not paint the room orange.

### Colour direction

- Cream / paper walls: `#F4EFE6` to `#EAE3D6`
- Warm wood: oak / teak, not orange-stained pine
- Ink / charcoal details: `#151A1E`
- Small brand accent: `#F05822`
- No blue-purple tech lighting, no neon, no gradient walls.

---

## 2. Global settings

| Setting | Z-Image Turbo | SDXL models | Flux models |
| --- | --- | --- | --- |
| Steps | 8 | 32–40 | 20–28 |
| Sampler | `euler` | `dpmpp_2m` | `euler` |
| Scheduler | `sgm_uniform` / `simple` | `karras` | `simple` / `beta` |
| CFG | 1.0 (negative ignored) | 5.5–7 | 3.5 (Flux guidance) |
| Upscale | optional 2× with 4x-UltraSharp | optional 1.5× hires-fix | same |

### Shared negative prompt

Use this in a **separate negative field** only. Never paste it into the positive
prompt.

```text
people, person, student, teacher, staff, hands, fingers, face, portrait, crowd,
text, letters, numbers, words, signage, logo, watermark, poster, certificate,
fake UI, browser window, desktop icon, menu bar, code, chart,
cartoon, anime, illustration, painting, 3d render, cgi, plastic look,
oversaturated, HDR halo, neon, blue-purple lighting, gradient wall,
fisheye, wide-angle distortion, leaning verticals, warped furniture,
duplicate chairs, floating objects, impossible geometry, clutter, mess,
fake food, plastic plants, stock photo smile, luxury hotel advert,
blurry, out of focus, low quality, jpeg artifacts
```

### Resolutions (multiples of 16)

| Use | Master | Export |
| --- | --- | --- |
| Facility card | 1536 × 1024 (3:2) | 1200 × 800 PNG, quality 86 |
| Hero / wide | 2048 × 1152 (16:9) | 1600 × 900 PNG, quality 86 |
| Social / OG | 1200 × 1200 (1:1) | crop from master |

---

## 3. Image manifest

| # | Slot | Save as | Aspect | Where it appears |
| --- | --- | --- | --- | --- |
| 1 | F&B Mockup Lab | `public/images/site/facilities/fb-mockup-lab.png` | 3:2 | Facilities card, home campus block later |
| 2 | Lecture Room | `public/images/site/facilities/lecture-room.png` | 3:2 | Facilities card |
| 3 | Computer Training Lab | `public/images/site/facilities/computer-lab.png` | 3:2 | Facilities card |
| 4 | Resource Room | `public/images/site/facilities/resource-room.png` | 3:2 | Facilities card |
| 5 | Surau | `public/images/site/facilities/surau.png` | 3:2 | Facilities card |
| 6 | Discussion Area | `public/images/site/facilities/discussion-area.png` | 3:2 | Facilities card |
| 7 | Floor plan | `public/images/site/facilities/floor-plan.jpg` | 8:5 | Facilities floor-plan section — **do not generate** |
| 8 | Optional PPA assessment | `public/images/site/facilities/ppa-assessment.png` | 3:2 | PPA page if we add an editorial image |
| 9 | Optional campus exterior | real photo | — | Contact / About — **use the actual photo** |

The floor plan is client-supplied. Do not ask a model to invent a building.

The site reads the `.webp` version of each PNG. Keep the PNG master; run the
conversion script after each generation. The current `heroes/*.webp` files are
copies of the facility images, used as page-hero stand-ins.

---

## 4. The prompts

### 1 · F&B Mockup Lab — fine-dining service

**Save as:** `public/images/site/facilities/fb-mockup-lab.png` · **Aspect:** 3:2

```text
A quiet, unoccupied fine-dining training lab in a Malaysian vocational college,
four square tables with crisp white linen, polished wine glasses and water
glasses, folded white napkins, simple silver cutlery, a small service station
with a coffee pot and stacks of plates, cream plaster walls, warm oak sideboard,
one folded orange service cloth on the station, soft daylight from a window on
the left, practical ceiling lights, clean and orderly, realistic architectural
photography, 35mm lens, f/5.6, straight verticals, natural materials, editorial
interiors magazine quality, no people, no text, no logos, no signage, no fake
food, no clutter
```

### 2 · Lecture Room — 25 seats

**Save as:** `public/images/site/facilities/lecture-room.png` · **Aspect:** 3:2

```text
A clean, unoccupied 25-seat training classroom in a Malaysian vocational
college, five rows of simple desks and chairs facing a blank projector screen,
a large blank whiteboard on the side wall, cream walls, warm wood desk edges,
air-conditioning unit, soft daylight through vertical blinds, one orange folder
left on the front desk, practical and orderly, realistic architectural
photography, 28mm lens, f/5.6, straight verticals, editorial interiors quality,
no people, no text, no logos, no posters, no fake certificates, no clutter
```

### 3 · Computer Training Lab — 20 PCs

**Save as:** `public/images/site/facilities/computer-lab.png` · **Aspect:** 3:2

```text
A clean, unoccupied computer training lab in a Malaysian vocational college,
four rows of five desktop PCs with blank dark monitors and simple keyboards,
light grey desks, structured cabling neatly routed under the desks, a wall-
mounted network switch and a small desktop server on a rack shelf, cream walls,
soft daylight from the side, practical ceiling lights, one orange cable tie
detail, realistic architectural photography, 28mm lens, f/5.6, straight
verticals, no people, no text, no logos, no fake software UI, no desktop icons,
no browser windows, no clutter
```

> If the model insists on putting UI on the screens, keep the monitors blank or
> turned off. Blank screens are honest and avoid fake-software artefacts.

### 4 · Resource Room — quiet study

**Save as:** `public/images/site/facilities/resource-room.png` · **Aspect:** 3:2

```text
A quiet, unoccupied resource room in a Malaysian training centre, low wooden
bookshelves with plain book spines, two study tables with simple chairs, cream
walls, a cork noticeboard with blank papers, soft daylight from a window,
warm and calm, realistic architectural photography, 35mm lens, f/4, straight
verticals, no people, no readable book titles, no text, no logos, no clutter
```

### 5 · Surau — prayer space

**Save as:** `public/images/site/facilities/surau.png` · **Aspect:** 3:2

```text
A simple, clean surau in a Malaysian training centre, muted green carpet,
white walls, a plain qiblah niche, a folded prayer mat and a small low wooden
bench, soft daylight from a high window, calm and unadorned, realistic
architectural photography, 35mm lens, f/4, straight verticals, no people,
no calligraphy, no text, no logos, no clutter, respectful and quiet
```

### 6 · Discussion Area — group work

**Save as:** `public/images/site/facilities/discussion-area.png` · **Aspect:** 3:2

```text
A small, unoccupied discussion area in a Malaysian training centre, two round
tables with four simple chairs each, cream walls, a blank whiteboard, a low
shelf with a few plain folders, soft daylight from a window, one orange chair
as a small accent, clean and informal, realistic architectural photography,
35mm lens, f/4, straight verticals, no people, no text, no logos, no clutter
```

### 7 · Floor plan — do not generate

Use the client's actual drawing. The current `floor-plan.jpg` is a branded
placeholder. Replace it with the supplied plan, exported at 1600 × 1000 JPG.

### 8 · Optional PPA assessment scene

**Save as:** `public/images/site/facilities/ppa-assessment.png` · **Aspect:** 3:2
**Status:** optional. Do not use if the faces look synthetic.

```text
A calm assessment table in a Malaysian training centre, an assessor's hands
holding a plain clipboard with a blank checklist, a candidate's hands resting
on the table, a folded orange folder, a glass of water, soft daylight from the
side, shallow depth of field, documentary photography, 50mm lens, f/2.8,
faces out of frame, no readable text, no logos, no certificates, no fake
documents, natural skin tones, realistic, no uncanny hands
```

### 9 · Campus exterior — use the real photo

Do not generate the exterior. The building signage is part of the trust asset.
Use the client's actual photo and keep the sign readable.

---

## 5. Page hero backgrounds (dedicated 16:9 variants)

The current mockup uses the facility images as page-hero backgrounds. These are the dedicated 16:9 variants for the next review. Keep the left third quiet for the overlay and headline.

| Page | Save as | Aspect | Current stand-in |
| --- | --- | --- | --- |
| Programmes | `public/images/site/heroes/programmes.png` | 16:9 | `heroes/programmes.webp` |
| PPA-PPT | `public/images/site/heroes/ppa.png` | 16:9 | `heroes/ppa.webp` |
| About | `public/images/site/heroes/about.png` | 16:9 | `heroes/about.webp` |
| Facilities | `public/images/site/heroes/facilities.png` | 16:9 | `heroes/facilities.webp` |
| Events | `public/images/site/heroes/events.png` | 16:9 | `heroes/events.webp` |
| Accreditation | `public/images/site/heroes/accreditation.png` | 16:9 | `heroes/accreditation.webp` |
| Employers | `public/images/site/heroes/employers.png` | 16:9 | `heroes/employers.webp` |
| Contact | `public/images/site/heroes/contact.png` | 16:9 | `heroes/contact.webp` |
| Programme — F&B | `public/images/site/heroes/programme-fnb.png` | 16:9 | `heroes/programme-fnb.webp` |
| Programme — IT | `public/images/site/heroes/programme-it.png` | 16:9 | `heroes/programme-it.webp` |
| Home portrait | `public/images/site/heroes/home-portrait.png` | 4:5 | `heroes/home-portrait.webp` |

Each page reads the matching `heroes/*.webp`. Save the generated PNG, run the
conversion script, and the page updates without code changes. The current
`heroes/*.webp` files are copies of the facility images for the first mockup.

Shared suffix for every hero:

```text
wide cinematic editorial photograph, the subject sits in the right two-thirds,
the left third is quiet negative space for a dark overlay and headline, warm
Malaysian daylight, cream walls, warm wood, small orange accent, realistic
materials, straight verticals, natural colour, fine film grain, no text, no
letters, no logos, no signage, no watermark, no fake UI, no people looking at
the camera, no uncanny faces, no HDR, no oversaturation, no CGI
```

### 5.1 Programmes hero

**Save as:** `public/images/site/heroes/programmes.png` · **Aspect:** 16:9

```text
A wide view across a quiet F&B training lab toward a computer training bench,
fine-dining tables with white linen and glassware in the foreground right, a
clean computer workstation and network rack in the far right background, cream
walls, warm wood, soft daylight from the left, one orange folder on a table,
the left third is empty wall and light for a dark overlay and headline,
wide cinematic editorial photograph, realistic materials, straight verticals,
natural colour, fine film grain, no text, no letters, no logos, no signage,
no people, no fake UI, no HDR, no CGI
```

### 5.2 PPA-PPT hero

**Save as:** `public/images/site/heroes/ppa.png` · **Aspect:** 16:9

```text
A calm assessment table in a Malaysian training centre, an assessor's hands
holding a plain clipboard with a blank checklist on the right, a candidate's
hands resting on the table, a folded orange folder, a glass of water, soft
daylight from the left, the left third is quiet table and wall for a dark
overlay, documentary editorial photography, shallow depth of field, faces out
of frame, no readable text, no logos, no certificates, no fake documents,
natural skin tones, realistic hands, no HDR, no CGI
```

### 5.3 About hero

**Save as:** `public/images/site/heroes/about.png` · **Aspect:** 16:9

```text
A wide view of a small group of students in a Malaysian training centre,
seen from behind and from the side, walking through a bright corridor toward a
classroom, cream walls, warm wood, one orange folder, soft daylight, the left
third is quiet wall and light for a dark overlay, documentary editorial
photography, natural colour, fine grain, no faces looking at the camera,
no text, no logos, no signage, no HDR, no CGI
```

### 5.4 Facilities hero

**Save as:** `public/images/site/heroes/facilities.png` · **Aspect:** 16:9

```text
A wide view of a complete fine-dining training lab, four tables with white
linen, glassware and folded napkins on the right, a service station with a
coffee pot and plates, cream walls, warm oak sideboard, one folded orange
service cloth, soft daylight from the left, the left third is quiet wall and
light for a dark overlay, architectural editorial photography, straight
verticals, natural materials, no people, no text, no logos, no fake food,
no HDR, no CGI
```

### 5.5 Events hero

**Save as:** `public/images/site/heroes/events.png` · **Aspect:** 16:9

```text
A wide view of a clean 25-seat training classroom, rows of simple desks and
chairs on the right, a blank projector screen and blank whiteboard, cream
walls, warm wood desk edges, soft daylight through vertical blinds, one orange
folder on the front desk, the left third is quiet wall and light for a dark
overlay, architectural editorial photography, straight verticals, no people,
no text, no logos, no posters, no HDR, no CGI
```

### 5.6 Accreditation hero

**Save as:** `public/images/site/heroes/accreditation.png` · **Aspect:** 16:9

```text
A quiet records desk in a Malaysian training centre, a neat stack of plain
document folders and a closed certificate folder on the right, a simple brass
paperweight, warm wood desk, cream wall, soft daylight from the left, the left
third is quiet wall and light for a dark overlay, editorial still life,
shallow depth of field, no readable text, no logos, no seals, no certificates
facing the camera, no people, no HDR, no CGI
```

### 5.7 Employers hero

**Save as:** `public/images/site/heroes/employers.png` · **Aspect:** 16:9

```text
A wide view of a small discussion area in a Malaysian training centre, two
round tables with four chairs on the right, a blank whiteboard, a low shelf
with plain folders, one orange chair, cream walls, soft daylight from the
left, the left third is quiet wall and light for a dark overlay, architectural
editorial photography, straight verticals, no people, no text, no logos,
no HDR, no CGI
```

### 5.8 Contact hero

**Save as:** `public/images/site/heroes/contact.png` · **Aspect:** 16:9

```text
A wide view of the entrance area of a small Malaysian training centre, a
simple reception desk with a plain folder and a glass of water on the right,
warm wood, cream walls, a glimpse of a classroom corridor, soft daylight,
the left third is quiet wall and light for a dark overlay, editorial
architectural photography, no people, no text, no logos, no signage, no HDR,
no CGI
```

### 5.9 Home portrait (optional)

**Save as:** `public/images/site/heroes/home-portrait.png` · **Aspect:** 4:5

```text
A portrait of a young Malaysian hospitality student in a clean service uniform,
standing in a bright training centre, holding a plain black folder, calm
expression, three-quarter view, soft window light, warm paper and wood
background, small orange detail on the uniform, editorial portrait photography,
85mm lens, natural skin tones, no text, no logos, no name badge, no HDR, no
CGI, no plastic skin
```

The current mockup uses the real brochure portrait. Only replace it if the generated portrait is clearly better; a real photo beats a synthetic face.

### 5.10 Programme detail — F&B

**Save as:** `public/images/site/heroes/programme-fnb.png` · **Aspect:** 16:9

```text
A wide view of a complete fine-dining training lab in a Malaysian vocational
college, four tables with white linen, polished glassware, folded white napkins
and simple silver cutlery on the right, a service station with a coffee pot and
stacked plates, warm oak sideboard, cream walls, one folded orange service cloth,
soft daylight from the left, the left third is quiet wall and light for a dark
overlay, wide cinematic editorial photograph, realistic materials, straight
verticals, natural colour, fine film grain, no people, no text, no logos,
no signage, no fake food, no HDR, no CGI
```

### 5.11 Programme detail — IT

**Save as:** `public/images/site/heroes/programme-it.png` · **Aspect:** 16:9

```text
A wide view of a clean computer training lab in a Malaysian vocational college,
four rows of five desktop PCs with blank dark monitors and simple keyboards on
the right, light grey desks, structured cabling neatly routed under the desks,
a wall-mounted network switch and a small desktop server on a rack shelf, cream
walls, soft daylight from the left, one orange cable tie detail, the left third
is quiet wall and light for a dark overlay, wide cinematic editorial photograph,
straight verticals, natural colour, fine film grain, no people, no text, no
logos, no fake software UI, no desktop icons, no browser windows, no HDR, no CGI
```

### 5.12 Home full-bleed hero — Option A: service in motion

**Save as:** `public/images/site/heroes/home-hero-service.png` · **Aspect:** 16:9

This option deliberately includes students. For this one, **omit** `people, person, student, teacher, hands, fingers, face, portrait` from the shared negative prompt. Keep every other negative.

```text
A wide documentary photograph inside a Malaysian vocational training restaurant
during a service practical. Two students in crisp white service shirts and dark
aprons move through the right half: one places a white plate on a linen-covered
table, the other carries a tray behind. An instructor's hand adjusts a glass in
the foreground-right. Warm late-afternoon daylight through blinds, cream walls,
oak service station, polished glassware, one folded orange service cloth. The
left 40% is a quiet dark wall and falloff for a text overlay. Faces are turned
away, in profile or partly out of frame; no posed smiles, no eye contact. Slight
movement blur on the tray only. Wide cinematic editorial photograph, 35mm,
natural colour, fine film grain, straight verticals, realistic Malaysian TVET
setting, no text, no logos, no signage, no readable menus, no fake food, no HDR,
no CGI, no plastic skin
```

### 5.13 Home full-bleed hero — Option B: network hands-on

**Save as:** `public/images/site/heroes/home-hero-network.png` · **Aspect:** 16:9

Omit the same people/hands/face terms from the negative prompt for this option.

```text
A wide documentary photograph in a Malaysian computer training lab during a
practical. In the right half, a student in a plain dark polo crouches at an open
wall rack, terminating a single orange Cat6 cable into a patch panel; hands and
cable are the sharpest point. Behind, two students sit at desks with blank dark
monitors, one pointing at structured cabling. Overhead cable tray, cream walls,
neutral daylight mixed with warm ceiling light, no blue-purple tech glow. The
left 40% is a quiet dark wall and desk edge for a text overlay. Faces are turned
away or over-the-shoulder; no readable screens, no visible software. Wide
cinematic editorial photograph, 35mm, natural colour, fine film grain, straight
verticals, realistic Malaysian TVET setting, no text, no logos, no signage,
no fake UI, no desktop icons, no HDR, no CGI, no plastic skin
```

### 5.14 Home full-bleed hero — Option C: assessment in focus

**Save as:** `public/images/site/heroes/home-hero-assessment.png` · **Aspect:** 16:9

Omit the same people/hands/face terms from the negative prompt for this option.

```text
A wide documentary photograph of a practical assessment at a Malaysian training
centre. An assessor in a plain dark shirt stands at the far right edge with a
clipboard, softly out of focus, watching a candidate at a linen-covered training
table arrange cutlery and glassware. Another candidate works at a computer
workstation in the background. Focus is on the candidate's hands and the table
setting; no faces are visible. Warm daylight, cream walls, oak sideboard, one
orange folder on the assessor's clipboard, polished glass and folded napkins. The
left 40% is a quiet wall and light falloff for a text overlay. Wide cinematic
editorial photograph, 35mm, natural colour, fine film grain, straight verticals,
realistic Malaysian TVET setting, no text, no logos, no signage, no readable
certificates, no fake food, no HDR, no CGI, no plastic skin
```

**Choosing one:** generate all three, then pick the one that reads best at
1440 × 900. Save the chosen file as `home-hero-service.png`, `home-hero-network.png`
or `home-hero-assessment.png`, run the converter, and point
`app/data/home-hero.ts` at its WebP. Update `hero.caption` in
`app/data/site-content.ts` (EN and BM) to match the scene.

---

## 6. Alt text

Write alt text from the final image, not from the prompt. Suggested:

- F&B Mockup Lab: “Fine-dining tables set with white linen, glassware and folded napkins in the F&B mockup lab.”
- Lecture Room: “A 25-seat training classroom with desks, chairs, a projector screen and a whiteboard.”
- Computer Lab: “A computer training lab with rows of Windows 11 desktops, structured cabling and a network rack.”
- Resource Room: “A quiet resource room with bookshelves, study tables and a noticeboard.”
- Surau: “A simple, clean surau with a muted green carpet and a plain qiblah niche.”
- Discussion Area: “A small discussion area with round tables, chairs and natural light.”
- Programme F&B: “Fine-dining training tables set with white linen and glassware, with a service station behind.”
- Programme IT: “A computer training lab with rows of blank desktop monitors, structured cabling and a network rack.”
- Home hero A: “Students in service uniforms setting a training restaurant table during a practical class.”
- Home hero B: “A student terminating a network cable at a patch panel in the computer training lab.”
- Home hero C: “An assessor observing a candidate during a practical assessment at Merit Skills Academy.”

If the image is decorative, use `alt=""` and say so in the page.

---

## 7. Wiring

The facilities page reads the filenames from `app/data/facilities.ts`.
The home hero reads `app/data/home-hero.ts`; change that one path after generating the chosen hero.
Overwrite the placeholder PNG with the generated/actual PNG using the same name (floor plan stays JPG until replaced).
No code change is needed.

Current placeholders:

```text
public/images/site/facilities/
  fb-mockup-lab.png  -> fb-mockup-lab.webp
  lecture-room.png  -> lecture-room.webp
  computer-lab.png  -> computer-lab.webp
  resource-room.png -> resource-room.webp
  surau.png         -> surau.webp
  discussion-area.png -> discussion-area.webp
  floor-plan.jpg
```

After replacing, run the site and check:

- The image is 3:2 and not stretched.
- The card still reads at 390 px.
- The image is under 300 KB.
- No text, logo or fake UI is visible.
- The room matches the real facility list:
  - F&B Mockup Lab: complete fine-dining setup.
  - Lecture Room: 25 seats.
  - Computer Lab: 20 Windows 11 PCs, structured cabling, switch, desktop server.
  - Resource Room.
  - Surau.
  - Discussion Area.

---

## 8. Budget

| Slot | Count | Target |
| --- | --- | --- |
| Facility cards | 6 | 1200 × 800 PNG, ≤ 180 KB each |
| Floor plan | 1 | 1600 × 1000 PNG master; WebP ≤ 250 KB for production |
| Optional PPA | 1 | 1200 × 800 PNG, ≤ 180 KB |
| First load | — | Only the page hero; facility cards lazy-load |

---

## 9. Do not generate

- Accreditation certificates or approval letters.
- The MERIT logo, partner logos or any wordmark.
- The campus exterior sign.
- The floor plan.
- Team portraits.
- Screenshots of software, student portals or certificates.
- Any document with readable text.

Those must be real, supplied assets.





