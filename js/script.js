(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* -------------------- year -------------------- */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* -------------------- theme (day / night) -------------------- */
  var root = document.documentElement;
  var themeToggle = document.getElementById("themeToggle");
  var themeLabel = document.getElementById("themeLabel");

  function applyTheme(mode) {
    if (mode === "dark") {
      root.setAttribute("data-theme", "dark");
      themeLabel.textContent = "Day";
    } else {
      root.removeAttribute("data-theme");
      themeLabel.textContent = "Night";
    }
  }

  var savedTheme = localStorage.getItem("mj-theme");
  var prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  applyTheme(savedTheme || (prefersDark ? "dark" : "light"));

  themeToggle.addEventListener("click", function () {
    var isDark = root.getAttribute("data-theme") === "dark";
    var next = isDark ? "light" : "dark";
    applyTheme(next);
    localStorage.setItem("mj-theme", next);
  });

  /* -------------------- nav scroll state + mobile menu -------------------- */
  var nav = document.getElementById("nav");
  window.addEventListener("scroll", function () {
    nav.classList.toggle("is-scrolled", window.scrollY > 12);
  }, { passive: true });

  var burger = document.getElementById("burger");
  var navLinks = document.getElementById("navLinks");
  burger.addEventListener("click", function () {
    navLinks.classList.toggle("open");
  });
  navLinks.querySelectorAll("a").forEach(function (a) {
    a.addEventListener("click", function () { navLinks.classList.remove("open"); });
  });

  /* -------------------- active section highlight -------------------- */
  var navAnchors = Array.prototype.slice.call(document.querySelectorAll("[data-nav]"));
  var sections = navAnchors
    .map(function (a) { return document.querySelector(a.getAttribute("href")); })
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length) {
    var sectionObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        var id = "#" + entry.target.id;
        var link = navAnchors.find(function (a) { return a.getAttribute("href") === id; });
        if (!link) return;
        if (entry.isIntersecting) {
          navAnchors.forEach(function (a) { a.classList.remove("active"); });
          link.classList.add("active");
        }
      });
    }, { rootMargin: "-40% 0px -50% 0px", threshold: 0 });
    sections.forEach(function (s) { sectionObserver.observe(s); });
  }

  /* -------------------- scroll reveal -------------------- */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var revealObserver = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          animateMeters(entry.target);
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    revealEls.forEach(function (el) { revealObserver.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("in"); });
    document.querySelectorAll(".meter i").forEach(fillMeter);
  }

  function animateMeters(scope) {
    scope.querySelectorAll(".meter i").forEach(fillMeter);
  }
  function fillMeter(i) {
    var w = i.getAttribute("data-w");
    if (w) i.style.width = w + "%";
  }

  /* -------------------- project filter -------------------- */
  var filterBtns = document.querySelectorAll(".filter-btn");
  var cards = document.querySelectorAll(".project-card");
  filterBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      filterBtns.forEach(function (b) { b.classList.remove("active"); });
      btn.classList.add("active");
      var f = btn.getAttribute("data-filter");
      cards.forEach(function (card) {
        var cats = card.getAttribute("data-cat") || "";
        var show = f === "all" || cats.indexOf(f) !== -1;
        card.style.display = show ? "" : "none";
      });
    });
  });

  /* -------------------- cursor coordinate readout (hero only) -------------------- */
  var hero = document.querySelector(".hero");
  var badge = document.getElementById("coordBadge");
  if (hero && badge && window.matchMedia("(min-width:1025px)").matches) {
    hero.addEventListener("mousemove", function (e) {
      var rect = hero.getBoundingClientRect();
      var xPct = (e.clientX - rect.left) / rect.width;
      var yPct = (e.clientY - rect.top) / rect.height;
      // Map to a fake lat/long extent around Nairobi for thematic flavour
      var lat = -1.10 - yPct * 0.45;
      var lon = 36.60 + xPct * 0.45;
      badge.textContent = "S" + Math.abs(lat).toFixed(4) + "° E" + lon.toFixed(4) + "°";
      badge.style.left = e.clientX + "px";
      badge.style.top = e.clientY + "px";
      badge.classList.add("show");
    });
    hero.addEventListener("mouseleave", function () { badge.classList.remove("show"); });
  }

  /* -------------------- generated contour-line graphics -------------------- */
  function contourPaths(width, height, count, seedOffset) {
    var paths = "";
    for (var i = 0; i < count; i++) {
      var y = (height / (count + 1)) * (i + 1);
      var amp = 14 + (i % 3) * 6;
      var freq = 0.006 + (i % 4) * 0.0015;
      var phase = seedOffset + i * 1.7;
      var d = "M0," + y;
      for (var x = 0; x <= width; x += 20) {
        var yy = y + Math.sin(x * freq + phase) * amp * Math.sin(i + 1);
        d += " L" + x + "," + yy.toFixed(1);
      }
      paths += '<path d="' + d + '"/>';
    }
    return paths;
  }

  function renderContours(container, count, seed) {
    if (!container) return;
    var w = 1600, h = container.clientHeight || 400;
    container.innerHTML =
      '<svg viewBox="0 0 ' + w + ' ' + h + '" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">' +
      contourPaths(w, h, count, seed) +
      "</svg>";
  }

  var heroContours = document.getElementById("heroContours");
  renderContours(heroContours, 7, 0.4);

  ["dividerTop", "dividerMid", "dividerLow"].forEach(function (id, idx) {
    renderContours(document.getElementById(id), 3, idx * 2.1);
  });

  window.addEventListener("resize", debounce(function () {
    renderContours(heroContours, 7, 0.4);
    ["dividerTop", "dividerMid", "dividerLow"].forEach(function (id, idx) {
      renderContours(document.getElementById(id), 3, idx * 2.1);
    });
    buildRuler();
  }, 250));

  function debounce(fn, wait) {
    var t;
    return function () {
      clearTimeout(t);
      var args = arguments;
      t = setTimeout(function () { fn.apply(null, args); }, wait);
    };
  }

  /* -------------------- signature margin ruler -------------------- */
  function buildRuler() {
    var ruler = document.getElementById("ruler");
    if (!ruler || window.innerWidth <= 1024) return;
    ruler.innerHTML = "";
    var ticks = 8;
    for (var i = 0; i < ticks; i++) {
      var span = document.createElement("span");
      span.textContent = String(i * 10).padStart(2, "0");
      ruler.appendChild(span);
    }
  }
  buildRuler();

  /* -------------------- gentle hero parallax on grid -------------------- */
  var heroGrid = document.querySelector(".hero-grid");
  if (heroGrid && !reduceMotion && window.matchMedia("(min-width:1025px)").matches) {
    document.querySelector(".hero").addEventListener("mousemove", function (e) {
      var x = (e.clientX / window.innerWidth - 0.5) * 10;
      var y = (e.clientY / window.innerHeight - 0.5) * 10;
      heroGrid.style.transform = "translate(" + x + "px," + y + "px)";
    });
  }
})();
