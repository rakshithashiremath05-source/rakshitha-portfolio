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
  /* Fresh load: no transition overlay, hero visible immediately.
     Transition runs only from nav/rail clicks below. */
  try {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    if (!window.location.hash) window.scrollTo(0, 0);
    window.addEventListener("load", function () { if (!window.location.hash) window.scrollTo(0, 0); });
    window.addEventListener("pageshow", function () { if (!window.location.hash) window.scrollTo(0, 0); });
    document.querySelectorAll(".page-transition").forEach(function (el) {
      el.className = "page-transition";
    });
    document.querySelectorAll(".switch-entrance,.page-shake").forEach(function (el) {
      el.classList.remove("switch-entrance", "page-shake");
    });
    document.querySelectorAll(".hero .reveal").forEach(function (el) {
      el.classList.add("in");
    });
  } catch (e) { /* hero is visible via CSS regardless */ }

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


  /* ---------- Crumble + connecting-switch page transition ---------- */
  try {
    if (!reduced) {
      var SECTION_IDS = ["home", "about", "expertise", "projects", "practice", "contact"];
      var transitioning = false;

      var switchSVG = function (cls) {
        return '<svg class="' + cls + '" viewBox="0 0 320 140" aria-hidden="true">' +
          '<path class="switch-wire switch-wire--in" d="M8 90 H95"/>' +
          '<path class="switch-wire switch-wire--out" d="M225 90 H312"/>' +
          '<line class="switch-post" x1="95" y1="90" x2="95" y2="122"/>' +
          '<line class="switch-post" x1="225" y1="90" x2="225" y2="122"/>' +
          '<g class="switch-lever"><line x1="95" y1="90" x2="225" y2="90"/>' +
          '<circle cx="225" cy="90" r="9"/></g>' +
          '<circle class="switch-contact" cx="95" cy="90" r="9"/>' +
          '<circle class="switch-contact switch-contact--out" cx="225" cy="90" r="9"/>' +
          '</svg>';
      };

      var makeSpark = function (count) {
        var burst = document.createElement("div");
        burst.className = "spark-burst";
        burst.setAttribute("aria-hidden", "true");
        var core = document.createElement("span");
        core.className = "spark-core";
        burst.appendChild(core);
        for (var i = 0; i < count; i++) {
          var p = document.createElement("span");
          var kind = i % 3;
          p.className = "spark-particle" +
            (kind === 0 ? " sp-cerulean" : kind === 1 ? " sp-rose" : " sp-streak");
          var ang = (Math.PI * 2 * i) / count + Math.random() * 0.5;
          var dist = 34 + Math.random() * 58;
          p.style.setProperty("--sp-dx", (Math.cos(ang) * dist).toFixed(1) + "px");
          p.style.setProperty("--sp-dy", (Math.sin(ang) * dist - 14).toFixed(1) + "px");
          p.style.setProperty("--sp-rot", (ang * 180 / Math.PI).toFixed(0) + "deg");
          p.style.setProperty("--sp-delay", (Math.random() * 70).toFixed(0) + "ms");
          burst.appendChild(p);
        }
        return burst;
      };
      var fireSpark = function (burst) {
        if (!burst) return;
        burst.classList.remove("spark-on");
        void burst.offsetWidth; /* restart animation */
        burst.classList.add("spark-on");
      };

      /* Overlay: crumble tiles + switch stage (built once, reused) */
      var overlay = document.createElement("div");
      overlay.className = "page-transition";
      overlay.setAttribute("aria-hidden", "true");
      var crumbleLayer = document.createElement("div");
      crumbleLayer.className = "crumble-layer";
      var stage = document.createElement("div");
      stage.className = "switch-stage";
      stage.innerHTML = switchSVG("switch-svg") +
        '<div class="switch-label">Connecting</div>';
      var stageSpark = makeSpark(18);
      /* Contact point in the 320x140 viewBox is (225,90); place the
         spark over it, accounting for stage padding via percentages
         of the stage box (close enough visually at all widths). */
      stageSpark.style.left = "72%";
      stageSpark.style.top = "52%";
      stage.appendChild(stageSpark);
      overlay.appendChild(crumbleLayer);
      overlay.appendChild(stage);
      document.body.appendChild(overlay);

      var TILE_COLOURS = ["#0A0A0A", "#111418", "#0d2b38", "#007BA7",
                          "#eef6fa", "#1a0d13", "#FF2055", "#123a4a"];
      var buildCrumble = function () {
        crumbleLayer.innerHTML = "";
        var cols = window.innerWidth < 680 ? 7 : 11;
        var rows = 8;
        var frag = document.createDocumentFragment();
        for (var r = 0; r < rows; r++) {
          for (var c = 0; c < cols; c++) {
            var t = document.createElement("div");
            t.className = "crumble-tile";
            t.style.left = (c * 100 / cols) + "%";
            t.style.top = (r * 100 / rows) + "%";
            t.style.width = (100 / cols + 0.6) + "%";
            t.style.height = (100 / rows + 0.8) + "%";
            /* Mostly dark fragments, occasional cerulean/rose/ice */
            var pick = Math.random();
            t.style.background = pick < 0.62
              ? TILE_COLOURS[Math.floor(Math.random() * 3)]
              : TILE_COLOURS[3 + Math.floor(Math.random() * 5)];
            var jag = function () { return (Math.random() * 22).toFixed(0) + "%"; };
            t.style.clipPath = "polygon(" + jag() + " 0, 100% " + jag() +
              ", " + (78 + Math.random() * 22).toFixed(0) + "% 100%, 0 " +
              (78 + Math.random() * 22).toFixed(0) + "%)";
            t.style.setProperty("--cr-delay",
              (Math.random() * 190 + r * 26).toFixed(0) + "ms");
            t.style.setProperty("--cr-dx",
              ((Math.random() - 0.5) * 190).toFixed(0) + "px");
            t.style.setProperty("--cr-rot",
              ((Math.random() - 0.5) * 340).toFixed(0) + "deg");
            frag.appendChild(t);
          }
        }
        crumbleLayer.appendChild(frag);
      };

      var scrollToSection = function (target) {
        var bar = document.querySelector(".topbar");
        var offset = bar ? bar.offsetHeight : 0;
        var y = target.getBoundingClientRect().top + window.scrollY - offset + 2;
        window.scrollTo(0, Math.max(0, y));
      };

      var runTransition = function (target, hash) {
        transitioning = true;
        var main = document.querySelector("main");
        var done = false;
        var timers = [];
        var later = function (fn, ms) { timers.push(window.setTimeout(fn, ms)); };
        var finish = function () {
          if (done) return;
          done = true;
          timers.forEach(window.clearTimeout);
          overlay.className = "page-transition";
          crumbleLayer.innerHTML = "";
          if (main) main.classList.remove("page-shake");
          transitioning = false;
        };
        try {
          buildCrumble();
          overlay.className = "page-transition is-on";
          if (main) {
            main.classList.remove("page-shake");
            void main.offsetWidth;
            main.classList.add("page-shake");
          }
          /* 1) page crumbles (~800ms), backdrop dims behind switch */
          later(function () { overlay.classList.add("is-dim", "show-switch"); }, 620);
          /* 2) switch lever closes, spark at contact, wire lights */
          later(function () {
            overlay.classList.add("is-connected");
            fireSpark(stageSpark);
          }, 880);
          /* 3) jump to target + entrance animation */
          later(function () {
            scrollToSection(target);
            try { window.history.pushState(null, "", hash); } catch (e) { /* file:// */ }
            target.classList.remove("switch-entrance");
            void target.offsetWidth;
            target.classList.add("switch-entrance");
            window.setTimeout(function () {
              target.classList.remove("switch-entrance");
            }, 750);
          }, 1180);
          /* 4) overlay fades, cleanup */
          later(function () { overlay.classList.add("is-fading"); }, 1260);
          later(finish, 1620);
          /* Hard fallback: never trap the user mid-transition */
          later(function () { scrollToSection(target); finish(); }, 2200);
        } catch (e) {
          scrollToSection(target);
          finish();
        }
      };

      var navLinks = document.querySelectorAll(
        '.site-nav a[href^="#"], .route-node[href^="#"], .brand[href^="#"],' +
        ' .btn[href^="#"], .scroll-cue[href^="#"]');
      navLinks.forEach(function (a) {
        a.addEventListener("click", function (event) {
          var hash = a.getAttribute("href");
          var id = hash && hash.slice(1);
          if (!id || SECTION_IDS.indexOf(id) === -1) return;
          var target = document.getElementById(id);
          if (!target) return;
          event.preventDefault();
          if (transitioning) return;
          /* Already looking at it: no crumble, just settle there */
          var r = target.getBoundingClientRect();
          if (r.top > -80 && r.top < window.innerHeight * 0.4) {
            scrollToSection(target);
            try { window.history.pushState(null, "", hash); } catch (e) { /* ignore */ }
            return;
          }
          runTransition(target, hash);
        });
      });

      /* Lighter scroll version: mini switch + spark at each wire
         connector as it crosses, incoming section rises in.
         Re-arms when the connector leaves the viewport. */
      if ("IntersectionObserver" in window) {
        var connectors = Array.prototype.slice.call(
          document.querySelectorAll(".wire-connector"));
        connectors.forEach(function (conn, idx) {
          var mini = document.createElement("div");
          mini.className = "wire-switch";
          mini.setAttribute("aria-hidden", "true");
          mini.innerHTML = switchSVG("");
          var miniSpark = makeSpark(10);
          miniSpark.style.left = "70%";
          miniSpark.style.top = "64%";
          mini.appendChild(miniSpark);
          conn.appendChild(mini);
          conn.__miniSwitch = mini;
          conn.__miniSpark = miniSpark;
          conn.__nextSection = document.getElementById(SECTION_IDS[idx + 1]);
        });
        var switchIO = new IntersectionObserver(function (entries) {
          entries.forEach(function (entry) {
            var conn = entry.target;
            var mini = conn.__miniSwitch;
            if (!mini) return;
            if (entry.isIntersecting) {
              if (transitioning || conn.__switchBusy) return;
              conn.__switchBusy = true;
              mini.classList.add("is-on");
              window.setTimeout(function () {
                mini.classList.add("is-connected");
                fireSpark(conn.__miniSpark);
                var next = conn.__nextSection;
                if (next && !transitioning) {
                  next.classList.remove("switch-entrance");
                  void next.offsetWidth;
                  next.classList.add("switch-entrance");
                  window.setTimeout(function () {
                    next.classList.remove("switch-entrance");
                  }, 750);
                }
              }, 260);
              window.setTimeout(function () {
                mini.classList.remove("is-on");
                window.setTimeout(function () {
                  mini.classList.remove("is-connected");
                  conn.__switchBusy = false;
                }, 240);
              }, 1150);
            }
          });
        }, { threshold: 0.55 });
        connectors.forEach(function (conn) { switchIO.observe(conn); });
      }
    }
  } catch (e) { /* transition is decorative; anchors still work */ }


  /* ---------- Premium animator: words, parallax, 3D mouse-follow ---------- */
  try {
    var finePointer = false;
    try { finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches; } catch (e) {}

    /* Word-by-word heading reveal */
    try {
      var splitWords = function (el) {
        if (!el || el.dataset.wordsSplit) return;
        var label = el.textContent.replace(/\s+/g, " ").trim();
        if (!label) return;
        el.setAttribute("aria-label", label);
        var idx = 0;
        var walk = function (node) {
          Array.prototype.slice.call(node.childNodes).forEach(function (child) {
            if (child.nodeType === 3) {
              var frag = document.createDocumentFragment();
              child.textContent.split(/(\s+)/).forEach(function (part) {
                if (!part) return;
                if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(" ")); return; }
                var w = document.createElement("span");
                w.className = "word";
                w.setAttribute("aria-hidden", "true");
                w.style.setProperty("--wi", idx++);
                w.textContent = part;
                frag.appendChild(w);
              });
              node.replaceChild(frag, child);
            } else if (child.nodeType === 1) {
              child.setAttribute("aria-hidden", "true");
              walk(child);
            }
          });
        };
        walk(el);
        el.dataset.wordsSplit = "1";
        el.classList.add("words-ready");
      };
      var headings = Array.prototype.slice.call(
        document.querySelectorAll(".hero h1, .section h2, .cta-band h2"));
      headings.forEach(splitWords);
      if (reduced || !("IntersectionObserver" in window)) {
        headings.forEach(function (h) { h.classList.add("words-in"); });
      } else {
        var wio = new IntersectionObserver(function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add("words-in");
              wio.unobserve(entry.target);
            }
          });
        }, { threshold: 0.25, rootMargin: "0px 0px -8% 0px" });
        headings.forEach(function (h) {
          var r = h.getBoundingClientRect();
          if (r.top < window.innerHeight && r.bottom > 0) {
            /* hero / above-fold: next frame so stagger is visible */
            window.requestAnimationFrame(function () {
              window.requestAnimationFrame(function () { h.classList.add("words-in"); });
            });
          } else { wio.observe(h); }
        });
        window.setTimeout(function () {
          headings.forEach(function (h) { h.classList.add("words-in"); });
          wio.disconnect();
        }, 4000);
      }
    } catch (e) {
      document.querySelectorAll(".words-ready").forEach(function (h) {
        h.classList.add("words-in");
      });
    }

    /* Staggered card reveal delays */
    try {
      document.querySelectorAll(".card-grid").forEach(function (grid) {
        Array.prototype.slice.call(grid.children).forEach(function (card, i) {
          card.style.setProperty("--stagger", (Math.min(i, 8) * 90) + "ms");
        });
      });
    } catch (e) { /* stagger is decorative */ }

    /* Topbar condenses after scrolling */
    try {
      var bar = document.querySelector(".topbar");
      var onBarScroll = function () {
        if (bar) bar.classList.toggle("is-scrolled", window.scrollY > 24);
      };
      window.addEventListener("scroll", onBarScroll, { passive: true });
      onBarScroll();
    } catch (e) { /* decorative */ }

    if (!reduced) {
      /* Parallax: hero mouse layers + scroll glow/grid, lerped in rAF */
      try {
        var hero = document.querySelector(".hero");
        var glowSections = Array.prototype.slice.call(
          document.querySelectorAll(".section, .cta-band"));
        var targetMX = 0, targetMY = 0, curMX = 0, curMY = 0;
        var parallaxTicking = false;
        var applyParallax = function () {
          parallaxTicking = false;
          curMX += (targetMX - curMX) * 0.07;
          curMY += (targetMY - curMY) * 0.07;
          if (hero) {
            hero.style.setProperty("--hero-mx", curMX.toFixed(4));
            hero.style.setProperty("--hero-my", curMY.toFixed(4));
            var hr = hero.getBoundingClientRect();
            if (hr.bottom > 0 && hr.top < window.innerHeight) {
              hero.style.setProperty("--hero-scroll",
                (Math.max(0, -hr.top) * 0.16).toFixed(1) + "px");
            }
          }
          glowSections.forEach(function (sec) {
            var r = sec.getBoundingClientRect();
            if (r.bottom < -80 || r.top > window.innerHeight + 80) return;
            var progress = (r.top + r.height / 2 - window.innerHeight / 2) /
                           Math.max(1, window.innerHeight);
            sec.style.setProperty("--glow-y", (progress * -34).toFixed(1) + "px");
            sec.style.setProperty("--grid-y", (progress * -18).toFixed(1) + "px");
          });
          if (Math.abs(targetMX - curMX) > 0.001 ||
              Math.abs(targetMY - curMY) > 0.001) requestParallax();
        };
        var requestParallax = function () {
          if (!parallaxTicking) {
            parallaxTicking = true;
            window.requestAnimationFrame(applyParallax);
          }
        };
        if (hero && finePointer) {
          hero.addEventListener("pointermove", function (e) {
            var r = hero.getBoundingClientRect();
            targetMX = ((e.clientX - r.left) / Math.max(1, r.width) - 0.5) * 2;
            targetMY = ((e.clientY - r.top) / Math.max(1, r.height) - 0.5) * 2;
            requestParallax();
          }, { passive: true });
          hero.addEventListener("pointerleave", function () {
            targetMX = 0; targetMY = 0; requestParallax();
          });
        }
        window.addEventListener("scroll", requestParallax, { passive: true });
        window.addEventListener("resize", requestParallax, { passive: true });
        requestParallax();
      } catch (e) { /* parallax is decorative */ }

      /* Smooth 3D mouse-follow tilt + glare (cards, about visual) */
      try {
        if (finePointer) {
          document.querySelectorAll("[data-tilt]").forEach(function (el) {
            var max = parseFloat(el.getAttribute("data-tilt")) || 5;
            var tx = 0, ty = 0, cx = 0, cy = 0, raf = null, hovering = false;
            var render = function () {
              raf = null;
              cx += (tx - cx) * 0.14;
              cy += (ty - cy) * 0.14;
              el.style.setProperty("--rx", cx.toFixed(3) + "deg");
              el.style.setProperty("--ry", cy.toFixed(3) + "deg");
              if (hovering || Math.abs(tx - cx) > 0.01 || Math.abs(ty - cy) > 0.01) {
                raf = window.requestAnimationFrame(render);
              }
            };
            var kick = function () {
              if (!raf) raf = window.requestAnimationFrame(render);
            };
            el.addEventListener("pointermove", function (e) {
              var r = el.getBoundingClientRect();
              if (!r.width || !r.height) return;
              var nx = (e.clientX - r.left) / r.width;
              var ny = (e.clientY - r.top) / r.height;
              hovering = true;
              ty = (nx - 0.5) * 2 * max;
              tx = -(ny - 0.5) * 2 * max;
              el.style.setProperty("--mx", (nx * 100).toFixed(1) + "%");
              el.style.setProperty("--my", (ny * 100).toFixed(1) + "%");
              kick();
            }, { passive: true });
            el.addEventListener("pointerleave", function () {
              hovering = false; tx = 0; ty = 0; kick();
            });
          });
        }
      } catch (e) { /* tilt is decorative */ }
    }
  } catch (e) { /* premium motion is decorative; content stays visible */ }
})();

