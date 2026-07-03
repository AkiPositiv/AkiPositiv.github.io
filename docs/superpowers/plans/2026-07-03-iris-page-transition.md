# Iris/circle reveal page transition Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the current "train" glitch-slice page transition with a single expanding/contracting circle (iris reveal) in the accent color, originating from the clicked link.

**Architecture:** One `#iris-overlay` `<div>` is injected once per page load by `animations.js` (same pattern already used for `.reading-progress`/`.back-to-top`/`.mesh-bg` — no per-page markup to keep in sync across the 4 HTML files). Because that injection happens in a synchronous `<script>` at the end of `<body>`, it runs before the browser's first paint, so there is no flash of the bare page — this makes the separate `<head>` pre-paint script described in the spec unnecessary; the plan below uses the simpler, already-proven single-script approach instead. `clip-path: circle()` driven by CSS custom properties `--ix`/`--iy` (percentages) grows the circle on exit and shrinks it on entry. `sessionStorage` carries the origin coordinates across the full-page navigation (no SPA router here). Under `prefers-reduced-motion: reduce`, the circle-clip animation is swapped for a fast plain opacity fade via a higher-specificity override of the existing global reduced-motion rule.

**Tech Stack:** Vanilla HTML/CSS/JS, no build step, no test framework — verification is manual browser driving via Playwright (already set up in this project's scratchpad during the prior scroll-animations work).

## Global Constraints

- No new dependencies, no build step — plain `style.css` / `animations.js`, matching the rest of the site.
- Circle color must use `var(--primary-color)` so it auto-adapts to light/dark theme (per spec).
- Reduced-motion must not be a no-op: `prefers-reduced-motion: reduce` replaces the circle animation with a ~0.15s opacity fade, it does not skip the transition entirely (page transitions are navigational feedback, per spec).
- Keyboard-only navigation (no click coordinates) must not throw — fall back to a sensible origin point.
- Remove the old train/glitch code entirely (CSS + JS + the 4x duplicated `#train-overlay` markup) rather than leaving it dead in the codebase.

---

### Task 1: Replace glitch-transition CSS with iris-overlay CSS

**Files:**
- Modify: `style.css:859-919` (the "Glitch Page Transition" section: `#train-overlay`, `#train-bar`, `.gt-slice`, `@keyframes gtIn`, `#train-overlay.entering`, `@keyframes gtOut`, `.page-slide-in`, `@keyframes pageGlitchIn`)
- Modify: `style.css:1517-1526` (existing `@media (prefers-reduced-motion: reduce)` block — add the iris-specific override)

**Interfaces:**
- Produces: CSS classes `.iris-overlay`, `.iris-overlay.iris-covering`, `.iris-overlay.iris-no-transition`, and custom properties `--ix`/`--iy` (percent values, e.g. `"42.3%"`) — consumed by Task 2's JS.

- [ ] **Step 1: Replace the "Glitch Page Transition" CSS block**

Delete lines 859-919 (from the `/* ══... Glitch Page Transition` comment through the closing `}` of `@keyframes pageGlitchIn`) and replace with:

```css
/* ════════════════════════════════════════════════
   Iris Page Transition
   ════════════════════════════════════════════════ */
.iris-overlay {
    position: fixed; inset: 0;
    z-index: 9999; pointer-events: none;
    background: var(--primary-color);
    clip-path: circle(0% at var(--ix, 50%) var(--iy, 50%));
    transition: clip-path 0.5s cubic-bezier(0.77, 0, 0.18, 1);
}
.iris-overlay.iris-covering {
    clip-path: circle(150% at var(--ix, 50%) var(--iy, 50%));
}
.iris-overlay.iris-no-transition { transition: none; }
```

(150% radius comfortably overshoots the viewport diagonal from any corner-biased origin, so the circle always fully covers the screen.)

- [ ] **Step 2: Add the reduced-motion fallback for the iris overlay**

In the existing `@media (prefers-reduced-motion: reduce) { ... }` block (now a few lines earlier since Step 1 removed 61 lines above it — search for `@media (prefers-reduced-motion: reduce)` to find it), add this **after** the closing `}` of the `*, *::before, *::after { ... }` rule and before the block's final `}`:

```css
    .iris-overlay {
        transition-duration: 0.15s !important;
        transition-property: opacity !important;
        clip-path: none !important;
        opacity: 0;
    }
    .iris-overlay.iris-covering { opacity: 1 !important; }
```

The class selector `.iris-overlay` (specificity 0-0-1-0) overrides the universal `*` rule (specificity 0-0-0-0) above it for the `transition-duration`/`transition-property` properties even though both use `!important` — higher specificity wins within the same importance tier. `clip-path: none` makes the full-`inset:0` overlay a plain rectangle, so toggling `opacity` produces a simple fade instead of a circle animation.

- [ ] **Step 3: Sanity-check the CSS parses**

Run: `node -e "require('fs').readFileSync('style.css','utf8')" && echo "readable"` (no CSS linter in this project; the real check is the Task 4 browser verification). Confirm no leftover references to `gt-slice`, `train-overlay`, `page-slide-in`, `pageGlitchIn`, `gtIn`, or `gtOut`:

Run: `grep -rn "gt-slice\|train-overlay\|page-slide-in\|pageGlitchIn\|gtIn\|gtOut" style.css`
Expected: no output (empty).

- [ ] **Step 4: Commit**

```bash
git add style.css
git commit -m "feat: replace glitch page-transition CSS with iris circle reveal"
```

---

### Task 2: Replace train enter/exit JS with iris circle-reveal JS

**Files:**
- Modify: `animations.js:1-25` (the IIFE header plus "1. Train — Enter" and "2. Train — Exit" blocks)

**Interfaces:**
- Consumes: `.iris-overlay` / `.iris-covering` / `.iris-no-transition` CSS classes and `--ix`/`--iy` custom properties from Task 1.
- Produces: `#iris-overlay` DOM element (injected once per page load) — no other task depends on this element's internals, but Task 4's verification script queries it by id.

- [ ] **Step 1: Replace lines 1-25 of `animations.js`**

Replace:

```js
(function () {
  'use strict';

  var overlay = document.getElementById('train-overlay');
  var wrapper = document.querySelector('.page-wrapper');

  // ── 1. Train — Enter ─────────────────────────────────────────────────────
  if (overlay && sessionStorage.getItem('train-enter')) {
    sessionStorage.removeItem('train-enter');
    overlay.classList.add('entering');
    if (wrapper) wrapper.classList.add('page-slide-in');
  }

  // ── 2. Train — Exit ──────────────────────────────────────────────────────
  document.querySelectorAll('a[href]').forEach(function (link) {
    var href = link.getAttribute('href');
    if (!href || href.startsWith('#') || href.startsWith('mailto:') ||
        href.startsWith('tel:') || href.startsWith('http') || link.target === '_blank') return;
    link.addEventListener('click', function (e) {
      e.preventDefault();
      sessionStorage.setItem('train-enter', '1');
      if (overlay) overlay.classList.add('exiting');
      setTimeout(function () { window.location.href = href; }, 420);
    });
  });
```

with:

```js
(function () {
  'use strict';

  // ── 1/2. Iris circle-reveal page transition ───────────────────────────────
  // Injected once per page load (before first paint, since this script runs
  // synchronously at the end of <body>) so there's no per-page markup to keep
  // in sync across index/about/projects/contact.
  var iris = document.createElement('div');
  iris.className = 'iris-overlay';
  iris.id = 'iris-overlay';
  document.body.appendChild(iris);

  var irisEnter = null;
  try { irisEnter = JSON.parse(sessionStorage.getItem('iris-enter')); } catch (e) { irisEnter = null; }

  if (irisEnter) {
    sessionStorage.removeItem('iris-enter');
    iris.style.setProperty('--ix', irisEnter.x + '%');
    iris.style.setProperty('--iy', irisEnter.y + '%');
    iris.classList.add('iris-no-transition', 'iris-covering');
    void iris.offsetWidth; // force the browser to commit the "already covering" state
    requestAnimationFrame(function () {
      iris.classList.remove('iris-no-transition');
      requestAnimationFrame(function () { iris.classList.remove('iris-covering'); });
    });
  }

  document.querySelectorAll('a[href]').forEach(function (link) {
    var href = link.getAttribute('href');
    if (!href || href.startsWith('#') || href.startsWith('mailto:') ||
        href.startsWith('tel:') || href.startsWith('http') || link.target === '_blank') return;
    link.addEventListener('click', function (e) {
      e.preventDefault();
      var x, y;
      if (e.clientX || e.clientY) {
        x = (e.clientX / window.innerWidth) * 100;
        y = (e.clientY / window.innerHeight) * 100;
      } else {
        // Keyboard/no-coordinate activation (e.g. Enter on a focused link):
        // originate from the link itself rather than an arbitrary point.
        var rect = link.getBoundingClientRect();
        x = ((rect.left + rect.width / 2) / window.innerWidth) * 100;
        y = ((rect.top + rect.height / 2) / window.innerHeight) * 100;
      }
      sessionStorage.setItem('iris-enter', JSON.stringify({ x: x, y: y }));
      iris.style.setProperty('--ix', x + '%');
      iris.style.setProperty('--iy', y + '%');
      iris.classList.add('iris-covering');
      setTimeout(function () { window.location.href = href; }, 500);
    });
  });
```

Leave the rest of the file (blocks 3 onward) unchanged — only the header (`var overlay`/`var wrapper` removed, `wrapper` isn't referenced elsewhere in the file) and blocks 1-2 change. Note block numbering comments further down the file (`// ── 3. Scroll reveal ...` etc.) stay as-is; renumbering them is unnecessary churn.

- [ ] **Step 2: Verify syntax**

Run: `node -c animations.js`
Expected: no output (exit code 0).

- [ ] **Step 3: Commit**

```bash
git add animations.js
git commit -m "feat: replace train transition JS with iris circle-reveal logic"
```

---

### Task 3: Remove the static `#train-overlay` markup from all 4 pages

**Files:**
- Modify: `index.html`
- Modify: `about.html`
- Modify: `projects.html`
- Modify: `contact.html`

**Interfaces:**
- Consumes: nothing (pure deletion) — Task 2's JS creates the overlay element itself, so no replacement markup is needed.

- [ ] **Step 1: Remove the overlay block from each of the 4 files**

In each file, delete this block (appears once, immediately after the opening `<body>` tag):

```html
    <div id="train-overlay">
        <div class="gt-slice"></div>
        <div class="gt-slice"></div>
        <div class="gt-slice"></div>
        <div class="gt-slice"></div>
        <div class="gt-slice"></div>
    </div>

```

leaving `<body>` followed directly by `<div class="page-wrapper">`.

- [ ] **Step 2: Confirm removal**

Run: `grep -rln "train-overlay\|gt-slice" index.html about.html projects.html contact.html`
Expected: no output (empty — no matches in any of the 4 files).

- [ ] **Step 3: Commit**

```bash
git add index.html about.html projects.html contact.html
git commit -m "chore: remove static train-overlay markup, now injected by animations.js"
```

---

### Task 4: Browser verification across pages, themes, and reduced motion

**Files:**
- None (verification only) — reuses/extends the Playwright driver pattern already used for the scroll-animations work (`.../scratchpad/pw/check.js`).

**Interfaces:**
- Consumes: `#iris-overlay` element, `.iris-covering` class, `--ix`/`--iy` custom properties (Tasks 1-2); the absence of `#train-overlay` (Task 3).

- [ ] **Step 1: Start a static file server for the site root**

Run: `python -m http.server 8123` (in the repo root, background) then poll:
Run: `timeout 15 bash -c 'until curl -sf http://localhost:8123/index.html >/dev/null; do sleep 0.5; done' && echo "server up"`
Expected: `server up`

- [ ] **Step 2: Write and run a navigation-click verification script**

Create `check-iris.js` in the existing Playwright scratchpad directory (same `node_modules` as the prior scroll-animations check) with:

```js
const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch();
  let ok = true;

  // 1. Click-through navigation: index -> about, confirm the circle appears
  //    and grows from the click point, then the new page loads with no console errors.
  {
    const context = await browser.newContext({ viewport: { width: 1400, height: 900 } });
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', (e) => errors.push('pageerror: ' + e.message));
    page.on('console', (m) => { if (m.type() === 'error') errors.push('console: ' + m.text()); });

    await page.goto('http://localhost:8123/index.html', { waitUntil: 'networkidle' });
    await page.click('a[href="about.html"]');
    await page.waitForTimeout(150); // mid-transition
    const midClip = await page.evaluate(() => {
      const el = document.getElementById('iris-overlay');
      return el ? getComputedStyle(el).clipPath : null;
    });
    console.log('mid-transition clip-path (should be a growing circle):', midClip);
    await page.waitForURL('**/about.html', { timeout: 3000 });
    await page.waitForTimeout(700); // let entry shrink-back finish
    const finalClip = await page.evaluate(() => {
      const el = document.getElementById('iris-overlay');
      return el ? getComputedStyle(el).clipPath : null;
    });
    console.log('post-entry clip-path (should be circle(0% ...)):', finalClip);
    console.log('errors:', errors.length, errors);
    if (errors.length) ok = false;
    await context.close();
  }

  // 2. Reduced motion: confirm no clip-path circle animation, just opacity fade.
  {
    const context = await browser.newContext({ viewport: { width: 1400, height: 900 }, reducedMotion: 'reduce' });
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', (e) => errors.push('pageerror: ' + e.message));
    await page.goto('http://localhost:8123/contact.html', { waitUntil: 'networkidle' });
    await page.click('a[href="projects.html"]');
    await page.waitForURL('**/projects.html', { timeout: 3000 });
    console.log('reduced-motion nav errors:', errors.length, errors);
    if (errors.length) ok = false;
    await context.close();
  }

  // 3. Keyboard-only activation: focus a nav link, press Enter, confirm no throw.
  {
    const context = await browser.newContext({ viewport: { width: 1400, height: 900 } });
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', (e) => errors.push('pageerror: ' + e.message));
    await page.goto('http://localhost:8123/index.html', { waitUntil: 'networkidle' });
    await page.focus('a[href="projects.html"]');
    await page.keyboard.press('Enter');
    await page.waitForURL('**/projects.html', { timeout: 3000 });
    console.log('keyboard-nav errors:', errors.length, errors);
    if (errors.length) ok = false;
    await context.close();
  }

  // 4. Dark theme: confirm the overlay's background resolves to the dark
  //    --primary-color (#8b7cf8 = rgb(139, 124, 248)), proving the circle
  //    auto-adapts via the CSS var rather than a hardcoded color.
  {
    const context = await browser.newContext({ viewport: { width: 1400, height: 900 }, colorScheme: 'dark' });
    const page = await context.newPage();
    await page.addInitScript(() => localStorage.setItem('portfolio-theme', 'dark'));
    await page.goto('http://localhost:8123/index.html', { waitUntil: 'networkidle' });
    const bg = await page.evaluate(() => {
      const el = document.getElementById('iris-overlay');
      return el ? getComputedStyle(el).backgroundColor : null;
    });
    console.log('dark-theme overlay background (expect rgb(139, 124, 248)):', bg);
    if (bg !== 'rgb(139, 124, 248)') ok = false;
    await context.close();
  }

  await browser.close();
  console.log(ok ? 'RESULT: PASS' : 'RESULT: FAIL');
})();
```

- [ ] **Step 3: Run it**

Run: `node check-iris.js` (from the scratchpad directory containing the `playwright` install)
Expected output includes:
- `mid-transition clip-path` showing a `circle(...)` value with a radius between 0% and 150% (mid-grow, not `circle(0%...)` and not `none`)
- `post-entry clip-path (should be circle(0% ...))` showing `circle(0% at ...)`
- `errors: 0` for all three navigation sections
- `dark-theme overlay background (expect rgb(139, 124, 248)): rgb(139, 124, 248)`
- final line `RESULT: PASS`

If any errors are reported or the clip-path values don't match, fix the corresponding code in Task 1/2 before proceeding — do not mark this task done with failing output.

- [ ] **Step 4: Stop the file server**

Run: `pkill -f "http.server 8123"`

- [ ] **Step 5: No commit needed** (this task produces no source changes — verification only).
