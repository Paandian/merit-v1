# ComfyUI Image Prompts — Merit / Ascent (Design-003)

**Status:** v3, 2026-12-02 · set-02 scenes, page heroes, service textures and covers generated.
**Read with:** [`../Resources/PLAN.md`](../Resources/PLAN.md) · [`../Resources/DESIGN-SYSTEM.md`](../Resources/DESIGN-SYSTEM.md).

Photography generation pack for the Design-003 site. Every image slot is listed with
a copy-paste ComfyUI prompt, the exact save path, the aspect ratio, and where it
appears.

**Workflow:** generate → save the PNG master to the path below → run the image
conversion script → the site uses the `.webp`. Until the real file exists, the
SVG scene placeholder or gradient stands in. No page is blocked on an asset.

**Set-02 (current):** the owner's regeneration lives in
`assets/media/scenes/set-02/`: six scenes and three page heroes at 1280×720,
seven service textures at 1200×800 plus 16:9 `-full` variants, and four work
covers at 1200×800. `convert-images.py` maps the names into `scenes/` and
`services/`. The service textures and covers remain unwired.

**Visual language:** photoreal temperate rainforest at dawn. Cool blue-green
mist, wet moss, ancient trees, a waterfall fed by recent rain. The light moves
from blue-hour mist to golden-hour summit. Chrome stays neutral; the film carries
the colour.

**Hard rules for every image:**
- No people, hands, faces, figures.
- No text, letters, logos, watermarks, signs or carvings.
- No buildings, roads, power lines, vehicles, boats.
- No animals (they warp; the landscape is the subject).
- No oversaturation, HDR halos or plastic look.
- One subject, one scene. The landscape is the subject; do not add a product.

> **Positive-only rule (no negative input).** The prompts below end with a
> negative suffix for SDXL/Flux workflows that have a **separate** negative
> field. If your workflow has no negative input, delete every clause beginning
> with “no” and describe what is present instead: “a remote, wild forest”,
> “moss, ferns and stone”, “a pure landscape”, “a still, empty forest”. The new
> page prompts 14–20 are written positive-only. Never paste the shared negative
> prompt into the positive prompt; the model takes every word literally.

---

## Global settings

| Setting | Z-Image Turbo (this workflow) | SDXL models | Flux models |
| --- | --- | --- | --- |
| Steps | **8** | 32–40 | 20–28 |
| Sampler | `euler` | `dpmpp_2m` | `euler` |
| Scheduler | `sgm_uniform` / `simple` | `karras` | `simple` / `beta` |
| CFG | **1.0** (negative ignored) | 5.5–7 | 3.5 (Flux guidance) |
| Refiner / Upscale | optional 2× with 4x-UltraSharp ESRGAN | optional 1.5× hires-fix | same upscaler works |

**Shared negative prompt** — **separate negative field only; never paste it into
the positive prompt.** It is inert on Z-Image Turbo at CFG 1.0 and required for
SDXL/Flux workflows that expose a negative field:

```text
person, people, man, woman, hands, fingers, face, silhouette, crowd,
text, letters, words, watermark, logo, signature, username, caption,
building, house, cabin, road, path with handrails, bridge, power line, vehicle, boat,
animal, bird, deer, insect, fish,
blurry, out of focus, low quality, jpeg artifacts, oversaturated, HDR halo,
cartoon, anime, illustration, painting, 3d render, cgi, plastic look,
distorted geometry, warped trees, duplicated trunks, floating rocks,
fisheye, cluttered, messy, frame, border
```

**Resolutions (multiples of 16):**
- 16:9 scene stills → **2048×1152** master (or 1280×720 draft)
- 3:2 service textures → **1536×1024** master (or 1200×800 draft)
- 1:1 social/OG crop → 1200×1200 (crop from the scene still; no separate generation)

---

## Image manifest

