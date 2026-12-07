# ComfyUI / LTX-2.0 Video Prompts — Merit / Ascent (Design-003)

**Status:** v4, 2026-12-02. Seven legs generated at 201 frames each, web-encoded and wired.
**Workflow:** LTX-2.0 Image to Video in ComfyUI. **No negative-prompt input.**
**Read with:** [`../Resources/PLAN.md`](../Resources/PLAN.md) · [`MOTION-SPEC.md`](MOTION-SPEC.md) · [`IMAGE-PROMPTS.md`](IMAGE-PROMPTS.md).

This is the motion generation pack for the Home film. The film is **seven
201-frame legs** of one continuous forward drone flight; chapter 06 uses leg 06
and leg 07 as one 15.88s clip. The site scrubs the encoded clips from scroll; it
never autoplays them.

**The visual language:** photoreal temperate rainforest at dawn, cool blue-green
mist, wet moss, a waterfall revealed at chapter 04, golden hour at the summit.
Every prompt repeats the palette suffix so all seven legs read as one campaign.

---

## 1 · The positive-only rule (read this first)

This workflow has **no negative-prompt input**. Do not put a negative list in the
positive prompt. The model takes every word literally, so “no people”, “no
buildings”, “no cuts” and “no acceleration” can pull the scene toward the very
thing you wanted to avoid.

**Describe what is present, not what is absent.** Use:

| Instead of            | Write                                                           |
| --------------------- | --------------------------------------------------------------- |
| no people             | a remote, uninhabited wilderness; a still, empty forest         |
| no buildings / houses | old-growth forest, moss, ferns and stone; a pure wild landscape |
| no roads / pavements  | a narrow trail through dense forest; mossy ground               |
| no text / logos       | a pure landscape of natural forms; weathered stone and moss     |
| no animals            | a still forest; the scene is quiet and empty                    |
| no cuts               | one continuous cinematic shot                                   |
| no orbit / pull-back  | the camera moves forward in one smooth take                     |
| no acceleration       | a calm, constant walking-drone pace                             |
| no turning / no pan   | the camera holds its forward line; the view stays on the falls  |

If a future workflow has a **separate** negative field, you can use one there.
Never paste it into the positive prompt. The prompts below are positive-only and
are the contract for this design.

---

## 2 · The seam + keyframe contract

1. **One continuous forward take.** The camera moves forward in one smooth take.
2. **Every leg is 201 frames at 25fps = 8.04s.** Do not mix durations; the
   scroll timing assumes one length for legs 01–07.
3. **Each leg starts from the actual last frame of the previous leg.** Use
   `leg-0N-last.png` as the start image, not a representative scene still.
4. **Use a last-frame image where it helps.** Leg 02 ends at the clearing; leg 06
   ends on the valley. The last frame is a target, not a command to pull back.
5. **Omit the last frame where a wide image would pull the camera back.** Leg 04
   uses the start frame and the prompt only.
6. **The summit turn is in leg 06.** Leg 05 ends near the crest. Leg 06 continues
   that drift, crests, then eases into the valley. Leg 07 continues the valley
   glide from leg 06's last frame.
7. **The 6→7 source join is a hard cut.** Leg 06 ends on one valley view and leg
   07 opens on another; the frame difference is ~73 against 0.5–3 inside a leg.
   The final chapter composite dissolves it (section 9). Generate a replacement
   leg 07 only if you can start it from the actual leg 06 last frame.
8. **One model for all seven legs.** Same model, same look, same motion character.
9. **No connectors.** This is one continuous walkthrough, not a dive-and-connector
   diorama.

If the workflow can only take a start image, use the start frame + the prompt.
The last frame is a bonus, not a requirement.

---

## 3 · Global settings

