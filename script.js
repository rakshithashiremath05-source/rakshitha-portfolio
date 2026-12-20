// Portfolio: mobile nav, voice intro, scroll-story chip build.
// No other animations. Each feature isolated so one failure
// can never hide content or break navigation.
(function () {
  "use strict";
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  if (!window.location.hash) window.scrollTo(0, 0);

  // Mobile nav toggle
  try {
    var toggle = document.querySelector(".nav-toggle");
    var nav = document.getElementById("site-nav");
    if (toggle && nav) {
      toggle.addEventListener("click", function () {
        var open = nav.classList.toggle("open");
        toggle.setAttribute("aria-expanded", open ? "true" : "false");
        toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      });
      nav.addEventListener("click", function (e) {
        if (e.target.closest("a")) {
          nav.classList.remove("open");
          toggle.setAttribute("aria-expanded", "false");
        }
      });
    }
  } catch (e) { /* nav links still work as plain anchors */ }

  // Voice intro play/pause
  try {
    var btn = document.getElementById("voiceIntroBtn");
    var audio = document.getElementById("voiceIntroAudio");
    if (btn && audio) {
      var icon = btn.querySelector(".voice-icon");
      var label = btn.querySelector(".voice-label");
      var setState = function (playing) {
        btn.classList.toggle("is-playing", playing);
        btn.setAttribute("aria-pressed", playing ? "true" : "false");
        btn.setAttribute("aria-label", playing ? "Pause voice introduction" : "Play voice introduction");
        if (icon) icon.textContent = playing ? "❚❚" : "▶";
        if (label) label.textContent = playing ? "Pause intro" : "Hear my intro";
      };
      btn.addEventListener("click", function () {
        if (audio.paused) { audio.play(); } else { audio.pause(); }
      });
      audio.addEventListener("play", function () { setState(true); });
      audio.addEventListener("pause", function () { setState(false); });
      audio.addEventListener("ended", function () { setState(false); });
    }
  } catch (e) { /* audio element remains in page */ }

  // Scroll story: chip builds step by step
  try {
    var story = document.getElementById("story");
    var steps = Array.prototype.slice.call(document.querySelectorAll(".step"));
    var dots = Array.prototype.slice.call(document.querySelectorAll(".story-progress .dot"));
    var labelEl = document.getElementById("storyStepLabel");
    var navLinks = Array.prototype.slice.call(document.querySelectorAll(".site-nav a[href^='#']"));
    var labels = [
      "Step 1 of 5 · The blank die",
      "Step 2 of 5 · Devices placed to match",
      "Step 3 of 5 · Routing connects it all",
      "Step 4 of 5 · Verified clean",
      "Step 5 of 5 · Packaged and ready"
    ];
    var setStep = function (n) {
      if (!story || story.getAttribute("data-step") === String(n)) return;
      story.setAttribute("data-step", String(n));
      dots.forEach(function (d, i) { d.classList.toggle("is-on", i === n - 1); });
      if (labelEl) labelEl.textContent = labels[n - 1];
      var id = steps[n - 1] && steps[n - 1].id;
      navLinks.forEach(function (a) {
        a.classList.toggle("is-current", a.getAttribute("href") === "#" + id);
      });
    };
    if (story && steps.length && "IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            setStep(parseInt(entry.target.getAttribute("data-step"), 10) || 1);
          }
        });
      }, { rootMargin: "-45% 0px -45% 0px", threshold: 0 });
      steps.forEach(function (s) { io.observe(s); });
    }
  } catch (e) { /* story stays at step 1, all content still readable */ }
})();
