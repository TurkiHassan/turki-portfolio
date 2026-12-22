/* ==========================================================================
   The night sky
   - Every star is painted in short impasto strokes, to match the landscape.
   - The seven web works sit on the seven brightest stars of the Pleiades
     (الثريّا), at their real relative positions. Scroll flies between them.
   Without this script, with reduced motion, or on very short screens, the
   works stay a plain readable list.
   ========================================================================== */

(() => {
  "use strict";

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const clamp = (n, a = 0, b = 1) => Math.max(a, Math.min(b, n));
  const lerp = (a, b, t) => a + (b - a) * t;
  const smooth = (a, b, v) => {
    const t = clamp((v - a) / (b - a));
    return t * t * (3 - 2 * t);
  };
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");

  /* ------------------------------------------------------- painted stars */

  function random(seed) {
    return () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };
  }

  const WARM = ["#fffbe6", "#fff1b8", "#ffdf83", "#ffc94f", "#f3a93a"];
  const COOL = ["#dfe9ff", "#a9c3ff", "#7ea2f2", "#5a7fe0", "#8fd0e8"];

  // Rings of curved strokes: cream at the heart, gold, then blue into the night.
  function paintStar(size, seed, accent, from, to) {
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = size;
    const g = canvas.getContext("2d");
    const rnd = random(seed);
    const half = size / 2;
    g.translate(half, half);
    g.lineCap = "round";
    if (from < 0.1) {
      const glow = g.createRadialGradient(0, 0, 0, 0, 0, half * 0.62);
      glow.addColorStop(0, "#fffbe0");
      glow.addColorStop(0.22, "#ffe28ce6");
      glow.addColorStop(0.55, "#f2a83a66");
      glow.addColorStop(1, "#f2a83a00");
      g.fillStyle = glow;
      g.fillRect(-half, -half, size, size);
    }
    for (let r = from; r < to; r += 0.021) {
      const count = Math.round(5 + r * 46);
      for (let i = 0; i < count; i++) {
        const angle = (i / count) * Math.PI * 2 + rnd() * 0.5;
        const sweep = (0.2 + rnd() * 0.32) * (0.5 / (r + 0.28));
        const radius = (r + (rnd() - 0.5) * 0.024) * half;
        const drift = (rnd() - 0.35) * 0.05 * half;
        const warmth = 1 - smooth(0.36, 0.92, r + (rnd() - 0.5) * 0.3);
        const set = rnd() < warmth ? WARM : COOL;
        const step = Math.floor(clamp(r * 1.35 + (rnd() - 0.5) * 0.45, 0, 0.99) * set.length);
        g.strokeStyle = r > 0.3 && rnd() < 0.2 ? accent : set[step];
        g.globalAlpha = (0.5 + rnd() * 0.5) * Math.pow(1 - r / 1.02, 0.6);
        g.lineWidth = half * (0.014 + rnd() * 0.02);
        g.beginPath();
        for (let k = 0; k <= 7; k++) {
          const a = angle + (sweep * k) / 7;
          const q = radius + (drift * k) / 7;
          g[k ? "lineTo" : "moveTo"](Math.cos(a) * q, Math.sin(a) * q);
        }
        g.stroke();
      }
    }
    return canvas;
  }

  function mountStar(el, index) {
    const size = innerWidth < 760 ? 380 : 560;
    const accent = getComputedStyle(el).getPropertyValue("--accent").trim() || "#ffd479";
    const outer = paintStar(size, 71 + index * 131, accent, 0.3, 0.97);
    const inner = paintStar(size, 19 + index * 97, accent, 0.03, 0.5);
    outer.className = "star-outer";
    inner.className = "star-inner";
    el.append(outer, inner);
  }

  const stars = $$("[data-star]");
  const starObserver = new IntersectionObserver(
    (entries) =>
      entries.forEach((entry) => {
        if (entry.isIntersecting && !entry.target.firstChild) {
          mountStar(entry.target, stars.indexOf(entry.target));
        }
        entry.target.classList.toggle("is-near", entry.isIntersecting);
      }),
    { rootMargin: "60% 0px" }
  );
  stars.forEach((el) => starObserver.observe(el));

  /* ------------------------------------------------------- the Pleiades */

  // Offsets from Alcyone in degrees of sky, east to the left as it is seen:
  // Merope, Electra, Taygeta, Maia, Alcyone, Atlas, Pleione.
  const PLEIADES = [
    [0.264, 0.157], [0.595, -0.008], [0.519, -0.362], [0.378, -0.263],
    [0, 0], [-0.383, 0.052], [-0.389, -0.032],
  ];
  const MAGNITUDE = [0.8, 0.92, 0.78, 0.9, 1.2, 0.94, 0.7];

  const section = $("#websites");
  const stage = $("#skyStage");
  const head = $("#skyHead");
  const works = $$(".project", section);
  const nodes = $$(".node", section);
  const cards = works.map((w) => $(".project-shot", w));
  const texts = works.map((w) => $(".project-copy", w));
  const traced = $("#skyTraced");
  const dim = $("#skyDim");
  const LEAD = 1.15;
  const STEP = 0.85;
  const LAST = works.length - 1;

  let on = false, w = 1, h = 1, portrait = false, short = false, sky = [], unit = 1, sectionTop = 0;
  let shown = -1, target = -1, raf = 0, active = -1;

  const anchors = works.map((work, i) => {
    const a = document.createElement("span");
    a.className = "sky-anchor";
    a.dataset.id = work.id;
    a.style.setProperty("--at", LEAD + STEP * i);
    return a;
  });

  function measure() {
    const want = !reduced.matches && innerHeight >= 540;
    if (want !== on) {
      on = want;
      section.classList.toggle("is-sky", on);
      // In the sky the works share one pinned stage, so links such as
      // #p-alc need a scroll position rather than an element to land on.
      works.forEach((work, i) => {
        const id = anchors[i].dataset.id;
        if (on) { work.removeAttribute("id"); anchors[i].id = id; section.prepend(anchors[i]); }
        else { anchors[i].remove(); work.id = id; }
      });
      if (!on) {
        [...cards, ...texts, ...works, head].forEach((el) => el.removeAttribute("style"));
        works.forEach((work) => { work.inert = false; });
        head.inert = false;
      }
    }
    if (!on) return;
    w = stage.clientWidth;
    h = stage.clientHeight;
    portrait = w < h * 0.95;
    // Phones with their browser bars showing: about 640–700px of height.
    short = portrait && h < 740;
    section.classList.toggle("is-short", short);
    // Upright screens see the cluster as it stands a few hours later.
    sky = PLEIADES.map(([x, y]) => (portrait ? [y, -x] : [x, y]));
    section.classList.toggle("is-portrait", portrait);
    unit = portrait
      ? Math.min((w * 0.72) / 0.52, (h * (short ? 0.46 : 0.5)) / 0.984)
      : Math.min((w * 0.64) / 0.984, (h * 0.5) / 0.52);
    sectionTop = section.getBoundingClientRect().top + scrollY;
    read();
    shown = target;
    render();
  }

  function read() {
    target = clamp(((scrollY - sectionTop) / h - LEAD) / STEP, -1.4, LAST + 1.2);
  }

  function place(el, x, y, extra = "") {
    el.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) ${extra}`;
  }

  function render() {
    const f = shown;
    const near = smooth(-0.72, -0.16, f) * (1 - smooth(LAST + 0.3, LAST + 0.9, f));
    const along = clamp(f, 0, LAST);
    const i = Math.min(LAST - 1, Math.floor(along));
    const t = smooth(0.26, 0.74, along - i);
    const rtl = document.documentElement.dir === "rtl";

    const middle = portrait ? [-0.1025, -0.103] : [0.103, -0.1025];
    const cx = lerp(middle[0], lerp(sky[i][0], sky[i + 1][0], t), near);
    const cy = lerp(middle[1], lerp(sky[i][1], sky[i + 1][1], t), near);
    const dive = (portrait ? 2.1 : 2.5) - 0.7 * Math.sin(Math.PI * t);
    const scale = unit * lerp(1, dive, near);
    const fx = lerp(w * 0.5, portrait ? w * 0.5 : w * (rtl ? 0.335 : 0.665), near);
    const fy = lerp(h * (short ? 0.69 : portrait ? 0.655 : 0.61), h * (short ? 0.262 : portrait ? 0.33 : 0.51), near);
    const at = sky.map(([x, y]) => [fx + (x - cx) * scale, fy + (y - cy) * scale]);
    const span = portrait ? w : Math.min(w * 0.6, h);

    // While a work is being read, the rest of the sky falls quiet behind it.
    const hush = near * smooth(0.6, 1, Math.max(t, 1 - t));
    dim.style.opacity = (1 - 0.85 * hush).toFixed(3);
    traced.style.opacity = (1 - 0.8 * hush).toFixed(3);

    works.forEach((work, k) => {
      const share = k === i ? 1 - t : k === i + 1 ? t : 0;
      const focus = share * near;
      const [x, y] = at[k];
      const size = lerp((portrait ? 92 : 132) * MAGNITUDE[k], span * (portrait ? 1.2 : 1.12), focus * focus);
      place(nodes[k], x, y);
      nodes[k].style.setProperty("--size", (size / 560).toFixed(4));
      nodes[k].style.setProperty("--label", (1 - smooth(0.05, 0.4, near)).toFixed(3));
      nodes[k].style.setProperty("--glow", lerp(1, 0.14, hush * (1 - focus)).toFixed(3));
      nodes[k].inert = near > 0.4;

      place(cards[k], x, y, `translate(-50%,-50%) scale(${lerp(0.16, 1, focus).toFixed(4)})`);
      cards[k].style.opacity = smooth(0.52, 0.86, focus).toFixed(3);
      const ink = smooth(0.62, 1, focus);
      texts[k].style.opacity = ink.toFixed(3);
      texts[k].style.setProperty("--shift", ((1 - ink) * (k > i || t < 0.5 ? 26 : -26)).toFixed(1) + "px");
      work.style.visibility = focus > 0.4 ? "visible" : "hidden";
      work.inert = focus < 0.6;
    });

    head.style.opacity = (1 - smooth(0.02, 0.34, near)).toFixed(3);
    head.style.visibility = near > 0.36 ? "hidden" : "visible";

    // The line that joins them is drawn as far as you have travelled.
    const done = f > LAST ? LAST : f < 0 ? 0 : i + t;
    const whole = Math.floor(done);
    const path = at.slice(0, whole + 1);
    if (whole < LAST) {
      path.push([lerp(at[whole][0], at[whole + 1][0], done - whole), lerp(at[whole][1], at[whole + 1][1], done - whole)]);
    }
    const points = (list) => list.map((p) => p.map((n) => n.toFixed(1)).join()).join(" ");
    traced.setAttribute("points", points(path));
    dim.setAttribute("points", points(at));

    const now = near > 0.4 ? Math.round(i + t) : -1;
    if (now !== active) {
      active = now;
      $$("[data-goto]", section).forEach((b) => {
        const here = Number(b.dataset.goto) === now;
        b.classList.toggle("is-here", here);
        if (here) b.setAttribute("aria-current", "true"); else b.removeAttribute("aria-current");
      });
      section.classList.toggle("is-diving", now >= 0);
    }
  }

  // A little inertia turns wheel steps into flight.
  function fly() {
    raf = 0;
    const gap = target - shown;
    shown = Math.abs(gap) < 0.0006 ? target : shown + gap * 0.16;
    render();
    if (shown !== target) raf = requestAnimationFrame(fly);
  }

  addEventListener("scroll", () => {
    if (!on) return;
    read();
    if (!raf && target !== shown) raf = requestAnimationFrame(fly);
  }, { passive: true });

  function go(index) {
    const behavior = reduced.matches ? "auto" : "smooth";
    if (on) scrollTo({ top: sectionTop + h * (LEAD + STEP * index), behavior });
    else works[index].scrollIntoView({ behavior, block: "center" });
  }

  $$("[data-goto]", section).forEach((b) =>
    b.addEventListener("click", () => go(Number(b.dataset.goto)))
  );

  addEventListener("keydown", (e) => {
    if (!on || e.altKey || e.ctrlKey || e.metaKey || !$("#lightbox").hidden) return;
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
    const inside = scrollY >= sectionTop - h * 0.25 && scrollY <= sectionTop + h * (LEAD + STEP * (LAST + 0.5));
    if (!inside) return;
    const from = target < -0.3 ? -1 : Math.round(target);
    const next = from + (e.key === "ArrowDown" ? 1 : -1);
    if (next < 0 || next > LAST) return;
    e.preventDefault();
    go(next);
  });

  measure();
  // Fonts, images and the language switch can all move the section.
  new ResizeObserver(measure).observe(document.body);
  addEventListener("resize", measure);
  reduced.addEventListener("change", measure);
  addEventListener("languagechange-ui", () => { if (on) render(); });
  // The browser resolves the hash before the anchors exist.
  if (on && /^#p-/.test(location.hash)) {
    const i = anchors.findIndex((a) => "#" + a.dataset.id === location.hash);
    if (i >= 0) addEventListener("load", () => scrollTo({ top: sectionTop + h * (LEAD + STEP * i), behavior: "instant" }));
  }
})();