| Setting          | Value                                                                                                 |
| ---------------- | ----------------------------------------------------------------------------------------------------- |
| Model / workflow | **LTX-2.0 Image to Video** (ComfyUI)                                                                  |
| Resolution       | 1280×704 observed; 1280×720 preferred                                                                 |
| FPS              | **25fps observed**                                                                                    |
| Duration         | **201 frames = 8.04s for every leg (01–07)**; chapter 06 composite 15.88s                              |
| Steps / CFG      | same for every leg; record yours                                                                      |
| Motion strength  | lower for leg 02 and leg 05; keep the start image strong                                              |
| End image        | optional; `leg-0N-last.png` for the next leg, `06-summit-world.png` for the contact/finale background |
| Audio            | **off**; the site is silent                                                                           |
| Camera           | one move per leg; slow, smooth, constant                                                              |

### Frame math

| Target | Frames at 25fps         | Actual                                |
| ------ | ----------------------- | ------------------------------------- |
| 8s     | 201 (200 intervals + 1) | 8.04s                                 |
| 9s     | 226                     | 9.04s                                 |
| 9.64s  | 241                     | 9.64s — old leg 01; retired in set-02 |
| 10s    | 250                     | 10.00s                                |

LTX-2.0 writes 25fps, not 30fps. **201 frames is 201/25 = 8.04s**, not 8.00s.
Set-02 uses 201 frames for every leg, so the scroll can treat one leg as one
unit. The site still reads the actual duration, so a future 241-frame re-roll
would play longer without breaking the seek map.

---

## 4 · Keyframe table

| Leg | First frame       | Last frame (optional) | End scene                 |
| --- | ----------------- | --------------------- | ------------------------- |
| 01  | `01-canopy.png`   | `leg-01-last.png`     | Above the canopy          |
| 02  | `leg-01-last.png` | `leg-02-last.png`     | Edge of the clearing      |
| 03  | `leg-02-last.png` | `leg-03-last.png`     | Stream below the falls    |
| 04  | `leg-03-last.png` | `leg-04-last.png`     | Base looking up the falls |
| 05  | `leg-04-last.png` | `leg-05-last.png`     | Crest / top of the falls  |
| 06  | `leg-05-last.png` | `leg-06-last.png`     | The valley                |
| 07  | `leg-06-last.png` | `leg-07-last.png`     | Valley glide              |

- The `leg-0N-last.png` files are the actual last frames of set-02; each one is
  the start image for the next leg.
- The 6→7 join is the only hard cut in the source set. The chapter 06 composite
  dissolves it; see section 9.
- `06-summit-world.png` is the pure valley view; it is the Contact hero and the
  mobile finale background.
- For leg 04, use the start frame and the prompt only. A wide last frame invites
  a pull-back.

---

## 5 · Shot manifest

| #   | Chapter            | Camera move                             | Start image       | Last image        | Raw master   | Web clip         | Duration |
| --- | ------------------ | --------------------------------------- | ----------------- | ----------------- | ------------ | ---------------- | -------- |
| 1   | 01 Canopy          | High descent → forward drift            | `leg-01` first    | `leg-01-last.png` | `leg-01.mp4` | `web/leg-01.mp4` | 8.04s    |
| 2   | 02 Trail           | Descent into the trees, low trail glide | `leg-01-last.png` | `leg-02-last.png` | `leg-02.mp4` | `web/leg-02.mp4` | 8.04s    |
| 3   | 03 Clearing        | Forward glide to the falls              | `leg-02-last.png` | `leg-03-last.png` | `leg-03.mp4` | `web/leg-03.mp4` | 8.04s    |
| 4   | 04 Falls           | Forward approach, tilt up               | `leg-03-last.png` | `leg-04-last.png` | `leg-04.mp4` | `web/leg-04.mp4` | 8.04s    |
| 5   | 05 Ascent          | Slow rise alongside the falls           | `leg-04-last.png` | `leg-05-last.png` | `leg-05.mp4` | `web/leg-05.mp4` | 8.04s    |
| 6   | 06 Summit (crest)  | Crest and gentle turn                   | `leg-05-last.png` | `leg-06-last.png` | `leg-06.mp4` | (in final)       | 8.04s    |
| 7   | 06 Summit (valley) | Valley glide                            | `leg-06-last.png` | `leg-07-last.png` | `leg-07.mp4` | (in final)       | 8.04s    |

