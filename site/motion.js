/* ==========================================================================
   Көпір — motion (after the "Nova" reference)
   GSAP + ScrollTrigger + Lenis, all served from vendor/. app.js renders a
   view and calls Motion.page(); every page-level trigger is torn down and
   rebuilt there, so routes never leak tweens into each other.
   Without the libraries, or with reduced motion, the page shows its
   finished state.
   ========================================================================== */
(function () {
  "use strict";
  const REDUCED = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const TOUCH = matchMedia("(hover: none)").matches;
  const OK = !!(window.gsap && window.ScrollTrigger);
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";

  let lenis = null;
  const nav = () => $("#nav");

  function boot() {
    if (OK) {
      gsap.registerPlugin(ScrollTrigger);
      gsap.defaults({ ease: "power3.out" });
    }
    if (OK && !REDUCED && window.Lenis) {
      lenis = new Lenis({ duration: 1.15, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true });
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add((t) => lenis.raf(t * 1000));
      gsap.ticker.lagSmoothing(0);
    }
    cursor();
    menu();
    // nav state works without GSAP too
    addEventListener("scroll", navState, { passive: true });
    addEventListener("resize", () => { measureBands(); navState(); });
  }

  /* ------------------------------------------------------------- cursor */
  function cursor() {
    const el = $("#cursor");
    if (!OK || TOUCH || REDUCED || !el) { document.body.classList.add("no-cursor"); return; }
    const dot = $(".cursor-dot"), label = $(".cursor-label"), ring = $(".cursor-ring");
    const pos = { x: innerWidth / 2, y: innerHeight / 2 }, aim = { x: pos.x, y: pos.y };
    let shown = false;
    addEventListener("pointermove", (e) => {
      aim.x = e.clientX; aim.y = e.clientY;
      if (!shown) { shown = true; pos.x = aim.x; pos.y = aim.y; gsap.to(el, { autoAlpha: 1, duration: 0.25 }); }
    }, { passive: true });
    // hide the follower when the pointer leaves the window, so it never sticks at an edge
    const hide = () => { if (shown) { shown = false; gsap.to(el, { autoAlpha: 0, duration: 0.2 }); } };
    document.addEventListener("mouseout", (e) => { if (!e.relatedTarget) hide(); });
    addEventListener("blur", hide);                       // e.g. screenshot tool or another app takes focus
    document.addEventListener("visibilitychange", () => { if (document.hidden) hide(); });
    let first = true;
    gsap.ticker.add(() => {
      // jump straight to the pointer on first show; otherwise follow closely (no visible lag)
      const k = first ? 1 : 0.55; first = false;
      pos.x += (aim.x - pos.x) * k; pos.y += (aim.y - pos.y) * k;
      if (Math.abs(aim.x - pos.x) < 0.3 && Math.abs(aim.y - pos.y) < 0.3) { pos.x = aim.x; pos.y = aim.y; }
      gsap.set(el, { x: pos.x, y: pos.y });
    });
    gsap.set(ring, { scale: 0.6 });
    const setLabel = (text) => {
      if (text) { label.textContent = text; gsap.to(label, { autoAlpha: 1, duration: 0.3 }); gsap.to(ring, { autoAlpha: 1, scale: 1, duration: 0.45 }); gsap.to(dot, { autoAlpha: 0, duration: 0.25 }); }
      else { gsap.to(label, { autoAlpha: 0, duration: 0.25 }); gsap.to(ring, { autoAlpha: 0, scale: 0.6, duration: 0.35 }); gsap.to(dot, { autoAlpha: 1, duration: 0.25 }); }
    };
    // read what is under the pointer every frame: with smooth scroll the page
    // moves under a still pointer and enter/leave events go stale
    let now = "", lx = -1, ly = -1, ls = -1;
    // page content changes under a still pointer on route change: force a re-check
    addEventListener("hashchange", () => { lx = -1; setTimeout(() => { lx = -1; }, 400); });
    gsap.ticker.add(() => {
      const sy = scrollY;
      if (aim.x === lx && aim.y === ly && sy === ls) return;
      lx = aim.x; ly = aim.y; ls = sy;
      const hit = document.elementFromPoint(aim.x, aim.y);
      const tgt = hit && hit.closest("[data-cursor]");
      const want = tgt ? (window.Motion.labels[tgt.dataset.cursor] || "") : "";
      if (want !== now) { now = want; setLabel(want); }
    });
  }

  /* --------------------------------------------------------------- menu */
  let menuOpen = false, menuTl = null;
  function menu() {
    const m = $("#menu"), b = $("#burger");
    if (!m || !b) return;
    if (OK) {
      menuTl = gsap.timeline({ paused: true })
        .set(m, { visibility: "visible" })
        .fromTo(m, { clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.9, ease: "expo.inOut" })
        .fromTo(".menu-list a", { yPercent: 105, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 0.8, stagger: 0.06, ease: "expo.out" }, 0.25);
    }
    const toggle = (open) => {
      menuOpen = open;
      document.body.classList.toggle("menu-open", open);
      b.setAttribute("aria-expanded", String(open));
      m.setAttribute("aria-hidden", String(!open));
      if (menuTl) {
        if (open) { menuTl.play(); lenis && lenis.stop(); }
        else { menuTl.reverse().eventCallback("onReverseComplete", () => gsap.set(m, { visibility: "hidden" })); lenis && lenis.start(); }
      } else { m.style.visibility = open ? "visible" : "hidden"; m.style.clipPath = open ? "none" : ""; }
    };
    b.addEventListener("click", () => toggle(!menuOpen));
    $$(".menu-list a").forEach((a) => a.addEventListener("click", () => toggle(false)));
    addEventListener("keydown", (e) => { if (e.key === "Escape" && menuOpen) { toggle(false); b.focus(); } });
    window.Motion.closeMenu = () => { if (menuOpen) toggle(false); };
  }

  /* ---------------------------------------------------- nav ground state */
  let bands = [];
  function measureBands() {
    const y = scrollY;
    bands = $$("[data-dark]").map((el) => { const r = el.getBoundingClientRect(); return [r.top + y, r.bottom + y]; });
  }
  function navState() {
    const n = nav(); if (!n) return;
    const y = scrollY;
    n.classList.toggle("is-stuck", y > 60);
    const line = y + 40;
    n.classList.toggle("is-dark", bands.some(([a, b]) => a <= line && b > line));
  }

  /* --------------------------------------------------------------- page */
  const BOTH = "play none none reverse";

  function page() {
    if (OK) {
      ScrollTrigger.getAll().forEach((t) => t.kill());
      gsap.killTweensOf("*");
    }
    if (lenis) { lenis.scrollTo(0, { immediate: true, force: true }); lenis.start(); } else scrollTo(0, 0);
    measureBands(); navState();
    const main = $("#main");

    if (!OK || REDUCED) { finished(main); return; }

    // the nav follows the page; ScrollTrigger keeps it in step with Lenis
    ScrollTrigger.create({ start: 0, end: "max", onUpdate: navState, onRefresh: () => { measureBands(); navState(); } });

    hero(main);
    plates(main);
    film(main);

    $$(".ln > i", main).forEach((i) => gsap.fromTo(i, { yPercent: 116 }, { yPercent: 0, duration: 1.25, ease: "expo.out", scrollTrigger: { trigger: i.parentElement, start: "top 90%", toggleActions: BOTH } }));
    $$(".line", main).forEach((el) => {
      if (el.closest(".hero-frame")) return;
      gsap.fromTo(el, { y: 26, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 1.1, scrollTrigger: { trigger: el, start: "top 92%", toggleActions: BOTH } });
    });
    $$("[data-fill]", main).forEach(fillWords);
    $$("[data-grow]", main).forEach((el) => gsap.fromTo(el, { scaleX: 0 }, { scaleX: 1, duration: 1.4, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 92%", toggleActions: BOTH } }));
    $$("[data-wipe]", main).forEach((fig) => {
      const img = $("img", fig);
      gsap.fromTo(fig, { clipPath: "inset(0% 0% 100% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.5, ease: "expo.out", scrollTrigger: { trigger: fig, start: "top 88%" } });
      if (img) gsap.fromTo(img, { scale: 1.14 }, { scale: 1, duration: 1.8, ease: "expo.out", scrollTrigger: { trigger: fig, start: "top 88%" } });
    });
    $$("[data-par]", main).forEach((img) => {
      const a = parseFloat(img.dataset.par) || 8;
      gsap.fromTo(img, { yPercent: -a }, { yPercent: a, ease: "none", scrollTrigger: { trigger: img.parentElement, start: "top bottom", end: "bottom top", scrub: true } });
    });
    $$(".sp-row", main).forEach((row) => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: row, start: "top 82%", toggleActions: BOTH } });
      $$(".sp-step", row).forEach((st, i) => {
        tl.fromTo($(".sp-rule", st), { scaleX: 0 }, { scaleX: 1, duration: 1.1, ease: "expo.out" }, i * 0.16)
          .fromTo([$(".sp-n", st), $(".sp-name", st), $(".sp-body", st)], { y: 22, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.9, stagger: 0.07 }, i * 0.16 + 0.18);
      });
    });
    $$(".ix-row", main).forEach((r, i) => gsap.fromTo(r, { y: 18, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.9, delay: (i % 4) * 0.04, scrollTrigger: { trigger: r, start: "top 94%", toggleActions: BOTH } }));
    $$(".rs-card", main).forEach((c, i) => gsap.fromTo(c, { y: 30, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 1, delay: i * 0.08, scrollTrigger: { trigger: c.parentElement, start: "top 88%" } }));

    // images and the webfont land late; re-measure once they have
    const settle = () => { ScrollTrigger.refresh(); lenis && lenis.resize(); measureBands(); navState(); };
    $$("img", main).forEach((im) => { if (!im.complete) im.addEventListener("load", settle, { once: true }); });
    if (document.fonts) document.fonts.ready.then(settle);
    setTimeout(settle, 400);
  }

  function finished(main) {
    $$(".film", main).forEach((f) => {
      const caps = $$(".fl-cap", f);
      caps.forEach((c) => c.classList.add("is-on"));
    });
  }

  function fillWords(el) {
    const wrap = (node) => {
      if (node.nodeType === 3) {
        if (!node.nodeValue.trim()) return;
        const frag = document.createDocumentFragment();
        node.nodeValue.split(/(\s+)/).forEach((part) => {
          if (!part.trim()) { frag.appendChild(document.createTextNode(part)); return; }
          const w = document.createElement("span"); w.className = "w"; w.textContent = part; frag.appendChild(w);
        });
        node.parentNode.replaceChild(frag, node);
      } else if (node.nodeType === 1 && !node.classList.contains("w")) Array.from(node.childNodes).forEach(wrap);
    };
    Array.from(el.childNodes).forEach(wrap);
    gsap.to($$(".w", el), { opacity: 1, ease: "none", stagger: 1, duration: 1, scrollTrigger: { trigger: el, start: "top 86%", end: "+=80%", scrub: 0.5 } });
  }

  /* ------------------------------------------------- overview hero plate */
  function hero(main) {
    const stage = $("#heroStage", main);
    if (!stage) return;
    const heroEl = $(".hero", main);
    const r = getComputedStyle(stage).borderTopLeftRadius || "16px";
    const parts = [".hero-glow", ".hero-mark", ".hn-statement", ".hn-pill"];
    gsap.set(parts, { autoAlpha: 0.01 });
    gsap.timeline()
      .fromTo(stage, { clipPath: `inset(14% 20% 34% 20% round ${r})` }, { clipPath: `inset(0% 0% 0% 0% round ${r})`, duration: 1.6, ease: "expo.inOut" }, 0.1)
      .fromTo(".hero-scene img", { scale: 1.14 }, { scale: 1, duration: 2.8, ease: "expo.out" }, 0.1)
      .fromTo(".hero-glow", { autoAlpha: 0 }, { autoAlpha: 1, duration: 2 }, 0.5)
      .fromTo(".hero-mark", { yPercent: 24, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 1.8, ease: "expo.out" }, 0.75)
      .fromTo(".hero-mark text", { attr: { textLength: 820 } }, { attr: { textLength: 1000 }, duration: 2.1, ease: "expo.out" }, 0.75)
      .fromTo(".hn-statement", { y: 24, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 1.1 }, 1.3)
      .fromTo(".hn-pill", { y: 18, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 1 }, 1.6);

    ScrollTrigger.create({ trigger: heroEl, start: "bottom top", onEnter: () => heroEl.classList.add("is-past"), onLeaveBack: () => heroEl.classList.remove("is-past") });
    gsap.timeline({ scrollTrigger: { trigger: heroEl, start: "top top", end: "bottom top", scrub: true } })
      .to(".hero-scene", { y: "5vh", scale: 1.06, ease: "none" }, 0)
      .to(".hero-mark", { y: "-24vh", scale: 0.94, ease: "none" }, 0)
      .to(".hero-shade", { opacity: 0.6, ease: "none" }, 0);
    gsap.fromTo(".hn-statement", { y: 0, autoAlpha: 1 }, { y: "-10vh", autoAlpha: 0, ease: "none", immediateRender: false, scrollTrigger: { trigger: heroEl, start: "top top", end: "60% top", scrub: true } });
    gsap.fromTo(".hn-pill", { y: 0, autoAlpha: 1 }, { y: "8vh", autoAlpha: 0, ease: "none", immediateRender: false, scrollTrigger: { trigger: heroEl, start: "top top", end: "40% top", scrub: true } });
    if (!TOUCH) {
      const planes = [[".hero-scene", 8, 4], [".hero-mark", 16, 6]].map(([s, sx, sy]) => ({ sx, sy, qx: gsap.quickTo(s, "x", { duration: 1.3, ease: "power3" }), qy: gsap.quickTo(s, "y", { duration: 1.3, ease: "power3" }) }));
      heroEl.addEventListener("pointermove", (e) => {
        const nx = (e.clientX / innerWidth - 0.5) * 2, ny = (e.clientY / innerHeight - 0.5) * 2;
        planes.forEach((p) => { p.qx(-nx * p.sx); p.qy(-ny * p.sy); });
      }, { passive: true });
    }
    // if the ticker is throttled (background tab), never leave the hero hidden
    setTimeout(() => { if (scrollY < 10) gsap.set(parts, { autoAlpha: 1, y: 0, yPercent: 0 }); gsap.set(stage, { clipPath: `inset(0% 0% 0% 0% round ${r})` }); }, 4000);
  }

  /* ------------------------------------------ inner-page photographic hero */
  function plates(main) {
    $$(".rs-hero", main).forEach((h) => {
      const img = $(".rs-plate img", h);
      gsap.timeline()
        .fromTo(img, { scale: 1.12 }, { scale: 1, duration: 2.4, ease: "expo.out" }, 0.05)
        .fromTo($$(".rs-intro > *, .rs-crumb", h), { y: 20, autoAlpha: 0.01 }, { y: 0, autoAlpha: 1, duration: 1.1, stagger: 0.1 }, 0.35)
        .fromTo($(".rs-name", h), { yPercent: 30, autoAlpha: 0.01 }, { yPercent: 0, autoAlpha: 1, duration: 1.5, ease: "expo.out" }, 0.45)
        .fromTo($$(".rs-meta > *", h), { y: 16, autoAlpha: 0.01 }, { y: 0, autoAlpha: 1, duration: 0.9, stagger: 0.08 }, 0.8);
      gsap.to(img, { yPercent: 8, ease: "none", scrollTrigger: { trigger: h, start: "top top", end: "bottom top", scrub: true } });
      gsap.to($(".rs-name", h), { y: "-10vh", ease: "none", scrollTrigger: { trigger: h, start: "top top", end: "bottom top", scrub: true } });
    });
    $$(".band", main).forEach((b) => {
      const img = $(".band-shot img", b);
      if (img) gsap.fromTo(img, { yPercent: -6 }, { yPercent: 6, ease: "none", scrollTrigger: { trigger: b, start: "top bottom", end: "bottom top", scrub: true } });
    });
  }

  /* -------------------------------------------------- the pinned film */
  function film(main) {
    const f = $(".film", main);
    if (!f) return;
    const shots = $$(".fl-shot", f), caps = $$(".fl-cap", f), ticks = $$(".fl-ticks span", f), bar = $(".fl-bar i", f);
    let cur = -1;
    const show = (k) => {
      if (k === cur) return; cur = k;
      shots.forEach((s, i) => s.classList.toggle("is-on", i === k));
      caps.forEach((c, i) => { c.classList.toggle("is-on", i === k); c.inert = i !== k; });
      ticks.forEach((c, i) => c.classList.toggle("is-on", i === k));
    };
    show(0);
    ScrollTrigger.create({
      trigger: f, start: "top top", end: "bottom bottom", pin: $(".fl-stage", f), pinSpacing: false,
      onUpdate: (self) => { show(clamp(Math.floor(self.progress * shots.length * 0.999), 0, shots.length - 1)); gsap.set(bar, { scaleX: self.progress }); },
    });
    shots.forEach((s) => { const im = $("img", s); if (im) gsap.fromTo(im, { scale: 1.08 }, { scale: 1, ease: "none", scrollTrigger: { trigger: f, start: "top top", end: "bottom bottom", scrub: true } }); });
  }

  window.Motion = { boot, page, labels: { open: "Ашу", view: "Қарау", top: "Басы" }, closeMenu() {} };
})();
