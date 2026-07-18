# SEO / Google Indexing Fix Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Make `akidev.it.com` crawlable and indexable by Google by adding `robots.txt`, `sitemap.xml`, and per-page SEO meta tags (description, canonical, Open Graph, Twitter card) to all 4 static pages.

**Architecture:** Pure static-file changes — no build step, no framework, no test runner in this repo. "Testing" means: confirm each file is well-formed (valid XML for the sitemap) and confirm the expected tags are present via `grep`.

**Tech Stack:** Plain HTML/XML/robots.txt, no dependencies.

## Global Constraints

- Canonical domain for all URLs: `https://akidev.it.com` (spec: [docs/superpowers/specs/2026-07-18-seo-indexing-design.md](../specs/2026-07-18-seo-indexing-design.md)).
- Do not touch `hreflang`/multi-language setup, Vercel Deployment Protection, or JSON-LD structured data — explicitly out of scope per spec.
- `og:image` uses the existing `favicon.svg` (absolute URL `https://akidev.it.com/favicon.svg`) — no new image asset is created in this plan.
- Google Search Console verification meta tag on `index.html` is a placeholder (`REPLACE_WITH_GSC_VERIFICATION_CODE`) — the user fills in the real value later; do not invent a fake code.

---

### Task 1: `robots.txt` and `sitemap.xml`

**Files:**
- Create: `robots.txt`
- Create: `sitemap.xml`

**Interfaces:**
- Consumes: nothing (root-level static files).
- Produces: `sitemap.xml` referenced by `robots.txt`; both are consumed by Google's crawler after deploy, not by other tasks in this plan.

- [ ] **Step 1: Create `robots.txt`**

```
User-agent: *
Allow: /

Sitemap: https://akidev.it.com/sitemap.xml
```

- [ ] **Step 2: Create `sitemap.xml`**

```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://akidev.it.com/</loc>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>https://akidev.it.com/about.html</loc>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://akidev.it.com/projects.html</loc>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://akidev.it.com/contact.html</loc>
    <changefreq>monthly</changefreq>
    <priority>0.6</priority>
  </url>
</urlset>
```

- [ ] **Step 3: Verify `sitemap.xml` is well-formed XML**

Run: `python -c "import xml.etree.ElementTree as ET; ET.parse('sitemap.xml'); print('OK')"`
Expected: `OK`

- [ ] **Step 4: Verify `robots.txt` points at the sitemap**

Run: `grep -c "Sitemap: https://akidev.it.com/sitemap.xml" robots.txt`
Expected: `1`

- [ ] **Step 5: Commit**

```bash
git add robots.txt sitemap.xml
git commit -m "feat: add robots.txt and sitemap.xml for Google indexing"
```

---

### Task 2: SEO meta tags on all 4 pages

**Files:**
- Modify: `index.html:1-12`
- Modify: `about.html:1-11`
- Modify: `projects.html:1-11`
- Modify: `contact.html:1-11`

**Interfaces:**
- Consumes: canonical domain `https://akidev.it.com` and per-page descriptions from the spec table (below).
- Produces: nothing consumed by later tasks — this is the final task in the plan.

Per-page content (from spec):

| Page | URL | description | og:type |
|---|---|---|---|
| index.html | `https://akidev.it.com/` | Портфолио AkiDev — программного инженера и Flutter-разработчика. Проекты, опыт, контакты. | website |
| about.html | `https://akidev.it.com/about.html` | Обо мне — опыт и навыки AkiDev, программного инженера и Flutter-разработчика. | profile |
| projects.html | `https://akidev.it.com/projects.html` | Проекты AkiDev — портфолио выполненных работ и приложений. | website |
| contact.html | `https://akidev.it.com/contact.html` | Контакты AkiDev — как связаться по вопросам разработки. | website |

- [ ] **Step 1: Edit `index.html` head**

Current (`index.html:1-12`):