The site uses the `web/` clips. Chapter 06 plays **`leg-06-final.mp4`** =
leg 06 + a 0.2s crossfade + leg 07 (15.88s), encoded as `web/leg-06.mp4`. The raw
files are the regeneration masters.

---

## 6 · The prompts (positive-only)

### 1 · Canopy → the gap

**Start:** `01-canopy.png` · **Last:** `02-trail.png`

```text
Single continuous cinematic aerial shot. Begin high above a misty temperate
rainforest canopy at first light, looking down through a narrow gap in the
treetops. Descend slowly and smoothly forward toward the gap, the layers of
ancient conifers and broadleaf trees sliding past, blue-green mist drifting
between the branches, soft golden light touching the highest leaves. The canopy
gradually opens as the camera descends. A remote, untouched wilderness; the frame
is pure forest, mist and light. Photoreal cinematic nature documentary, cool
blue-green shadows with warm golden highlights, fine natural film grain. One
smooth forward camera move. End by settling into a slow, steady forward drift
toward the forest floor. 25fps.
```

### 2 · Trail → the clearing

**Start:** `assets/film/leg-01-last.png` · **Last:** `assets/film/leg-02-end-target.png`

```text
Continue the same slow, steady forward flight from the previous frame. Descent
gently towards the forest and entering the narrow space between trees, Gliding
low along the narrow rainforest trail, staying deep inside old-growth forest. The
camera moves at a calm, constant walking-drone pace, smooth and unhurried. Wet
ferns and mossy roots crowd both sides; soft shafts of dawn light fall through
the canopy; the trail curves gently ahead. The forest is wild and empty, a
remote wilderness of ferns, moss and ancient trees. The trail gradually opens
toward a mossy clearing with a shallow stream and the first distant mist of a
waterfall; the shot ends at the edge of the clearing, with ferns still in the
foreground. Photoreal cinematic nature documentary, cool blue-green shadows with
warm golden highlights, fine natural film grain. One smooth forward camera move.
End on a slow forward drift. 25fps, 9.6 seconds.
```

**This is the fix for the residential drift.** Positive-only: “wild and empty,
a remote wilderness” instead of “no houses”. The last frame is the trail-mouth
clearing, not a wide settlement.

### 3 · Clearing → the base of the falls

**Start:** leg 02 actual last frame · **Last:** `04-falls.png`

```text
Continue the same slow forward flight from the previous frame. Move from the
edge of the clearing toward the shallow stream, following the water as it leads
deeper into the gorge. The camera stays low, gliding just above the mossy
stones, the stream widening ahead, ferns and wet rock on both sides, the first
full view of the waterfall appearing through the mist in the distance. A remote,
wild forest of moss, ferns and stone. Slow, steady camera movement. Photoreal
cinematic nature documentary, cool blue-green shadows with warm golden
highlights, fine natural film grain. One smooth forward camera move. End in a
slow forward drift toward the base of the falls. 25fps, 9.6 seconds.
```

### 4 · Falls → the base, looking up

**Start:** leg 03 actual last frame · **Last:** none

```text
Continue the same slow forward flight from the previous frame. Approach the base
of the tall waterfall through drifting mist, the falls filling the frame as the
camera moves forward. The camera slows as it reaches the plunge pool, then
continues forward at the base and tilts up gently toward the falling water. The
camera stays in front of the falling water, keeping the white water centered in
the lens as it rises. Wet black rock, vivid green moss, spray glowing in a shaft
of warm light. Slow, steady camera movement. Photoreal cinematic nature
documentary, cool blue-green shadows with warm golden highlights, fine natural
film grain. One smooth forward camera move. End in a slow forward drift at the
base, looking up the falls. 25fps, 9.6 seconds.
```

### 5 · Ascent → close to the water

**Start:** leg 04 actual last frame · **Last:** `05-ascent.png`

