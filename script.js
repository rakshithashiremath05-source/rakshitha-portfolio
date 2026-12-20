// Portfolio: cycling titles, magic doors, reveals, voice intro, mobile nav.
// Each feature isolated so one failure can never hide content.
(function () {
  "use strict";
  document.documentElement.classList.add("js");
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Hero visible on fresh load
  try {
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    if (!location.hash) window.scrollTo(0, 0);
  } catch (e) {}

  // Mobile nav
  try {
    var toggle = document.querySelector(".nav-toggle");
    var nav = document.getElementById("site-nav");
    if (toggle && nav) {
      toggle.addEventListener("click", function () {
        var open = nav.classList.toggle("open");
        toggle.setAttribute("aria-expanded", String(open));
      });
      nav.addEventListener("click", function (e) {
        if (e.target.tagName === "A") {
          nav.classList.remove("open");
          toggle.setAttribute("aria-expanded", "false");
        }
      });
    }
  } catch (e) {}

  // Cycling titles (typewriter)
  try {
    var el = document.getElementById("cyclerText");
    var titles = [
      "Analog Layout Engineer",
      "Mixed-Signal Layout Designer",
      "SKILL Automation Builder",
      "Matching Specialist"
    ];
    if (el && !reduced) {
      var ti = 0, ci = titles[0].length, deleting = false;
      (function tick() {
        var word = titles[ti];
        if (!deleting) {
          ci++;
          if (ci >= word.length) {
            ci = word.length;
            el.textContent = word;
            deleting = true;
            return setTimeout(tick, 1900);
          }
        } else {
          ci--;
          if (ci <= 0) {
            ci = 0;
            deleting = false;
            ti = (ti + 1) % titles.length;
          }
        }
        el.textContent = titles[ti].slice(0, ci) || "\u00a0";
        setTimeout(tick, deleting ? 38 : 72);
      })();
    }
  } catch (e) {}

  // Magic doors: tap / Enter toggles (hover handled in CSS)
  try {
    document.querySelectorAll(".door-wrap").forEach(function (door) {
      door.addEventListener("click", function () { door.classList.toggle("open"); });
      door.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          door.classList.toggle("open");
        }
      });
    });
  } catch (e) {}

  // Scroll reveals
  try {
    var items = document.querySelectorAll(".reveal");
    if (reduced || !("IntersectionObserver" in window)) {
      items.forEach(function (i) { i.classList.add("in"); });
    } else {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            en.target.classList.add("in");
            io.unobserve(en.target);
          }
        });
      }, { threshold: 0.12 });
      items.forEach(function (i) { io.observe(i); });
      // Safety: never leave content hidden
      setTimeout(function () {
        items.forEach(function (i) { i.classList.add("in"); });
      }, 4000);
    }
  } catch (e) {
    document.querySelectorAll(".reveal").forEach(function (i) { i.classList.add("in"); });
  }

  // Voice intro
  try {
    var btn = document.getElementById("voiceIntroBtn");
    var audio = document.getElementById("voiceIntroAudio");
    if (btn && audio) {
      var icon = btn.querySelector(".voice-icon");
      var label = btn.querySelector(".voice-label");
      function setState(playing) {
        btn.classList.toggle("playing", playing);
        btn.setAttribute("aria-pressed", String(playing));
        btn.setAttribute("aria-label", playing ? "Pause voice introduction" : "Play voice introduction");
        if (icon) icon.textContent = playing ? "❚❚" : "▶";
        if (label) label.textContent = playing ? "Pause intro" : "Hear my intro";
      }
      btn.addEventListener("click", function () {
        if (audio.paused) { audio.play(); } else { audio.pause(); }
      });
      audio.addEventListener("play", function () { setState(true); });
      audio.addEventListener("pause", function () { setState(false); });
      audio.addEventListener("ended", function () { setState(false); });
    }
  } catch (e) {}
})();
