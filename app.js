/**
 * Wain — Noir Desk Portfolio Interactive Controller
 * Zero dependencies: i18n (EN/RU), accessible sandwich drawer, overlapping desk
 * papers, hardcover notebook with interactive dog-ear turn, 3D vintage lamp tilt,
 * and subtle ambient starfield/dust canvas.
 */
(function () {
  const STORAGE_KEY = "portfolio_lang";
  const SUPPORTED_LANGS = ["en", "ru"];

  function getSafeStorage(win) {
    try {
      return win && win.localStorage ? win.localStorage : null;
    } catch (_err) {
      return null;
    }
  }

  function resolveInitialLang(storage, navigatorLang) {
    try {
      const saved =
        storage && typeof storage.getItem === "function"
          ? storage.getItem(STORAGE_KEY)
          : null;
      if (saved && SUPPORTED_LANGS.includes(saved)) {
        return saved;
      }
    } catch (_err) {
      // Storage unavailable (private mode / restricted file:// context)
    }

    const nav = String(navigatorLang || "").toLowerCase();
    return nav.startsWith("ru") ? "ru" : "en";
  }

  function persistLang(storage, lang) {
    if (!SUPPORTED_LANGS.includes(lang)) return;
    try {
      if (storage && typeof storage.setItem === "function") {
        storage.setItem(STORAGE_KEY, lang);
      }
    } catch (_err) {
      // Ignore storage write failure gracefully
    }
  }

  function clampProjectIndex(index, total) {
    if (!total || total <= 0) return 0;
    return ((index % total) + total) % total;
  }

  // Export pure helpers when loaded under Node.js for unit verification
  if (typeof module !== "undefined" && module.exports) {
    module.exports = {
      STORAGE_KEY,
      getSafeStorage,
      resolveInitialLang,
      persistLang,
      clampProjectIndex,
    };
  }

  if (typeof window === "undefined" || typeof document === "undefined") {
    return;
  }

  function initApp() {
    const data = window.PORTFOLIO_DATA;
    if (!data) return;

    const prefersReducedMotion = Boolean(
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );

    const storage = getSafeStorage(window);
    const state = {
      lang: resolveInitialLang(storage, navigator.language),
      activeProjectIndex: 0,
      drawerOpen: false,
      switchTimer: null,
      backdropTimer: null,
    };

    // Cached DOM nodes
    const els = {
      skipLink: document.getElementById("skip-link"),
      siteHeader: document.getElementById("site-header"),
      pageStage: document.getElementById("top"),
      brandLink: document.getElementById("brand-link"),
      headerHandle: document.getElementById("header-handle"),
      headerLangBadge: document.getElementById("header-lang-badge"),
      menuToggle: document.getElementById("menu-toggle"),
      navDrawer: document.getElementById("nav-drawer"),
      drawerNav: document.getElementById("drawer-nav"),
      drawerBackdrop: document.getElementById("drawer-backdrop"),
      drawerClose: document.getElementById("drawer-close"),
      drawerTitle: document.getElementById("drawer-title"),
      drawerLangLabel: document.getElementById("drawer-lang-label"),
      drawerRole: document.getElementById("drawer-role"),
      navLinks: Array.from(document.querySelectorAll("[data-nav-link]")),
      langButtons: Array.from(document.querySelectorAll("[data-lang-btn]")),

      heroSection: document.getElementById("hero-section"),
      heroAvatar: document.getElementById("hero-avatar"),
      heroHandle: document.getElementById("hero-handle"),
      heroRole: document.getElementById("hero-role"),
      heroProjects: document.getElementById("hero-projects"),
      heroContact: document.getElementById("hero-contact"),

      aboutHeading: document.getElementById("about-heading"),
      aboutText: document.getElementById("about-text"),

      stackHeading: document.getElementById("stack-heading"),
      stackList: document.getElementById("stack-list"),

      projectsHeading: document.getElementById("projects-heading"),
      projectSheet: document.getElementById("project-sheet"),
      projectPanel: document.getElementById("project-panel"),
      projectTitle: document.getElementById("project-title"),
      projectTabs: document.getElementById("project-tabs"),
      projectPrev: document.getElementById("project-prev"),
      projectNext: document.getElementById("project-next"),
      dogEarTurn: document.getElementById("dog-ear-turn"),
      notebookPageNum: document.getElementById("notebook-page-num"),
      projectImage: document.getElementById("project-image"),
      projectImageFallback: document.getElementById("project-image-fallback"),
      projectSummary: document.getElementById("project-summary"),
      projectMeta: document.getElementById("project-meta"),
      projectLinks: document.getElementById("project-links"),

      contactHeading: document.getElementById("contact-heading"),
      contactSubtitle: document.getElementById("contact-subtitle"),
      contactLinks: document.getElementById("contact-links"),
      footerNote: document.getElementById("footer-note"),

      starfield: document.getElementById("starfield"),
      lamps: Array.from(document.querySelectorAll(".vintage-lamp")),
    };

    const projectTabButtons = [];
    let stackTopZ = 10;

    // Generate random scattered paper rotation angles (-10deg .. +10deg, alternating sides) once per session
    const cardTilts = data.stack.map((_, idx) => {
      const sign = idx % 2 === 0 ? -1 : 1;
      const magnitude = 3.5 + Math.random() * 6.5; // 3.5° .. 10.0°
      return Number((sign * magnitude).toFixed(2));
    });

    /* ---------- Renderers ---------- */
    function renderStack() {
      if (!els.stackList) return;
      const lang = state.lang;
      const fragment = document.createDocumentFragment();

      data.stack.forEach((item, idx) => {
        const tilt = cardTilts[idx];
        const wrap = document.createElement("div");
        wrap.className = "paper-card-wrap";
        wrap.style.setProperty("--card-tilt", `${tilt}deg`);
        wrap.dataset.baseTilt = String(tilt);

        const card = document.createElement("article");
        card.className = `paper-card paper-card--${item.paperTone}`;

        const head = document.createElement("div");
        head.className = "paper-card-head";

        const iconBox = document.createElement("div");
        iconBox.className = "paper-icon-box";
        iconBox.setAttribute("aria-hidden", "true");
        const svgNS = "http://www.w3.org/2000/svg";
        const svg = document.createElementNS(svgNS, "svg");
        svg.setAttribute("viewBox", "0 0 48 48");
        svg.setAttribute("focusable", "false");
        const use = document.createElementNS(svgNS, "use");
        use.setAttribute("href", `#${item.iconKey}`);
        svg.appendChild(use);
        iconBox.appendChild(svg);

        const title = document.createElement("h3");
        title.className = "paper-card-title";
        title.textContent = item.title[lang];

        head.append(iconBox, title);

        const desc = document.createElement("p");
        desc.className = "paper-card-desc";
        desc.textContent = item.description[lang];

        const tagsWrap = document.createElement("div");
        tagsWrap.className = "paper-tags";
        item.tags.forEach((tag) => {
          const pill = document.createElement("span");
          pill.className = "paper-tag";
          pill.textContent = tag;
          tagsWrap.appendChild(pill);
        });

        card.append(head, desc, tagsWrap);
        wrap.appendChild(card);

        attachCardElevation(wrap);

        fragment.appendChild(wrap);
      });

      els.stackList.replaceChildren(fragment);
    }

    function ensureProjectTabs() {
      if (!els.projectTabs || projectTabButtons.length === data.projects.length) {
        return;
      }
      const fragment = document.createDocumentFragment();
      data.projects.forEach((proj, idx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "project-tab";
        btn.id = `project-tab-${idx}`;
        btn.setAttribute("role", "tab");
        btn.setAttribute("aria-controls", "project-panel");
        btn.textContent = proj.number;
        btn.addEventListener("click", () => selectProject(idx, false));
        btn.addEventListener("keydown", (event) => {
          if (event.key === "ArrowRight") {
            event.preventDefault();
            selectProject(idx + 1, true);
          } else if (event.key === "ArrowLeft") {
            event.preventDefault();
            selectProject(idx - 1, true);
          } else if (event.key === "Home") {
            event.preventDefault();
            selectProject(0, true);
          } else if (event.key === "End") {
            event.preventDefault();
            selectProject(data.projects.length - 1, true);
          }
        });
        projectTabButtons.push(btn);
        fragment.appendChild(btn);
      });
      els.projectTabs.replaceChildren(fragment);
    }

    function syncProjectTabs() {
      ensureProjectTabs();
      projectTabButtons.forEach((btn, idx) => {
        const proj = data.projects[idx];
        const isSelected = idx === state.activeProjectIndex;
        btn.setAttribute("aria-selected", String(isSelected));
        btn.setAttribute("tabindex", isSelected ? "0" : "-1");
        btn.setAttribute("aria-label", `${proj.number} — ${proj.title[state.lang]}`);
      });
      if (els.projectPanel) {
        els.projectPanel.setAttribute("aria-labelledby", `project-tab-${state.activeProjectIndex}`);
      }
    }

    function renderActiveProject() {
      const lang = state.lang;
      const labels = data.ui[lang].projectLabels;
      const project = data.projects[state.activeProjectIndex];
      if (!project) return;

      if (els.projectTitle) els.projectTitle.textContent = project.title[lang];
      if (els.notebookPageNum) {
        const total = String(data.projects.length).padStart(2, "0");
        els.notebookPageNum.textContent = `${project.number} / ${total}`;
      }
      if (els.projectImage) {
        els.projectImage.hidden = false;
        if (els.projectImageFallback) els.projectImageFallback.hidden = true;
        els.projectImage.src = project.image;
        els.projectImage.alt = project.title[lang];
      }
      if (els.projectSummary) els.projectSummary.textContent = project.summary[lang];

      // Bulleted notebook entries matching Reference #2
      if (els.projectMeta) {
        const rows = [
          { label: labels.focus, value: project.focus[lang] },
          { label: labels.stack, value: project.stackLine[lang] },
          { label: labels.useCase, value: project.useCase[lang] },
        ];
        const frag = document.createDocumentFragment();
        rows.forEach((r) => {
          const li = document.createElement("li");
          li.className = "project-note-item";
          const strong = document.createElement("span");
          strong.className = "project-note-label";
          strong.textContent = `${r.label}: `;
          li.append(strong, document.createTextNode(r.value));
          frag.appendChild(li);
        });
        els.projectMeta.replaceChildren(frag);
      }

      if (els.projectLinks) {
        const frag = document.createDocumentFragment();
        const links = [
          { href: project.links.github, label: labels.github },
          { href: project.links.demo, label: labels.demo },
        ];
        links.forEach((link) => {
          if (!link.href) return;
          const a = document.createElement("a");
          a.className = "project-link";
          a.href = link.href;
          a.target = "_blank";
          a.rel = "noopener noreferrer";
          a.append(document.createTextNode(`${link.label} `));
          const arrow = document.createElement("span");
          arrow.setAttribute("aria-hidden", "true");
          arrow.textContent = "↗";
          a.appendChild(arrow);
          frag.appendChild(a);
        });
        els.projectLinks.replaceChildren(frag);
      }

      syncProjectTabs();
    }

    function selectProject(nextIndex, focusTab) {
      const clamped = clampProjectIndex(nextIndex, data.projects.length);
      if (clamped === state.activeProjectIndex) {
        if (focusTab && projectTabButtons[clamped]) {
          projectTabButtons[clamped].focus();
        }
        return;
      }

      state.activeProjectIndex = clamped;
      syncProjectTabs();
      if (focusTab && projectTabButtons[clamped]) {
        projectTabButtons[clamped].focus();
      }

      if (prefersReducedMotion || !els.projectSheet) {
        renderActiveProject();
        return;
      }

      clearTimeout(state.switchTimer);
      els.projectSheet.classList.add("is-switching");
      state.switchTimer = window.setTimeout(() => {
        renderActiveProject();
        requestAnimationFrame(() => {
          if (els.projectSheet) {
            els.projectSheet.classList.remove("is-switching");
          }
        });
      }, 210);
    }

    function renderContacts() {
      if (!els.contactLinks) return;
      const lang = state.lang;
      const fragment = document.createDocumentFragment();
      data.contacts.forEach((c) => {
        const a = document.createElement("a");
        a.className = "contact-chip";
        a.href = c.href;
        if (!c.href.startsWith("mailto:")) {
          a.target = "_blank";
          a.rel = "noopener noreferrer";
        }
        const label = document.createElement("span");
        label.className = "contact-chip-label";
        label.textContent = c.label[lang];

        const value = document.createElement("span");
        value.className = "contact-chip-value";
        value.textContent = c.value;

        a.append(label, value);
        fragment.appendChild(a);
      });
      els.contactLinks.replaceChildren(fragment);
    }

    function applyLanguage(lang, shouldPersist) {
      const safeLang = SUPPORTED_LANGS.includes(lang) ? lang : "en";
      state.lang = safeLang;

      if (shouldPersist) {
        persistLang(getSafeStorage(window), safeLang);
      }

      const ui = data.ui[safeLang];
      document.documentElement.lang = safeLang;
      document.title = ui.pageTitle;

      if (els.skipLink) els.skipLink.textContent = ui.skipToContent;
      if (els.brandLink) els.brandLink.setAttribute("aria-label", ui.backToTopLabel);
      if (els.headerHandle) els.headerHandle.textContent = data.profile.handle;
      if (els.headerLangBadge) els.headerLangBadge.textContent = safeLang.toUpperCase();
      if (els.menuToggle) {
        els.menuToggle.setAttribute(
          "aria-label",
          state.drawerOpen ? ui.closeMenuLabel : ui.openMenuLabel
        );
      }
      if (els.drawerNav) els.drawerNav.setAttribute("aria-label", ui.navAriaLabel);
      if (els.drawerTitle) els.drawerTitle.textContent = ui.menuTitle;
      if (els.drawerClose) els.drawerClose.setAttribute("aria-label", ui.closeMenuLabel);
      if (els.drawerLangLabel) els.drawerLangLabel.textContent = ui.languageLabel;
      if (els.drawerRole) els.drawerRole.textContent = data.profile.role[safeLang];

      els.navLinks.forEach((link) => {
        const key = link.dataset.navLink;
        const textNode = link.querySelector(".drawer-link-text");
        if (textNode && ui.nav[key]) {
          textNode.textContent = ui.nav[key];
        }
      });

      els.langButtons.forEach((btn) => {
        btn.setAttribute("aria-pressed", String(btn.dataset.langBtn === safeLang));
      });

      if (els.heroSection) els.heroSection.setAttribute("aria-label", ui.profileSectionLabel);
      if (els.heroAvatar) {
        els.heroAvatar.src = data.profile.avatar;
        els.heroAvatar.alt = ui.avatarAlt;
      }
      if (els.heroHandle) els.heroHandle.textContent = data.profile.handle;
      if (els.heroRole) els.heroRole.textContent = data.profile.role[safeLang];
      els.heroProjects.textContent = ui.viewProjects;
      els.heroContact.textContent = ui.getInTouch;

      if (els.aboutHeading) els.aboutHeading.textContent = ui.headings.about;
      if (els.aboutText) els.aboutText.textContent = data.about[safeLang];

      if (els.stackHeading) els.stackHeading.textContent = ui.headings.stack;
      if (els.projectsHeading) els.projectsHeading.textContent = ui.headings.projects;
      if (els.projectTabs) els.projectTabs.setAttribute("aria-label", ui.projectsTablistLabel);
      if (els.projectPrev) els.projectPrev.setAttribute("aria-label", ui.projectLabels.prev);
      if (els.projectNext) els.projectNext.setAttribute("aria-label", ui.projectLabels.next);
      if (els.dogEarTurn) {
        els.dogEarTurn.setAttribute("aria-label", ui.turnPageLabel);
        els.dogEarTurn.setAttribute("title", ui.projectLabels.next);
      }

      if (els.contactHeading) els.contactHeading.textContent = ui.headings.contact;
      if (els.contactSubtitle) els.contactSubtitle.textContent = ui.contactSubtitle;
      if (els.footerNote) els.footerNote.textContent = ui.footerNote;

      renderStack();
      renderActiveProject();
      renderContacts();
    }

    /* ---------- Accessible Sandwich Drawer Controller ---------- */
    function getDrawerFocusables() {
      if (!els.navDrawer) return [];
      return Array.from(
        els.navDrawer.querySelectorAll(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      );
    }

    function setBackgroundInert(isInert) {
      [els.siteHeader, els.pageStage].forEach((node) => {
        if (!node) return;
        if ("inert" in node) {
          node.inert = isInert;
        }
      });
    }

    function openDrawer() {
      if (state.drawerOpen) return;
      state.drawerOpen = true;
      clearTimeout(state.backdropTimer);
      const ui = data.ui[state.lang];

      document.body.classList.add("drawer-open");
      setBackgroundInert(true);

      if (els.drawerBackdrop) {
        els.drawerBackdrop.hidden = false;
        requestAnimationFrame(() => {
          if (state.drawerOpen && els.drawerBackdrop) {
            els.drawerBackdrop.classList.add("is-visible");
          }
        });
      }
      if (els.navDrawer) {
        els.navDrawer.classList.add("is-open");
        els.navDrawer.setAttribute("aria-hidden", "false");
      }
      if (els.menuToggle) {
        els.menuToggle.setAttribute("aria-expanded", "true");
        els.menuToggle.setAttribute("aria-label", ui.closeMenuLabel);
      }
      if (els.drawerClose) {
        els.drawerClose.focus({ preventScroll: true });
      }
    }

    function closeDrawer(focusTarget) {
      if (!state.drawerOpen) return;
      state.drawerOpen = false;
      clearTimeout(state.backdropTimer);
      const ui = data.ui[state.lang];

      document.body.classList.remove("drawer-open");
      setBackgroundInert(false);

      if (focusTarget === "toggle" && els.menuToggle) {
        els.menuToggle.focus({ preventScroll: true });
      } else if (focusTarget && typeof focusTarget.focus === "function") {
        if (!focusTarget.hasAttribute("tabindex")) {
          focusTarget.setAttribute("tabindex", "-1");
        }
        focusTarget.focus({ preventScroll: true });
      } else if (els.menuToggle) {
        els.menuToggle.focus({ preventScroll: true });
      }

      if (els.navDrawer) {
        els.navDrawer.classList.remove("is-open");
        els.navDrawer.setAttribute("aria-hidden", "true");
      }
      if (els.drawerBackdrop) {
        els.drawerBackdrop.classList.remove("is-visible");
        if (prefersReducedMotion) {
          els.drawerBackdrop.hidden = true;
        } else {
          state.backdropTimer = window.setTimeout(() => {
            if (!state.drawerOpen && els.drawerBackdrop) {
              els.drawerBackdrop.hidden = true;
            }
          }, 280);
        }
      }
      if (els.menuToggle) {
        els.menuToggle.setAttribute("aria-expanded", "false");
        els.menuToggle.setAttribute("aria-label", ui.openMenuLabel);
      }
    }

    /* ---------- Smooth Card Foreground Layering (CSS handles silky scale/lift/brightness) ---------- */
    function attachCardElevation(wrap) {
      function promote() {
        stackTopZ += 1;
        wrap.style.zIndex = String(stackTopZ);
      }

      wrap.addEventListener("pointerenter", promote);
      wrap.addEventListener("focusin", promote);
    }

    function initStarfield() {
      const canvas = els.starfield;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      let stars = [];
      let width = 0;
      let height = 0;
      let rafId = null;

      function seedStars() {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const host = canvas.parentElement;
        width = host ? host.clientWidth : window.innerWidth;
        height = host ? host.clientHeight : 490;
        canvas.width = Math.floor(width * dpr);
        canvas.height = Math.floor(height * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        const count = Math.min(130, Math.max(55, Math.floor((width * height) / 5600)));
        stars = Array.from({ length: count }, () => ({
          x: Math.random() * width,
          y: Math.random() * height,
          r: Math.random() * 1.35 + 0.35,
          baseAlpha: Math.random() * 0.62 + 0.2,
          phase: Math.random() * Math.PI * 2,
          speed: Math.random() * 0.012 + 0.004,
          tint: Math.random() > 0.74 ? "#ffd7e9" : Math.random() > 0.8 ? "#ffe5a6" : "#ffffff",
        }));
      }

      function draw(frameTime) {
        ctx.clearRect(0, 0, width, height);
        for (let i = 0; i < stars.length; i += 1) {
          const s = stars[i];
          const twinkle = prefersReducedMotion
            ? 0
            : Math.sin(frameTime * 0.0012 * (s.speed * 100) + s.phase) * 0.24;
          ctx.globalAlpha = Math.max(0.06, Math.min(0.88, s.baseAlpha + twinkle));
          ctx.fillStyle = s.tint;
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;

        if (!prefersReducedMotion) {
          rafId = window.requestAnimationFrame(draw);
        }
      }

      seedStars();
      draw(0);

      let resizeTimer = null;
      window.addEventListener("resize", () => {
        clearTimeout(resizeTimer);
        resizeTimer = window.setTimeout(() => {
          if (rafId) window.cancelAnimationFrame(rafId);
          seedStars();
          draw(0);
        }, 160);
      });
    }

    function initLampsAndHeader() {
      let pointerX = 0;
      let pointerY = 0;

      function updateVisuals() {
        const scrollY = window.scrollY || 0;
        if (els.siteHeader) {
          els.siteHeader.classList.toggle("is-scrolled", scrollY > 18);
        }

        if (prefersReducedMotion) return;

        els.lamps.forEach((lamp) => {
          if (lamp.classList.contains("has-webgl")) return;
          const depth = Number(lamp.dataset.parallax || 0.04);
          const isTopRight = lamp.classList.contains("vintage-lamp--top-right");
          const tx = (pointerX * depth * 260).toFixed(1);
          const ty = (pointerY * depth * 180 + scrollY * depth * 0.65).toFixed(1);
          lamp.style.transform = `translate3d(${tx}px, ${ty}px, 0)`;

          const rig = lamp.querySelector(".lamp-rig");
          if (rig) {
            const baseRx = isTopRight ? 16 : -14;
            const baseRy = isTopRight ? -18 : 18;
            const rx = (baseRx - pointerY * 14).toFixed(2);
            const ry = (baseRy + pointerX * 16).toFixed(2);
            rig.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg)`;
          }
        });
      }

      window.addEventListener("scroll", updateVisuals, { passive: true });
      if (!prefersReducedMotion) {
        window.addEventListener(
          "pointermove",
          (e) => {
            if (e.pointerType === "touch") return;
            pointerX = e.clientX / window.innerWidth - 0.5;
            pointerY = e.clientY / window.innerHeight - 0.5;
            updateVisuals();
          },
          { passive: true }
        );
      }
      updateVisuals();
    }

    function initScrollReveal() {
      const revealEls = Array.from(document.querySelectorAll(".reveal"));
      if (prefersReducedMotion || typeof IntersectionObserver === "undefined") {
        revealEls.forEach((el) => el.classList.add("is-visible"));
        return;
      }

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
      );

      revealEls.forEach((el) => observer.observe(el));
    }

    /* ---------- Event Wiring ---------- */
    if (els.projectImage) {
      els.projectImage.addEventListener("error", () => {
        const project = data.projects[state.activeProjectIndex];
        els.projectImage.hidden = true;
        if (els.projectImageFallback) {
          els.projectImageFallback.textContent = project ? project.title[state.lang] : "";
          els.projectImageFallback.hidden = false;
        }
      });
    }

    if (els.menuToggle) {
      els.menuToggle.addEventListener("click", () => {
        if (state.drawerOpen) {
          closeDrawer("toggle");
        } else {
          openDrawer();
        }
      });
    }

    if (els.drawerClose) {
      els.drawerClose.addEventListener("click", () => closeDrawer("toggle"));
    }

    if (els.drawerBackdrop) {
      els.drawerBackdrop.addEventListener("click", () => closeDrawer("toggle"));
    }

    els.navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        const href = link.getAttribute("href") || "";
        const target = href.startsWith("#") ? document.querySelector(href) : null;
        closeDrawer(target || "toggle");
      });
    });

    els.langButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextLang = btn.dataset.langBtn;
        if (nextLang && nextLang !== state.lang) {
          applyLanguage(nextLang, true);
        }
      });
    });

    document.addEventListener("keydown", (event) => {
      if (!state.drawerOpen) return;

      if (event.key === "Escape") {
        event.preventDefault();
        closeDrawer("toggle");
        return;
      }

      if (event.key === "Tab") {
        const focusables = getDrawerFocusables();
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    });

    if (els.projectPrev) {
      els.projectPrev.addEventListener("click", () => selectProject(state.activeProjectIndex - 1, false));
    }
    if (els.projectNext) {
      els.projectNext.addEventListener("click", () => selectProject(state.activeProjectIndex + 1, false));
    }
    if (els.dogEarTurn) {
      els.dogEarTurn.addEventListener("click", () => selectProject(state.activeProjectIndex + 1, false));
    }

    /* ---------- Bootstrap ---------- */
    applyLanguage(state.lang, false);
    initStarfield();
    initLampsAndHeader();
    initScrollReveal();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initApp);
  } else {
    initApp();
  }
})();