```html
<!DOCTYPE html>
<html lang="uz">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>AkiDev — Программный Инженер</title>
    <link href="https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css">
    <link rel="stylesheet" href="style.css">
    <link rel="icon" type="image/svg+xml" href="favicon.svg">
    <script>try{if(localStorage.getItem('portfolio-theme')==='dark')document.documentElement.classList.add('dark');}catch(e){}</script>
</head>
```

Replace with:

```html
<!DOCTYPE html>
<html lang="uz">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>AkiDev — Программный Инженер</title>
    <meta name="description" content="Портфолио AkiDev — программного инженера и Flutter-разработчика. Проекты, опыт, контакты.">
    <link rel="canonical" href="https://akidev.it.com/">
    <meta name="google-site-verification" content="REPLACE_WITH_GSC_VERIFICATION_CODE">
    <meta property="og:type" content="website">
    <meta property="og:title" content="AkiDev — Программный Инженер">
    <meta property="og:description" content="Портфолио AkiDev — программного инженера и Flutter-разработчика. Проекты, опыт, контакты.">
    <meta property="og:url" content="https://akidev.it.com/">
    <meta property="og:image" content="https://akidev.it.com/favicon.svg">
    <meta name="twitter:card" content="summary">
    <meta name="twitter:title" content="AkiDev — Программный Инженер">
    <meta name="twitter:description" content="Портфолио AkiDev — программного инженера и Flutter-разработчика. Проекты, опыт, контакты.">
    <meta name="twitter:image" content="https://akidev.it.com/favicon.svg">
    <link href="https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css">
    <link rel="stylesheet" href="style.css">
    <link rel="icon" type="image/svg+xml" href="favicon.svg">
    <script>try{if(localStorage.getItem('portfolio-theme')==='dark')document.documentElement.classList.add('dark');}catch(e){}</script>
</head>
```

- [ ] **Step 2: Edit `about.html` head**

Current (`about.html:1-11`):

```html
<!DOCTYPE html>
<html lang="uz">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Обо мне — AkiDev</title>
    <link href="https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css">
    <link rel="stylesheet" href="style.css">
    <link rel="icon" type="image/svg+xml" href="favicon.svg">
    <script>try{if(localStorage.getItem('portfolio-theme')==='dark')document.documentElement.classList.add('dark');}catch(e){}</script>
</head>
```

Replace with:

```html
<!DOCTYPE html>
<html lang="uz">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Обо мне — AkiDev</title>
    <meta name="description" content="Обо мне — опыт и навыки AkiDev, программного инженера и Flutter-разработчика.">
    <link rel="canonical" href="https://akidev.it.com/about.html">
    <meta property="og:type" content="profile">
    <meta property="og:title" content="Обо мне — AkiDev">
    <meta property="og:description" content="Обо мне — опыт и навыки AkiDev, программного инженера и Flutter-разработчика.">
    <meta property="og:url" content="https://akidev.it.com/about.html">
    <meta property="og:image" content="https://akidev.it.com/favicon.svg">
    <meta name="twitter:card" content="summary">
    <meta name="twitter:title" content="Обо мне — AkiDev">
    <meta name="twitter:description" content="Обо мне — опыт и навыки AkiDev, программного инженера и Flutter-разработчика.">
    <meta name="twitter:image" content="https://akidev.it.com/favicon.svg">
    <link href="https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css">
    <link rel="stylesheet" href="style.css">
    <link rel="icon" type="image/svg+xml" href="favicon.svg">
    <script>try{if(localStorage.getItem('portfolio-theme')==='dark')document.documentElement.classList.add('dark');}catch(e){}</script>
</head>
```

- [ ] **Step 3: Edit `projects.html` head**

Current (`projects.html:1-11`):

```html
<!DOCTYPE html>
<html lang="uz">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Проекты — AkiDev</title>
    <link href="https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css">
    <link rel="stylesheet" href="style.css">
    <link rel="icon" type="image/svg+xml" href="favicon.svg">
    <script>try{if(localStorage.getItem('portfolio-theme')==='dark')document.documentElement.classList.add('dark');}catch(e){}</script>
</head>
```

Replace with:

