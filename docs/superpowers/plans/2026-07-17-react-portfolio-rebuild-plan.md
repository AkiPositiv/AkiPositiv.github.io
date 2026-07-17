# React Portfolio Rebuild Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the static multi-page HTML/CSS/JS portfolio with a single-page React + Vite + Tailwind + Framer Motion site matching the approved design spec, using the real AkiDev brand/content instead of the prompt's fictional "Zedian" placeholder.

**Architecture:** Vite-bundled React app at the repo root. Two context providers (`LanguageProvider`, `ThemeProvider`) wrap six section components (`Navbar`, `Hero`, `About`, `RecentWorks`, `Services`, `Footer`) rendered in order by `App.jsx`. Static data (project list, service stages) lives in `src/data/`; all copy is looked up through `useLanguage().t(key)` against a ported/extended RU/UZ/EN dictionary.

**Tech Stack:** React 18, Vite 5, Tailwind CSS 3 (`darkMode: 'class'`), Framer Motion 11, lucide-react.

**Spec:** `docs/superpowers/specs/2026-07-17-react-portfolio-rebuild-design.md`

## Global Constraints

- `darkMode: 'class'` in Tailwind config — base (unprefixed) utility classes are the light theme, `dark:` variants are the dark theme.
- Theme defaults to **dark**, persisted in `localStorage` under key `portfolio-theme` (values: `'dark'` | `'light'`).
- Language defaults to **`uz`**, persisted in `localStorage` under key `portfolio-lang` (values: `'ru'` | `'uz'` | `'en'`).
- Dark palette (exact): background `#0d1116`, surface `#14181f`, accent `#00df8f` → `#00b373` gradient, primary text white, secondary text `#9ca3af`, borders `rgba(255,255,255,0.1)`.
- Images referenced from `public/images/...` (served at `/images/...`); no image-processing/optimization step.
- No automated test suite — this is a visual/marketing site with no business logic (per spec's own Testing section). Verification per task is: `npm run build` succeeds (catches syntax/import errors) plus, for the final task, a manual visual pass via the `run` skill.
- Old static files (`about.html`, `contact.html`, `projects.html`, `style.css`, `animations.js`, `i18n.js`, `theme.js`, `desktop.ini`) are deleted. `index.html` is rewritten in place as the Vite entry (not deleted, since Vite also needs a root `index.html`).
- Root-level screenshot files not referenced by any page (`corrector_input.jpg`, `dictation_input.jpg`, `dictation_lang_select.jpg`, `corrector_lang_select.jpg`, `readify_lesson.jpg.jpg`, `readify_main_menu.jpg.jpg`) are left untouched.

---

### Task 1: Scaffold Vite project, remove old static site

**Files:**
- Create: `package.json`, `vite.config.js`, `postcss.config.js`, `tailwind.config.js`, `.gitignore` (modify), `index.html` (rewrite), `src/main.jsx`, `public/` (new dir, receives moved assets)
- Delete: `about.html`, `contact.html`, `projects.html`, `style.css`, `animations.js`, `i18n.js`, `theme.js`, `desktop.ini`
- Move: `images/*` → `public/images/*`, `favicon.svg` → `public/favicon.svg`

**Interfaces:**
- Produces: a working Vite dev/build pipeline that later tasks assume exists (`npm run dev`, `npm run build`).

- [ ] **Step 1: Remove the old static files and move assets**

```bash
git rm about.html contact.html projects.html style.css animations.js i18n.js theme.js desktop.ini
mkdir -p public
git mv images public/images
git mv favicon.svg public/favicon.svg
```

- [ ] **Step 2: Write `package.json`**

```json
{
  "name": "akidev-portfolio",
  "private": true,
  "version": "0.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "framer-motion": "^11.11.17",
    "lucide-react": "^0.469.0",
    "react": "^18.3.1",
    "react-dom": "^18.3.1"
  },
  "devDependencies": {
    "@vitejs/plugin-react": "^4.3.4",
    "autoprefixer": "^10.4.20",
    "postcss": "^8.4.49",
    "tailwindcss": "^3.4.17",
    "vite": "^5.4.11"
  }
}
```

- [ ] **Step 3: Write `vite.config.js`**

```js
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
});
```

- [ ] **Step 4: Write `postcss.config.js`**

```js
export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};
```

- [ ] **Step 5: Write `tailwind.config.js`**

```js
/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        bgdark: '#0d1116',
        surface: '#14181f',
        accent: '#00df8f',
        accent2: '#00b373',
      },
      fontFamily: {
        display: ['Outfit', 'sans-serif'],
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
```

- [ ] **Step 6: Rewrite `index.html` as the Vite entry**

```html
<!doctype html>
<html lang="uz">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>AkiDev — Software Engineer & Flutter Developer</title>
    <script>
      try {
        var savedTheme = localStorage.getItem('portfolio-theme');
        if (savedTheme !== 'light') document.documentElement.classList.add('dark');
      } catch (e) {
        document.documentElement.classList.add('dark');
      }
    </script>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
```

- [ ] **Step 7: Write `src/main.jsx` (temporary placeholder `App`, replaced in Task 12)**

```jsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';

function App() {
  return <div className="p-8 text-white bg-[#0d1116] min-h-screen">Scaffold OK</div>;
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
```

- [ ] **Step 8: Write a minimal `src/index.css` (extended in Task 2)**

```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

- [ ] **Step 9: Update `.gitignore`**

Add `node_modules` and `dist` to the existing `.gitignore` (keep the current entries: `.vercel`, `.claude`, `.superpowers`, `desktop.ini`).

- [ ] **Step 10: Install dependencies and verify the build**

```bash
npm install
npm run build
```

Expected: exits 0, prints a `dist/` output summary with no errors.

- [ ] **Step 11: Commit**

```bash
git add -A
git commit -m "chore: scaffold Vite React project, remove old static site"
```

---

### Task 2: Global styles (Tailwind + fonts + grid overlay)

**Files:**
- Modify: `src/index.css`

**Interfaces:**
- Produces: `.bg-grid-overlay` utility class and `--grid-line` CSS variable consumed by `Hero.jsx` (Task 7). `font-display` Tailwind class (from Task 1's `tailwind.config.js`) consumed by every heading across components.

- [ ] **Step 1: Write the full `src/index.css`**

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

@import url('https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700;800;900&family=Inter:wght@300;400;500;600;700&display=swap');

:root {
  --grid-line: rgba(0, 0, 0, 0.03);
}

.dark {
  --grid-line: rgba(255, 255, 255, 0.03);
}

html {
  scroll-behavior: smooth;
}

body {
  font-family: 'Inter', sans-serif;
}

.bg-grid-overlay {
  background-image: linear-gradient(to right, var(--grid-line) 1px, transparent 1px),
    linear-gradient(to bottom, var(--grid-line) 1px, transparent 1px);
  background-size: 40px 40px;
}
```

- [ ] **Step 2: Verify the build still passes**

```bash
npm run build
```

Expected: exits 0.

- [ ] **Step 3: Commit**

```bash
git add src/index.css
git commit -m "style: add global fonts, smooth scroll, and grid overlay utility"
```

---

### Task 3: Language system (i18n)

**Files:**
- Create: `src/i18n/translations.js`, `src/i18n/LanguageContext.jsx`

**Interfaces:**
- Produces: `LanguageProvider` component and `useLanguage()` hook returning `{ lang, setLang, t }`, where `t(key: string) => string`. Consumed by every component from Task 6 onward.

- [ ] **Step 1: Write `src/i18n/translations.js`**

```js
export const translations = {
  ru: {
    'nav.about': 'Обо мне',
    'nav.projects': 'Проекты',
    'nav.contact': 'Контакты',
    'hero.subtitle': 'Программный Инженер & Flutter-Разработчик',
    'hero.heading1': 'ЦИФРОВЫЕ',
    'hero.heading2': 'РЕШЕНИЯ',
    'hero.text': 'Специализируюсь на Python, Dart/Flutter и интеграции ИИ. Превращаю идеи в эффективные программные решения.',
    'hero.btn.projects': 'Мои проекты',
    'hero.btn.contact': 'Связаться со мной',
    'stat.projects': 'Проектов',
    'stat.experience': 'Года опыта',
    'about.heading': 'ИНЖЕНЕРИЯ СО СМЫСЛОМ.',
    'about.intro': 'Привет! Раз уж вы забрели в моё портфолио — добро пожаловать. Я — дипломированный инженер (выпускник ТАТУ), который просто умеет делать приземлённые, работающие вещи без лишней головной боли.',
    'about.collab2.text': 'Я ценю тихую, здоровую атмосферу и адекватных людей. При этом я абсолютно не зациклен на ярлыке «программист». Если у вас есть задачи вообще вне сферы чистой разработки, но там нужна техническая голова, готовая навести порядок в процессах, обновить сайт или автоматизировать хаос — я легко рассмотрю такие варианты. Главное — чтобы мы договорились в цене, а мои навыки приносили реальную пользу вашему делу.',
    'about.toolkit.title': 'МОЙ ИНСТРУМЕНТАРИЙ',
    'skill.ai': 'Интеграция ИИ (OpenAI API)',
    'skill.tgbot': 'Разработка Telegram-ботов',
    'skill.auto': 'Автоматизация и скриптинг',
    'skill.web': 'Веб-разработка (HTML/CSS/JS)',
    'work.heading': 'ПОСЛЕДНИЕ РАБОТЫ',
    'work.viewAll': 'Все проекты на GitHub',
    'work.explore': 'Смотреть проект',
    'p1.title': 'Readify: Интерактивный Учебник Чтения',
    'p1.desc': 'Проект разработан для помощи детям в обучении чтению. Приложение предлагает структурированный подход через три уровня сложности и раздел для изучения алфавита.',
    'p2.title': 'AI Text Corrector: Корректор Текста на Базе ИИ',
    'p2.desc': 'Инновационное приложение для автоматической коррекции грамматических и орфографических ошибок на английском, русском и узбекском языках.',
    'p3.title': 'Анализатор Диктанта: Интеллектуальная Проверка',
    'p3.desc': 'Многофункциональный инструмент для анализа и проверки текстов диктантов с поддержкой загрузки из документов, изображений и ручного ввода.',
    'p4.title': 'Сайт Колледжа',
    'p4.desc': 'Информационный веб-сайт для учебного заведения. Расписание занятий, новости, страницы факультетов и контактная информация для студентов и преподавателей.',
    'p5.title': 'Проект — скоро',
    'p5.desc': 'Описание проекта будет добавлено. Стек технологий, основные функции и задачи, которые решает проект.',
    'services.heading1': 'ЭТАПЫ ПРОЕКТНОЙ',
    'services.heading2': 'РАЗРАБОТКИ',
    'services.stage1.title': 'БРИФИНГ',
    'services.stage1.desc': 'Начинаем с разговора: цели, пользователи, ограничения и то, как выглядит успех. Из размытой идеи рождается чёткое ТЗ, под которым мы оба готовы подписаться.',
    'services.stage2.title': 'АНАЛИТИКА',
    'services.stage2.desc': 'Разбираю требования, продумываю стек технологий и заранее подсвечиваю риски — чтобы в разработке не было сюрпризов.',
    'services.stage3.title': 'ПРОТОТИПИРОВАНИЕ',
    'services.stage3.desc': 'Быстрые вайрфреймы и интерактивные прототипы позволяют проверить сценарий до того, как написана первая строка боевого кода.',
    'services.stage4.title': 'РАЗРАБОТКА',
    'services.stage4.desc': 'Чистый, поддерживаемый код на Python, Dart/Flutter или JS — небольшими проверяемыми итерациями с регулярными синками.',
    'services.stage5.title': 'ТЕСТИРОВАНИЕ',
    'services.stage5.desc': 'Каждая функция проверяется на разных устройствах и в граничных случаях. Баги чинятся до того, как их увидят пользователи.',
    'services.stage6.title': 'ЗАПУСК',
    'services.stage6.desc': 'Деплой, мониторинг и короткая передача проекта — чтобы вы могли самостоятельно поддерживать и развивать продукт дальше.',
    'footer.heading': 'ЧЕМ МОГУ ПОМОЧЬ?',
    'footer.bio': 'Берусь за веб, мобильную разработку и автоматизацию — от простого лендинга до полноценного Flutter-приложения с интеграцией ИИ. Если у вас есть задача, которую может решить техническая голова — пишите.',
    'footer.menu.title': 'Меню',
    'footer.socials.title': 'Соцсети',
    'footer.watermark': 'КОНТАКТЫ',
    'footer': '© 2024-2026 AkiDev. Все права защищены.',
  },
  uz: {
    'nav.about': 'Men haqimda',
    'nav.projects': 'Loyihalar',
    'nav.contact': 'Aloqa',
    'hero.subtitle': 'Dasturiy Muhandis & Flutter Dasturchisi',
    'hero.heading1': 'RAQAMLI',
    'hero.heading2': 'YECHIMLAR',
    'hero.text': "Python, Dart/Flutter va sun'iy intellektni integratsiyalashga ixtisoslashganman. G'oyalarni samarali dasturiy yechimlarga aylantirarman.",
    'hero.btn.projects': 'Loyihalarim',
    'hero.btn.contact': "Bog'lanish",
    'stat.projects': 'Loyiha',
    'stat.experience': 'Yil tajriba',
    'about.heading': 'MAQSADLI MUHANDISLIK.',
    'about.intro': "Salom! Modomiki portfoliomga yo‘liqqan ekansiz, keling, hammasini ochiqchasiga gaplashamiz: men dunyodagi hamma texnologiyani bilaman deb maqtanadigan yoki uyqusida ham kod yozadigan yigitlardan emasman. TATU diplomiga ega dasturiy muhandisman, lekin eng muhimi — ortiqcha boshog‘riqsiz, hayotiy va aniq ishlaydigan narsalarni yarata olaman.",
    'about.collab2.text': "Men uchun tinch, sog'lom muhit va samimiy odamlar bilan ishlash birinchi o'rinda. Shuningdek, «faqat dasturchi bo'lib ishlayman» deb o'zimni cheklab olmaganman. Agar sizda sof IT sohasidan tashqarida bo'lgan, lekin jarayonlarni tartibga solish, saytni yangilash yoki tartibsizlikni avtomatlashtirish uchun texnik fikrlaydigan odam kerak bo'lgan vazifalar bo'lsa — men buni jon deb ko'rib chiqaman.",
    'about.toolkit.title': 'MENING ASBOBLARIM',
    'skill.ai': 'AI integratsiyasi (OpenAI API)',
    'skill.tgbot': 'Telegram-bot ishlab chiqish',
    'skill.auto': 'Avtomatlashtirish va skriptlash',
    'skill.web': 'Veb-dasturlash (HTML/CSS/JS)',
    'work.heading': "SO'NGGI ISHLAR",
    'work.viewAll': "GitHub'dagi barcha loyihalar",
    'work.explore': "Loyihani ko'rish",
    'p1.title': "Readify: Interaktiv O'qish Darsligi",
    'p1.desc': "Bolalarga o'qishni o'rganishda yordam berish uchun ishlab chiqilgan. Ilova uch darajali murakkablik va alifbo bo'limi orqali tizimli yondashuvni taklif etadi.",
    'p2.title': "AI Text Corrector: AI asosidagi Matn Korrektori",
    'p2.desc': "Ingliz, rus va o'zbek tillarida grammatik va imlo xatolarini avtomatik tuzatish uchun innovatsion ilova.",
    'p3.title': 'Diktant Analizatori: Intellektual Tekshiruv',
    'p3.desc': "Hujjatlar, rasmlar va qo'lda kiritishni qo'llab-quvvatlovchi diktant matnlarini tahlil qilish va tekshirishning ko'p funksiyali vositasi.",
    'p4.title': "Kollej Sayti",
    'p4.desc': "O'quv muassasasi uchun axborot veb-sayti. Dars jadvali, yangiliklar, fakultet sahifalari va talabalar hamda o'qituvchilar uchun aloqa ma'lumotlari.",
    'p5.title': "Loyiha — tez kunda",
    'p5.desc': "Loyiha tavsifi qo'shiladi. Texnologiyalar to'plami, asosiy funksiyalar va loyiha hal qiladigan vazifalar.",
    'services.heading1': 'LOYIHA ISHLAB CHIQISH',
    'services.heading2': 'BOSQICHLARI',
    'services.stage1.title': 'BRIFING',
    'services.stage1.desc': "Suhbatdan boshlaymiz: maqsadlar, foydalanuvchilar, cheklovlar va muvaffaqiyat qanday ko'rinishi. Noaniq g'oya shu tariqa ikkalamiz ham rozi bo'ladigan aniq brifga aylanadi.",
    'services.stage2.title': 'TAHLIL',
    'services.stage2.desc': "Talablarni tahlil qilaman, texnologiyalar to'plamini rejalashtiraman va xavflarni oldindan aniqlayman — ishlab chiqishda kutilmagan holat bo'lmasligi uchun.",
    'services.stage3.title': 'PROTOTIPLASH',
    'services.stage3.desc': "Tezkor wireframe va interaktiv prototiplar production kodning birinchi qatori yozilishidan oldin stsenariyni tekshirish imkonini beradi.",
    'services.stage4.title': 'ISHLAB CHIQISH',
    'services.stage4.desc': "Python, Dart/Flutter yoki JS'da toza, qo'llab-quvvatlanadigan kod — kichik, tekshiriladigan bosqichlarda, muntazam sinxronizatsiya bilan.",
    'services.stage5.title': 'TESTLASH',
    'services.stage5.desc': "Har bir funksiya turli qurilmalarda va chegaraviy holatlarda tekshiriladi. Xatolar foydalanuvchilarga yetib borishidan oldin tuzatiladi.",
    'services.stage6.title': 'ISHGA TUSHIRISH',
    'services.stage6.desc': "Deploy, monitoring va qisqa topshirish — mahsulotni mustaqil qo'llab-quvvatlash va rivojlantirish uchun to'liq tayyor bo'lasiz.",
    'footer.heading': 'QANDAY YORDAM BERA OLAMAN?',
    'footer.bio': "Veb, mobil va avtomatlashtirish loyihalari bilan shug'ullanaman — oddiy landingdan tortib, AI integratsiyali to'liq Flutter ilovagacha. Agar texnik yechim talab qiladigan vazifangiz bo'lsa — yozing.",
    'footer.menu.title': 'Menyu',
    'footer.socials.title': 'Ijtimoiy tarmoqlar',
    'footer.watermark': 'ALOQA',
    'footer': '© 2024-2026 AkiDev. Barcha huquqlar himoyalangan.',
  },
  en: {
    'nav.about': 'About',
    'nav.projects': 'Projects',
    'nav.contact': 'Contact',
    'hero.subtitle': 'Software Engineer & Flutter Developer',
    'hero.heading1': 'DIGITAL',
    'hero.heading2': 'SOLUTIONS',
    'hero.text': 'Specializing in Python, Dart/Flutter and AI integration. Turning ideas into effective software solutions.',
    'hero.btn.projects': 'My Projects',
    'hero.btn.contact': 'Get in Touch',
    'stat.projects': 'Projects',
    'stat.experience': 'Years Exp.',
    'about.heading': 'ENGINEERING WITH PURPOSE.',
    'about.intro': "Hey! Since you've found your way to my portfolio — welcome. I'm a certified engineer (TUIT grad) who just knows how to build grounded, working things without unnecessary headaches.",
    'about.collab2.text': "I deeply value a quiet, healthy work environment and straightforward people. That being said, I'm not stubborn about the \"programmer\" title. If you have tasks completely outside of pure development, but you need a tech-minded person who can untangle chaotic processes, revamp a website, or automate workflow—I'm completely open to it.",
    'about.toolkit.title': 'MY TOOLKIT',
    'skill.ai': 'AI Integration (OpenAI API)',
    'skill.tgbot': 'Telegram Bot Development',
    'skill.auto': 'Automation & Scripting',
    'skill.web': 'Web Development (HTML/CSS/JS)',
    'work.heading': 'RECENT WORKS',
    'work.viewAll': 'View All on GitHub',
    'work.explore': 'Explore Project',
    'p1.title': 'Readify: Interactive Reading Textbook',
    'p1.desc': 'Designed to help children learn to read. The app offers a structured approach through three difficulty levels and an alphabet learning section.',
    'p2.title': 'AI Text Corrector: AI-Powered Text Corrector',
    'p2.desc': 'An innovative app for automatically correcting grammatical and spelling errors in English, Russian and Uzbek.',
    'p3.title': 'Dictation Analyzer: Intelligent Checking',
    'p3.desc': 'A multifunctional tool for analyzing and checking dictation texts with support for document upload, image input and manual entry.',
    'p4.title': 'College Website',
    'p4.desc': 'An informational website for an educational institution. Class schedules, news, faculty pages and contact information for students and teachers.',
    'p5.title': 'Project — coming soon',
    'p5.desc': 'Project description will be added. Tech stack, key features and the problems the project solves.',
    'services.heading1': 'STAGES OF PROJECT',
    'services.heading2': 'DEVELOPMENT',
    'services.stage1.title': 'BRIEFING',
    'services.stage1.desc': "We start with a conversation: your goals, users, constraints, and what success looks like. This turns a vague idea into a clear brief we can both commit to.",
    'services.stage2.title': 'ANALYSIS',
    'services.stage2.desc': "I break down the requirements, map the tech stack, and flag risks early — so there are no surprises once development starts.",
    'services.stage3.title': 'PROTOTYPING',
    'services.stage3.desc': "Quick wireframes and interactive prototypes let us validate the flow before a single line of production code is written.",
    'services.stage4.title': 'DEVELOPMENT',
    'services.stage4.desc': "Clean, maintainable code in Python, Dart/Flutter or JS — built in small, testable increments with regular check-ins.",
    'services.stage5.title': 'TESTING',
    'services.stage5.desc': "Every feature is tested across devices and edge cases. Bugs get fixed before they ever reach your users.",
    'services.stage6.title': 'LAUNCH',
    'services.stage6.desc': "Deployment, monitoring, and a short handover so you're fully equipped to run and grow the product on your own.",
    'footer.heading': 'HOW CAN I HELP?',
    'footer.bio': "I take on web, mobile and automation projects — from a clean landing page to a full Flutter app with AI integration. If you have a problem a technical mind can solve, let's talk.",
    'footer.menu.title': 'Menu',
    'footer.socials.title': 'Socials',
    'footer.watermark': 'CONTACT',
    'footer': '© 2024-2026 AkiDev. All rights reserved.',
  },
};

export const DEFAULT_LANG = 'uz';
```

- [ ] **Step 2: Write `src/i18n/LanguageContext.jsx`**

```jsx
import { createContext, useContext, useEffect, useState } from 'react';
import { translations, DEFAULT_LANG } from './translations.js';

const STORAGE_KEY = 'portfolio-lang';

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return translations[saved] ? saved : DEFAULT_LANG;
    } catch {
      return DEFAULT_LANG;
    }
  });

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      /* localStorage unavailable, ignore */
    }
  }, [lang]);

  const t = (key) => translations[lang]?.[key] ?? translations[DEFAULT_LANG][key] ?? key;

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>{children}</LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider');
  return ctx;
}
```

- [ ] **Step 3: Verify the build**

```bash
npm run build
```

Expected: exits 0 (these modules aren't wired into `main.jsx` yet, but must be syntactically valid).

- [ ] **Step 4: Commit**

```bash
git add src/i18n
git commit -m "feat: add RU/UZ/EN language context and translations"
```

---

### Task 4: Theme system

**Files:**
- Create: `src/theme/ThemeContext.jsx`

**Interfaces:**
- Produces: `ThemeProvider` component and `useTheme()` hook returning `{ theme, toggleTheme }` where `theme` is `'dark' | 'light'`. Consumed by `Navbar.jsx` (Task 6).

- [ ] **Step 1: Write `src/theme/ThemeContext.jsx`**

```jsx
import { createContext, useContext, useEffect, useState } from 'react';

const STORAGE_KEY = 'portfolio-theme';

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem(STORAGE_KEY) === 'light' ? 'light' : 'dark';
    } catch {
      return 'dark';
    }
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      /* localStorage unavailable, ignore */
    }
  }, [theme]);

  const toggleTheme = () => setTheme((current) => (current === 'dark' ? 'light' : 'dark'));

  return <ThemeContext.Provider value={{ theme, toggleTheme }}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider');
  return ctx;
}
```

- [ ] **Step 2: Verify the build**

```bash
npm run build
```

Expected: exits 0.

- [ ] **Step 3: Commit**

```bash
git add src/theme
git commit -m "feat: add dark/light theme context"
```

---

### Task 5: Static data files

**Files:**
- Create: `src/data/projects.js`, `src/data/services.js`

**Interfaces:**
- Produces: `projects` array (`{ id, image, link, titleKey, descKey, tags }[]`) consumed by `RecentWorks.jsx` (Task 9). `serviceStages` array (`{ titleKey, descKey }[]`) consumed by `Services.jsx` (Task 10).

- [ ] **Step 1: Write `src/data/projects.js`**

```js
export const projects = [
  {
    id: 'readify',
    image: '/images/project-readify.jpg',
    link: '/images/project-readify-2.jpg',
    titleKey: 'p1.title',
    descKey: 'p1.desc',
    tags: ['Dart/Flutter', 'Mobile App'],
  },
  {
    id: 'corrector',
    image: '/images/project-corrector.jpg',
    link: '/images/project-corrector-2.jpg',
    titleKey: 'p2.title',
    descKey: 'p2.desc',
    tags: ['Dart/Flutter', 'OpenAI API'],
  },
  {
    id: 'dictation',
    image: '/images/project-dictation.jpg',
    link: '/images/project-dictation-2.jpg',
    titleKey: 'p3.title',
    descKey: 'p3.desc',
    tags: ['OpenAI API', 'Dart/Flutter'],
  },
  {
    id: 'college',
    image: '/images/collegewebsite.jpg',
    link: '/images/collegewebsite-2.jpg',
    titleKey: 'p4.title',
    descKey: 'p4.desc',
    tags: ['HTML/CSS', 'JavaScript', 'Web'],
  },
  {
    id: 'soon',
    image: null,
    link: null,
    titleKey: 'p5.title',
    descKey: 'p5.desc',
    tags: ['Python', 'Telegram Bot'],
  },
];
```

- [ ] **Step 2: Write `src/data/services.js`**

```js
export const serviceStages = [
  { titleKey: 'services.stage1.title', descKey: 'services.stage1.desc' },
  { titleKey: 'services.stage2.title', descKey: 'services.stage2.desc' },
  { titleKey: 'services.stage3.title', descKey: 'services.stage3.desc' },
  { titleKey: 'services.stage4.title', descKey: 'services.stage4.desc' },
  { titleKey: 'services.stage5.title', descKey: 'services.stage5.desc' },
  { titleKey: 'services.stage6.title', descKey: 'services.stage6.desc' },
];
```

- [ ] **Step 3: Verify the build**

```bash
npm run build
```

Expected: exits 0.

- [ ] **Step 4: Commit**

```bash
git add src/data
git commit -m "feat: add project and service-stage data"
```

---

### Task 6: Navbar component

**Files:**
- Create: `src/components/Navbar.jsx`

**Interfaces:**
- Consumes: `useLanguage()` from `src/i18n/LanguageContext.jsx` (Task 3), `useTheme()` from `src/theme/ThemeContext.jsx` (Task 4).
- Produces: default-exported `Navbar` component, rendered by `App.jsx` (Task 12). Fixed `h-24` header, so later sections must account for `pt-24` top offset.

- [ ] **Step 1: Write `src/components/Navbar.jsx`**

```jsx
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Sun, Moon, Menu, X, ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext.jsx';
import { useTheme } from '../theme/ThemeContext.jsx';

const LANGS = ['ru', 'uz', 'en'];

function scrollToId(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
}

export default function Navbar() {
  const { lang, setLang, t } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const [open, setOpen] = useState(false);

  const links = [
    { id: 'about', label: t('nav.about') },
    { id: 'work', label: t('nav.projects') },
    { id: 'contact', label: t('nav.contact') },
  ];

  const handleNav = (id) => {
    setOpen(false);
    scrollToId(id);
  };

  return (
    <nav className="fixed top-0 left-0 w-full h-24 z-50 bg-white/80 dark:bg-[#0f1115]/80 backdrop-blur-md border-b border-black/5 dark:border-white/10">
      <div className="max-w-7xl mx-auto h-full px-6 flex items-center justify-between">
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="font-display text-2xl font-bold tracking-tight"
        >
          AkiDev<span className="text-[#00df8f]">.</span>
        </button>

        <ul className="hidden md:flex items-center gap-10">
          {links.map((link) => (
            <li key={link.id}>
              <button
                onClick={() => handleNav(link.id)}
                className="text-sm font-semibold uppercase tracking-widest text-gray-600 dark:text-gray-300 hover:text-[#00df8f] transition-colors"
              >
                {link.label}
              </button>
            </li>
          ))}
        </ul>

        <div className="hidden md:flex items-center gap-4">
          <div className="flex items-center gap-1 rounded-full border border-black/10 dark:border-white/10 p-1">
            {LANGS.map((l) => (
              <button
                key={l}
                onClick={() => setLang(l)}
                className={`px-2.5 py-1 text-xs font-semibold uppercase rounded-full transition-colors ${
                  lang === l
                    ? 'bg-[#00df8f] text-black'
                    : 'text-gray-500 dark:text-gray-400 hover:text-[#00df8f]'
                }`}
              >
                {l}
              </button>
            ))}
          </div>

          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="w-10 h-10 flex items-center justify-center rounded-full border border-black/10 dark:border-white/10 hover:border-[#00df8f] transition-colors"
          >
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
          </button>

          <motion.button
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => scrollToId('contact')}
            aria-label="Contact"
            className="w-11 h-11 flex items-center justify-center rounded-full bg-gradient-to-br from-[#00df8f] to-[#00b373] text-black"
          >
            <ArrowUpRight size={18} />
          </motion.button>
        </div>

        <button className="md:hidden" onClick={() => setOpen((v) => !v)} aria-label="Toggle menu">
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-white dark:bg-[#0f1115] border-t border-black/5 dark:border-white/10 px-6 py-6 flex flex-col gap-5">
          {links.map((link) => (
            <button
              key={link.id}
              onClick={() => handleNav(link.id)}
              className="text-left text-sm font-semibold uppercase tracking-widest text-gray-600 dark:text-gray-300"
            >
              {link.label}
            </button>
          ))}
          <div className="flex items-center gap-2 pt-2">
            {LANGS.map((l) => (
              <button
                key={l}
                onClick={() => setLang(l)}
                className={`px-3 py-1 text-xs font-semibold uppercase rounded-full border ${
                  lang === l
                    ? 'bg-[#00df8f] text-black border-[#00df8f]'
                    : 'border-black/10 dark:border-white/10'
                }`}
              >
                {l}
              </button>
            ))}
            <button
              onClick={toggleTheme}
              className="ml-auto w-9 h-9 flex items-center justify-center rounded-full border border-black/10 dark:border-white/10"
            >
              {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
```

- [ ] **Step 2: Verify the build**

```bash
npm run build
```

Expected: exits 0.

- [ ] **Step 3: Commit**

```bash
git add src/components/Navbar.jsx
git commit -m "feat: add Navbar with anchor nav, language switcher, theme toggle"
```

---

### Task 7: Hero component

**Files:**
- Create: `src/components/Hero.jsx`

**Interfaces:**
- Consumes: `useLanguage()` (Task 3), `.bg-grid-overlay` CSS class (Task 2), `/images/photo-hero.jpg` (moved in Task 1).
- Produces: default-exported `Hero` component, rendered by `App.jsx` (Task 12) directly after `Navbar`.

- [ ] **Step 1: Write `src/components/Hero.jsx`**

```jsx
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext.jsx';

function scrollToId(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
}

export default function Hero() {
  const { t } = useLanguage();

  return (
    <header className="relative min-h-screen overflow-hidden bg-white dark:bg-[#0d1116] pt-24">
      <div className="absolute inset-0 bg-grid-overlay" />

      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none">
        <span className="font-display font-black text-[20vw] leading-none text-[#0d1116] dark:text-white opacity-[0.03]">
          {t('hero.heading2')}
        </span>
      </div>

      <div className="relative max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center min-h-[calc(100vh-6rem)]">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-2 mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-[#00df8f]" />
            <span className="text-sm font-semibold uppercase tracking-widest text-gray-500 dark:text-gray-400">
              {t('hero.subtitle')}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display font-bold tracking-tighter leading-[0.9] text-5xl sm:text-6xl md:text-7xl lg:text-8xl mb-8"
          >
            <span className="block text-[#0d1116] dark:text-white">{t('hero.heading1')}</span>
            <span className="block text-transparent" style={{ WebkitTextStroke: '2px #00df8f' }}>
              {t('hero.heading2')}
              <span className="text-[#00df8f]" style={{ WebkitTextStroke: '0' }}>
                .
              </span>
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-gray-600 dark:text-gray-400 leading-relaxed max-w-md mb-10"
          >
            {t('hero.text')}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-wrap items-center gap-4"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => scrollToId('work')}
              className="flex items-center gap-2 px-7 py-4 rounded-full bg-gradient-to-r from-[#00df8f] to-[#00b373] text-black font-semibold"
            >
              {t('hero.btn.projects')}
              <ArrowUpRight size={18} />
            </motion.button>

            <button
              onClick={() => scrollToId('contact')}
              className="flex items-center gap-2 px-7 py-4 rounded-full bg-black/5 dark:bg-[#14181f] border border-black/10 dark:border-white/10 font-semibold"
            >
              <span className="w-2 h-2 rounded-full bg-[#00df8f]" />
              {t('hero.btn.contact')}
            </button>
          </motion.div>
        </div>

        <div className="relative hidden lg:flex items-center justify-center">
          <div className="absolute -top-24 w-1 h-32 bg-gradient-to-b from-transparent to-black/20 dark:to-white/20" />

          <motion.div
            drag
            dragElastic={0.2}
            dragConstraints={{ top: -40, bottom: 40, left: -40, right: 40 }}
            dragTransition={{ bounceStiffness: 600, bounceDamping: 20 }}
            animate={{ y: [0, -15, 0], rotateZ: [-1, 1, -1] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            className="relative w-72 rounded-[2rem] bg-[#14181f] border border-white/10 p-3 shadow-2xl cursor-grab active:cursor-grabbing"
          >
            <div className="relative rounded-[1.5rem] overflow-hidden aspect-[3/4]">
              <img
                src="/images/photo-hero.jpg"
                alt="AkiDev"
                className="w-full h-full object-cover"
                draggable={false}
              />
              <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black via-black/60 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5">
                <p className="text-white font-display font-bold text-xl">AkiDev.</p>
                <p className="text-gray-300 text-xs uppercase tracking-widest">
                  {t('hero.subtitle')}
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </header>
  );
}
```

- [ ] **Step 2: Verify the build**

```bash
npm run build
```

Expected: exits 0.

- [ ] **Step 3: Commit**

```bash
git add src/components/Hero.jsx
git commit -m "feat: add Hero section with draggable ID card"
```

---

### Task 8: About component

**Files:**
- Create: `src/components/About.jsx`

**Interfaces:**
- Consumes: `useLanguage()` (Task 3).
- Produces: default-exported `About` component with `id="about"`, rendered by `App.jsx` (Task 12).

- [ ] **Step 1: Write `src/components/About.jsx`**

```jsx
import { motion } from 'framer-motion';
import { useLanguage } from '../i18n/LanguageContext.jsx';

export default function About() {
  const { t } = useLanguage();

  const toolkit = [
    { label: 'Python' },
    { label: 'Dart/Flutter' },
    { label: 'Figma' },
    { tKey: 'skill.ai' },
    { tKey: 'skill.tgbot' },
    { tKey: 'skill.auto' },
    { tKey: 'skill.web' },
  ];

  return (
    <section id="about" className="py-32">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16">
        <div>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
            className="font-display font-bold tracking-tighter leading-[0.95] text-4xl sm:text-5xl md:text-6xl mb-8"
          >
            {t('about.heading')}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-gray-600 dark:text-gray-400 leading-relaxed mb-6"
          >
            {t('about.intro')}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-gray-600 dark:text-gray-400 leading-relaxed mb-12"
          >
            {t('about.collab2.text')}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex items-center gap-8"
          >
            <div>
              <p className="font-display font-bold text-4xl text-[#00df8f]">5+</p>
              <p className="text-sm uppercase tracking-widest text-gray-500 dark:text-gray-400">
                {t('stat.projects')}
              </p>
            </div>
            <div className="w-px h-12 bg-black/10 dark:bg-white/10" />
            <div>
              <p className="font-display font-bold text-4xl text-[#00df8f]">2+</p>
              <p className="text-sm uppercase tracking-widest text-gray-500 dark:text-gray-400">
                {t('stat.experience')}
              </p>
            </div>
          </motion.div>
        </div>

        <div className="rounded-3xl bg-black/[0.03] dark:bg-white/5 backdrop-blur-md border border-black/5 dark:border-white/10 p-8">
          <h3 className="text-sm font-semibold uppercase tracking-widest text-gray-500 dark:text-gray-400 mb-6">
            {t('about.toolkit.title')}
          </h3>
          <div className="flex flex-wrap gap-3">
            {toolkit.map((skill, i) => (
              <motion.span
                key={skill.label ?? skill.tKey}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                className="px-4 py-2 rounded-full border border-black/10 dark:border-white/10 text-sm font-medium hover:border-[#00df8f] hover:text-[#00df8f] hover:shadow-[0_0_15px_rgba(0,223,143,0.3)] transition-all cursor-default"
              >
                {skill.label ?? t(skill.tKey)}
              </motion.span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Verify the build**

```bash
npm run build
```

Expected: exits 0.

- [ ] **Step 3: Commit**

```bash
git add src/components/About.jsx
git commit -m "feat: add About section with toolkit chips"
```

---

### Task 9: Recent Works component (3D stack)

**Files:**
- Create: `src/components/RecentWorks.jsx`

**Interfaces:**
- Consumes: `useLanguage()` (Task 3), `projects` from `src/data/projects.js` (Task 5).
- Produces: default-exported `RecentWorks` component with `id="work"`, rendered by `App.jsx` (Task 12).

- [ ] **Step 1: Write `src/components/RecentWorks.jsx`**

```jsx
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Github } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext.jsx';
import { projects } from '../data/projects.js';

const EASE = [0.32, 0.72, 0, 1];

export default function RecentWorks() {
  const { t } = useLanguage();
  const [activeIdx, setActiveIdx] = useState(0);
  const total = projects.length;
  const active = projects[activeIdx];

  const handleCardClick = (index) => {
    if (index === activeIdx) {
      setActiveIdx((activeIdx + 1) % total);
    } else {
      setActiveIdx(index);
    }
  };

  return (
    <section id="work" className="py-32">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-wrap items-end justify-between gap-6 mb-16">
          <h2 className="font-display font-bold tracking-tighter text-4xl sm:text-5xl md:text-6xl">
            {t('work.heading')}
          </h2>
          <a
            href="https://github.com/AkiPositiv"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 px-5 py-2.5 rounded-full border border-black/10 dark:border-white/10 text-sm font-semibold uppercase tracking-widest hover:border-[#00df8f] hover:text-[#00df8f] transition-colors"
          >
            <Github size={16} />
            {t('work.viewAll')}
          </a>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7">
            <div className="relative h-[340px] sm:h-[450px] md:h-[480px]" style={{ perspective: '1200px' }}>
              {projects.map((project, index) => {
                const diff = (index - activeIdx + total) % total;
                return (
                  <motion.div
                    key={project.id}
                    onClick={() => handleCardClick(index)}
                    animate={{
                      y: diff * 35,
                      scale: 1 - diff * 0.05,
                      rotateX: diff * 2,
                      opacity: diff > 3 ? 0 : 1,
                    }}
                    transition={{ duration: 0.6, ease: EASE }}
                    style={{ zIndex: total - diff, transformStyle: 'preserve-3d' }}
                    className="absolute inset-0 rounded-3xl overflow-hidden border border-black/10 dark:border-white/10 bg-[#14181f] cursor-pointer shadow-2xl"
                  >
                    {project.image ? (
                      <img
                        src={project.image}
                        alt={t(project.titleKey)}
                        className="w-full h-full object-cover"
                        draggable={false}
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-[#14181f] text-gray-400">
                        <span className="text-sm uppercase tracking-widest px-8 text-center">
                          {t(project.titleKey)}
                        </span>
                      </div>
                    )}
                  </motion.div>
                );
              })}
            </div>

            <div className="flex items-center justify-center gap-2 mt-8">
              {projects.map((project, index) => (
                <button
                  key={project.id}
                  onClick={() => setActiveIdx(index)}
                  aria-label={`Project ${index + 1}`}
                  className={`h-2 rounded-full transition-all ${
                    index === activeIdx ? 'w-8 bg-[#00df8f]' : 'w-2 bg-black/20 dark:bg-white/20'
                  }`}
                />
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4, ease: EASE }}
              >
                <span className="text-sm font-semibold uppercase tracking-widest text-[#00df8f]">
                  {String(activeIdx + 1).padStart(2, '0')}
                </span>
                <h3 className="font-display font-bold text-2xl sm:text-3xl mt-3 mb-4">
                  {t(active.titleKey)}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-6">
                  {t(active.descKey)}
                </p>
                <div className="flex flex-wrap gap-2 mb-8">
                  {active.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-full border border-black/10 dark:border-white/10 text-xs font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                {active.link && (
                  <a
                    href={active.link}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#00df8f] to-[#00b373] text-black font-semibold"
                  >
                    {t('work.explore')}
                    <ArrowUpRight size={16} />
                  </a>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Verify the build**

```bash
npm run build
```

Expected: exits 0.

- [ ] **Step 3: Commit**

```bash
git add src/components/RecentWorks.jsx
git commit -m "feat: add Recent Works 3D stacked-card deck"
```

---

### Task 10: Services component (accordion)

**Files:**
- Create: `src/components/Services.jsx`

**Interfaces:**
- Consumes: `useLanguage()` (Task 3), `serviceStages` from `src/data/services.js` (Task 5).
- Produces: default-exported `Services` component, rendered by `App.jsx` (Task 12).

- [ ] **Step 1: Write `src/components/Services.jsx`**

```jsx
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext.jsx';
import { serviceStages } from '../data/services.js';

export default function Services() {
  const { t } = useLanguage();
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <section className="py-32">
      <div className="max-w-4xl mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center font-display font-bold tracking-tighter text-3xl sm:text-4xl md:text-5xl mb-16"
        >
          <span className="block text-[#0d1116] dark:text-white">{t('services.heading1')}</span>
          <span className="block text-transparent" style={{ WebkitTextStroke: '2px #00df8f' }}>
            {t('services.heading2')}
          </span>
        </motion.h2>

        <div className="divide-y divide-black/10 dark:divide-white/10 border-t border-b border-black/10 dark:border-white/10">
          {serviceStages.map((stage, index) => {
            const isOpen = openIdx === index;
            return (
              <motion.div
                key={stage.titleKey}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
              >
                <button
                  onClick={() => setOpenIdx(isOpen ? -1 : index)}
                  className="w-full flex items-center justify-between py-8 text-left"
                >
                  <div className="flex items-center gap-6">
                    <span className="text-sm font-mono text-gray-400">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="font-display font-bold text-xl sm:text-2xl">
                      {t(stage.titleKey)}
                    </span>
                  </div>
                  {isOpen ? <Minus className="text-[#00df8f]" /> : <Plus />}
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: [0.32, 0.72, 0, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="pb-8 sm:pl-16 text-gray-600 dark:text-gray-400 leading-relaxed max-w-2xl">
                        {t(stage.descKey)}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Verify the build**

```bash
npm run build
```

Expected: exits 0.

- [ ] **Step 3: Commit**

```bash
git add src/components/Services.jsx
git commit -m "feat: add Services accordion"
```

---

### Task 11: Footer component

**Files:**
- Create: `src/components/Footer.jsx`

**Interfaces:**
- Consumes: `useLanguage()` (Task 3).
- Produces: default-exported `Footer` component with `id="contact"`, rendered by `App.jsx` (Task 12).

- [ ] **Step 1: Write `src/components/Footer.jsx`**

```jsx
import { Github, Send, Linkedin, ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext.jsx';

function scrollToId(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
}

export default function Footer() {
  const { t } = useLanguage();

  const menu = [
    { id: 'about', label: t('nav.about') },
    { id: 'work', label: t('nav.projects') },
    { id: 'contact', label: t('nav.contact') },
  ];

  const socials = [
    { label: 'GitHub', href: 'https://github.com/AkiPositiv', icon: Github },
    { label: 'Telegram', href: 'https://t.me/aki_dev0320', icon: Send },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/akbar-%D0%B0%D0%BA%D0%B1%D0%B0%D1%80%D0%BE%D0%B2-50a88240b',
      icon: Linkedin,
    },
  ];

  return (
    <footer
      id="contact"
      className="relative pt-32 pb-10 border-t border-black/10 dark:border-white/10 overflow-hidden"
    >
      <div className="absolute inset-x-0 bottom-0 flex justify-center pointer-events-none select-none">
        <span className="font-display font-black text-[25vw] leading-none text-[#0d1116] dark:text-white opacity-[0.05]">
          {t('footer.watermark')}
        </span>
      </div>

      <div className="relative max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-24">
          <div>
            <h2 className="font-display font-bold tracking-tighter text-4xl sm:text-5xl mb-6">
              {t('footer.heading')}
            </h2>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed max-w-md mb-8">
              {t('footer.bio')}
            </p>
            <a
              href="mailto:akbarxoja03@gmail.com"
              className="inline-flex items-center gap-2 px-7 py-4 rounded-full bg-[#0d1116] text-white dark:bg-white dark:text-black font-semibold"
            >
              akbarxoja03@gmail.com
              <ArrowUpRight size={18} />
            </a>
          </div>

          <div className="grid grid-cols-2 gap-8">
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-widest text-gray-500 dark:text-gray-400 mb-4">
                {t('footer.menu.title')}
              </h3>
              <ul className="space-y-3">
                {menu.map((item) => (
                  <li key={item.id}>
                    <button onClick={() => scrollToId(item.id)} className="hover:text-[#00df8f] transition-colors">
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold uppercase tracking-widest text-gray-500 dark:text-gray-400 mb-4">
                {t('footer.socials.title')}
              </h3>
              <ul className="space-y-3">
                {socials.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-2 hover:text-[#00df8f] transition-colors"
                    >
                      <item.icon size={16} />
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-gray-500 dark:text-gray-400">
          <p>{t('footer')}</p>
        </div>
      </div>
    </footer>
  );
}
```

- [ ] **Step 2: Verify the build**

```bash
npm run build
```

Expected: exits 0.

- [ ] **Step 3: Commit**

```bash
git add src/components/Footer.jsx
git commit -m "feat: add Footer with contact CTA and social links"
```

---

### Task 12: Assemble App and wire providers

**Files:**
- Create: `src/App.jsx`
- Modify: `src/main.jsx` (replace the Task 1 placeholder)

**Interfaces:**
- Consumes: `LanguageProvider` (Task 3), `ThemeProvider` (Task 4), and all six components (Tasks 6–11).
- Produces: the fully assembled page.

- [ ] **Step 1: Write `src/App.jsx`**

```jsx
import { LanguageProvider } from './i18n/LanguageContext.jsx';
import { ThemeProvider } from './theme/ThemeContext.jsx';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import RecentWorks from './components/RecentWorks.jsx';
import Services from './components/Services.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <div className="min-h-screen overflow-x-hidden bg-white text-[#0d1116] dark:bg-[#0d1116] dark:text-white transition-colors duration-300">
          <Navbar />
          <Hero />
          <About />
          <RecentWorks />
          <Services />
          <Footer />
        </div>
      </LanguageProvider>
    </ThemeProvider>
  );
}
```

- [ ] **Step 2: Replace `src/main.jsx`**

```jsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
```

- [ ] **Step 3: Verify the production build**

```bash
npm run build
```

Expected: exits 0, `dist/index.html` and `dist/assets/*` generated.

- [ ] **Step 4: Commit**

```bash
git add src/App.jsx src/main.jsx
git commit -m "feat: assemble App with all sections and providers"
```

---

### Task 13: Manual visual QA

**Files:** none (verification only).

**Interfaces:** none.

- [ ] **Step 1: Start the dev server**

```bash
npm run dev
```

Expected: prints a local URL (e.g. `http://localhost:5173/`).

- [ ] **Step 2: Drive the app in a real browser using the `run` skill**

Invoke the `run` skill to launch the dev server (if not already running) and load the page. Confirm:
- Hero renders with grid overlay, outline heading, and a draggable/floating ID card showing `photo-hero.jpg`.
- Navbar links smooth-scroll to `#about`, `#work`, `#contact`.
- Language switcher (RU/UZ/EN) updates all visible copy with no raw key names (e.g. no literal `about.heading` text).
- Theme toggle switches between the dark palette (`#0d1116` bg) and the light palette with no unstyled/invisible text in either mode.
- Recent Works: clicking the front card cycles it to the back; clicking a back card brings it to the front; dot navigation matches the active card; the 5th "coming soon" card shows the icon-less placeholder instead of a broken image.
- Services accordion expands/collapses one stage at a time with a smooth height animation.
- Footer shows the mailto link, GitHub/Telegram/LinkedIn social links, and the "CONTACT" watermark.
- Resize to a mobile width (e.g. 375px) and confirm the mobile nav menu, single-column grids, and the responsive stack height (`h-[340px]` range) all work.

- [ ] **Step 3: Fix any issues found, re-verify, then stop the dev server**

If issues are found, fix them in the relevant component file, re-run `npm run build` to confirm no regressions, and repeat Step 2's relevant checks.

No commit for this task unless fixes were made — if fixes were made, commit them with a message describing the specific fix (e.g. `fix: correct mobile menu z-index in Navbar`).
