/* Personal site behaviour: legacy hash routes, quant dashboard link, mobile nav. */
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
  function navFocusables() {
    if (!nav) return [];
    return [toggle].concat(Array.prototype.slice.call(nav.querySelectorAll("a[href]")));
  }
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
        var first = nav.querySelector("a[href]");
        if (first) first.focus();
      }
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) closeNav();
    });
    document.addEventListener("keydown", function (e) {
      if (!nav.classList.contains("is-open")) return;
      if (e.key === "Escape") {
        closeNav();
        toggle.focus();
        return;
      }
      if (e.key !== "Tab") return;
      var items = navFocusables().filter(Boolean);
      if (!items.length) return;
      var first = items[0];
      var last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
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

  /* Reveal targets stay visible. Mark them immediately so nothing waits on scroll. */
  document.querySelectorAll(".reveal").forEach(function (el) {
    el.classList.add("is-visible");
  });

  /* ---- Footer year ---- */
  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
})();
