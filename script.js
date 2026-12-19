// Magazine-style chapter navigation:
// sections stay hidden until a chapter is clicked.
(function () {
  var pages = document.querySelectorAll(".page");
  var navButtons = document.querySelectorAll(".topnav button");

  function openPage(id) {
    var target = document.getElementById(id);
    if (!target) return;

    pages.forEach(function (page) {
      var isTarget = page === target;
      page.hidden = !isTarget;
      page.classList.toggle("is-active", isTarget);
    });

    navButtons.forEach(function (btn) {
      btn.classList.toggle("active", btn.getAttribute("data-open") === id);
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
