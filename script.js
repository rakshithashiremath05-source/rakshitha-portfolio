// Industrial-style portfolio: mobile nav, scroll reveal, active nav, subtle card tilt.
// Each feature is isolated in its own try/catch so one failure can never
// take down the menu or leave content invisible.
(function () {
  "use strict";

  // Signal to the inline head fallback that this script loaded and ran.
  window.__portfolioReady = true;
  if (window.__portfolioRevealFallback) {
    window.clearTimeout(window.__portfolioRevealFallback);
  }
  document.documentElement.classList.add("js");

  var reduced = false;
  try {
    reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  } catch (e) { /* keep false */ }

  /* ---------- Mobile nav toggle ---------- */
  try {
    var toggle = document.querySelector(".nav-toggle");
    var nav = document.getElementById("site-nav");
    var topbar = document.querySelector(".topbar");
    if (toggle && nav) {
      var setMenu = function (open) {
        nav.classList.toggle("open", open);
        if (topbar) topbar.classList.toggle("nav-open", open);
        toggle.setAttribute("aria-expanded", open ? "true" : "false");
        toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      };
      toggle.addEventListener("click", function (event) {
        event.preventDefault();
        setMenu(!nav.classList.contains("open"));
      });
      nav.querySelectorAll("a").forEach(function (a) {
        a.addEventListener("click", function () { setMenu(false); });
      });
      document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && nav.classList.contains("open")) {
          setMenu(false);
          toggle.focus();
        }
      });
      window.addEventListener("resize", function () {
        if (window.innerWidth > 900 && nav.classList.contains("open")) {
          setMenu(false);
        }
      }, { passive: true });
    }
  } catch (e) { /* menu markup still links via anchor if this ever fails */ }

  /* ---------- Scroll reveal (with fallbacks) ---------- */
  try {
    var revealEls = Array.prototype.slice.call(document.querySelectorAll(".reveal"));
    var show = function (el) { el.classList.add("in"); };

    // Hero copy/buttons must never wait on the observer: show immediately.
    document.querySelectorAll(".hero .reveal").forEach(show);

    if (reduced || !("IntersectionObserver" in window)) {
      revealEls.forEach(show);
    } else {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            show(entry.target);
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0, rootMargin: "0px 0px -5% 0px" });

      revealEls.forEach(function (el) {
        if (el.classList.contains("in")) return;
        // Anything already in (or near) the viewport on load shows now,
        // without depending on the observer firing.
        var r = el.getBoundingClientRect();
        if (r.top < window.innerHeight && r.bottom > 0) {
          show(el);
        } else {
          io.observe(el);
        }
      });

      // Fallback: if the observer never fires for some element, reveal
      // everything still hidden after a few seconds rather than leaving
      // content invisible.
      window.setTimeout(function () {
        revealEls.forEach(show);
        io.disconnect();
      }, 3500);
    }
  } catch (e) {
    // Last resort: make sure nothing stays hidden.
    document.documentElement.classList.add("reveal-fallback");
    document.querySelectorAll(".reveal").forEach(function (el) {
      el.classList.add("in");
    });
  }

  /* ---------- Active nav link per section ---------- */
  try {
    var links = {};
    document.querySelectorAll('.site-nav a[href^="#"]').forEach(function (a) {
      links[a.getAttribute("href").slice(1)] = a;
    });
    if ("IntersectionObserver" in window) {
      var so = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting && links[entry.target.id]) {
            Object.keys(links).forEach(function (id) {
              links[id].classList.remove("is-current");
            });
            links[entry.target.id].classList.add("is-current");
          }
        });
      }, { rootMargin: "-40% 0px -55% 0px" });
      ["home", "about", "expertise", "projects", "practice", "contact"].forEach(function (id) {
        var section = document.getElementById(id);
        if (section) so.observe(section);
      });
    }
  } catch (e) { /* active-link highlighting is decorative */ }


  /* ---------- Routing rail: scroll progress pulse + section vias ---------- */
  try {
    var progressPath = document.getElementById("routeProgress");
    var pulse = document.getElementById("routePulse");
    var nodes = Array.prototype.slice.call(document.querySelectorAll(".route-node"));
    var sectionIds = ["home", "about", "expertise", "projects", "practice", "contact"];
    var sections = sectionIds.map(function (id) { return document.getElementById(id); });
    if (progressPath && progressPath.getTotalLength) {
      var totalLen = progressPath.getTotalLength();
      progressPath.style.strokeDasharray = totalLen;
      progressPath.style.strokeDashoffset = totalLen;
      var ticking = false;
      var updateRail = function () {
        ticking = false;
        var doc = document.documentElement;
        var maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
        var ratio = Math.min(1, Math.max(0, window.scrollY / maxScroll));
        progressPath.style.strokeDashoffset = totalLen * (1 - ratio);
        if (pulse && !reduced) {
          var pt = progressPath.getPointAtLength(totalLen * ratio);
          pulse.setAttribute("cx", pt.x);
          pulse.setAttribute("cy", pt.y);
        }
        // Active section = last one whose top passed 45% of viewport
        var probe = window.scrollY + window.innerHeight * 0.45;
        var activeIdx = 0;
        sections.forEach(function (sec, i) {
          if (sec && sec.offsetTop <= probe) activeIdx = i;
        });
        nodes.forEach(function (node, i) {
          node.classList.toggle("is-active", i === activeIdx);
          node.classList.toggle("is-passed", i < activeIdx);
          if (i === activeIdx) node.setAttribute("aria-current", "true");
          else node.removeAttribute("aria-current");
        });
      };
      var requestRail = function () {
        if (!ticking) { ticking = true; window.requestAnimationFrame(updateRail); }
      };
      window.addEventListener("scroll", requestRail, { passive: true });
      window.addEventListener("resize", requestRail, { passive: true });
      updateRail();
    }
    if (reduced) {
      // Stop SMIL hero pulses too (CSS cannot pause animateMotion)
      document.querySelectorAll(".hero-art svg").forEach(function (svg) {
        if (svg.pauseAnimations) svg.pauseAnimations();
      });
    }
  } catch (e) { /* routing rail is decorative navigation */ }

  /* ---------- Wire connectors draw in on scroll ---------- */
  try {
    var wires = Array.prototype.slice.call(document.querySelectorAll(".wire-connector"));
    if (reduced || !("IntersectionObserver" in window)) {
      wires.forEach(function (w) { w.classList.add("in"); });
    } else {
      var wo = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            wo.unobserve(entry.target);
          }
        });
      }, { threshold: 0.2 });
      wires.forEach(function (w) { wo.observe(w); });
      window.setTimeout(function () {
        wires.forEach(function (w) { w.classList.add("in"); });
        wo.disconnect();
      }, 6000);
    }
  } catch (e) {
    document.querySelectorAll(".wire-connector").forEach(function (w) {
      w.classList.add("in");
    });
  }

  /* ---------- Subtle 3D tilt on cards (mouse/pen only) ---------- */
  try {
    if (reduced) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    document.querySelectorAll("[data-tilt]").forEach(function (el) {
      var max = parseFloat(el.getAttribute("data-tilt")) || 5;
      el.addEventListener("pointermove", function (e) {
        var r = el.getBoundingClientRect();
        if (!r.width || !r.height) return;
        var nx = (e.clientX - r.left) / r.width - 0.5;
        var ny = (e.clientY - r.top) / r.height - 0.5;
        el.style.setProperty("--ry", (nx * 2 * max).toFixed(2) + "deg");
        el.style.setProperty("--rx", (-ny * 2 * max).toFixed(2) + "deg");
      }, { passive: true });
      el.addEventListener("pointerleave", function () {
        el.style.setProperty("--rx", "0deg");
        el.style.setProperty("--ry", "0deg");
      });
    });
  } catch (e) { /* tilt is decorative */ }
})();
