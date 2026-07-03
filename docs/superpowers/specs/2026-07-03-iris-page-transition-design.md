# Iris/circle reveal page transition

## Context

The site currently uses a "train" transition between pages: a static `#train-overlay` with five `.gt-slice` bars, duplicated in `index.html`, `about.html`, `projects.html`, `contact.html`. On exit, the slices sweep across the screen (`gtIn`); on entry, they sweep away (`gtOut`) while the incoming page plays a jittery `page-slide-in` (`pageGlitchIn`: blur/brightness/hue jitter). Asked for the top 10 trendiest page-transition patterns, the user picked **iris/circle reveal**: an expanding-then-contracting circle of the accent color, originating from the clicked nav link.

This replaces the train transition entirely (not additive) and removes the now-dead glitch code.

## Design

**Exit (leaving the current page):** on click of an internal link, JS computes the click's viewport-relative position (falls back to viewport center for non-pointer navigation, e.g. keyboard `Enter`), sets that as the overlay's `clip-path` origin, and grows the circle from `circle(0% at x y)` to `circle(150% at x y)` over ~0.5s (`cubic-bezier(0.77,0,0.18,1)`, matching the easing already used for curtain/train). The click coordinates and a "play entry" flag are stored in `sessionStorage` (mirrors the existing `train-enter` flag pattern), then `window.location.href` navigates after the transition duration.

**Entry (new page load):** an inline script in `<head>` (mirrors the existing dark-theme flash-prevention inline script) reads the stored flag/coordinates and, if present, sets the overlay to already cover the screen (`clip-path: circle(150% at x y)`, transition disabled) before first paint — so there's no flash of the bare page. Once `animations.js` runs, it re-enables the transition and shrinks the circle back to `circle(0% at x y)`, revealing the page. The incoming page itself does **not** jitter/glitch — the circle read is the only motion, so `.page-slide-in` / `pageGlitchIn` are removed along with the page's own entrance animation.

**Reduced motion:** page transitions are navigational feedback, not decoration, so they are not fully disabled under `prefers-reduced-motion: reduce` — instead both the exit and entry play as a fast plain opacity fade (~0.15s) instead of the circle expand/contract, consistent with the reduced-motion fallback pattern already used for the bold scroll effects.

## Implementation

- **Single dynamically-injected overlay.** `animations.js` creates `#iris-overlay` (fixed, inset:0, `background: var(--primary-color)`, `pointer-events:none`, `z-index:9999`) once per page load, the same way it already injects `.reading-progress`, `.back-to-top`, and `.mesh-bg`. The static `#train-overlay`/`.gt-slice` markup is deleted from all four HTML files — no per-page markup to keep in sync.
- **CSS** (`style.css`): new `.iris-overlay` base rule with `clip-path: circle(0% at var(--ix, 50%) var(--iy, 50%))` and a `transition: clip-path` (skipped/shortened under `prefers-reduced-motion`); remove `#train-overlay`, `.gt-slice`, `@keyframes gtIn`, `@keyframes gtOut`, `.page-slide-in`, `@keyframes pageGlitchIn`.
- **JS** (`animations.js`, replacing block 1/2 "Train — Enter/Exit"): click handler for internal links computes `--ix`/`--iy` as percentages, stores them + a flag in `sessionStorage`, triggers the grow transition, navigates on `transitionend`/timeout. A small inline `<head>` script (alongside the existing theme-flash-prevention script) reads the flag before paint to pre-set the covering state, avoiding a flash of unstyled content.
- **Cleanup scope:** the same 4 HTML files edited for the earlier scroll-animations work (`index.html`, `about.html`, `projects.html`, `contact.html`) plus `style.css` and `animations.js`. No new files.

## Verification

- Reuse the Playwright driver already in the scratchpad (`.../scratchpad/pw/check.js` pattern): click through nav links on all 4 pages, confirm the circle grows/shrinks from the click point, no console errors, correct accent color in both light/dark theme.
- Emulate `prefers-reduced-motion: reduce` and confirm transitions fall back to a quick fade instead of the circle animation.
- Confirm keyboard-only navigation (no click coordinates) falls back to a center-origin circle without throwing.