| # | Where it appears | Save as | Aspect |
| --- | --- | --- | --- |
| 1 | Hero + chapter 01 poster | `assets/media/scenes/01-canopy.png` | 16:9 |
| 2 | Chapter 02 poster + Services hero | `assets/media/scenes/02-trail.png` | 16:9 |
| 3 | Chapter 03 poster + Work hero | `assets/media/scenes/03-clearing.png` | 16:9 |
| 4 | Chapter 04 poster | `assets/media/scenes/04-falls.png` | 16:9 |
| 5 | Chapter 05 poster + About hero | `assets/media/scenes/05-ascent.png` | 16:9 |
| 6 | Chapter 06 poster + Contact hero | `assets/media/scenes/06-summit.png` | 16:9 |
| 7 | Service texture 01 — Website development (optional) | `assets/media/services/01-website.png` | 3:2 |
| 8 | Service texture 02 — Web application (optional) | `assets/media/services/02-web-app.png` | 3:2 |
| 9 | Service texture 03 — Mobile app (optional) | `assets/media/services/03-mobile-app.png` | 3:2 |
| 10 | Service texture 04 — VPS hosting (optional) | `assets/media/services/04-vps.png` | 3:2 |
| 11 | Service texture 05 — Cloud hosting (optional) | `assets/media/services/05-cloud.png` | 3:2 |
| 12 | Service texture 06 — Email hosting (optional) | `assets/media/services/06-email.png` | 3:2 |
| 13 | Service texture 07 — Domain management (optional) | `assets/media/services/07-domain.png` | 3:2 |
| 14 | Summit world — leg 06 last frame / optional finale background | `assets/media/scenes/06-summit-world.png` | 16:9 |
| 15 | Services page full-page hero | `assets/media/scenes/services-hero.png` | 16:9 |
| 16 | Work page full-page hero | `assets/media/scenes/works-hero.png` | 16:9 |
| 17 | Work cover 01 — retired from the page | `assets/media/scenes/work-cover-01.png` | 3:2 |
| 18 | Work cover 02 — retired from the page | `assets/media/scenes/work-cover-02.png` | 3:2 |
| 19 | Work cover 03 — retired from the page | `assets/media/scenes/work-cover-03.png` | 3:2 |
| 20 | Work cover 04 — retired from the page | `assets/media/scenes/work-cover-04.png` | 3:2 |

> The six scene stills are the must-have set. The seven service textures are
> optional atmosphere for the Services page; the current mockup is typography-
> only there. Generate them if you want the richer card treatment, then wire them
> into `services.html` and the future service routes.
>
> **Generated 2026-12-02.** The six scene stills are wired as WebP. `04-falls`
> and `06-summit` were regenerated clean (no camera rig, no white structure).
> The page image set 14–16 is wired; the Work covers 17–20 are retired from the
> page in favour of real screenshots. `01-website` has an arrow carved on the
> marker and `07-domain` has carved letters; both service textures are optional
> and not wired.
>
> **Page image set 14–20 — 14–16 wired; 17–20 retired.** `06-summit-world` is
> the Contact hero and mobile finale background; `services-hero` is the Services
> hero; `works-hero` is the Work hero. The Work page now uses **real project
> screenshots** in `assets/media/work/`, so the concept covers 17–20 are unused
> and kept only as assets. `work-cover-02` still has a road band in the original
> master.

**Not generated:** the Work grid uses the real public-site screenshots in
`assets/media/work/` (see `WORK-PROJECTS.md`), never an AI-generated UI.

---

## The prompts

### 1 · Canopy — hero / chapter 01

**Save as:** `assets/media/scenes/01-canopy.png` · **Aspect:** 16:9

```text
Aerial drone view high above a misty temperate rainforest canopy at first light,
looking down through a narrow gap in the treetops toward a hidden forest floor,
layers of ancient conifers and broadleaf trees fading into blue-green mist,
soft golden light touching the highest branches, a few shafts of light cutting
the fog, deep atmospheric perspective, photoreal cinematic nature documentary,
cool blue-green shadows with warm golden highlights, fine natural film grain,
no people, no text, no buildings, no roads, no animals,
shot on a full-frame cinema camera, 24mm lens, f/5.6, smooth stabilized aerial,
ultra detailed, high dynamic range, editorial magazine quality
```

### 2 · Trail — chapter 02

**Save as:** `assets/media/scenes/02-trail.png` · **Aspect:** 16:9

```text
Low aerial drone glide along a narrow forest trail at dawn, wet ferns and mossy
roots crowding both sides, a soft tunnel of green light, shafts of warm sun
breaking through the canopy and catching the mist, the path curving forward into
deeper forest, shallow depth of field at the edges, photoreal cinematic nature
documentary, cool blue-green shadows with warm golden highlights, fine natural
film grain, no people, no text, no buildings, no roads, no animals,
shot on a full-frame cinema camera, 35mm lens, f/4, smooth stabilized forward motion,
ultra detailed, high dynamic range, editorial magazine quality
```

### 3 · Clearing — chapter 03

**Save as:** `assets/media/scenes/03-clearing.png` · **Aspect:** 16:9

```text
The forest trail opens into a mossy clearing at dawn, a shallow braided stream
crossing wet stones, ferns and wild green banks, the first faint mist of a
waterfall in the far distance, soft golden light spilling through the trees,
the composition leading forward toward the sound of water, photoreal cinematic
nature documentary, cool blue-green shadows with warm golden highlights, fine
natural film grain, no people, no text, no buildings, no roads, no animals,
shot on a full-frame cinema camera, 28mm lens, f/5.6, smooth stabilized aerial,
ultra detailed, high dynamic range, editorial magazine quality
```

