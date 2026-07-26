# Hero photo as a swinging lanyard badge

## Context

The hero photo on `index.html` currently sits in `.hero-image`: a plain rounded card with two decorative rotated border outlines (`::before`/`::after`, `style.css:320-349`) that idly rotate via `frameFloat`/`frameFloatR`. The user wants the photo reimagined as a conference-style ID badge hanging from a lanyard/ribbon that appears to come from the very top of the screen, with the badge swinging back and forth like a real hanging badge.

Design was worked out through a live browser mockup (superpowers brainstorming visual companion) comparing a vertical-text ribbon against stacked logo chips; the user picked the vertical text variant and asked for a more pronounced swing than the first pass.

This replaces `.hero-image`'s current border-frame decoration entirely (not additive) — same photo asset (`images/photo-hero.jpg`), new surrounding structure.

## Design

**Structure.** A single rigid unit, `.badge-rig`, replaces `.hero-image` in `index.html`. It rotates as one piece around a pivot at its top edge:

```
.badge-rig                              (transform-origin: top center)
  .badge-ribbon                         (the strap)
    span (writing-mode: vertical-rl)    "AKIDEV • AKIDEV • AKIDEV" repeating, reads bottom-to-top
  .badge-grommet                        (ring where the ribbon threads through the card)
  .badge-card                           (replaces the old plain photo card)
    .badge-hole                         (punch-slot at the top edge)
    img                                 (images/photo-hero.jpg, unchanged)
    .badge-strip                        (barcode-style bars)
    .badge-role                         (small role label, e.g. "Software Engineer")
```

**Where the ribbon "comes from."** The site's `.navbar` is `position: sticky; top: 0; z-index: 1000` with a translucent blurred background (`style.css:75-84`). The ribbon is positioned `absolute` inside the hero, extending upward with a negative top offset that reaches behind the navbar, and given a lower `z-index` than the navbar. The navbar visually clips it, so the ribbon reads as continuing up past the edge of the screen rather than starting at a visible top. It scrolls away together with the rest of the hero — no `position: fixed`, no scroll-tracking logic needed.

**Card visuals.** `.badge-card` keeps the same photo, rounded corners, and shadow style as today's `.hero-image img`, but adds: a punch-slot notch at the top center (`.badge-hole`), a small ring (`.badge-grommet`) sitting above both ribbon and card at that point to sell the "threaded through" look, and a thin decorative bottom strip (`.badge-strip`) with vertical bars plus a small mono-font role label (`.badge-role`) — same visual language as `.hero-content .subtitle` (`font-family: var(--font-mono)`, uppercase, letter-spacing).

**Ribbon content.** Vertical text via `writing-mode: vertical-rl`, reading "AKIDEV" repeated (matches the site's own logotype text — `.logo` in the navbar), on a ribbon filled with the primary/accent gradient already used elsewhere (`linear-gradient(90deg, var(--primary-color), var(--accent-color))`, `style.css:66`).

**Animation — idle.** A CSS `@keyframes` rotates `.badge-rig` around `transform-origin: top center`, alternating roughly ±3.5° over ~4.5s, `ease-in-out infinite alternate` — same technique as the existing `frameFloat` keyframes it replaces, just applied to the whole rig instead of a border.

**Animation — hover impulse.** On `pointerenter`, a small JS routine (added to `animations.js`, alongside the existing per-frame parallax block for the hero orbs) gives the rig an initial angular velocity (~18-20°) and steps a damped-spring simulation via `requestAnimationFrame`, writing the current angle to `transform` each frame. The CSS idle animation is paused while the JS drives the transform, and resumes once the oscillation decays below a small threshold. This mirrors the project's existing pattern of JS computing a transform every frame rather than introducing a new animation mechanism.

**Touch fallback.** Devices without hover get one impulse the first time the badge scrolls into view, using the same `IntersectionObserver` pattern already used elsewhere in `animations.js` (e.g. the reveal/curtain observers) — no continuous re-triggering on every scroll into view, just once.

**Reduced motion.** Under `prefers-reduced-motion: reduce`, both the idle keyframe and the hover/touch impulse are disabled; the badge renders static.

**Responsive.** At the existing `≤968px` breakpoint where `.hero-image` already shrinks (`style.css:844-848`), `.badge-rig` scales down proportionally with it. The ribbon and idle swing remain (they're part of the site's character), only the hover-impulse becomes the touch/in-view impulse described above.

## Implementation

- **`index.html`**: replace the `.hero-image` block (`index.html:103-105`) with the `.badge-rig` structure described above. Same `img` src/alt.
- **`style.css`**: remove `.hero-image::before/::after` and `@keyframes frameFloat`/`frameFloatR` (`style.css:320-349`); add `.badge-rig`, `.badge-ribbon`, `.badge-grommet`, `.badge-card`, `.badge-hole`, `.badge-strip`, `.badge-role`, the idle swing keyframes, dark-mode color adjustments (mirroring the existing `html.dark .hero-image` rules), and the `≤968px` scaling rule alongside the existing hero-image mobile block. Reuse existing CSS variables (`--primary-color`, `--accent-color`, `--font-mono`) rather than introducing new ones.
- **`animations.js`**: add the hover-impulse spring routine and the one-shot touch/in-view impulse, following the file's existing per-frame-transform and `IntersectionObserver` patterns respectively.
- No changes to `about.html`, `projects.html`, `contact.html`, or the photo asset itself.

## Verification

- Visual check in browser (light + dark theme): ribbon reads as tucked behind the navbar, idle swing is visible and matches the agreed amplitude, hover produces a pronounced swing that settles back into the idle rhythm without a visible jump/snap.
- Resize to `≤968px`: badge scales down, swing still present.
- Touch emulation (or a touch device): badge gets one impulse when it first scrolls into view, no repeat on subsequent scroll passes.
- Emulate `prefers-reduced-motion: reduce`: badge is static, no idle swing, no impulse.
- No console errors; existing hero click/hover behavior (if any) untouched.