```text
Continue the same slow, steady flight from the previous frame. Rise alongside
the waterfall, staying close to the falling water. The camera climbs at the same
pace as the flow, slow, smooth and continuous. Wet black rock and vivid green
moss on the cliff wall, curtains of spray drifting across the frame, the sun
breaking through the mist above the crest. The falls stay on one side of the
frame; the top of the falls is always ahead. The movement is upward and forward
at the same time, calm and graceful. Photoreal cinematic nature documentary,
cool blue-green shadows with warm golden highlights, fine natural film grain.
One continuous rising camera move. End in a slow forward/upward drift near the
crest, the top of the falls just ahead. 25fps, 9.6 seconds.
```

### 6 · Summit → the gentle turn to the world

**Start:** leg 05 actual last frame · **Last:** `06-summit-world.png`

```text
Continue the same slow, steady flight from the previous frame. Rise over the crest of the waterfall, the water sliding away beneath the camera. At the top, slow almost to a hover and gently turn away from the falls toward the open valley — a slow, smooth yaw, like a person standing at the edge of the falls turning to look at the world. The falls slide to the edge of the frame; the valley opens: layered green forest, a river, distant blue hills, golden hour, thin mist in the valley. Hold the final wide view, still drifting slowly forward, a quiet sense of achievement. The turn is gentle and continuous. Photoreal cinematic nature documentary, cool blue-green shadows with warm golden highlights, fine natural film grain. 25fps, 9.6 seconds.
```

### 7 · Valley glide (optional extension)

**Start:** leg 06 actual last frame · **Last:** none

```text
Continue the same slow, steady flight from the previous frame. Continue the slow
glide from the crest toward the valley, over the river and layered forest opening
ahead, golden hour, thin mist, a quiet sense of achievement. One smooth forward
glide. Photoreal cinematic nature documentary, cool blue-green shadows with warm
golden highlights, fine natural film grain. 25fps, 8 seconds.
```

The generated `leg-07.mp4` is this valley glide. It is used in the final
assembly below.

---

## 7 · Positive-only language

The prompts above are deliberately positive. If you revise them, keep this
pattern:

- **Presence, not absence:** “a remote, wild forest” instead of “no people”;
  “moss, ferns and stone” instead of “no buildings”; “a narrow trail” instead of
  “no roads”; “weathered stone and moss” instead of “no text”.
- **One positive camera instruction:** “the camera moves forward in one smooth
  take” instead of “no cuts, no orbit, no pull-back”.
- **One positive pace:** “a calm, constant walking-drone pace” instead of “no
  acceleration”.
- **One positive destination:** “the shot ends at the edge of the clearing”
  instead of “do not enter the settlement”.

The model responds to the nouns and verbs you give it. Give it the forest, the
water, the trail and the light.

---

## 8 · Leg 02 troubleshooting — speed and the end scene

If the clip rushes or drifts toward a settlement:

1. **Lower the motion strength** by 20–30% if your workflow exposes it. Keep the
   start image strong.
2. **Use the last frame.** `leg-02-last.png` is the actual end of the set-02
   leg; start the re-roll from `leg-01-last.png` instead of a scene still.
3. **Keep 201 frames.** The set-02 contract is 201 frames / 8.04s; a longer
   241-frame render slows the camera but breaks the uniform scroll pacing.
4. **Keep the prompt positive.** “The forest is wild and empty, a remote
   wilderness of ferns, moss and ancient trees.” Avoid destination words that
   imply a town. Say “towards the clearing” and “the trail gradually opens”.
5. **Generate 2–3 candidates.** Keep the one that ends in ferns and mist.

If the last-frame conditioning is unavailable, the start frame + the positive
prompt + lower motion strength is the best path.

---

## 9 · Chapter 06 assembly — leg 06 + leg 07

### What the source legs do

- `leg-06.mp4`: 8.04s. Starts at the crest, turns to the valley, ends on a wide
  valley view.
- `leg-07.mp4`: 8.04s. Starts on the **same** valley view as leg 06's last
  frame (mean difference 6.5 — a small encode/exposure shift, not a cut), then
  glides over the river.

### The final assembly

`leg-06-final.mp4` = the **full** leg 06 + a **0.2s crossfade** + the **full**
leg 07. The result is **15.88s / 397 frames**, and chapter 06 scrubs it as one
clip.

