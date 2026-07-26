# Hero Lanyard Badge Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the plain hero photo card on `index.html` with a lanyard-badge visual (ribbon tucked behind the navbar, ID-card details) that idly swings and gives a pronounced damped swing on hover/touch.

**Architecture:** Pure CSS handles structure, visuals, and the idle swing (one `@keyframes` on a wrapper, no JS needed for that part). A small addition to the existing `animations.js` "bold scroll effects" block drives a JS damped-oscillator impulse on hover (desktop) or first-viewport-entry (touch), pausing the CSS idle animation while it runs and handing back control once the oscillation settles. No new files, no new dependencies — same three files the spec identified.

**Tech Stack:** Static HTML/CSS/vanilla JS (no build step, no test framework in this repo — verification is manual, in a real browser).

## Global Constraints

- Same photo asset (`images/photo-hero.jpg`), same `alt` text — do not touch the image file itself.
- Preserve the existing "RGB glitch on click" easter egg, which depends on `document.querySelector('.hero-image')` (`animations.js:204-235`) and two CSS rules keyed off `.hero-image` (`style.css:1143`, `style.css:1219`). The element that plays that glitch must keep the literal class `hero-image` alongside its new badge classes.
- Reuse existing CSS custom properties (`--primary-color`, `--accent-color`, `--primary-rgb`, `--card-background`, `--border-color`, `--text-color`, `--font-mono`) instead of introducing new ones — dark theme already swaps these at `html.dark` (`style.css:1251-1262`), so the badge should theme correctly with no extra dark-mode overrides beyond what's called out below.
- Respect `prefers-reduced-motion: reduce`: no idle swing, no impulse.
- Only `index.html`, `style.css`, `animations.js` change.

---

### Task 1: Badge markup + CSS (structure, idle swing, no JS)

**Files:**
- Modify: `index.html:103-105` (replace the `.hero-image` block)
- Modify: `style.css:227-362` (`.hero` overflow, delete old frame CSS, add badge CSS)
- Modify: `style.css:844-848` (mobile `.hero-image` rule → `.badge-rig`)
- Modify: `style.css:1296-1303` (delete dark-mode `.hero-image` frame tweaks)

**Interfaces:**
- Produces: `#hero-badge` element (the `.badge-rig` wrapper) — Task 2's JS attaches listeners to this id. `.badge-rig` has CSS `animation: badgeIdleSwing …` that Task 2 must be able to pause/resume via `style.animationPlayState`.

- [ ] **Step 1: Replace the hero image markup**

In `index.html`, replace lines 103-105:

```html
<div class="hero-image">
    <img src="images/photo-hero.jpg" alt="Фото Хожиакбара">
</div>
```

with:

```html
<div class="badge-rig" id="hero-badge">
    <div class="badge-ribbon"><span>AKIDEV &bull; AKIDEV &bull; AKIDEV &bull; AKIDEV</span></div>
    <div class="badge-grommet"></div>
    <div class="badge-card hero-image">
        <div class="badge-hole"></div>
        <img src="images/photo-hero.jpg" alt="Фото Хожиакбара">
        <div class="badge-strip">
            <div class="bar"></div><div class="bar"></div><div class="bar"></div><div class="bar"></div>
            <div class="bar"></div><div class="bar"></div><div class="bar"></div><div class="bar"></div>
        </div>
        <div class="badge-role">Software Engineer</div>
    </div>
</div>
```

Note the inner card keeps the `hero-image` class — that's what the existing click-glitch JS (`animations.js:204`) and glitch CSS (`style.css:1143`, `style.css:1219`) select on. Don't rename or drop it.

- [ ] **Step 2: Let the ribbon extend above `.hero` without being clipped**

`.hero` currently has `overflow: hidden;` (`style.css:230`), which would clip the ribbon before it can reach up behind the navbar. The orbs/grid it was guarding are already separately clipped by `.hero-bg`'s own `overflow: hidden` (`style.css:239`), so this is safe to narrow. Change:

```css
.hero {
    padding: 6rem 0 8rem;
    position: relative;
    overflow: hidden;
    background: var(--background-color);
}
```

to:

```css
.hero {
    padding: 6rem 0 8rem;
    position: relative;
    overflow-x: hidden;
    background: var(--background-color);
}
```

