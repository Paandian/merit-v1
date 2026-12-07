/**
 * Home hero image slot.
 *
 * The three approved prompt options live in
 * `resources/design/prompt-templates/MSA-IMAGE-PROMPTS.md` (5.12–5.14).
 *
 * To switch images:
 * 1. Generate the chosen PNG into `public/images/site/heroes/`.
 * 2. Run `convert-generated.ps1` to create the WebP.
 * 3. Change the path below.
 * 4. Update `hero.caption` in `app/data/site-content.ts` (EN and BM) so the
 *    caption matches the new scene.
 */
export const homeHeroImage = '/images/site/heroes/home-portrait.webp'
