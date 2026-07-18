# SEO / Google indexing fix — design

## Problem

`akidev.it.com` is not appearing in Google search results for relevant queries (only reachable via a direct link/URL). Root cause: the domain has never been registered in Google Search Console, and the site has no `robots.txt`, no `sitemap.xml`, and no per-page meta description / canonical / Open Graph tags. None of the 4 pages (`index.html`, `about.html`, `projects.html`, `contact.html`) have these.

## Scope

In scope:
- `robots.txt` at site root, allowing all crawlers, pointing to the sitemap.
- `sitemap.xml` at site root listing the 4 static pages.
- Per-page `<head>` additions: `meta description`, `<link rel="canonical">`, Open Graph (`og:title`, `og:description`, `og:url`, `og:type`, `og:image`) and Twitter card meta tags.
- A Google Search Console verification `<meta>` tag placeholder on `index.html` (actual verification code supplied by the user once they start the Search Console flow).

Out of scope (flagged for later, not blocking this fix):
- `hreflang` / multi-language SEO — the site switches between RU/UZ/EN client-side via `i18n.js`, but `<html lang="uz">` is static on all pages while the default visible content is Russian. Proper multi-language SEO would need separate indexable URLs per language or `hreflang` tags — bigger change, not needed to get the site indexed at all.
- Vercel Deployment Protection check — user did not report a password/SSO wall; not investigating unless indexing still fails after this fix.
- Rich structured data (JSON-LD Person/Portfolio schema) — nice-to-have, not required for basic indexing.

## Domain

Canonical domain for all URLs: `https://akidev.it.com`.

## Content per page

| Page | description (ru) | og:type |
|---|---|---|
| index.html | Портфолио AkiDev — программного инженера и Flutter-разработчика. Проекты, опыт, контакты. | website |
| about.html | Обо мне — опыт и навыки AkiDev, программного инженера и Flutter-разработчика. | profile |
| projects.html | Проекты AkiDev — портфолио выполненных работ и приложений. | website |
| contact.html | Контакты AkiDev — как связаться по вопросам разработки. | website |

og:image: use existing `favicon.svg` unless the user wants a dedicated social preview image (not required to unblock indexing — can be added later).

## Manual steps (user, after code lands)

1. Register `akidev.it.com` in Google Search Console; use the HTML meta tag verification method (paste the code Google gives into the placeholder added to `index.html`).
2. Submit `https://akidev.it.com/sitemap.xml` in Search Console.
3. Use "Request indexing" on the main URL.

## Testing

Static HTML/config changes only — no build step, no runtime logic. Verification is visual (open each file, confirm tags) plus validating `robots.txt`/`sitemap.xml` are well-formed and reachable once deployed.
