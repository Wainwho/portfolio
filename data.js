/**
 * PORTFOLIO_DATA — Single source of truth for EN & RU content.
 *
 * How to customize:
 * 1. Replace `profile.handle`, `profile.avatar`, and `contacts` with your own info.
 * 2. Edit `about`, `stack`, and `projects` in both `en` and `ru`.
 * 3. Drop your own screenshots into `assets/` and update each project's `image` path.
 */
const PORTFOLIO_DATA = {
  profile: {
    handle: "Wain",
    avatar: "assets/avatar.jpg",
    role: {
      en: "Kotlin & JS Developer · UI/UX Designer",
      ru: "Kotlin- и JS-разработчик · UI/UX-дизайнер",
    },
  },

  ui: {
    en: {
      pageTitle: "Wain — Kotlin & JS Developer · UI/UX Designer",
      skipToContent: "Skip to content",
      backToTopLabel: "Back to top",
      openMenuLabel: "Open navigation menu",
      closeMenuLabel: "Close navigation menu",
      navAriaLabel: "Section navigation",
      profileSectionLabel: "Profile",
      projectsTablistLabel: "Notebook pages",
      turnPageLabel: "Turn to next notebook page",
      avatarAlt: "Wain — developer portrait avatar",
      menuTitle: "Navigation",
      languageLabel: "Language",
      nav: {
        about: "About",
        stack: "Stack",
        projects: "Projects",
        contact: "Contact",
      },
      headings: {
        about: "About",
        stack: "Stack",
        projects: "Projects",
        contact: "Contact",
      },
      projectLabels: {
        focus: "Aesthetics & UX",
        stack: "Stack",
        useCase: "Use Cases",
        prev: "Previous page",
        next: "Next page",
        github: "GitHub",
        demo: "Website",
      },
      contactSubtitle:
        "Open to interesting mobile apps, AI skills, bots, dev tools, and design collaborations.",
      footerNote: "Handcrafted with Kotlin & JS spirit · No templates",
    },
    ru: {
      pageTitle: "Wain — Kotlin- и JS-разработчик · UI/UX-дизайнер",
      skipToContent: "Перейти к содержимому",
      backToTopLabel: "Наверх",
      openMenuLabel: "Открыть меню навигации",
      closeMenuLabel: "Закрыть меню навигации",
      navAriaLabel: "Навигация по разделам",
      profileSectionLabel: "Профиль",
      projectsTablistLabel: "Страницы тетради",
      turnPageLabel: "Перелистнуть на следующую страницу",
      avatarAlt: "Wain — аватар разработчика",
      menuTitle: "Разделы",
      languageLabel: "Язык",
      nav: {
        about: "Обо мне",
        stack: "Стек",
        projects: "Проекты",
        contact: "Контакты",
      },
      headings: {
        about: "Обо мне",
        stack: "Стек",
        projects: "Проекты",
        contact: "Контакты",
      },
      projectLabels: {
        focus: "Эстетика и UX",
        stack: "Стек",
        useCase: "Применение",
        prev: "Предыдущая страница",
        next: "Следующая страница",
        github: "GitHub",
        demo: "Сайт",
      },
      contactSubtitle:
        "Открыт к интересным задачам: мобильные приложения, AI-скиллы, боты, dev-инструменты и UI/UX.",
      footerNote: "Собрано вручную в духе Kotlin & JS · Без шаблонов",
    },
  },

  about: {
    en: "Hi! I'm a Kotlin & JavaScript developer and UI/UX designer crafting cohesive digital experiences from raw concept to shipped code. From fluid mobile apps and expressive interfaces to AI skills, smart bots, and developer tools — I blend engineering rigor with tactile aesthetics so every product stands out and feels effortless to use.",
    ru: "Привет! Я Kotlin- и JavaScript-разработчик и UI/UX-дизайнер — собираю цельные цифровые продукты от первой идеи и макета до рабочего кода. Мобильные приложения, выразительные интерфейсы, AI-скиллы, боты и инструменты для разработчиков — соединяю инженерную точность с живой эстетикой, чтобы каждый проект выделялся и ощущался естественно.",
  },

  stack: [
    {
      id: "kotlin",
      iconKey: "icon-kotlin",
      paperTone: "paper-ivory",
      tiltDeg: -2.2,
      title: {
        en: "Kotlin & Mobile",
        ru: "Kotlin и Mobile",
      },
      description: {
        en: "Building responsive, tactile mobile applications with Kotlin, Jetpack Compose, and Coroutines. Focused on clean architecture, offline-first reliability, fluid gesture choreography, and crisp interfaces built for real everyday use.",
        ru: "Разрабатываю быстрые и тактильные мобильные приложения на Kotlin, Jetpack Compose и Coroutines. Делаю ставку на чистую архитектуру, стабильную работу офлайн, плавные жесты и интерфейс, которым приятно пользоваться каждый день.",
      },
      tags: ["Kotlin", "Jetpack Compose", "Android", "KMP"],
    },
    {
      id: "javascript",
      iconKey: "icon-javascript",
      paperTone: "paper-cream",
      tiltDeg: 1.8,
      title: {
        en: "JavaScript & Dev Tools",
        ru: "JavaScript и Dev Tools",
      },
      description: {
        en: "Engineering interactive web interfaces, Node.js backends, CLI utilities, and lightweight developer tools with modern JS & TypeScript. Turning clunky workflows into sharp, fast software with zero unnecessary friction.",
        ru: "Создаю интерактивные веб-интерфейсы, Node.js-сервисы, CLI-утилиты и лёгкие инструменты для разработчиков на современном JS и TypeScript. Превращаю громоздкие процессы в быстрый и понятный софт без лишнего шума.",
      },
      tags: ["JavaScript", "TypeScript", "Node.js", "CLI"],
    },
    {
      id: "uiux",
      iconKey: "icon-uiux",
      paperTone: "paper-parchment",
      tiltDeg: -1.5,
      title: {
        en: "UI/UX Design",
        ru: "UI/UX-дизайн",
      },
      description: {
        en: "Designing distinctive visual identities, component-driven systems, and interactive prototypes that translate directly into production code. Balancing bold editorial character, clear hierarchy, and smooth micro-interactions.",
        ru: "Проектирую самобытные визуальные системы, компонентные библиотеки и интерактивные прототипы, которые без потерь переносятся в код. Держу баланс между ярким характером, чистой иерархией и живыми микроанимациями.",
      },
      tags: ["Figma", "Design Systems", "Prototyping", "Motion"],
    },
    {
      id: "ai-bots",
      iconKey: "icon-ai-bots",
      paperTone: "paper-warm",
      tiltDeg: 1.9,
      title: {
        en: "AI Skills & Bots",
        ru: "AI-скиллы и боты",
      },
      description: {
        en: "Crafting modular AI agent skills, structured LLM pipelines, and resilient Telegram & Discord automation bots. Bridging language models with real APIs, local dev workflows, and instant feedback loops.",
        ru: "Проектирую модульные AI-скиллы для агентов, предсказуемые LLM-пайплайны и надёжных ботов для Telegram и Discord. Связываю языковые модели с реальными API и рабочими процессами разработчика.",
      },
      tags: ["AI Skills", "LLM Agents", "Telegram Bots", "Automation"],
    },
  ],

  projects: [
    {
      id: "dnd-battlemap-skill",
      number: "01",
      image: "assets/project-dnd-skill.jpg",
      title: {
        en: "D&D Battlemap Architect",
        ru: "D&D Battlemap Architect",
      },
      summary: {
        en: "A cross-platform AI agent skill for designing cohesive, playable top-down D&D battlemaps. Guides Gemini, ChatGPT, and Claude through tactical encounter geometry, moody lighting, terrain landmarks, and grid-ready layouts from a single request.",
        ru: "Кроссплатформенный AI-скилл для проектирования продуманных тактических карт сражений (battlemaps) для D&D. Ведёт Gemini, ChatGPT и Claude по геометрии локаций, атмосферному свету, ориентирам местности и готовой сетке для игры.",
      },
      focus: {
        en: "Structured prompt architecture, consistent top-down perspective, and plug-and-play portability across major LLM agents.",
        ru: "Чёткая архитектура инструкций, стабильный вид сверху и совместимость с Gemini, ChatGPT и Claude.",
      },
      stackLine: {
        en: "AI Agent Skill · Gemini · ChatGPT · Claude · Prompt Architecture",
        ru: "AI Agent Skill · Gemini · ChatGPT · Claude · Промпт-архитектура",
      },
      useCase: {
        en: "Game Masters and tabletop RPG creators generating encounter-ready battlemaps in minutes.",
        ru: "Для мастеров D&D и авторов НРИ, которым нужны готовые игровые карты за пару минут.",
      },
      links: {
        github: "https://github.com/Wainwho/dnd-battlemap-architect",
        demo: "",
      },
    },
    {
      id: "musician-recruiting",
      number: "02",
      image: "assets/project-music-app.jpg",
      title: {
        en: "Musician Recruiting Platform",
        ru: "Платформа для музыкантов",
      },
      summary: {
        en: "A mobile recruiting platform connecting musicians, cover bands, vocalists, and sound specialists. Includes instant search by city, genre, and instrument, one-tap applications, favorites, events, analytics, community forum, and built-in chats.",
        ru: "Мобильная рекрутинговая платформа, объединяющая музыкантов, группы, вокалистов и специалистов по звуку. Поиск по городу, жанру и инструменту, отклик в одно касание, избранное, мероприятия, аналитика, форум и встроенные чаты.",
      },
      focus: {
        en: "Clean mobile-first hierarchy, scannable talent & band cards, and approachable UX built for fast creative networking.",
        ru: "Чистая мобильная иерархия, понятные карточки вакансий с тегами жанров и лёгкий UX для быстрого поиска команды.",
      },
      stackLine: {
        en: "Kotlin · Mobile App · UI/UX Design · Feeds & Chats",
        ru: "Kotlin · Мобильное приложение · UI/UX-дизайн · Лента и чаты",
      },
      useCase: {
        en: "Musicians searching for a band, groups recruiting performers, and audio specialists offering services.",
        ru: "Для музыкантов в поиске группы, коллективов, набирающих состав, и саунд-специалистов.",
      },
      links: {
        github: "",
        demo: "",
      },
    },
    {
      id: "romerity-bot",
      number: "03",
      image: "assets/project-romerity-bot.jpg",
      title: {
        en: "Romerity Bot",
        ru: "Romerity Bot",
      },
      summary: {
        en: "A custom Discord bot paired with a dark-mode web dashboard for effortless server management. Brings together automated moderation, community events, role-aware server workspaces (Admin / Owner), and quick bot onboarding.",
        ru: "Кастомный Discord-бот с тёмной веб-панелью управления серверами. Объединяет модерацию, проведение ивентов, рабочие панели с учётом ролей (Админ / Владелец) и быстрое добавление бота на сервер.",
      },
      focus: {
        en: "Cohesive dark control panel, crisp server overview cards, and frictionless moderation & event workflows.",
        ru: "Цельная тёмная панель управления, наглядные карточки серверов и удобные сценарии модерации и ивентов.",
      },
      stackLine: {
        en: "JavaScript · Node.js · Discord Bot · Web Dashboard",
        ru: "JavaScript · Node.js · Discord-бот · Веб-панель",
      },
      useCase: {
        en: "Active Discord communities running regular events and needing reliable moderation tools.",
        ru: "Для живых Discord-сообществ с регулярными ивентами и собственной системой модерации.",
      },
      links: {
        github: "",
        demo: "http://108.165.236.173/",
      },
    },
  ],

  contacts: [
    {
      id: "github",
      label: { en: "GitHub", ru: "GitHub" },
      value: "@Wainwho",
      href: "https://github.com/Wainwho",
    },
    {
      id: "email",
      label: { en: "Email", ru: "Почта" },
      value: "tryn.1t.vii@gmail.com",
      href: "mailto:tryn.1t.vii@gmail.com",
    },
  ],
};

if (typeof window !== "undefined") {
  window.PORTFOLIO_DATA = PORTFOLIO_DATA;
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = PORTFOLIO_DATA;
}