```bash
ffmpeg -y -i leg-06.mp4 -i leg-07.mp4 \
  -filter_complex "[0:v][1:v]xfade=transition=fade:duration=0.2:offset=7.84,format=yuv420p[v]" \
  -map "[v]" -an -c:v libx264 -preset slow -crf 18 -pix_fmt yuv420p \
  -g 8 -keyint_min 8 -sc_threshold 0 -movflags +faststart \
  leg-06-final.mp4
```

- The blend starts at 7.84s and ends at the leg-06 boundary. The frames already
  match; 0.2s only softens the exposure shift.
- The set-02 leg-07 has visible banding in the sky. Deband it once before the
  blend:
  `ffmpeg -i leg-07.mp4 -vf "deband=1thr=0.05:2thr=0.05:3thr=0.05:4thr=0.05:range=24:blur=1" ...`
  The final and web files are built from that debanded leg; rebuild this step
  if leg-07 is replaced.
- If a future leg 07 matches exactly, concatenate without the blend.
- The previous 0.5s / 15.6s composite is retired.

### Old trims retired

The earlier 5.6s leg-04 and 10.2s leg-06 composites are retired. Set-02 uses the
full 201-frame legs so one scroll unit maps to 8.04s of clip.

---

## 10 · Encode for scrubbing

The site uses the `web/` files, not the raw masters:

```bash
ffmpeg -y -i leg-02.mp4 -an \
  -vf "unsharp=5:5:0.8:5:5:0.0" \
  -c:v libx264 -preset slow -crf 22 -pix_fmt yuv420p \
  -g 8 -keyint_min 8 -sc_threshold 0 -movflags +faststart \
  web/leg-02.mp4
```

- All six web clips are encoded at **CRF 21** — 3.9–7.5 MB each, ~32.5 MB total.
- Chapter 06 uses the 15.88s composite; the other five use their 8.04s leg.
- 1280×704 native; keep it. Do not upscale to 1280×720.
- No audio. No `-generate-audio`.
- The site fetches each clip as a **Blob** before seeking, so it does not depend
  on HTTP byte-range support. Do not change that back to a direct MP4 URL.

---

## 11 · Frame-sequence fallback (documented, not wired)

If a future host cannot serve video, use `convert-video.mjs` per leg and add a
canvas reader. It is not wired in the current mockup; the active fallback is the
still, then the SVG placeholder.

---

## 12 · Film manifest

`assets/film/manifest.json` enables all six web clips:

```json
{
  "clips": true,
  "chapters": [
    { "id": "01", "clip": "assets/film/web/leg-01.mp4" },
    { "id": "02", "clip": "assets/film/web/leg-02.mp4" },
    { "id": "03", "clip": "assets/film/web/leg-03.mp4" },
    { "id": "04", "clip": "assets/film/web/leg-04.mp4" },
    { "id": "05", "clip": "assets/film/web/leg-05.mp4" },
    { "id": "06", "clip": "assets/film/web/leg-06.mp4" }
  ]
}
```

Missing `clip` → the still. Missing still → the SVG placeholder. Missing SVG →
the gradient. The page never shows a broken frame.

---

## 13 · Order of work

All six chapter clips are generated and wired (seven source legs). For future re-rolls:

1. Re-roll the leg from its previous actual last frame.
2. Use the last-frame target where it helps.
3. Encode a new `web/` file.
4. Keep the raw master.
5. Reload and check the scrub; the manifest points at the web file.

---

## 14 · Checklist

- [x] Seven source legs generated at 201 frames / 25fps.
- [x] Every leg starts from the actual previous last frame; the 6→7 join is a
      source hard cut.
- [x] Leg 06 + leg 07 assembled into `leg-06-final` with a 0.2s blend (15.88s).
- [x] All six web clips encoded with no audio, GOP 8, faststart.
- [x] Site fetches clips as Blobs; all six seek correctly from scroll.
- [ ] Re-roll leg 07 from the actual leg 06 last frame if a seamless source is
      preferred over the dissolve (optional).
- [ ] Re-roll `work-cover-02` if the road band is unacceptable (optional).
