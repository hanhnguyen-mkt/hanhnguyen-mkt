/* =========================================================
   Portfolio 2026 — interactions
   ========================================================= */
(function () {
  "use strict";

  const docEl = document.documentElement;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  /* ---------------- Intro ---------------- */
  const intro = document.getElementById("intro");
  if (intro) {
    if (reduceMotion) {
      intro.remove();
    } else {
      window.setTimeout(function () { intro.classList.add("is-done"); }, 1300);
      window.setTimeout(function () {
        if (intro && intro.parentNode) intro.remove();
      }, 2300);
    }
  }

  /* ---------------- Header + progress ---------------- */
  const header = document.getElementById("siteHeader");
  const progress = document.getElementById("scrollProgress");
  let lastY = -1;

  function onScrollFrame() {
    const y = window.scrollY || window.pageYOffset;
    if (y === lastY) return;
    lastY = y;
    header.classList.toggle("scrolled", y > 10);
    const max = docEl.scrollHeight - window.innerHeight;
    progress.style.width = (max > 0 ? Math.min(1, y / max) * 100 : 0) + "%";
  }
  window.addEventListener("scroll", onScrollFrame, { passive: true });
  onScrollFrame();

  /* ---------------- Mobile nav ---------------- */
  const navToggle = document.getElementById("navToggle");
  const nav = document.getElementById("nav");

  function closeNav() {
    nav.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Mở menu");
    document.body.classList.remove("nav-open");
  }

  if (navToggle && nav) {
    navToggle.addEventListener("click", function () {
      const open = nav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(open));
      navToggle.setAttribute("aria-label", open ? "Đóng menu" : "Mở menu");
      document.body.classList.toggle("nav-open", open);
    });

    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) closeNav();
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("is-open")) {
        closeNav();
        navToggle.focus();
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 960 && nav.classList.contains("is-open")) closeNav();
    });
  }

  /* ---------------- Scroll spy ---------------- */
  const navLinks = Array.prototype.slice.call(document.querySelectorAll(".nav a[href^='#']"));
  const spySections = navLinks
    .map(function (a) { return document.querySelector(a.getAttribute("href")); })
    .filter(Boolean);

  if ("IntersectionObserver" in window) {
    const spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        navLinks.forEach(function (a) {
          a.classList.toggle("is-active", a.getAttribute("href") === "#" + entry.target.id);
        });
      });
    }, { rootMargin: "-42% 0px -52% 0px", threshold: 0 });
    spySections.forEach(function (s) { spy.observe(s); });
  }

  /* ---------------- Reveal ---------------- */
  const revealEls = document.querySelectorAll(".reveal, .split");
  if ("IntersectionObserver" in window && !reduceMotion) {
    const io = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          obs.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -6% 0px", threshold: 0.06 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("is-in"); });
  }

  /* ---------------- Counters ---------------- */
  const counters = document.querySelectorAll("[data-count]");
  if (counters.length && "IntersectionObserver" in window && !reduceMotion) {
    const cio = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = parseInt(el.dataset.count, 10) || 0;
        const start = performance.now();
        const dur = 1400;
        function tick(now) {
          const p = Math.min(1, (now - start) / dur);
          const eased = 1 - Math.pow(1 - p, 3);
          el.textContent = String(Math.round(target * eased));
          if (p < 1) requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
        obs.unobserve(el);
      });
    }, { threshold: 0.5 });
    counters.forEach(function (c) { cio.observe(c); });
  } else {
    counters.forEach(function (c) { c.textContent = c.dataset.count; });
  }

  /* ---------------- Hero parallax ---------------- */
  const hero = document.querySelector(".hero");
  const heroPhoto = document.querySelector(".hero-photo");
  const heroBlob = document.querySelector(".hero-blob");
  if (hero && heroPhoto && heroBlob && finePointer && !reduceMotion) {
    hero.addEventListener("pointermove", function (e) {
      const r = hero.getBoundingClientRect();
      const nx = (e.clientX - r.left) / r.width - 0.5;
      const ny = (e.clientY - r.top) / r.height - 0.5;
      heroPhoto.style.transform = "translate3d(" + (nx * -10).toFixed(2) + "px," + (ny * -14).toFixed(2) + "px,0)";
      heroBlob.style.marginLeft = (nx * 14).toFixed(2) + "px";
      heroBlob.style.marginTop = (ny * 14).toFixed(2) + "px";
    });
    hero.addEventListener("pointerleave", function () {
      heroPhoto.style.transform = "";
      heroBlob.style.marginLeft = "";
      heroBlob.style.marginTop = "";
    });
  }

  /* ---------------- Custom cursor ---------------- */
  const dot = document.getElementById("cursorDot");
  const ring = document.getElementById("cursorRing");
  if (dot && ring && finePointer && !reduceMotion) {
    docEl.classList.add("has-cursor");
    let mx = window.innerWidth / 2, my = window.innerHeight / 2;
    let rx = mx, ry = my;
    let started = false;

    document.addEventListener("pointermove", function (e) {
      mx = e.clientX; my = e.clientY;
      if (!started) {
        started = true;
        rx = mx; ry = my;
        dot.style.opacity = "1";
        ring.style.opacity = "1";
      }
      dot.style.transform = "translate3d(" + mx + "px," + my + "px,0) translate(-50%,-50%)";
    }, { passive: true });

    (function loop() {
      rx += (mx - rx) * 0.16;
      ry += (my - ry) * 0.16;
      ring.style.transform = "translate3d(" + rx.toFixed(2) + "px," + ry.toFixed(2) + "px,0) translate(-50%,-50%)";
      requestAnimationFrame(loop);
    })();

    document.addEventListener("pointerover", function (e) {
      const work = e.target.closest(".proj-media");
      const interactive = e.target.closest("a, button, .skill-card, .job, .proj");
      docEl.classList.toggle("is-label", !!work);
      docEl.classList.toggle("is-hovering", !work && !!interactive);
    });
    document.addEventListener("pointerdown", function () { ring.style.scale = "0.85"; });
    document.addEventListener("pointerup", function () { ring.style.scale = ""; });
  }

  /* ---------------- Project filters ---------------- */
  const filters = Array.prototype.slice.call(document.querySelectorAll(".filter"));
  const projItems = Array.prototype.slice.call(document.querySelectorAll(".proj"));

  filters.forEach(function (btn) {
    btn.addEventListener("click", function () {
      const cat = btn.dataset.filter;
      filters.forEach(function (b) {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });
      projItems.forEach(function (item) {
        item.classList.toggle("is-hidden", cat !== "all" && item.dataset.cat !== cat);
      });
    });
  });

  /* ---------------- Lightbox ---------------- */
  const lb = document.getElementById("lightbox");
  const lbImg = document.getElementById("lbImg");
  const lbCap = document.getElementById("lbCap");
  const lbCount = document.getElementById("lbCount");
  const lbClose = document.getElementById("lbClose");
  const lbPrev = document.getElementById("lbPrev");
  const lbNext = document.getElementById("lbNext");
  const mediaBtns = Array.prototype.slice.call(document.querySelectorAll(".proj-media"));
  let currentIndex = 0;
  let lastFocus = null;

  function visibleButtons() {
    return mediaBtns.filter(function (b) {
      const card = b.closest(".proj");
      return !card || !card.classList.contains("is-hidden");
    });
  }

  function infoOf(btn) {
    const card = btn.closest(".proj");
    const title = card && card.querySelector("h3");
    const client = card && card.querySelector(".proj-client");
    return {
      title: title ? title.textContent.trim() : (btn.getAttribute("aria-label") || ""),
      client: client ? client.textContent.trim() : ""
    };
  }

  function showButton(btn) {
    const list = visibleButtons();
    const idx = list.indexOf(btn);
    if (idx < 0) return;
    const img = btn.querySelector("img");
    if (!img) return;
    currentIndex = idx;
    const info = infoOf(btn);
    lbImg.src = img.currentSrc || img.src;
    lbImg.alt = img.alt;
    lbCap.textContent = [info.title, info.client].filter(Boolean).join(" — ");
    lbCount.textContent = String(idx + 1).padStart(2, "0") + " / " + String(list.length).padStart(2, "0");
    lb.hidden = false;
    requestAnimationFrame(function () { lb.classList.add("is-open"); });
    document.body.classList.add("lb-open");
    lbClose.focus();
  }

  function step(dir) {
    const list = visibleButtons();
    if (!list.length) return;
    const next = (currentIndex + dir + list.length) % list.length;
    showButton(list[next]);
  }

  function closeLb() {
    lb.classList.remove("is-open");
    document.body.classList.remove("lb-open");
    window.setTimeout(function () {
      lb.hidden = true;
      lbImg.removeAttribute("src");
      if (lastFocus) lastFocus.focus();
    }, reduceMotion ? 0 : 200);
  }

  mediaBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      lastFocus = btn;
      showButton(btn);
    });
  });

  if (lb) {
    lbClose.addEventListener("click", closeLb);
    lbPrev.addEventListener("click", function () { step(-1); });
    lbNext.addEventListener("click", function () { step(1); });
    lb.addEventListener("click", function (e) { if (e.target === lb) closeLb(); });

    document.addEventListener("keydown", function (e) {
      if (lb.hidden) return;
      if (e.key === "Escape") closeLb();
      if (e.key === "ArrowLeft") step(-1);
      if (e.key === "ArrowRight") step(1);
    });

    let touchX = null;
    lb.addEventListener("touchstart", function (e) { touchX = e.changedTouches[0].clientX; }, { passive: true });
    lb.addEventListener("touchend", function (e) {
      if (touchX === null) return;
      const dx = e.changedTouches[0].clientX - touchX;
      if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
      touchX = null;
    }, { passive: true });
  }

  /* ---------------- Misc ---------------- */
  const year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  document.querySelectorAll('a[href="#top"]').forEach(function (a) {
    a.addEventListener("click", function (e) {
      if (reduceMotion) return;
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  });
})();
