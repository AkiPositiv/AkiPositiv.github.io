(function () {
  'use strict';

  var STORAGE_KEY = 'portfolio-lang';
  var DEFAULT     = 'uz';

  var T = {

    /* ── РУССКИЙ ─────────────────────────────────────────────────────── */
    ru: {
      // Nav
      'nav.home':    'Главная',
      'nav.about':   'Обо мне',
      'nav.projects':'Проекты',
      'nav.contact': 'Контакты',
      // Hero
      'hero.open':      'Открыт к новым проектам',
      'hero.subtitle':  'Программный Инженер',
      'hero.h1a':       'Создаю полезные',
      'hero.h1b':       'и понятные приложения',
      'hero.text':      'Специализируюсь на Python, Dart/Flutter и интеграции ИИ. Превращаю идеи в эффективные программные решения.',
      'hero.btn.projects': 'Мои проекты',
      'hero.btn.contact':  'Связаться со мной',
      // Stats
      'stat.projects':   'Проектов',
      'stat.experience': 'Года опыта',
      'stat.languages':  'Языка',
      // About
      'about.title': 'Обо мне',
      'about.intro': 'Привет! Раз уж вы забрели в моё портфолио — добро пожаловать. Я — дипломированный инженер (выпускник ТАТУ), который просто умеет делать приземлённые, работающие вещи без лишней головной боли.',
      'about.skill1.title': 'Веб-сайты',
      'about.skill1.desc':  'Лендинги, корпоративные сайты, веб-приложения — на чистом HTML/CSS/JS. Без динозавр-фреймворков.',
      'about.skill2.title': 'Мобильная разработка',
      'about.skill2.desc':  'Flutter-приложения под Android (и теоретически iOS, но давайте честно — пока только Android).',
      'about.skill3.title': 'Умные решения',
      'about.skill3.desc':  'Telegram-боты, автоворонки, интеграция OpenAI API. Если что-то можно автоматизировать — автоматизирую.',
      'about.skill4.title': 'Автоматизация',
      'about.skill4.desc':  'Python-скрипты для скучной ручной работы. Потому что повторять одно и то же вручную — это не жизнь.',
      'about.skill5.title': 'Дизайн',
      'about.skill5.desc':  'Figma для прототипов и UI-макетов. Не дизайнер, но понимаю, что красиво, а что — нет.',
      'about.collab2.title': 'О форматах сотрудничества',
      'about.collab2.text': 'Я ценю тихую, здоровую атмосферу и адекватных людей. При этом я абсолютно не зациклен на ярлыке «программист». Если у вас есть задачи вообще вне сферы чистой разработки, но там нужна техническая голова, готовая навести порядок в процессах, обновить сайт или автоматизировать хаос — я легко рассмотрю такие варианты. Главное — чтобы мы договорились в цене, а мои навыки приносили реальную пользу вашему делу.',
      'about.quote': 'Каждая строка кода — это шаг к решению, которое меняет чью-то жизнь к лучшему.',
      'edu.section':      'Образование',
      'edu.tuit':         'ТУИТ — Программный инженер',
      'edu.tuit.period':  '2020 — 2024 · Ташкент',
      'edu.tuit.desc':    'Python, Dart/Flutter, алгоритмы, разработка программного обеспечения',
      'edu.school':       'Среднее образование',
      'edu.school.period':'До 2020',
      'skills.title':   'Ключевые навыки',
      'skill.auto':     'Автоматизация и скриптинг',
      'skill.tgbot':    'Разработка Telegram-ботов',
      'skill.ai':       'Интеграция ИИ (OpenAI API)',
      'skill.web':      'Веб-разработка (HTML/CSS/JS)',
      'lang.section':   'Языки',
      'lang.uz':        '🇺🇿 Узбекский',
      'lang.uz.level':  'Родной',
      'lang.ru':        '🇷🇺 Русский',
      'lang.ru.level':  'Свободно',
      'lang.en':        '🇬🇧 English',
      'lang.en.level':  'B2',
      // Projects
      'projects.title': 'Мои Проекты',
      'filter.all':     'Все',
      'overlay.btn':    'Подробнее →',
      'p1.title': 'Readify: Интерактивный Учебник Чтения',
      'p1.desc':  'Проект разработан для помощи детям в обучении чтению. Приложение предлагает структурированный подход через три уровня сложности и раздел для изучения алфавита.',
      'p2.title': 'AI Text Corrector: Корректор Текста на Базе ИИ',
      'p2.desc':  'Инновационное приложение для автоматической коррекции грамматических и орфографических ошибок на английском, русском и узбекском языках.',
      'p3.title': 'Анализатор Диктанта: Интеллектуальная Проверка',
      'p3.desc':  'Многофункциональный инструмент для анализа и проверки текстов диктантов с поддержкой загрузки из документов, изображений и ручного ввода.',
      'p4.title': 'Сайт Колледжа',
      'p4.desc':  'Информационный веб-сайт для учебного заведения. Расписание занятий, новости, страницы факультетов и контактная информация для студентов и преподавателей.',
      'p5.title': 'Soclean — Химчистка мебели и ковров',
      'p5.desc':  'Лендинг для клининговой компании в Ташкенте: онлайн-заявка на химчистку мебели, ковров и матрасов, галерея работ «до/после», отзывы клиентов и цены.',
      // Contact
      'contact.title':    'Свяжитесь со мной',
      'contact.subtitle': 'Готов к сотрудничеству и новым профессиональным вызовам.',
      'contact.email':    'Email',
      'contact.tg':       'Telegram',
      'contact.phone':    'Телефон',
      'copy.btn':         'Копировать',
      'copy.toast':       'Скопировано ✓',
      'response.badge':   'Обычно отвечаю в течение 24 часов',
      // Footer
      'footer': '© 2024-2026 AkiDev. Все права защищены.',
    },

    /* ── UZBEK ───────────────────────────────────────────────────────── */
    uz: {
      'nav.home':    'Asosiy',
      'nav.about':   'Men haqimda',
      'nav.projects':'Loyihalar',
      'nav.contact': 'Aloqa',
      'hero.open':      'Yangi loyihalarga ochiqman',
      'hero.subtitle':  'Dasturiy Muhandis',
      'hero.h1a':       'Foydali va tushunarli',
      'hero.h1b':       'ilovalar yarataman',
      'hero.text':      "Python, Dart/Flutter va sun'iy intellektni integratsiyalashga ixtisoslashganman. G'oyalarni samarali dasturiy yechimlarga aylantirarman.",
      'hero.btn.projects': 'Loyihalarim',
      'hero.btn.contact':  "Bog'lanish",
      'stat.projects':   'Loyiha',
      'stat.experience': 'Yil tajriba',
      'stat.languages':  'Til',
      'about.title': 'Men haqimda',
      'about.intro': "Salom! Modomiki portfoliomga yo‘liqqan ekansiz, keling, hammasini ochiqchasiga gaplashamiz: men dunyodagi hamma texnologiyani bilaman deb maqtanadigan yoki uyqusida ham kod yozadigan yigitlardan emasman. TATU diplomiga ega dasturiy muhandisman, lekin eng muhimi — ortiqcha boshog‘riqsiz, hayotiy va aniq ishlaydigan narsalarni yarata olaman.",
      'about.skill1.title': "Veb-saytlar",
      'about.skill1.desc':  "Landing, korporativ saytlar, veb-ilovalar — sof HTML/CSS/JS da. Keraksiz freymvorklarsiz.",
      'about.skill2.title': "Mobil dasturlash",
      'about.skill2.desc':  "Flutter ilovalar Android uchun (nazariy jihatdan iOS ham, lekin halollik bilan — hozircha faqat Android).",
      'about.skill3.title': "Aqlli yechimlar",
      'about.skill3.desc':  "Telegram-botlar, avtovoronkalar, OpenAI API integratsiyasi. Agar biror narsani avtomatlashtirsam bo'lsa — albatta qilaman.",
      'about.skill4.title': "Avtomatlashtirish",
      'about.skill4.desc':  "Python skriptlar zerikarli qo'l ishlar uchun. Chunki bir xil narsani qo'lda qayta-qayta qilish — bu ish emas.",
      'about.skill5.title': "Dizayn",
      'about.skill5.desc':  "Figma-da UI maketlar va prototiplar yaratish bilan shugʻullanaman. Dizayner boʻlmasam-da, vizual did va estetika borasida oʻz qarashlarimga egaman.",
      'about.collab2.title': "Hamkorlik formatlari haqida",
      'about.collab2.text': "Men uchun tinch, sog‘lom muhit va samimiy odamlar bilan ishlash birinchi o‘rinda. Shuningdek, «faqat dasturchi bo‘lib ishlayman» deb o‘zimni cheklab olmaganman. Agar sizda sof IT sohasidan tashqarida bo‘lgan, lekin jarayonlarni tartibga solish, saytni yangilash yoki tartibsizlikni avtomatlashtirish uchun texnik fikrlaydigan odam kerak bo‘lgan vazifalar bo‘lsa — men buni jon deb ko‘rib chiqaman.",
      'about.quote': "Har bir kod qatori — kimningdir hayotini yaxshilash yo'lidagi qadam.",
      'edu.section':      "Ta'lim",
      'edu.tuit':         'TATU — Dasturiy muhandis',
      'edu.tuit.period':  '2020 — 2024 · Toshkent',
      'edu.tuit.desc':    "Python, Dart/Flutter, algoritmlar, dasturiy ta'minot ishlab chiqish",
      'edu.school':       "O'rta ta'lim",
      'edu.school.period':"2020 gacha",
      'skills.title':  "Asosiy ko'nikmalar",
      'skill.auto':    'Avtomatlashtirish va skriptlash',
      'skill.tgbot':   'Telegram-bot ishlab chiqish',
      'skill.ai':      "AI integratsiyasi (OpenAI API)",
      'skill.web':     'Veb-dasturlash (HTML/CSS/JS)',
      'lang.section':  'Tillar',
      'lang.uz':       "🇺🇿 O'zbek",
      'lang.uz.level': 'Ona tili',
      'lang.ru':       '🇷🇺 Rus',
      'lang.ru.level': 'Erkin',
      'lang.en':       '🇬🇧 English',
      'lang.en.level': 'B2',
      'projects.title': 'Mening Loyihalarim',
      'filter.all':     'Barchasi',
      'overlay.btn':    'Batafsil →',
      'p1.title': "Readify: Interaktiv O'qish Darsligi",
      'p1.desc':  "Bolalarga o'qishni o'rganishda yordam berish uchun ishlab chiqilgan. Ilova uch darajali murakkablik va alifbo bo'limi orqali tizimli yondashuvni taklif etadi.",
      'p2.title': "AI Text Corrector: AI asosidagi Matn Korrektori",
      'p2.desc':  "Ingliz, rus va o'zbek tillarida grammatik va imlo xatolarini avtomatik tuzatish uchun innovatsion ilova.",
      'p3.title': 'Diktant Analizatori: Intellektual Tekshiruv',
      'p3.desc':  "Hujjatlar, rasmlar va qo'lda kiritishni qo'llab-quvvatlovchi diktant matnlarini tahlil qilish va tekshirishning ko'p funksiyali vositasi.",
      'p4.title': "Kollej Sayti",
      'p4.desc':  "O'quv muassasasi uchun axborot veb-sayti. Dars jadvali, yangiliklar, fakultet sahifalari va talabalar hamda o'qituvchilar uchun aloqa ma'lumotlari.",
      'p5.title': "Soclean — Mebel va gilam kimyoviy tozalash",
      'p5.desc':  "Toshkentdagi klining kompaniyasi uchun landing sahifa: mebel, gilam va matraslarni tozalashga onlayn buyurtma, \"oldin/keyin\" galereyasi, mijozlar sharhlari va narxlar.",
      'contact.title':    "Men bilan bog'laning",
      'contact.subtitle': 'Hamkorlik va yangi kasbiy sinovlarga tayyorman.',
      'contact.email':    'Email',
      'contact.tg':       'Telegram',
      'contact.phone':    'Telefon',
      'copy.btn':         'Nusxalash',
      'copy.toast':       'Nusxalandi ✓',
      'response.badge':   '24 soat ichida javob beraman',
      'footer': '© 2024-2026 AkiDev. Barcha huquqlar himoyalangan.',
    },

    /* ── ENGLISH ─────────────────────────────────────────────────────── */
    en: {
      'nav.home':    'Home',
      'nav.about':   'About',
      'nav.projects':'Projects',
      'nav.contact': 'Contact',
      'hero.open':      'Open to new projects',
      'hero.subtitle':  'Software Engineer',
      'hero.h1a':       'I build useful and',
      'hero.h1b':       'intuitive applications',
      'hero.text':      'Specializing in Python, Dart/Flutter and AI integration. Turning ideas into effective software solutions.',
      'hero.btn.projects': 'My Projects',
      'hero.btn.contact':  'Get in Touch',
      'stat.projects':   'Projects',
      'stat.experience': 'Years Exp.',
      'stat.languages':  'Languages',
      'about.title': 'About Me',
      'about.intro': "Hey! Since you've found your way to my portfolio — welcome. I'm a certified engineer (TUIT grad) who just knows how to build grounded, working things without unnecessary headaches.",
      'about.skill1.title': 'Websites',
      'about.skill1.desc':  'Landing pages, corporate sites, web apps — in clean HTML/CSS/JS. No dinosaur frameworks needed.',
      'about.skill2.title': 'Mobile Development',
      'about.skill2.desc':  'Flutter apps for Android (and theoretically iOS, but honestly — Android only for now).',
      'about.skill3.title': 'Smart Solutions',
      'about.skill3.desc':  'Telegram bots, automated funnels, OpenAI API integration. If something can be automated — it will be.',
      'about.skill4.title': 'Automation',
      'about.skill4.desc':  'Python scripts for boring manual work. Because repeating the same thing by hand is no way to live.',
      'about.skill5.title': 'Design',
      'about.skill5.desc':  "Figma for prototypes and UI mockups. Not a designer, but I know what looks good and what doesn't.",
      'about.collab2.title': 'On collaboration formats',
      'about.collab2.text': "I deeply value a quiet, healthy work environment and straightforward people. That being said, I’m not stubborn about the \"programmer\" title. If you have tasks completely outside of pure development, but you need a tech-minded person who can untangle chaotic processes, revamp a website, or automate workflow—I’m completely open to it.",
      'about.quote': "Every line of code is a step toward a solution that makes someone's life better.",
      'edu.section':      'Education',
      'edu.tuit':         'TUIT — Software Engineer',
      'edu.tuit.period':  '2020 — 2024 · Tashkent',
      'edu.tuit.desc':    'Python, Dart/Flutter, algorithms, software development',
      'edu.school':       'Secondary Education',
      'edu.school.period':'Before 2020',
      'skills.title':  'Core Skills',
      'skill.auto':    'Automation & Scripting',
      'skill.tgbot':   'Telegram Bot Development',
      'skill.ai':      'AI Integration (OpenAI API)',
      'skill.web':     'Web Development (HTML/CSS/JS)',
      'lang.section':  'Languages',
      'lang.uz':       '🇺🇿 Uzbek',
      'lang.uz.level': 'Native',
      'lang.ru':       '🇷🇺 Russian',
      'lang.ru.level': 'Fluent',
      'lang.en':       '🇬🇧 English',
      'lang.en.level': 'B2',
      'projects.title': 'My Projects',
      'filter.all':     'All',
      'overlay.btn':    'Details →',
      'p1.title': 'Readify: Interactive Reading Textbook',
      'p1.desc':  'Designed to help children learn to read. The app offers a structured approach through three difficulty levels and an alphabet learning section.',
      'p2.title': 'AI Text Corrector: AI-Powered Text Corrector',
      'p2.desc':  'An innovative app for automatically correcting grammatical and spelling errors in English, Russian and Uzbek.',
      'p3.title': 'Dictation Analyzer: Intelligent Checking',
      'p3.desc':  'A multifunctional tool for analyzing and checking dictation texts with support for document upload, image input and manual entry.',
      'p4.title': 'College Website',
      'p4.desc':  'An informational website for an educational institution. Class schedules, news, faculty pages and contact information for students and teachers.',
      'p5.title': 'Soclean — Furniture & Carpet Cleaning',
      'p5.desc':  'Landing page for a Tashkent-based cleaning company: online booking for furniture, carpet and mattress cleaning, a before/after gallery, customer reviews and pricing.',
      'contact.title':    'Get in Touch',
      'contact.subtitle': 'Ready for collaboration and new professional challenges.',
      'contact.email':    'Email',
      'contact.tg':       'Telegram',
      'contact.phone':    'Phone',
      'copy.btn':         'Copy',
      'copy.toast':       'Copied ✓',
      'response.badge':   'Usually respond within 24 hours',
      'footer': '© 2024-2026 AkiDev. All rights reserved.',
    }
  };

  /* ── Apply translations ────────────────────────────────────────────── */
  function applyLang(lang) {
    if (!T[lang]) lang = DEFAULT;
    var dict = T[lang];

    /* html[lang] */
    document.documentElement.lang = lang;

    /* text content */
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) el.textContent = dict[key];
    });

    /* innerHTML (rich text with <strong> etc.) */
    document.querySelectorAll('[data-i18n-html]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-html');
      if (dict[key] !== undefined) el.innerHTML = dict[key];
    });

    /* Update active button */
    document.querySelectorAll('.lang-btn').forEach(function (btn) {
      btn.classList.toggle('active', btn.getAttribute('data-lang') === lang);
    });

    /* Update copy-toast text if it exists */
    var toast = document.getElementById('copy-toast');
    if (toast && dict['copy.toast']) toast.textContent = dict['copy.toast'];

    /* Update typed h1 instantly on language switch (typing runs only on initial load) */
    var typedEl = document.getElementById('hero-typed');
    if (typedEl && typedEl.dataset.typingDone === 'true') {
      typedEl.innerHTML = (dict['hero.h1a'] || '') + '<br>' + (dict['hero.h1b'] || '');
    }

    /* Save */
    try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) {}
  }

  /* ── Init ────────────────────────────────────────────────────────────── */
  var saved = DEFAULT;
  try { saved = localStorage.getItem(STORAGE_KEY) || DEFAULT; } catch (e) {}
  if (!T[saved]) saved = DEFAULT;

  /* Wire up buttons */
  document.querySelectorAll('.lang-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      applyLang(btn.getAttribute('data-lang'));
    });
  });

  /* Apply on load */
  applyLang(saved);

  /* Expose globally so animations.js can read toast text */
  window.i18n = { apply: applyLang, t: function (k) { var l = saved; try { l = localStorage.getItem(STORAGE_KEY) || saved; } catch(e){} return (T[l] && T[l][k]) || (T[DEFAULT][k]) || k; } };

}());