### 4 · Falls — chapter 04

**Save as:** `assets/media/scenes/04-falls.png` · **Aspect:** 16:9

```text
A tall ribbon of water falling through a mossy rainforest gorge at dawn, the
waterfall revealed through a frame of ancient trees and wet ferns, drifting
spray and mist glowing in a shaft of warm light, a dark plunge pool below,
wet black rock and vivid green moss, the camera hovering at the base looking up,
photoreal cinematic nature documentary, cool blue-green shadows with warm golden
highlights, fine natural film grain, no people, no text, no buildings, no roads,
no animals, shot on a full-frame cinema camera, 24mm lens, f/5.6, smooth
stabilized aerial, ultra detailed, high dynamic range, editorial magazine quality
```

> If the video/image model flags “waterfall” (some models do), replace it with
> “cascading mountain stream, falling water” and add “empty, unoccupied, no
> people, no figures.” Keep the rest identical.

### 5 · Ascent — chapter 05

**Save as:** `assets/media/scenes/05-ascent.png` · **Aspect:** 16:9

```text
Aerial drone rising alongside a tall rainforest waterfall at dawn, wet black
rock and vivid green moss on the cliff wall, curtains of spray drifting across
the frame, the sun breaking through the mist above the crest, the top of the
falls glowing in warm light, a sense of upward motion and scale, photoreal
cinematic nature documentary, cool blue-green shadows with warm golden highlights,
fine natural film grain, no people, no text, no buildings, no roads, no animals,
shot on a full-frame cinema camera, 24mm lens, f/5.6, smooth stabilized aerial,
ultra detailed, high dynamic range, editorial magazine quality
```

### 6 · Summit — chapter 06

**Save as:** `assets/media/scenes/06-summit.png` · **Aspect:** 16:9

```text
Aerial drone cresting the top of a rainforest waterfall at golden hour, the
water sliding over a wide mossy ledge, a vast valley of layered green forest and
distant blue hills opening beyond, soft golden light and thin mist in the valley,
the world wide and quiet, a gentle lens flare at the edge of frame, photoreal
cinematic nature documentary, cool blue-green shadows with warm golden highlights,
fine natural film grain, no people, no text, no buildings, no roads, no animals,
shot on a full-frame cinema camera, 24mm lens, f/8, smooth stabilized aerial,
ultra detailed, high dynamic range, editorial magazine quality
```

---

### Service textures

These are macro nature details used as card backgrounds. They are atmosphere,
not literal depictions of the service. Keep them dark enough for bone text to
sit on top with a scrim.

**Full-page variant:** if you want a full-page image per service section, reuse
the same prompt at **16:9** (2048×1152), put the subject in the right third and
leave the left/upper third quiet for copy; save as
`assets/media/services/01-website-full.png` … `07-domain-full.png`. The 3:2 set
above is for section strips and cards.

#### 7 · Website development — a clear path

**Save as:** `assets/media/services/01-website.png` · **Aspect:** 3:2

```text
A sunlit trail marker at the edge of a fern grove, a clear path leading into
soft green forest light, simple weathered wood and moss, shallow depth of field,
photoreal cinematic nature detail, cool blue-green shadows with warm golden
highlights, fine natural film grain, no people, no text, no carvings, no symbols,
no buildings, no roads, 50mm lens, f/2.8, ultra detailed, editorial quality
```

#### 8 · Web application — the braided stream

**Save as:** `assets/media/services/02-web-app.png` · **Aspect:** 3:2

```text
A braided mountain stream cutting through mossy stones, many small channels
joining into one clear flow, top-down aerial detail, wet rock and vivid green
moss, soft dawn light, photoreal cinematic nature detail, cool blue-green shadows
with warm golden highlights, fine natural film grain, no people, no text, no
buildings, no roads, no animals, 35mm lens, f/5.6, ultra detailed, editorial quality
```

#### 9 · Mobile app — the single frond

**Save as:** `assets/media/services/03-mobile-app.png` · **Aspect:** 3:2

```text
A single dew-covered fern frond in the foreground, the rainforest soft and
out of focus behind, tiny water droplets catching the dawn light, shallow depth
of field, intimate and portable feeling, photoreal cinematic nature detail,
cool blue-green shadows with warm golden highlights, fine natural film grain,
no people, no hands, no text, no buildings, no roads, 85mm lens, f/2.0,
ultra detailed, editorial quality
```

