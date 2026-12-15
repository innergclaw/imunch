# /hero/ — walkthrough hero preview

A preview of the homepage with a full-bleed walkthrough video in place of the
splash screen. **The live site at the repo root is untouched.**

Preview: https://innergclaw.github.io/imunch/hero/

## What's different from the live page

- **No splash.** The walkthrough does the splash's job. Stacking both would cost
  a visitor ~11 seconds before they reach the menu.
- **Full-bleed video hero**, 100svh, with the nav floating over it. The nav turns
  back into the normal solid cream bar once the video has scrolled past.
- **The old hero's words and buttons** (Order online / See the menu) sit in a band
  directly under the video, so nothing was lost.

## The video

Two cuts, chosen at load by `matchMedia`:

| file | used on | size |
|---|---|---|
| `video/hero-wide.mp4` | ≥900px wide, landscape | 1920×1080, 4.3s |
| `video/hero-vertical.mp4` | everything else | 1080×1920, 4.5s |

Both are the earlier generated walk-in (no hands on the door), cropped in so the
side wall of the building never shows. The vertical cut opens at the front door
with the real door lettering (lifted from a real clip filmed at the cafe) laid on
the glass; it fades as the door swings open. The wide cut opens with the door
already open. Both end on the iMunch logo over the softened room. If the wide cut is missing the
script falls back to the vertical one rather than showing a black box.

**Not scroll-scrubbed, deliberately.** Scrubbing keeps the whole video decoded and
seeks on every scroll event, which stutters badly on mobile Safari. This autoplays
once, muted, and holds its last frame.

`prefers-reduced-motion` gets the poster frame instead of the walk.

## Known duplication

`hero/script.js` is a **copy** of the root `script.js` with asset paths pointed at
`../assets/` and the splash listeners guarded, since this page has no splash.
If the root script changes, this copy needs the same change. That is the cost of
keeping the preview isolated; if this hero is adopted, fold it into the root page
and delete this folder rather than maintaining two scripts.
