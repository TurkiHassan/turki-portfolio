/* ==========================================================================
   Turki — portfolio behaviour
   - Arabic is the authored default; the English dictionary lives here.
   - Scroll drives the work panel: active project, dock icon, thumbnail, glow.
   - Reading progress bar, keyboard project nav, Lightbox gallery, i18n, clock.
   ========================================================================== */

(() => {
  "use strict";

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  const PROJECTS = [
    {
      url: "https://www.iqudrah.com/",
      domain: "iqudrah.com",
      accent: "#34d399",
      img: "assets/projects/qudrah.jpg",
      title: { ar: "قُدرة", en: "Qudrah" },
      sub: { ar: "تدريب · ويب", en: "Training · Web" },
    },
    {
      url: "https://alcjourney.com/",
      domain: "alcjourney.com",
      accent: "#2dd4bf",
      img: "assets/projects/alc.jpg",
      title: { ar: "رحلة ALC", en: "ALC Journey" },
      sub: { ar: "منصة · تعلّم", en: "Platform · Learning" },
    },
    {
      url: "https://pdfreader-alpha.vercel.app/",
      domain: "pdfreader-alpha.vercel.app",
      accent: "#f59e0b",
      img: "assets/projects/pdfreader.jpg",
      title: { ar: "قارئ PDF", en: "PDF Reader" },
      sub: { ar: "أدوات · ويب", en: "Tools · Web" },
    },
    {
      url: "https://ai-a2z.dev/",
      domain: "ai-a2z.dev",
      accent: "#38bdf8",
      img: "assets/projects/aia2z.jpg",
      title: { ar: "هندسة الذكاء الاصطناعي", en: "AI Engineering" },
      sub: { ar: "منهج · ذكاء اصطناعي", en: "Curriculum · AI" },
    },
    {
      url: "https://turkihanan1-arch.github.io/python-academy-605/",
      domain: "python-academy-605",
      accent: "#3fe0ff",
      img: "assets/projects/python.jpg",
      title: { ar: "بايثون أكاديمي", en: "Python Academy" },
      sub: { ar: "منهج · بايثون", en: "Curriculum · Python" },
    },
    {
      url: "https://madarij-schools.madarij-turki.workers.dev/",
      domain: "madarij-schools.workers.dev",
      accent: "#60a5fa",
      img: "assets/projects/madarij.jpg",
      title: { ar: "مدارج", en: "Madarij" },
      sub: { ar: "تعليم خاص · ويب", en: "Special Education · Web" },
    },
    {
      url: "https://nahj-seven.vercel.app/",
      domain: "nahj-seven.vercel.app",
      accent: "#6d7dff",
      img: "assets/projects/nahj.jpg",
      title: { ar: "نهج", en: "Nahj" },
      sub: { ar: "دورة · بناء بالذكاء الاصطناعي", en: "Course · Building with AI" },
    },
  ];

  const MOBILE_APPS = {
    azm: {
      url: "https://apps.apple.com/sa/app/id6840415066",
      title: { ar: "عزم — تمارين القوة", en: "Azm — Strength Training" },
      sub: { ar: "تطبيق iPhone · متاح على App Store", en: "iPhone App · Available on the App Store" },
      shots: [
        "assets/apps/azm-1.webp",
        "assets/apps/azm-2.webp",
        "assets/apps/azm-3.webp",
      ],
    },
    alc: {
      url: "https://apps.apple.com/sa/app/alc/id6797230471",
      title: { ar: "ALC — رحلة تعلّم الإنجليزية", en: "ALC — English Learning Journey" },
      sub: { ar: "تطبيق iPhone · متاح على App Store", en: "iPhone App · Available on the App Store" },
      shots: [
        "assets/apps/alc-1.webp",
        "assets/apps/alc-2.webp",
        "assets/apps/alc-3.webp",
      ],
    },
    pdf: {
      url: "https://apps.apple.com/sa/app/id6803495052",
      title: { ar: "مستخرج PDF", en: "PDF Extractor" },
      sub: { ar: "تطبيق iPhone · متاح على App Store", en: "iPhone App · Available on the App Store" },
      shots: [
        "assets/apps/pdf-1.webp",
        "assets/apps/pdf-2.webp",
        "assets/apps/pdf-3.webp",
      ],
    },
  };

  const EN = {
    "landscape.replay": "Replay the signature",
    "ui.skip": "Skip to content",
    "ui.langTarget": "عربي",
    "ui.langAria": "Switch to Arabic",
    "ui.shots3": "3 screens",
    "ui.open": "Open",
    "ui.close": "Close preview",
    "ui.prev": "Previous screen",
    "ui.next": "Next screen",

    "brand.name": "Turki",

    "hero.kicker": "Seven web works, three iOS apps — and just getting started",
    "hero.title": "Building what Arabic <em>deserves</em>.",
    "hero.for": "For",
    "hero.lede":
      "Every product here started with a real need that deserved a thoughtful Arabic tool — so I built it myself. Seven web apps and three iOS apps live on the App Store today, and the story is only beginning.",
    "hero.cta1": "Explore the work",
    "hero.ctaWeb": "Web projects",
    "hero.cta2": "Vision",

    "apps.eyebrow": "Mobile Apps · App Store",
    "apps.title": "Three iOS apps, <em>built for daily use</em>.",
    "apps.lede":
      "Native SwiftUI iPhone apps crafted Arabic-first to feel fast, offline-ready, and natural in your pocket — all live on the App Store.",

    "app.storeCta": "App Store",
    "app.azm.previewAria": "Preview Azm app screenshots",
    "app.azm.title": "Azm",
    "app.azm.sub": "Strength training & nutrition",
    "app.azm.body":
      "Knows what you are lifting before you ask: pre-filled weights, automatic warm-ups, one-tap rest timer with Live Activity, Widgets, and full Apple Health sync.",
    "app.azm.c1": "SwiftUI",
    "app.azm.c2": "Apple Health",
    "app.azm.c3": "Live Activity",

    "app.alc.previewAria": "Preview ALC app screenshots",
    "app.alc.title": "ALC",
    "app.alc.sub": "Curriculum & podcast in one app",
    "app.alc.body":
      "Brings the entire ALC English curriculum together with spaced-repetition flashcards and lesson-matched podcast episodes — ready online or offline.",
    "app.alc.c1": "30 Books",
    "app.alc.c2": "Lesson Podcast",
    "app.alc.c3": "Works Offline",

    "app.pdf.previewAria": "Preview PDF Extractor app screenshots",
    "app.pdf.title": "PDF Extractor",
    "app.pdf.sub": "Editable text & tables from PDF",
    "app.pdf.body":
      "Turns Arabic and English PDFs and scanned pages into clean, searchable, editable Markdown or plain text — plus quick merge and split tools on iPhone.",
    "app.pdf.c1": "Arabic & English",
    "app.pdf.c2": "Markdown",
    "app.pdf.c3": "Merge & Split",

    "web.eyebrow": "Web Projects · 7 Works",
    "web.title": "Running in the browser, <em>nothing to install</em>.",
    "web.hint": "Scroll or navigate with arrow keys",

    "mac.menu1": "File",
    "mac.menu2": "Edit",
    "mac.menu3": "View",
    "mac.menu4": "Window",
    "mac.menu5": "Help",
    "mac.live": "Open to collaborate",

    "dock.nav": "Turki's web works",
    "social.nav": "My accounts",

    "proj.1.kicker": "Training · Web",
    "proj.1.title": "Qudrah, <em>practice built like exam day</em>",
    "proj.1.body":
      "An aptitude-test question bank that explains why an answer falls short before revealing the right one, followed by a timed full simulation so exam day feels familiar.",
    "proj.1.cta": "Open Qudrah",
    "proj.1.nav": "Qudrah — go to the section",

    "proj.2.kicker": "Platform · Learning",
    "proj.2.title": "ALC Journey, <em>English with a clear method</em>",
    "proj.2.body":
      "The full ALC curriculum in the browser: thirty books, five thousand words with audio and examples, and spaced-repetition flashcards tied directly to each lesson.",
    "proj.2.cta": "Open ALC Journey",
    "proj.2.nav": "ALC Journey — go to the section",

    "proj.3.kicker": "Tools · Web",
    "proj.3.title": "PDF Reader, <em>your text freed from the file</em>",
    "proj.3.body":
      "Extracts text and tables accurately from Arabic and English PDFs and hands them back ready to edit and export right inside your browser.",
    "proj.3.cta": "Open PDF Reader",
    "proj.3.nav": "PDF Reader — go to the section",

    "proj.4.kicker": "Curriculum · AI",
    "proj.4.title": "AI Engineering, <em>from first principles</em>",
    "proj.4.body":
      "503 progressive lessons taking you from fundamentals to a model you train and evaluate yourself — explained clearly in Arabic with interactive in-page experiments.",
    "proj.4.cta": "Open the curriculum",
    "proj.4.nav": "AI Engineering — go to the section",

    "proj.5.kicker": "Curriculum · Python",
    "proj.5.title": "Python Academy, <em>code from line one</em>",
    "proj.5.body":
      "Six units and 36 lessons in Python for Data Science, taught in clear Arabic with 16 coding challenges graded automatically inside the browser.",
    "proj.5.cta": "Open Python Academy",
    "proj.5.nav": "Python Academy — go to the section",

    "proj.6.kicker": "Special Education · Web",
    "proj.6.title": "Madarij, <em>every plan starts with the child</em>",
    "proj.6.body":
      "An Arabic platform for learning-difficulties teachers to manage individualized plans, run reading comprehension and fluency probes, and print family progress reports.",
    "proj.6.cta": "Open Madarij",
    "proj.6.nav": "Madarij — go to the section",

    "proj.7.kicker": "Course · Building with AI",
    "proj.7.title": "Nahj, <em>say it in Arabic, see it as a website</em>",
    "proj.7.body":
      "A free Arabic course that takes complete beginners from zero to a live website built with Claude Code or Codex: every step shows the command, where to type it, and a result you can check on your own screen.",
    "proj.7.cta": "Open Nahj",
    "proj.7.nav": "Nahj — go to the section",

    "p1.name": "Qudrah",
    "p2.name": "ALC Journey",
    "p3.name": "PDF Reader",
    "p4.name": "AI Engineering",
    "p5.name": "Python Academy",
    "p6.name": "Madarij",
    "p7.name": "Nahj",

    ribbon:
      "Arabic first<i></i>Method before interface<i></i>Learn to build<i></i>Build to teach<i></i>Focused v1, complete value<i></i>From first idea to live product<i></i>",

    "vision.eyebrow": "Vision",
    "vision.title": "Arabic is not waiting for someone to translate the future, <em>but for someone to craft it in Arabic</em>.",
    "vision.body":
      "Every work here answered a genuine need. The goal is for these tools to connect into one coherent path — guiding Arabic learners from their first step to real mastery, respecting their mind, language, and time.",
    "vision.qlabel": "Lines I return to",
    "q1.t": "The limits of my language are the limits of my world.",
    "q1.a": "Ludwig Wittgenstein",
    "q1.s": "Tractatus Logico-Philosophicus",
    "q2.t": "No wind favours a ship without a destination.",
    "q2.a": "Seneca",
    "q2.s": "Letters to Lucilius",
    "q3.t": "Resolve comes in the measure of the resolute,<br>and noble deeds in the measure of the noble.",
    "q3.a": "Al-Mutanabbi",
    "q3.s": "From his ode to Sayf al-Dawla",

    "notes.eyebrow": "Notebook",
    "notes.title": "Principles <em>I return to</em>.",
    "notes.body": "Brief notes from building these products, revisited whenever the path gets noisy.",
    "notes.n1.t": "Why I start with the method before the interface",
    "notes.n1.b":
      "A polished interface makes a weak lesson easier to click through, never deeper to learn from. I write the question and explanation first; the screen only comes once the lesson holds up on paper.",
    "notes.n2.t": "Arabisation is not literal translation",
    "notes.n2.b":
      '"Submit" is not always "إرسال", and "Quiz" is not always "اختبار". I write each phrase as if it were born in Arabic, keeping the English term only when it is the true name.',
    "notes.n3.t": "A concise first release, with complete value",
    "notes.n3.b":
      "Version one does not need every feature — only a complete learning experience: the learner arrives, understands, makes a mistake, gets clarity, and returns. Everything else can wait.",

    "footer.mark": "Turki · 2026",
  };

  const TITLES = {
    ar: "تركي — أبني للعربية ما تستحقه",
    en: "Turki — Building what Arabic deserves",
  };
  const DESCRIPTIONS = {
    ar: "سبعة مواقع عربية وثلاثة تطبيقات على App Store، وطموح أكبر: أن يجد كل متعلّم عربي أداته بلغته، من الخطوة الأولى إلى الإتقان.",
    en: "Seven live Arabic web apps and three iOS apps on the App Store — built Arabic-first from first step to mastery.",
  };

  const ROTATOR = {
    ar: ["المتعلّم الطموح", "المعلّم صاحب المنهج", "المطوّر العربي", "الجيل القادم"],
    en: ["the ambitious learner", "the teacher with a method", "the Arab developer", "the next generation"],
  };

  const html = document.documentElement;
  const reduceMotion = (() => {
    try {
      return matchMedia("(prefers-reduced-motion: reduce)").matches;
    } catch (e) {
      return false;
    }
  })();

  let lang = html.lang === "en" ? "en" : "ar";

  const arText = new Map();
  const arAria = new Map();

  $$("[data-i18n]").forEach((el) => arText.set(el.dataset.i18n, el.innerHTML));
  $$("[data-i18n-aria]").forEach((el) =>
    arAria.set(el.dataset.i18nAria, el.getAttribute("aria-label") || "")
  );

  /* --------------------------------------------------------------- language */

  function applyStrings() {
    $$("[data-i18n]").forEach((el) => {
      const key = el.dataset.i18n;
      const value = lang === "ar" ? arText.get(key) : EN[key];
      if (typeof value === "string") el.innerHTML = value;
    });
    $$("[data-i18n-aria]").forEach((el) => {
      const key = el.dataset.i18nAria;
      const value = lang === "ar" ? arAria.get(key) : EN[key];
      if (value) el.setAttribute("aria-label", value);
    });

    document.title = TITLES[lang];
    const desc = $('meta[name="description"]');
    if (desc) desc.setAttribute("content", DESCRIPTIONS[lang]);
    const ogTitle = $('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute("content", TITLES[lang]);
    const ogDesc = $('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute("content", DESCRIPTIONS[lang]);

    html.lang = lang;
    html.dir = lang === "ar" ? "rtl" : "ltr";
  }

  /* ---------------------------------------------------------- heading split */

  function splitHeadings() {
    if (reduceMotion) return;
    $$("h1[data-reveal], h2[data-reveal]").forEach((heading) => {
      if (heading.querySelector(".w")) {
        heading.dataset.split = "";
        return;
      }
      const frag = document.createDocumentFragment();
      let index = 0;

      const walk = (node, target) => {
        Array.from(node.childNodes).forEach((child) => {
          if (child.nodeType === Node.TEXT_NODE) {
            child.textContent.split(/(\s+)/).forEach((part) => {
              if (!part) return;
              if (/^\s+$/.test(part)) {
                target.appendChild(document.createTextNode(part));
                return;
              }
              const word = document.createElement("span");
              word.className = "w";
              word.style.setProperty("--i", index++);
              const inner = document.createElement("span");
              inner.className = "wi";
              inner.textContent = part;
              word.appendChild(inner);
              target.appendChild(word);
            });
          } else if (child.nodeType === Node.ELEMENT_NODE) {
            const clone = child.cloneNode(false);
            target.appendChild(clone);
            walk(child, clone);
          }
        });
      };

      walk(heading, frag);
      heading.replaceChildren(frag);
      heading.dataset.split = "";
    });
  }

  /* --------------------------------------------------------------- reveal */

  let revealObserver = null;

  function initReveal() {
    const items = $$("[data-reveal]");
    if (reduceMotion || !("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("is-in"));
      return;
    }
    if (!revealObserver) {
      revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("is-in");
            revealObserver.unobserve(entry.target);
          });
        },
        { rootMargin: "0px 0px -8% 0px", threshold: 0.04 }
      );
    }
    items.forEach((el) => {
      if (!el.classList.contains("is-in")) revealObserver.observe(el);
    });
  }

  /* ----------------------------------------------------------------- clock */

  function hhmm(timeZone) {
    try {
      return new Intl.DateTimeFormat("en-GB", {
        timeZone,
        hour: "2-digit",
        minute: "2-digit",
        hourCycle: "h23",
      }).format(new Date());
    } catch (e) {
      return "--:--";
    }
  }

  function tick() {
    const clock = $("#menuClock");
    if (!clock) return;
    const time = hhmm("Asia/Riyadh");
    if (clock.textContent !== time) clock.textContent = time;
  }

  /* ------------------------------------------------------- scroll progress */

  const progressBar = $("#scrollProgress span");

  function updateProgress() {
    if (!progressBar) return;
    const max = Math.max(1, document.documentElement.scrollHeight - innerHeight);
    const ratio = Math.min(1, Math.max(0, scrollY / max));
    progressBar.style.transform = `scaleX(${ratio.toFixed(4)})`;
  }

  /* ---------------------------------------------------------- work panel */

  const macPanel = $("#macPanel");
  const webSection = $("#websites");
  const apps = $$(".app[data-project]");
  const screens = $$(".screen[data-screen]");
  const sections = $$(".project[data-project]");
  const tab = $("#screenTab");
  const tabDomain = $("#screenDomain");

  let current = -1;

  function updateTabAria(index) {
    if (!tab) return;
    const domain = PROJECTS[index].domain;
    tab.setAttribute(
      "aria-label",
      lang === "ar" ? `افتح ${domain} في تبويب جديد` : `Open ${domain} in a new tab`
    );
  }

  function setActive(next) {
    const index = Math.max(0, Math.min(PROJECTS.length - 1, Number(next) || 0));
    if (index === current) return;
    current = index;
    updateTabAria(index);
    const project = PROJECTS[index];

    if (macPanel && project.accent) {
      macPanel.style.setProperty("--accent", project.accent);
    }

    apps.forEach((app) => {
      const on = Number(app.dataset.project) === index;
      app.classList.toggle("is-active", on);
      if (on) app.setAttribute("aria-current", "true");
      else app.removeAttribute("aria-current");
    });

    screens.forEach((screen) => {
      screen.classList.toggle("is-on", Number(screen.dataset.screen) === index);
    });

    sections.forEach((section) => {
      section.classList.toggle("is-current", Number(section.dataset.project) === index);
    });

    if (tab) {
      tab.href = project.url;
      tab.title = project.domain;
    }
    if (tabDomain) tabDomain.textContent = project.domain;
  }

  let ticking = false;
  let lockUntil = 0;

  function updateActive() {
    if (!sections.length) return;
    const mid = innerHeight * 0.5;
    let best = 0;
    let bestDistance = Infinity;

    sections.forEach((section, index) => {
      const rect = section.getBoundingClientRect();
      const distance = Math.abs(rect.top + rect.height / 2 - mid);
      if (distance < bestDistance) {
        bestDistance = distance;
        best = index;
      }
    });

    setActive(best);
  }

  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      ticking = false;
      updateProgress();
      if (performance.now() < lockUntil) return;
      updateActive();
    });
  }

  function jumpToProject(index) {
    const clamped = Math.max(0, Math.min(PROJECTS.length - 1, index));
    const target = sections[clamped];
    if (!target) return;
    setActive(clamped);
    lockUntil = performance.now() + (reduceMotion ? 0 : 1200);
    target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
  }

  function initPanel() {
    apps.forEach((app) => {
      app.addEventListener("click", () => {
        setActive(Number(app.dataset.project));
        lockUntil = performance.now() + (reduceMotion ? 0 : 1800);
      });
    });

    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("scrollend", () => {
      updateProgress();
      updateActive();
    });
    addEventListener("resize", onScroll, { passive: true });
    addEventListener("load", () => {
      updateProgress();
      updateActive();
    });
    addEventListener("wheel", () => (lockUntil = 0), { passive: true });
    addEventListener("touchstart", () => (lockUntil = 0), { passive: true });

    // Keyboard navigation between web projects (ArrowUp / ArrowDown)
    addEventListener("keydown", (e) => {
      if (lb && !lb.hidden) return;
      const tag = document.activeElement?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
      if (!webSection) return;
      const rect = webSection.getBoundingClientRect();
      const inWebView = rect.top < innerHeight * 0.75 && rect.bottom > innerHeight * 0.25;
      if (!inWebView) return;
      const delta = e.key === "ArrowDown" ? 1 : -1;
      const next = current + delta;
      if (next < 0 || next >= PROJECTS.length) return;
      e.preventDefault();
      jumpToProject(next);
    });

    setActive(0);
    updateActive();
    updateProgress();
  }

  /* --------------------------------------------------------------- lightbox */

  const lb = $("#lightbox");
  const lbTitle = $("#lbTitle");
  const lbSub = $("#lbSub");
  const lbVisit = $("#lbVisit");
  const lbVisitLabel = $("#lbVisitLabel");
  const lbMedia = $("#lbMedia");
  const lbImg = $("#lbImg");
  const lbPrev = $("#lbPrev");
  const lbNext = $("#lbNext");
  const lbDots = $("#lbDots");

  let lbState = null;

  function renderLightboxSlide() {
    if (!lbState) return;
    const { shots, index } = lbState;
    lbImg.src = shots[index];
    lbImg.alt = lbState.title;
    const multi = shots.length > 1;
    lbPrev.hidden = !multi;
    lbNext.hidden = !multi;
    lbDots.hidden = !multi;
    if (multi) {
      Array.from(lbDots.children).forEach((dot, i) => {
        dot.classList.toggle("is-on", i === index);
      });
    }
  }

  function openLightbox({ title, sub, url, visitLabel, shots, isPhone }) {
    if (!lb) return;
    lbState = { title, sub, url, shots, index: 0, isPhone };
    lbTitle.textContent = title;
    lbSub.textContent = sub;
    lbVisit.href = url;
    lbVisitLabel.textContent = visitLabel;
    lbMedia.classList.toggle("is-phone", Boolean(isPhone));

    lbDots.replaceChildren();
    if (shots.length > 1) {
      shots.forEach((_, i) => {
        const dot = document.createElement("button");
        dot.type = "button";
        dot.addEventListener("click", () => {
          lbState.index = i;
          renderLightboxSlide();
        });
        lbDots.appendChild(dot);
      });
    }

    renderLightboxSlide();
    lb.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    if (!lb || lb.hidden) return;
    lb.hidden = true;
    lbState = null;
    document.body.style.overflow = "";
  }

  function stepLightbox(delta) {
    if (!lbState || lbState.shots.length < 2) return;
    const len = lbState.shots.length;
    lbState.index = (lbState.index + delta + len) % len;
    renderLightboxSlide();
  }

  function initLightbox() {
    $$("[data-lightbox-web]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.lightboxWeb);
        const p = PROJECTS[idx];
        if (!p) return;
        openLightbox({
          title: p.title[lang],
          sub: p.sub[lang],
          url: p.url,
          visitLabel: lang === "ar" ? "افتح الموقع" : "Open site",
          shots: [p.img],
          isPhone: false,
        });
      });
    });

    $$("[data-lightbox-app]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const app = MOBILE_APPS[btn.dataset.lightboxApp];
        if (!app) return;
        openLightbox({
          title: app.title[lang],
          sub: app.sub[lang],
          url: app.url,
          visitLabel: "App Store",
          shots: app.shots,
          isPhone: true,
        });
      });
    });

    $$("[data-lb-close]").forEach((el) => el.addEventListener("click", closeLightbox));
    lbPrev?.addEventListener("click", () => stepLightbox(-1));
    lbNext?.addEventListener("click", () => stepLightbox(1));

    addEventListener("keydown", (e) => {
      if (!lb || lb.hidden) return;
      if (e.key === "Escape") closeLightbox();
      else if (e.key === "ArrowLeft") stepLightbox(lang === "ar" ? 1 : -1);
      else if (e.key === "ArrowRight") stepLightbox(lang === "ar" ? -1 : 1);
    });
  }

  /* --------------------------------------------------------------- rotator */

  let rotIndex = 0;
  let rotTimer = null;

  function rotatorWord() {
    return $("#rotator .rotator-word");
  }

  function renderRotator() {
    const word = rotatorWord();
    if (word) word.textContent = ROTATOR[lang][rotIndex % ROTATOR[lang].length];
  }

  function stepRotator() {
    const word = rotatorWord();
    if (!word) return;
    word.classList.add("is-out");
    setTimeout(() => {
      rotIndex = (rotIndex + 1) % ROTATOR[lang].length;
      renderRotator();
      word.classList.remove("is-out");
      word.classList.add("is-in-start");
      void word.offsetWidth;
      word.classList.remove("is-in-start");
    }, 380);
  }

  function initRotator() {
    renderRotator();
    if (reduceMotion || rotTimer) return;
    rotTimer = setInterval(() => {
      if (!document.hidden) stepRotator();
    }, 2800);
  }

  /* ------------------------------------------------------------------ lang */

  function setLang(next, persist = true) {
    lang = next === "en" ? "en" : "ar";
    applyStrings();
    updateTabAria(current < 0 ? 0 : current);
    splitHeadings();
    renderRotator();
    tick();
    if (persist) {
      try {
        localStorage.setItem("lang", lang);
      } catch (e) {}
    }
    initReveal();
    window.__ready = true;
    html.classList.remove("lang-pending");
  }

  function toggleLang() {
    setLang(lang === "ar" ? "en" : "ar");
  }

  /* ------------------------------------------------------------------ init */

  setLang(lang, false);
  initPanel();
  initLightbox();
  initRotator();

  $("#langSwitch")?.addEventListener("click", toggleLang);
  $("#handle")?.addEventListener("click", toggleLang);

  tick();
  setInterval(tick, 1000);

  window.__ready = true;
  html.classList.remove("lang-pending");
})();