```html
<!DOCTYPE html>
<html lang="uz">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Проекты — AkiDev</title>
    <meta name="description" content="Проекты AkiDev — портфолио выполненных работ и приложений.">
    <link rel="canonical" href="https://akidev.it.com/projects.html">
    <meta property="og:type" content="website">
    <meta property="og:title" content="Проекты — AkiDev">
    <meta property="og:description" content="Проекты AkiDev — портфолио выполненных работ и приложений.">
    <meta property="og:url" content="https://akidev.it.com/projects.html">
    <meta property="og:image" content="https://akidev.it.com/favicon.svg">
    <meta name="twitter:card" content="summary">
    <meta name="twitter:title" content="Проекты — AkiDev">
    <meta name="twitter:description" content="Проекты AkiDev — портфолио выполненных работ и приложений.">
    <meta name="twitter:image" content="https://akidev.it.com/favicon.svg">
    <link href="https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css">
    <link rel="stylesheet" href="style.css">
    <link rel="icon" type="image/svg+xml" href="favicon.svg">
    <script>try{if(localStorage.getItem('portfolio-theme')==='dark')document.documentElement.classList.add('dark');}catch(e){}</script>
</head>
```

- [ ] **Step 4: Edit `contact.html` head**

Current (`contact.html:1-11`):

```html
<!DOCTYPE html>
<html lang="uz">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Контакты — AkiDev</title>
    <link href="https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css">
    <link rel="stylesheet" href="style.css">
    <link rel="icon" type="image/svg+xml" href="favicon.svg">
    <script>try{if(localStorage.getItem('portfolio-theme')==='dark')document.documentElement.classList.add('dark');}catch(e){}</script>
</head>
```

Replace with:

```html
<!DOCTYPE html>
<html lang="uz">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Контакты — AkiDev</title>
    <meta name="description" content="Контакты AkiDev — как связаться по вопросам разработки.">
    <link rel="canonical" href="https://akidev.it.com/contact.html">
    <meta property="og:type" content="website">
    <meta property="og:title" content="Контакты — AkiDev">
    <meta property="og:description" content="Контакты AkiDev — как связаться по вопросам разработки.">
    <meta property="og:url" content="https://akidev.it.com/contact.html">
    <meta property="og:image" content="https://akidev.it.com/favicon.svg">
    <meta name="twitter:card" content="summary">
    <meta name="twitter:title" content="Контакты — AkiDev">
    <meta name="twitter:description" content="Контакты AkiDev — как связаться по вопросам разработки.">
    <meta name="twitter:image" content="https://akidev.it.com/favicon.svg">
    <link href="https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css">
    <link rel="stylesheet" href="style.css">
    <link rel="icon" type="image/svg+xml" href="favicon.svg">
    <script>try{if(localStorage.getItem('portfolio-theme')==='dark')document.documentElement.classList.add('dark');}catch(e){}</script>
</head>
```

- [ ] **Step 5: Verify all 4 pages have the description tag**

Run: `grep -l "meta name=\"description\"" index.html about.html projects.html contact.html | wc -l`
Expected: `4`

- [ ] **Step 6: Verify all 4 pages have a canonical link**

Run: `grep -l "rel=\"canonical\"" index.html about.html projects.html contact.html | wc -l`
Expected: `4`

- [ ] **Step 7: Commit**

```bash
git add index.html about.html projects.html contact.html
git commit -m "feat: add SEO meta tags (description, canonical, OG, Twitter) to all pages"
```

---

## After this plan (manual, not code)

1. Open [Google Search Console](https://search.google.com/search-console), add property `akidev.it.com`, verify via the "HTML tag" method — copy the `content="..."` value it gives you into the `google-site-verification` meta tag added in Task 2 Step 1 (replace `REPLACE_WITH_GSC_VERIFICATION_CODE`), deploy, then click "Verify".
2. In Search Console, submit `sitemap.xml` under Sitemaps.
3. Use "Request indexing" on `https://akidev.it.com/`.
4. Indexing typically takes a few days to a couple of weeks after this — it's not instant even with everything correctly set up.
