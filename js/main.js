/* Personal site behaviour: legacy hash routes, quant dashboard link, mobile nav, scroll reveal. */
(function () {
  "use strict";

  /* Old single-page hashes still resolve after the split into separate pages. */
  var legacySections = {
    about: "about.html",
    experience: "experience.html",
    projects: "projects.html",
    skills: "skills.html",
    contact: "contact.html",
    "about-title": "about.html",
    "experience-title": "experience.html",
    "projects-title": "projects.html",
    "skills-title": "skills.html",
    "contact-title": "contact.html",
    "quant-title": "projects.html#quant-title",
    "aegis-title": "projects.html#aegis-title",
    "ria-title": "projects.html#ria-title",
    "proj-nlp-title": "projects.html#proj-nlp-title",
    "proj-ml-title": "projects.html#proj-ml-title",
    "proj-chat-title": "projects.html#proj-chat-title"
  };
  var hashId = (window.location.hash || "").replace(/^#/, "");
  if (hashId && legacySections[hashId] && !document.getElementById(hashId)) {
    window.location.replace(legacySections[hashId]);
  }

  var cfg = window.SITE_CONFIG || {};
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function isPlaceholder(url) {
    return !url || url === "#" || url.trim() === "";
  }

  /* ---- Quantitative Research: live dashboard link from config ---- */
  document.querySelectorAll("[data-quant-link]").forEach(function (a) {
    var url = cfg.QUANT_DEMO_URL;
    if (isPlaceholder(url)) {
      a.setAttribute("href", "#");
      a.setAttribute("aria-disabled", "true");
      a.classList.add("is-pending");
      a.setAttribute("title", "Live dashboard coming soon");
      var note = document.createElement("span");
      note.className = "pending-note";
      note.textContent = "Live dashboard coming soon";
      a.insertAdjacentElement("afterend", note);
      a.addEventListener("click", function (e) {
        e.preventDefault();
      });
    } else {
      a.setAttribute("href", url);
      a.setAttribute("target", "_blank");
      a.setAttribute("rel", "noopener noreferrer");
    }
  });

  /* ---- Mobile nav ---- */
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  function closeNav() {
    if (!toggle || !nav) return;
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open menu");
    nav.classList.remove("is-open");
    document.body.classList.remove("nav-open");
  }
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = toggle.getAttribute("aria-expanded") === "true";
      if (open) {
        closeNav();
      } else {
        toggle.setAttribute("aria-expanded", "true");
        toggle.setAttribute("aria-label", "Close menu");
        nav.classList.add("is-open");
        document.body.classList.add("nav-open");
      }
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) closeNav();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("is-open")) {
        closeNav();
        toggle.focus();
      }
    });
    window.matchMedia("(min-width: 1080px)").addEventListener("change", closeNav);
  }

  /* ---- Header shadow on scroll ---- */
  var header = document.querySelector(".site-header");
  function onScroll() {
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 8);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---- Reveal on scroll ---- */
  var reveals = document.querySelectorAll(".reveal");
  if (reduceMotion || !("IntersectionObserver" in window)) {
    reveals.forEach(function (el) { el.classList.add("is-visible"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    reveals.forEach(function (el, i) {
      // small stagger for siblings in grids
      el.style.setProperty("--reveal-delay", (i % 3) * 70 + "ms");
      io.observe(el);
    });
  }

  /* ---- Footer year ---- */
  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
})();
