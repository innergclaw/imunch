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

One cut everywhere:

| file | used on | size |
|---|---|---|
| `video/hero-wide.mp4` | every screen | 1920×1080, 6.5s |

It ends on the iMunch logo spinning into centre.

**The hero changes shape, not footage.** On desktop it fills the viewport and the
nav floats over it. On phones (≤760px) it becomes a full-width 16:9 band under a
solid nav. Filling a tall phone screen with a widescreen film would cover-crop it
to roughly a quarter of its width ~ the storefront and the street would be gone,
leaving a narrow centre column. The band shows the whole frame with no bars.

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