#### 10 · VPS hosting — the root base

**Save as:** `assets/media/services/04-vps.png` · **Aspect:** 3:2

```text
The base of an ancient rainforest tree, deep roots gripping mossy rock, low
angle, wet bark and vivid green moss, soft dawn light from the side, a sense of
foundation and age, photoreal cinematic nature detail, cool blue-green shadows
with warm golden highlights, fine natural film grain, no people, no text, no
buildings, no roads, 35mm lens, f/5.6, ultra detailed, editorial quality
```

#### 11 · Cloud hosting — mist over the ridge

**Save as:** `assets/media/services/05-cloud.png` · **Aspect:** 3:2

```text
Mist rolling over a layered forest ridge at dawn, soft blue-green hills fading
into the distance, the nearest treetops catching warm light, a sense of scale
and quiet movement, photoreal cinematic nature detail, cool blue-green shadows
with warm golden highlights, fine natural film grain, no people, no text, no
buildings, no roads, no animals, 70mm lens, f/8, ultra detailed, editorial quality
```

#### 12 · Email hosting — light through the canopy

**Save as:** `assets/media/services/06-email.png` · **Aspect:** 3:2

```text
A single shaft of warm dawn light through the rainforest canopy landing on a
wet fern, fine mist and dust motes glowing in the beam, deep green shadows
around it, photoreal cinematic nature detail, cool blue-green shadows with warm
golden highlights, fine natural film grain, no people, no text, no buildings,
no roads, no animals, 50mm lens, f/2.8, ultra detailed, editorial quality
```

#### 13 · Domain management — the trailhead stone

**Save as:** `assets/media/services/07-domain.png` · **Aspect:** 3:2

```text
A weathered stone marker at a forest trailhead, moss and lichen on the surface,
the trail disappearing into green mist behind it, soft dawn light, a sense of
place and identity, photoreal cinematic nature detail, cool blue-green shadows
with warm golden highlights, fine natural film grain, no people, no text, no
carvings, no symbols, no buildings, no roads, 50mm lens, f/2.8, ultra detailed,
editorial quality
```

---

## Page heroes and retired covers (optional)

14–16 are the page heroes in use. 17–20 were Work concept covers and are retired;
the Work page now shows real screenshots. Do not use generated UI as evidence of
a real product.

### 14 · Summit world — leg 06 last frame

**Save as:** `assets/media/scenes/06-summit-world.png` · **Aspect:** 16:9

```text
The view from the top of a rainforest waterfall looking out over a vast valley,
the falls only at the very bottom edge of the frame, layered green forest and a
winding river, distant blue hills fading into golden hour, thin mist in the
valley, a gentle lens flare at the edge, a quiet sense of achievement and space,
photoreal cinematic nature documentary, cool blue-green shadows with warm golden
highlights, fine natural film grain, a remote, wild valley of pure forest, river
and stone, shot on a full-frame cinema camera, 24mm lens, f/8, ultra detailed,
high dynamic range, editorial magazine quality
```

Use this as the optional last frame for leg 06 and, if you like, as the finale
background instead of `06-summit`.

### 15 · Services page — full-page hero

**Save as:** `assets/media/scenes/services-hero.png` · **Aspect:** 16:9

```text
A wide, calm rainforest trail at dawn opening toward a mossy clearing, the path
leading forward between wet ferns and ancient trees, soft golden light through
mist, a distant hint of falling water, generous negative space in the upper third
for copy, photoreal cinematic nature documentary, cool blue-green shadows with
warm golden highlights, fine natural film grain, a remote, wild rainforest of
ferns, moss and ancient trees, shot on a full-frame cinema camera, 24mm lens,
f/5.6, ultra detailed, high dynamic range, editorial magazine quality
```

### 16 · Work page — full-page hero

**Save as:** `assets/media/scenes/works-hero.png` · **Aspect:** 16:9

```text
A wide rainforest gorge at dawn with a tall waterfall seen from a distance
through layers of mist and ferns, dark wet rock and vivid green moss, soft
golden light, a sense of scale and quiet, generous negative space on the left
for copy, photoreal cinematic nature documentary, cool blue-green shadows with
warm golden highlights, fine natural film grain, a wild, empty gorge of moss,
ferns and falling water, shot on a full-frame cinema camera, 24mm lens, f/5.6,
ultra detailed, high dynamic range, editorial magazine quality
```

### 17 · Work cover 01 — Booking portal

**Save as:** `assets/media/scenes/work-cover-01.png` · **Aspect:** 3:2