- [ ] **Step 3: Delete the old geometric photo frame CSS**

Remove this entire block from `style.css` (the "Geometric photo frame" section, currently lines 313-362):

```css
/* Geometric photo frame */
.hero-image {
    flex-shrink: 0;
    width: 320px;
    position: relative;
    cursor: pointer;
}
.hero-image::before {
    content: '';
    position: absolute;
    inset: -10px;
    border-radius: 22px;
    border: 1.5px solid rgba(var(--primary-rgb), 0.22);
    transform: rotate(3deg);
    animation: frameFloat 8s ease-in-out infinite;
    pointer-events: none;
    z-index: 0;
}
.hero-image::after {
    content: '';
    position: absolute;
    inset: -18px;
    border-radius: 28px;
    border: 1px solid rgba(var(--accent-rgb), 0.18);
    transform: rotate(-2deg);
    animation: frameFloatR 12s ease-in-out infinite;
    pointer-events: none;
    z-index: 0;
}
@keyframes frameFloat {
    0%, 100% { transform: rotate(3deg) scale(1); }
    50%       { transform: rotate(5deg) scale(1.01); }
}
@keyframes frameFloatR {
    0%, 100% { transform: rotate(-2deg) scale(1); }
    50%       { transform: rotate(-4deg) scale(0.99); }
}
.hero-image img {
    width: 100%;
    border-radius: 16px;
    display: block;
    border: 1px solid rgba(var(--primary-rgb), 0.12);
    box-shadow:
        0 24px 56px rgba(0, 0, 0, 0.1),
        0 0 0 1px rgba(var(--primary-rgb), 0.05);
    transition: filter 0.3s ease;
    position: relative;
    z-index: 1;
}
.hero-image:hover img:not(.blob-punctured) { filter: brightness(1.04) saturate(1.08); }
```

Replace it with:

```css
/* Lanyard badge — ribbon + ID card, swings around its top pivot */
.badge-rig {
    flex-shrink: 0;
    width: 320px;
    position: relative;
    cursor: pointer;
    /* Pivot at the ribbon's actual top edge (260px ribbon − 22px overlap into the
       card), not the card's own top — the ribbon is absolutely positioned and
       doesn't count toward .badge-rig's box, so "top center" alone would pivot
       from the card instead of where the lanyard actually hangs from. */
    transform-origin: 50% -238px;
    animation: badgeIdleSwing 4.5s ease-in-out infinite alternate;
}
@keyframes badgeIdleSwing {
    0%   { transform: rotate(-3.5deg); }
    100% { transform: rotate(3.5deg); }
}

.badge-ribbon {
    position: absolute;
    bottom: 100%;
    margin-bottom: -22px;
    left: 50%;
    width: 34px;
    height: 260px;
    z-index: 0;
    border-radius: 3px;
    background: linear-gradient(180deg, var(--primary-color), var(--accent-color));
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.18);
    display: flex;
    align-items: flex-end;
    justify-content: center;
    padding-bottom: 12px;
    pointer-events: none;
    /* Independent, differently-timed flex on top of the rig's own swing — a rigid
       ribbon that rotates in perfect lockstep with the card reads as a stick, not
       cloth. This gives it a bit of visible "give" at the grommet joint. */
    transform-origin: top center;
    animation: ribbonFlex 2.6s ease-in-out infinite alternate;
}
@keyframes ribbonFlex {
    0%   { transform: translateX(-50%) skewX(-2deg) rotate(-1.2deg); }
    100% { transform: translateX(-50%) skewX(2deg) rotate(1.2deg); }
}
.badge-ribbon span {
    writing-mode: vertical-rl;
    transform: rotate(180deg);
    font-family: var(--font-mono);
    font-size: 0.7rem;
    letter-spacing: 0.2em;
    color: rgba(255, 255, 255, 0.92);
    white-space: nowrap;
}

.badge-grommet {
    position: absolute;
    top: -10px;
    left: 50%;
    transform: translateX(-50%);
    width: 22px;
    height: 22px;
    border-radius: 50%;
    background: #cfcfd6;
    border: 3px solid #9a9aa4;
    box-shadow: inset 0 1px 2px rgba(0, 0, 0, 0.35);
    z-index: 2;
}

.badge-card {
    position: relative;
    z-index: 1;
    background: var(--card-background);
    border: 1px solid var(--border-color);
    border-radius: 18px 18px 14px 14px;
    padding: 10px 10px 0;
    box-shadow:
        0 24px 56px rgba(0, 0, 0, 0.1),
        0 0 0 1px rgba(var(--primary-rgb), 0.05);
}
.badge-hole {
    position: absolute;
    top: 10px;
    left: 50%;
    transform: translateX(-50%);
    width: 30px;
    height: 8px;
    border-radius: 6px;
    background: var(--card-background);
    box-shadow: inset 0 1px 3px rgba(0, 0, 0, 0.3);
    z-index: 3;
}
.badge-card img {
    width: 100%;
    display: block;
    margin-top: 16px;
    border-radius: 12px;
    position: relative;
    transition: filter 0.3s ease;
}
.badge-rig:hover .badge-card img:not(.blob-punctured) { filter: brightness(1.04) saturate(1.08); }

.badge-strip {
    margin-top: 10px;
    padding: 8px 6px 0;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 2px;
}
.badge-strip .bar { width: 2px; background: var(--text-color); opacity: 0.35; }
.badge-strip .bar:nth-child(odd) { height: 10px; }
.badge-strip .bar:nth-child(even) { height: 16px; }

.badge-role {
    text-align: center;
    font-family: var(--font-mono);
    font-size: 0.65rem;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: var(--primary-color);
    padding: 4px 0 10px;
}

@media (prefers-reduced-motion: reduce) {
    .badge-rig, .badge-ribbon { animation: none; }
}
```

