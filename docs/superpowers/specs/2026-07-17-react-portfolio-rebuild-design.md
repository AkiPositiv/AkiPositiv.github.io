# Design: React/Tailwind/Framer Motion Portfolio Rebuild

## Context

The site currently lives as a static multi-page HTML/CSS/JS project (`index.html`, `about.html`,
`projects.html`, `contact.html`, `style.css`, `animations.js`, `i18n.js`, `theme.js`) for
Хожиакбар (AkiDev) — a Software Engineer & Flutter Developer — hosted on GitHub Pages at
`AkiPositiv.github.io`. It already supports RU/UZ/EN localization (`i18n.js`) and a dark/light
theme toggle (`theme.js`).

A detailed prompt was supplied describing a premium, single-page, dark-themed portfolio template
("Zedian" — a fictional UX/UI designer) built with React + Vite, Tailwind CSS, and Framer Motion,
featuring a 3D stacked-card project deck, a draggable ID-card hero, and scroll-triggered
micro-interactions. The user wants this template's architecture, design system, and interaction
patterns applied to their real site and real content — not the fictional placeholder copy.

Decisions confirmed with the user:
- Adapt all content to the real person/brand (AkiDev), using real projects instead of Unsplash placeholders.
- Keep RU/UZ/EN localization, ported into React.
- No deployment pipeline for now — code only.
- Rebuild as a single-page app (matches the prompt's anchor-nav mechanics) instead of the current 4-page structure.
- Keep the dark/light theme toggle (not present in the prompt) alongside the new dark-first design system.
- Delete the old static files once the React app replaces them (git history retains them).

## Architecture

- **Tooling**: Vite + React 18, at the repo root (`package.json`, `vite.config.js`, `index.html`, `src/`).
- **Styling**: Tailwind CSS, configured with the prompt's design tokens (colors, fonts) as theme extensions.
- **Animation**: `framer-motion` for all scroll/drag/stack interactions.
- **Icons**: `lucide-react`.
- **Assets**: existing files in `images/` move to `public/images/` unchanged (same filenames), so paths stay simple (`/images/project-readify.jpg`, etc.). `favicon.svg` moves to `public/`.
- **Old files removed**: `index.html` (old), `about.html`, `contact.html`, `projects.html`, `style.css`, `animations.js`, `i18n.js`, `theme.js`, `desktop.ini`. The loose root-level project screenshots not under `images/` (`corrector_input.jpg`, `dictation_input.jpg`, `readify_lesson.jpg.jpg`, etc.) are left untouched — they aren't referenced by any HTML and are out of scope.

### File layout

```
src/
  main.jsx
  App.jsx
  index.css
  i18n/
    LanguageContext.jsx      // provider + useLanguage() hook, localStorage key "portfolio-lang"
    translations.js          // ru/uz/en dictionaries (ported + extended)
  theme/
    ThemeContext.jsx          // provider + useTheme() hook, localStorage key "portfolio-theme"
  data/
    projects.js               // project array (image paths, i18n keys, tags)
    services.js                // accordion stage array (i18n keys)
  components/
    Navbar.jsx
    Hero.jsx
    About.jsx
    RecentWorks.jsx
    Services.jsx
    Footer.jsx
```

`App.jsx` wraps everything in `LanguageProvider` and `ThemeProvider`, then renders
`Navbar, Hero, About, RecentWorks, Services, Footer` in order, each section owning its own `id`
(`#about`, `#work`, `#contact`) for anchor scrolling.

## Language system (RU/UZ/EN)

- Ports the existing dictionary from `i18n.js` (nav, hero, about, projects, contact, footer keys)
  into `src/i18n/translations.js` as plain JS objects, unchanged where the meaning still fits.
- `hero.subtitle` value is extended in all three languages to include the Flutter role:
  - RU: "Программный Инженер & Flutter-Разработчик"
  - UZ: "Dasturiy Muhandis & Flutter Dasturchisi"
  - EN: "Software Engineer & Flutter Developer"
  - Reused both for the Hero subheading label and the ID-card's role line.
- New keys added for content the old site never had, written in RU/UZ/EN (final copy, no placeholders):
  - `hero.heading1` / `hero.heading2` (outline word + accent period):
    - RU: "ЦИФРОВЫЕ" / "РЕШЕНИЯ"
    - UZ: "RAQAMLI" / "YECHIMLAR"
    - EN: "DIGITAL" / "SOLUTIONS"
  - `about.heading`:
    - RU: "ИНЖЕНЕРИЯ СО СМЫСЛОМ."
    - UZ: "MAQSADLI MUHANDISLIK."
    - EN: "ENGINEERING WITH PURPOSE."
  - `about.toolkit.title`: RU "МОЙ ИНСТРУМЕНТАРИЙ" / UZ "MENING ASBOBLARIM" / EN "MY TOOLKIT"
  - `services.heading1` / `services.heading2`:
    - RU: "ЭТАПЫ ПРОЕКТНОЙ" / "РАЗРАБОТКИ"
    - UZ: "LOYIHA ISHLAB CHIQISH" / "BOSQICHLARI"
    - EN: "STAGES OF PROJECT" / "DEVELOPMENT"
  - `services.stage1..6.title` and `.desc` for BRIEFING/ANALYSIS/PROTOTYPING/DEVELOPMENT/TESTING/LAUNCH,
    final copy (software-delivery process framing, not a web-design agency's):

    | # | EN title / desc | RU title / desc | UZ title / desc |
    |---|---|---|---|
    | 1 | **BRIEFING** — We start with a conversation: your goals, users, constraints, and what success looks like. This turns a vague idea into a clear brief we can both commit to. | **БРИФИНГ** — Начинаем с разговора: цели, пользователи, ограничения и то, как выглядит успех. Из размытой идеи рождается чёткое ТЗ, под которым мы оба готовы подписаться. | **BRIFING** — Suhbatdan boshlaymiz: maqsadlar, foydalanuvchilar, cheklovlar va muvaffaqiyat qanday ko'rinishi. Noaniq g'oya shu tariqa ikkalamiz ham rozi bo'ladigan aniq brifga aylanadi. |
    | 2 | **ANALYSIS** — I break down the requirements, map the tech stack, and flag risks early — so there are no surprises once development starts. | **АНАЛИТИКА** — Разбираю требования, продумываю стек технологий и заранее подсвечиваю риски — чтобы в разработке не было сюрпризов. | **TAHLIL** — Talablarni tahlil qilaman, texnologiyalar to'plamini rejalashtiraman va xavflarni oldindan aniqlayman — ishlab chiqishda kutilmagan holat bo'lmasligi uchun. |
    | 3 | **PROTOTYPING** — Quick wireframes and interactive prototypes let us validate the flow before a single line of production code is written. | **ПРОТОТИПИРОВАНИЕ** — Быстрые вайрфреймы и интерактивные прототипы позволяют проверить сценарий до того, как написана первая строка боевого кода. | **PROTOTIPLASH** — Tezkor wireframe va interaktiv prototiplar production kodning birinchi qatori yozilishidan oldin stsenariyni tekshirish imkonini beradi. |
    | 4 | **DEVELOPMENT** — Clean, maintainable code in Python, Dart/Flutter or JS — built in small, testable increments with regular check-ins. | **РАЗРАБОТКА** — Чистый, поддерживаемый код на Python, Dart/Flutter или JS — небольшими проверяемыми итерациями с регулярными синками. | **ISHLAB CHIQISH** — Python, Dart/Flutter yoki JS'da toza, qo'llab-quvvatlanadigan kod — kichik, tekshiriladigan bosqichlarda, muntazam sinxronizatsiya bilan. |
    | 5 | **TESTING** — Every feature is tested across devices and edge cases. Bugs get fixed before they ever reach your users. | **ТЕСТИРОВАНИЕ** — Каждая функция проверяется на разных устройствах и в граничных случаях. Баги чинятся до того, как их увидят пользователи. | **TESTLASH** — Har bir funksiya turli qurilmalarda va chegaraviy holatlarda tekshiriladi. Xatolar foydalanuvchilarga yetib borishidan oldin tuzatiladi. |
    | 6 | **LAUNCH** — Deployment, monitoring, and a short handover so you're fully equipped to run and grow the product on your own. | **ЗАПУСК** — Деплой, мониторинг и короткая передача проекта — чтобы вы могли самостоятельно поддерживать и развивать продукт дальше. | **ISHGA TUSHIRISH** — Deploy, monitoring va qisqa topshirish — mahsulotni mustaqil qo'llab-quvvatlash va rivojlantirish uchun to'liq tayyor bo'lasiz. |

  - `footer.heading`: RU "ЧЕМ МОГУ ПОМОЧЬ?" / UZ "QANDAY YORDAM BERA OLAMAN?" / EN "HOW CAN I HELP?"
  - `footer.bio`:
    - EN: "I take on web, mobile and automation projects — from a clean landing page to a full Flutter app with AI integration. If you have a problem a technical mind can solve, let's talk."
    - RU: "Берусь за веб, мобильную разработку и автоматизацию — от простого лендинга до полноценного Flutter-приложения с интеграцией ИИ. Если у вас есть задача, которую может решить техническая голова — пишите."
    - UZ: "Veb, mobil va avtomatlashtirish loyihalari bilan shug'ullanaman — oddiy landingdan tortib, AI integratsiyali to'liq Flutter ilovagacha. Agar texnik yechim talab qiladigan vazifangiz bo'lsa — yozing."
  - `footer.menu.title` / `footer.socials.title`: simple column headers ("Menu"/"Меню"/"Menyu",
    "Socials"/"Соцсети"/"Ijtimoiy tarmoqlar").
- `nav.projects` is reused as the "WORK" nav link / footer menu link label (points to `#work` instead
  of a separate page) since its translated meaning ("Проекты"/"Loyihalar"/"Projects") already fits.
- Default language stays `uz`; localStorage key stays `portfolio-lang` so returning visitors keep
  their preference.

## Theme system (dark default + light toggle)

- `ThemeContext` toggles a `dark`/`light` class on `<html>`, defaulting to `dark`, persisted under
  the existing `portfolio-theme` key.
- Tailwind configured with `darkMode: 'class'`.
- Dark palette matches the prompt exactly: bg `#0d1116`, surface `#14181f`, accent `#00df8f` →
  `#00b373` gradient, text white/`#9ca3af`, borders `rgba(255,255,255,0.1)`.
- Light palette: same accent green for brand consistency, background `#f7f8fa`, surface `#ffffff`,
  primary text near-black (`#0d1116`), secondary text `#4b5563` (gray-600), borders
  `rgba(0,0,0,0.08)`. Every component styled with Tailwind's `dark:` variant pattern (light styles
  as the base, `dark:` overrides) so both themes stay in one place per component.
- Navbar keeps a theme-toggle button (sun/moon icon) alongside the language switcher — not in the
  original prompt, but required to preserve existing site behavior.

## Section-by-section content mapping

### Navbar
- Logo: "AkiDev" + neon-green period, scrolls to top on click.
- Links: ABOUT / WORK / CONTACT → smooth-scroll to `#about` / `#work` / `#contact`.
- Language switcher: RU/UZ/EN buttons (ported from current nav).
- Theme toggle button.
- Circular accent action button on the far right → smooth-scrolls to `#contact` (a "let's talk" shortcut, since the prompt didn't specify a target).
- Mobile: hamburger menu toggle (existing behavior preserved), collapsing the same links.

### Hero
- Background: `#0d1116`/light-equivalent with faint 40px grid overlay; giant low-opacity watermark
  word behind the content — reuses `hero.heading2` ("SOLUTIONS"/РЕШЕНИЯ/YECHIMLAR) at `text-[20vw]`,
  `opacity-[0.02]`.
- Subheading: dot indicator + `hero.subtitle`.
- Heading: `hero.heading1` solid, `hero.heading2` with `WebkitTextStroke` outline + solid green period.
- Body: `hero.text` (existing, unchanged).
- CTAs: `hero.btn.projects` (scrolls to `#work`) and `hero.btn.contact` (scrolls to `#contact`) —
  same labels as today, repurposed from page links to anchor scrolls.
- ID card: `images/photo-hero.jpg` portrait, draggable with `dragElastic={0.2}` and the specified
  `dragTransition`, floating idle animation, bottom gradient reveals "AkiDev." + `hero.subtitle` as
  the role line, lanyard strip graphic above the card.

### About
- Heading: `about.heading`.
- Two paragraphs: `about.intro` + `about.collab2.text` (both already exist, unchanged).
- Stats row (2 columns, thin divider): `stat.projects` (5+) and `stat.experience` (2+) — reusing
  existing keys/values, dropping the old third "languages" stat to match the prompt's 2-column
  layout (still shown by the language switcher itself).
- Toolkit card: `about.toolkit.title` heading, glassmorphism chip list: Python, Dart/Flutter, Figma,
  OpenAI API, Telegram Bots, Automation & Scripting, Web Dev (HTML/CSS/JS) — plain tech names, no
  new translation needed since they're proper nouns / already-localized skill strings. Staggered
  fade-in + neon hover glow per the prompt.

### Recent Works
- Header: section titled "RECENT WORKS" (new key `work.heading`, translated: RU "ПОСЛЕДНИЕ РАБОТЫ",
  UZ "SO'NGGI ISHLAR", EN "RECENT WORKS") + a "View All Projects" button (new key `work.viewAll`:
  RU "Все проекты на GitHub", UZ "GitHub'dagi barcha loyihalar", EN "View All on GitHub"), linking
  to the GitHub profile `https://github.com/AkiPositiv` since there's no separate projects page
  anymore.
- 3D stacked deck (5 cards) sourced from `src/data/projects.js`, reusing the existing project
  copy/tags 1:1:
  1. Readify — `images/project-readify.jpg` — `p1.title`/`p1.desc`, tags Dart/Flutter, Mobile App
  2. AI Text Corrector — `images/project-corrector.jpg` — `p2.title`/`p2.desc`, tags Dart/Flutter, OpenAI API
  3. Анализатор Диктанта — `images/project-dictation.jpg` — `p3.title`/`p3.desc`, tags OpenAI API, Dart/Flutter
  4. Сайт Колледжа — `images/collegewebsite.jpg` — `p4.title`/`p4.desc`, tags HTML/CSS, JavaScript, Web
  5. "Coming soon" — no photo, icon-based placeholder card (Python + Telegram Bot icons, matching
     the old site's treatment) — `p5.title`/`p5.desc`, tags Python, Telegram Bot
- Stack mechanics, easing curve, and description-panel animation exactly as specified in the prompt
  (`AnimatePresence mode="wait"`, dot navigation, click-to-cycle).
- "Explore Project" button per card links to the project's first screenshot image (same behavior as
  the old site's screenshot links) opened in a new tab; the placeholder 5th card has no link (button
  hidden/disabled).

### Services
- Heading: `services.heading1` + outlined `services.heading2`.
- Accordion stages: BRIEFING, ANALYSIS, PROTOTYPING, DEVELOPMENT, TESTING, LAUNCH — final short
  copy per stage in RU/UZ/EN (software-delivery process, not web-design agency framing), numbered,
  Plus/Minus toggle, animated height reveal, staggered `whileInView` fade-in — exactly per the
  prompt's mechanics.

### Footer
- Background watermark: giant "CONTACT"/"КОНТАКТЫ"/"ALOQA" text (`footer.watermark`, new key) at
  `text-[25vw]`, 5% opacity.
- Left: `footer.heading` + `footer.bio`, solid white/black-text pill email CTA
  (`mailto:akbarxoja03@gmail.com`).
- Right: two columns —
  - Menu: About / Work / Contact (anchor links, reusing nav labels).
  - Socials: GitHub (`https://github.com/AkiPositiv`), Telegram (`https://t.me/aki_dev0320`),
    LinkedIn (existing profile URL) — reusing `contact.tg` etc. where applicable, icons via
    `lucide-react`.
- Bottom row: `footer` key (existing copyright string, already localized, "© 2024-2026 AkiDev...").

## Responsive behavior

Follows the prompt's guidance directly: mobile-first Tailwind classes, typography scales
(`text-3xl sm:text-4xl md:text-5xl lg:text-6xl` etc.), grids collapse to single column below `lg`,
stack container height responsive (`h-[340px] sm:h-[450px] md:h-[480px]`).

## Testing / verification

No automated test suite is being introduced (matches the prompt's scope — a portfolio site, not an
app with business logic). Verification is manual:
- `npm run dev` and walk every section.
- Toggle both themes (dark/light) and all three languages, confirm no missing-key fallbacks.
- Exercise the Hero ID-card drag physics and the Recent Works 3D stack (click-through + dot nav) at
  mobile and desktop widths.
- Confirm all external links (GitHub, Telegram, LinkedIn, mailto, project screenshot links) resolve
  to the correct real-world targets.

## Out of scope

- No deployment/CI changes (GitHub Pages build pipeline) — explicitly deferred by the user.
- No changes to the standalone project screenshot files not referenced by any page
  (`corrector_input.jpg`, `dictation_input.jpg`, `readify_lesson.jpg.jpg`, etc.).
- No new automated tests.
- No SEO/meta-tag overhaul beyond carrying over the existing `<title>`/favicon.