```text
A mossy stone ledge in a rainforest clearing with a neat grid of smooth river
stones, like an abstract calendar, soft dawn light, shallow depth of field,
photoreal cinematic nature detail, cool blue-green shadows with warm golden
highlights, fine natural film grain, a pure natural still life of moss, stone
and light, 50mm lens, f/2.8, ultra detailed, editorial quality
```

### 18 · Work cover 02 — Retail storefront

**Save as:** `assets/media/scenes/work-cover-02.png` · **Aspect:** 3:2

```text
A small natural display shelf formed by a fallen mossy log, holding three smooth
stones and a single fern frond, like a quiet shop display, soft dawn light,
shallow depth of field, photoreal cinematic nature detail, cool blue-green
shadows with warm golden highlights, fine natural film grain, a pure natural
still life of moss, stone and fern, 50mm lens, f/2.8, ultra detailed, editorial
quality
```

### 19 · Work cover 03 — Field operations

**Save as:** `assets/media/scenes/work-cover-03.png` · **Aspect:** 3:2

```text
A weathered canvas satchel and a plain brass disc resting on a mossy log in a
rainforest, a still natural still life of canvas and brass, soft dawn light,
shallow depth of field, photoreal cinematic nature detail, cool blue-green
shadows with warm golden highlights, fine natural film grain, a pure natural
still life of canvas, brass and moss, 50mm lens, f/2.8, ultra detailed,
editorial quality
```

### 20 · Work cover 04 — Cloud migration

**Save as:** `assets/media/scenes/work-cover-04.png` · **Aspect:** 3:2

```text
A balanced stack of smooth river stones on a flat rock beside flowing water,
soft dawn light, a sense of transfer and balance, shallow depth of field,
photoreal cinematic nature detail, cool blue-green shadows with warm golden
highlights, fine natural film grain, a pure natural still life of stone and
flowing water, 50mm lens, f/2.8, ultra detailed, editorial quality
```

---

## Wiring

The mockup's film engine looks for, in order:

1. `assets/media/scenes/0N-*.webp` — chapter still / poster.
2. `assets/media/scenes/0N-*.png` — PNG master if the WebP is not converted yet.
3. `assets/media/scenes/0N-*.svg` — the text placeholder.
4. A CSS gradient.

The service textures are optional. When they arrive, add them to the service
detail sections as a decorative 3:2 strip or card background; until then the
Services page stays typography-only. Missing files never produce a broken-image
icon.

The page heroes and work covers are wired:

- **Services hero:** `services-hero.webp` replaces `02-trail`; `02-trail.svg` is
  the `onerror` fallback.
- **Work hero:** `works-hero.webp` replaces `03-clearing`; `03-clearing.svg` is
  the fallback.
- **Work covers:** retired. The Work page uses the real screenshots in
  `assets/media/work/` instead of the generated concept covers.
- **06-summit-world:** used as the Contact hero and the stacked mobile finale
  background; also the optional leg-06 last frame.

**Alt text** is written in the page, not copied from the prompt. Examples:
- `01-canopy`: “Mist drifting through the canopy of a temperate rainforest at first light.”
- `04-falls`: “A tall waterfall dropping through a mossy rainforest gorge, seen from its base.”
- `06-summit`: “The view from the top of a rainforest waterfall, over a valley of layered green hills at golden hour.”
- `06-summit-world`: “The view from the top of the falls looking out over a wide forested valley at golden hour.”
- `services-hero`: “A rainforest trail opening toward a mossy clearing at dawn.”
- `works-hero`: “A wide waterfall seen through mist and ferns in a rainforest gorge.”
- Work covers: descriptive alt text if they carry meaning; otherwise empty alt.
- Service textures: empty alt (`alt=""`) because they are decorative.

---

## Conversion

The PNG masters are the regeneration artifact. The site uses WebP. The six
scene stills and seven service textures were converted with Pillow on
2026-12-02; the same script handles `scenes`, `services` and the new `work`
folder. The reusable script is checked in:

```powershell
cd HTML/Design-003
python assets/media/convert-images.py
# re-convert everything:
python assets/media/convert-images.py --force
```

It budgets scenes at 220 KB and service textures at 180 KB, quality 82 stepping
down only if needed. `python -m pip install pillow` if Pillow is missing. Do not
add a build step to the site itself.

---

## Budget

| Slot | Count | Target |
| --- | --- | --- |
| Scene stills | 6 | 2048×1152 master; WebP ≤ 220 KB each |
| Service textures | 7 | 1536×1024 master; WebP ≤ 180 KB each |
| First load | — | Hero still only; the rest lazy-load |

If the whole first load feels heavy, lower the scene stills to 1280×720 before
lowering quality below 70.