- [ ] **Step 4: Fix the mobile rule**

In the `@media (max-width: 768px)` block, replace (`style.css:844-848`):

```css
    .hero-image {
        width: 260px;
        margin: 0 auto 1.5rem auto;
    }
    .hero-image::before, .hero-image::after { display: none; }
```

with:

```css
    .badge-rig {
        width: 260px;
        margin: 0 auto 1.5rem auto;
        transform-origin: 50% -178px;
    }
    .badge-ribbon { height: 200px; }
```

- [ ] **Step 5: Drop the now-dead dark-mode frame tweaks**

Remove from `style.css` (currently lines 1296-1303):

```css
html.dark .hero-image::before { border-color: rgba(139, 124, 248, 0.18); }
html.dark .hero-image::after  { border-color: rgba(240, 168, 78, 0.14); }
html.dark .hero-image img {
    border-color: rgba(139, 124, 248, 0.1);
    box-shadow:
        0 24px 56px rgba(0, 0, 0, 0.45),
        0 0 0 1px rgba(139, 124, 248, 0.05);
}
```

Everything it was hand-tuning (border/box-shadow color) is now driven by `var(--card-background)`/`var(--border-color)`/`var(--primary-rgb)` on `.badge-card`, which already swap under `html.dark` (`style.css:1251-1262`) — no replacement rule needed.

- [ ] **Step 6: Visual check in browser**

