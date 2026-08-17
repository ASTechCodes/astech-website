/* ============================================================
   ASTech — script.js  (vanilla JS, no dependencies)
   1. Helpers
   2. Footer year
   3. Navbar scroll state
   4. Mobile menu
   5. Scrollspy (active nav link)
   6. Scroll reveal (IntersectionObserver)
   7. Animated counters
   8. FAQ accordion
   9. Back-to-top
============================================================ */
(function () {
  "use strict";

  /* ---- 1. Helpers ---- */
  var prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $  = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  /* ---- 2. Footer year ---- */
  var yearEl = $("#year");
  if (yearEl) { yearEl.textContent = new Date().getFullYear(); }

  /* ---- 3. Navbar scroll state ---- */
  var navbar = $("#navbar");
  var onScrollNav = function () {
    if (window.scrollY > 12) { navbar.classList.add("is-scrolled"); }
    else { navbar.classList.remove("is-scrolled"); }
  };
  onScrollNav();
  window.addEventListener("scroll", onScrollNav, { passive: true });

  /* ---- 4. Mobile menu ---- */
  var toggle = $("#navToggle");
  var menu = $("#navMenu");
  var closeMenu = function () {
    menu.classList.remove("is-open");
    toggle.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open menu");
  };
  var openMenu = function () {
    menu.classList.add("is-open");
    toggle.classList.add("is-open");
    toggle.setAttribute("aria-expanded", "true");
    toggle.setAttribute("aria-label", "Close menu");
  };
  if (toggle && menu) {
    toggle.addEventListener("click", function () {
      if (menu.classList.contains("is-open")) { closeMenu(); } else { openMenu(); }
    });
    // Close after tapping a link
    $$("a", menu).forEach(function (a) {
      a.addEventListener("click", closeMenu);
    });
    // Close on Escape
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") { closeMenu(); }
    });
  }

  /* ---- 5. Scrollspy: highlight active nav link ---- */
  var navLinks = $$('.nav__menu a[href^="#"]');
  var linkFor = {};
  navLinks.forEach(function (a) {
    var id = a.getAttribute("href").slice(1);
    if (id) { linkFor[id] = a; }
  });
  var sections = Object.keys(linkFor)
    .map(function (id) { return document.getElementById(id); })
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          navLinks.forEach(function (l) { l.classList.remove("is-active"); });
          var active = linkFor[entry.target.id];
          if (active) { active.classList.add("is-active"); }
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px", threshold: 0 });
    sections.forEach(function (s) { spy.observe(s); });
  }

  /* ---- 6. Scroll reveal ---- */
  var revealEls = $$(".reveal");
  revealEls.forEach(function (el) {
    var d = el.getAttribute("data-reveal-delay");
    if (d) { el.style.setProperty("--reveal-delay", d + "ms"); }
  });

  if (prefersReduced || !("IntersectionObserver" in window)) {
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
  } else {
    var revealObs = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });
    revealEls.forEach(function (el) { revealObs.observe(el); });
  }

  /* ---- 7. Animated counters ---- */
  var counters = $$(".stat__num");

  var formatCount = function (value, suffix) {
    return Math.round(value).toLocaleString("en-US") + (suffix || "");
  };

  var runCounter = function (el) {
    var target = parseFloat(el.getAttribute("data-count")) || 0;
    var suffix = el.getAttribute("data-suffix") || "";
    if (prefersReduced) { el.textContent = formatCount(target, suffix); return; }

    var duration = 1600;
    var start = null;
    var step = function (ts) {
      if (start === null) { start = ts; }
      var progress = Math.min((ts - start) / duration, 1);
      // easeOutExpo
      var eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      el.textContent = formatCount(target * eased, suffix);
      if (progress < 1) { requestAnimationFrame(step); }
      else { el.textContent = formatCount(target, suffix); }
    };
    requestAnimationFrame(step);
  };

  if ("IntersectionObserver" in window && counters.length) {
    var countObs = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          runCounter(entry.target);
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    counters.forEach(function (c) { countObs.observe(c); });
  } else {
    counters.forEach(function (el) {
      el.textContent = formatCount(parseFloat(el.getAttribute("data-count")) || 0, el.getAttribute("data-suffix") || "");
    });
  }

  /* ---- 8. FAQ accordion ---- */
  var triggers = $$(".accordion__trigger");
  triggers.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var item = btn.closest(".accordion__item");
      var isOpen = item.classList.contains("is-open");

      // Close others (single-open behaviour)
      $$(".accordion__item.is-open").forEach(function (openItem) {
        if (openItem !== item) {
          openItem.classList.remove("is-open");
          $(".accordion__trigger", openItem).setAttribute("aria-expanded", "false");
        }
      });

      item.classList.toggle("is-open", !isOpen);
      btn.setAttribute("aria-expanded", String(!isOpen));
    });
  });

  /* ---- 9. Back-to-top ---- */
  var toTop = $("#toTop");
  if (toTop) {
    var onScrollTop = function () {
      if (window.scrollY > 600) { toTop.classList.add("is-visible"); }
      else { toTop.classList.remove("is-visible"); }
    };
    onScrollTop();
    window.addEventListener("scroll", onScrollTop, { passive: true });
    toTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: prefersReduced ? "auto" : "smooth" });
    });
  }

  /* ---- 10. Screenshot gallery resilience ----
     Play CDN images are hotlinked; if any ever fails, hide it so no broken
     icon shows. If a whole strip empties out, hide its .shots wrapper. */
  $$(".shots__strip img").forEach(function (img) {
    var fail = function () {
      img.style.display = "none";
      var strip = img.closest(".shots__strip");
      if (strip && !strip.querySelector('img:not([style*="display: none"])')) {
        var wrap = img.closest(".shots");
        if (wrap) { wrap.style.display = "none"; }
      }
    };
    if (img.complete && img.naturalWidth === 0) { fail(); }
    img.addEventListener("error", fail);
  });
})();
