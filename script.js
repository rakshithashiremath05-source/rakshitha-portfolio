// Magazine-style chapter navigation:
// sections stay hidden until a chapter is clicked.
(function () {
  var pages = document.querySelectorAll(".page");

  function openPage(id) {
    var target = document.getElementById(id);
    if (!target) return;

    pages.forEach(function (page) {
      var isTarget = page === target;
      page.hidden = !isTarget;
      page.classList.toggle("is-active", isTarget);
    });

    // Restart entrance animations inside the newly opened chapter.
    target.querySelectorAll(".reveal").forEach(function (el, i) {
      el.style.animation = "none";
      void el.offsetWidth; // reflow so the animation can replay
      el.style.animation = "";
      el.style.animationDelay = (i * 0.08) + "s";
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
    if (history.replaceState) history.replaceState(null, "", "#" + id);
  }

  document.querySelectorAll("[data-open]").forEach(function (el) {
    el.addEventListener("click", function () {
      openPage(el.getAttribute("data-open"));
    });
  });

  // Open a chapter directly if the URL has a hash, e.g. index.html#projects
  var start = (location.hash || "").replace("#", "");
  if (start && document.getElementById(start)) openPage(start);
})();


// 3D website effects: pointer tilt with depth + background parallax.
// Mouse/pen only (hover-capable pointers) so touch tapping and scrolling
// on phones are never hijacked. Honours prefers-reduced-motion.
(function () {
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced) return;

  var fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  var rootEl = document.documentElement;

  // --- Background parallax (pointer) + scroll parallax (all devices) ---
  var px = 0, py = 0, tx = 0, ty = 0;
  if (fine) {
    window.addEventListener("pointermove", function (e) {
      tx = (e.clientX / window.innerWidth - 0.5) * 2;
      ty = (e.clientY / window.innerHeight - 0.5) * 2;
    }, { passive: true });
  }
  var scrollTick = false;
  window.addEventListener("scroll", function () {
    if (scrollTick) return;
    scrollTick = true;
    requestAnimationFrame(function () {
      rootEl.style.setProperty("--scroll", String(window.scrollY || 0));
      scrollTick = false;
    });
  }, { passive: true });

  // --- Smooth tilt: lerp current rotation toward target each frame ---
  var tilts = [];
  if (fine) {
    document.querySelectorAll("[data-tilt]").forEach(function (el) {
      var item = { el: el, max: parseFloat(el.getAttribute("data-tilt")) || 6,
                   rx: 0, ry: 0, trx: 0, try_: 0, active: false };
      el.addEventListener("pointerenter", function () {
        item.active = true; el.classList.add("is-tilting");
      });
      el.addEventListener("pointermove", function (e) {
        var r = el.getBoundingClientRect();
        if (!r.width || !r.height) return;
        var nx = (e.clientX - r.left) / r.width;
        var ny = (e.clientY - r.top) / r.height;
        item.try_ = (nx - 0.5) * 2 * item.max;
        item.trx = (0.5 - ny) * 2 * item.max;
        el.style.setProperty("--gx", (nx * 100) + "%");
        el.style.setProperty("--gy", (ny * 100) + "%");
      }, { passive: true });
      el.addEventListener("pointerleave", function () {
        item.active = false; item.trx = 0; item.try_ = 0;
        el.classList.remove("is-tilting");
      });
      tilts.push(item);
    });
  }

  (function frame() {
    px += (tx - px) * 0.06;
    py += (ty - py) * 0.06;
    rootEl.style.setProperty("--px", px.toFixed(4));
    rootEl.style.setProperty("--py", py.toFixed(4));
    tilts.forEach(function (item) {
      item.rx += (item.trx - item.rx) * 0.12;
      item.ry += (item.try_ - item.ry) * 0.12;
      if (item.active || Math.abs(item.rx) > 0.01 || Math.abs(item.ry) > 0.01) {
        item.el.style.setProperty("--rx", item.rx.toFixed(3) + "deg");
        item.el.style.setProperty("--ry", item.ry.toFixed(3) + "deg");
      }
    });
    requestAnimationFrame(frame);
  })();
})();
