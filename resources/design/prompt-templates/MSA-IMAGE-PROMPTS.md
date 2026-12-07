# ComfyUI Image Prompts — Merit Skills Academy 2026

**Status:** v1, 2026-12-07
**Workflow:** ComfyUI, image-to-image optional, no text rendering.
**Use with:** `design-system/merit-2026/MASTER.md` and `app/data/facilities.ts`.

This pack covers the facility image slots that currently use branded placeholders.
Generate the image, save it as JPG at the exact path below, and overwrite the
placeholder. The site already points at these filenames.

The real brochure photography remains in use for the student hero, student group,
classroom, table-setting, partner wall and location map. Do not regenerate those.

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
| Facility card | 1536 × 1024 (3:2) | 1200 × 800 JPG, quality 86 |
| Hero / wide | 2048 × 1152 (16:9) | 1600 × 900 JPG, quality 86 |
| Social / OG | 1200 × 1200 (1:1) | crop from master |

---

## 3. Image manifest

| # | Slot | Save as | Aspect | Where it appears |
| --- | --- | --- | --- | --- |
| 1 | F&B Mockup Lab | `public/images/site/facilities/fb-mockup-lab.jpg` | 3:2 | Facilities card, home campus block later |
| 2 | Lecture Room | `public/images/site/facilities/lecture-room.jpg` | 3:2 | Facilities card |
| 3 | Computer Training Lab | `public/images/site/facilities/computer-lab.jpg` | 3:2 | Facilities card |
| 4 | Resource Room | `public/images/site/facilities/resource-room.jpg` | 3:2 | Facilities card |
| 5 | Surau | `public/images/site/facilities/surau.jpg` | 3:2 | Facilities card |
| 6 | Discussion Area | `public/images/site/facilities/discussion-area.jpg` | 3:2 | Facilities card |
| 7 | Floor plan | `public/images/site/facilities/floor-plan.jpg` | 8:5 | Facilities floor-plan section — **do not generate** |
| 8 | Optional PPA assessment | `public/images/site/ppa-assessment.jpg` | 3:2 | PPA page if we add an editorial image |
| 9 | Optional campus exterior | real photo | — | Contact / About — **use the actual photo** |

The floor plan is client-supplied. Do not ask a model to invent a building.

---

## 4. The prompts

### 1 · F&B Mockup Lab — fine-dining service

**Save as:** `public/images/site/facilities/fb-mockup-lab.jpg` · **Aspect:** 3:2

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

**Save as:** `public/images/site/facilities/lecture-room.jpg` · **Aspect:** 3:2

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

**Save as:** `public/images/site/facilities/computer-lab.jpg` · **Aspect:** 3:2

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

**Save as:** `public/images/site/facilities/resource-room.jpg` · **Aspect:** 3:2

```text
A quiet, unoccupied resource room in a Malaysian training centre, low wooden
bookshelves with plain book spines, two study tables with simple chairs, cream
walls, a cork noticeboard with blank papers, soft daylight from a window,
warm and calm, realistic architectural photography, 35mm lens, f/4, straight
verticals, no people, no readable book titles, no text, no logos, no clutter
```

### 5 · Surau — prayer space

**Save as:** `public/images/site/facilities/surau.jpg` · **Aspect:** 3:2

```text
A simple, clean surau in a Malaysian training centre, muted green carpet,
white walls, a plain qiblah niche, a folded prayer mat and a small low wooden
bench, soft daylight from a high window, calm and unadorned, realistic
architectural photography, 35mm lens, f/4, straight verticals, no people,
no calligraphy, no text, no logos, no clutter, respectful and quiet
```

### 6 · Discussion Area — group work

**Save as:** `public/images/site/facilities/discussion-area.jpg` · **Aspect:** 3:2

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

**Save as:** `public/images/site/ppa-assessment.jpg` · **Aspect:** 3:2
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

## 5. Alt text

Write alt text from the final image, not from the prompt. Suggested:

- F&B Mockup Lab: “Fine-dining tables set with white linen, glassware and folded napkins in the F&B mockup lab.”
- Lecture Room: “A 25-seat training classroom with desks, chairs, a projector screen and a whiteboard.”
- Computer Lab: “A computer training lab with rows of Windows 11 desktops, structured cabling and a network rack.”
- Resource Room: “A quiet resource room with bookshelves, study tables and a noticeboard.”
- Surau: “A simple, clean surau with a muted green carpet and a plain qiblah niche.”
- Discussion Area: “A small discussion area with round tables, chairs and natural light.”

If the image is decorative, use `alt=""` and say so in the page.

---

## 6. Wiring

The facilities page reads the filenames from `app/data/facilities.ts`.
Overwrite the placeholder JPG with the generated/actual JPG using the same name.
No code change is needed.

Current placeholders:

```text
public/images/site/facilities/
  fb-mockup-lab.jpg
  lecture-room.jpg
  computer-lab.jpg
  resource-room.jpg
  surau.jpg
  discussion-area.jpg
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

## 7. Budget

| Slot | Count | Target |
| --- | --- | --- |
| Facility cards | 6 | 1200 × 800 JPG, ≤ 180 KB each |
| Floor plan | 1 | 1600 × 1000 JPG, ≤ 250 KB |
| Optional PPA | 1 | 1200 × 800 JPG, ≤ 180 KB |
| First load | — | Only the page hero; facility cards lazy-load |

---

## 8. Do not generate

- Accreditation certificates or approval letters.
- The MERIT logo, partner logos or any wordmark.
- The campus exterior sign.
- The floor plan.
- Team portraits.
- Screenshots of software, student portals or certificates.
- Any document with readable text.

Those must be real, supplied assets.