Open `index.html` directly in a browser (double-click it or `Start-Process index.html` from the project root — it's a static file, no server required). Confirm:
- The badge idly swings (±3.5°) around its top edge.
- The ribbon's top portion visually disappears behind the sticky navbar (no visible gap/floating segment above the navbar) at the top of the page. If there's a gap, increase `.badge-ribbon`'s `height` until it tucks fully behind. This relies on ordinary stacking (`.navbar` is `z-index: 1000`, `.hero .container` is `z-index: 1` — `style.css:83` vs `style.css:272`), so no extra `z-index` rule should be needed on `.badge-ribbon`; if the ribbon instead renders on *top* of the navbar, add `z-index: 500;` to `.badge-ribbon` (still below the navbar, still above the hero background) rather than fighting stacking contexts further.
- Toggle dark mode (theme toggle in the navbar) — badge colors adapt, no leftover light-mode-only borders.
- Click the photo — the RGB glitch easter egg still fires (confirms the `hero-image` class survived on `.badge-card`).
- Resize to a narrow (≤768px) width — badge shrinks, stays centered, still swings.
- In devtools, emulate `prefers-reduced-motion: reduce` — swing stops entirely.

- [ ] **Step 7: Commit**

```bash
git add index.html style.css
git commit -m "feat: turn hero photo into a swinging lanyard badge"
```

---

### Task 2: Hover/touch swing impulse (JS)

**Files:**
- Modify: `animations.js` (inside the existing `if (!reduceMotion) { … }` block, `animations.js:275` onward — add right after the "Magnetic pull" section, `animations.js:357-370`, since that's where `pointerFine` is already computed)

**Interfaces:**
- Consumes: `#hero-badge` (produced by Task 1), its CSS animation named `badgeIdleSwing`, and the already-declared `pointerFine` variable (`animations.js:359`).
- Produces: nothing consumed by later tasks — this is the last task.

- [ ] **Step 1: Add the damped-oscillator swing driver**

In `animations.js`, immediately after the existing magnetic-buttons block (after line 370, i.e. right after the closing `}` of `if (pointerFine) { magneticTargets.forEach(...) }` and before the `glowObserver` code), insert:

```js
    // Hero badge — idle CSS swing (style.css) + JS-driven damped impulse on hover/touch
    var badgeRig = document.getElementById('hero-badge');
    if (badgeRig) {
      var badgeAngle    = 0;
      var badgeVelocity = 0;
      var badgeRAF      = null;

      function currentBadgeAngle() {
        var m = getComputedStyle(badgeRig).transform;
        if (!m || m === 'none') return 0;
        var match = /matrix\(([^)]+)\)/.exec(m);
        if (!match) return 0;
        var parts = match[1].split(',').map(parseFloat);
        return Math.atan2(parts[1], parts[0]) * (180 / Math.PI);
      }

      function stepBadgeSwing() {
        var spring   = 0.012;
        var damping  = 0.92;
        badgeVelocity += -badgeAngle * spring;
        badgeVelocity *= damping;
        badgeAngle    += badgeVelocity;

        if (Math.abs(badgeAngle) > 0.05 || Math.abs(badgeVelocity) > 0.05) {
          badgeRig.style.transform = 'rotate(' + badgeAngle.toFixed(2) + 'deg)';
          badgeRAF = requestAnimationFrame(stepBadgeSwing);
        } else {
          badgeRig.style.transform = '';
          badgeRig.style.animationPlayState = 'running';
          badgeRAF = null;
        }
      }

      function triggerBadgeImpulse(strength) {
        if (!badgeRAF) {
          badgeAngle = currentBadgeAngle();
          badgeRig.style.animationPlayState = 'paused';
        }
        badgeVelocity += strength;
        if (!badgeRAF) badgeRAF = requestAnimationFrame(stepBadgeSwing);
      }

      if (pointerFine) {
        badgeRig.addEventListener('pointerenter', function () { triggerBadgeImpulse(1.6); });
      } else {
        var badgeTouchObserver = new IntersectionObserver(function (entries) {
          entries.forEach(function (entry) {
            if (!entry.isIntersecting) return;
            triggerBadgeImpulse(1.6);
            badgeTouchObserver.unobserve(entry.target);
          });
        }, { threshold: 0.6 });
        badgeTouchObserver.observe(badgeRig);
      }
    }
```

This mirrors two patterns already in the file: the magnetic-buttons `pointerFine` branch right above it, and the `decayMarqueeSpeed` exponential-decay loop further down (`animations.js:386-396`) — same "RAF loop that mutates `.style.transform`/a custom property each frame until close enough to rest, then stops" shape, just second-order (spring + velocity) instead of first-order, because a swing needs to overshoot past center before settling, not glide straight to it.

- [ ] **Step 2: Verify in browser**

Reload `index.html`. Confirm:
- Hovering the badge on a mouse-driven browser gives it a visible, springy kick that swings past center a couple of times and settles back into the same slow idle sway — no visible jump at the moment the hover starts or at the moment it hands back to the CSS animation.
- In a touch-emulated viewport (devtools device toolbar), the badge gets exactly one kick the first time it scrolls into view, and does not repeat on subsequent scrolls past it.
- With `prefers-reduced-motion: reduce` emulated, none of this fires (the whole block is inside the existing `if (!reduceMotion)` guard, so `badgeRig` handlers are never attached) and the badge stays fully static.
- No console errors.

- [ ] **Step 3: Commit**

```bash
git add animations.js
git commit -m "feat: add damped hover/touch swing impulse to hero badge"
```