/* Voice intro toggle (no autoplay) */
(function () {
  try {
    var btn = document.getElementById("voiceIntroBtn");
    var audio = document.getElementById("voiceIntroAudio");
    var avatar = document.querySelector(".hero-avatar");
    if (!btn || !audio) return;
    var icon = btn.querySelector(".voice-icon");
    var label = btn.querySelector(".voice-label");
    function setState(playing) {
      btn.classList.toggle("is-playing", playing);
      btn.setAttribute("aria-pressed", playing ? "true" : "false");
      btn.setAttribute("aria-label", playing ? "Pause voice introduction" : "Play voice introduction");
      if (icon) icon.textContent = playing ? "❚❚" : "▶";
      if (label) label.textContent = playing ? "Pause intro" : "Hear my intro";
      if (avatar) avatar.classList.toggle("is-speaking", playing);
    }
    btn.addEventListener("click", function () {
      if (audio.paused) {
        var p = audio.play();
        if (p && p.catch) p.catch(function () { setState(false); });
      } else {
        audio.pause();
      }
    });
    audio.addEventListener("play", function () { setState(true); });
    audio.addEventListener("pause", function () { setState(false); });
    audio.addEventListener("ended", function () { setState(false); audio.currentTime = 0; });
  } catch (e) { /* voice intro is optional */ }
})();
