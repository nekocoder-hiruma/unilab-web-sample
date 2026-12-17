/* Environmental Management Laboratory - page behaviour (no dependencies) */
(function () {
  "use strict";

  var header = document.getElementById("site-header");
  var toggle = header ? header.querySelector(".nav-toggle") : null;
  var nav = document.getElementById("site-nav");

  /* Mobile navigation */
  function setNav(open) {
    header.classList.toggle("nav-open", open);
    toggle.setAttribute("aria-expanded", String(open));
  }
  if (header && toggle && nav) {
    toggle.addEventListener("click", function () {
      setNav(!header.classList.contains("nav-open"));
    });
    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) setNav(false);
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && header.classList.contains("nav-open")) {
        setNav(false);
        toggle.focus();
      }
    });
    document.addEventListener("click", function (event) {
      if (header.classList.contains("nav-open") && !header.contains(event.target)) setNav(false);
    });
    window.addEventListener("resize", function () {
      if (window.innerWidth >= 1280 && header.classList.contains("nav-open")) setNav(false);
    });
  }

  /* Dismissable notice */
  document.querySelectorAll("[data-dismiss]").forEach(function (button) {
    button.addEventListener("click", function () {
      var target = document.getElementById(button.getAttribute("data-dismiss"));
      if (target) target.remove();
    });
  });

  /* Reveal on scroll */
  var revealItems = document.querySelectorAll(".reveal");
  if (revealItems.length) {
    if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      var observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add("in");
              observer.unobserve(entry.target);
            }
          });
        },
        { rootMargin: "0px 0px -8% 0px", threshold: 0.05 }
      );
      revealItems.forEach(function (item) {
        observer.observe(item);
      });
    } else {
      revealItems.forEach(function (item) {
        item.classList.add("in");
      });
    }
  }

  /* Filter helpers.
     A group of buttons with [data-filter-group="x"][data-filter="value"] filters
     items with [data-filter-item] inside [data-filter-scope]. Use data-filter="all" to clear. */
  document.querySelectorAll("[data-filter-scope]").forEach(function (scope) {
    var buttons = Array.prototype.slice.call(scope.querySelectorAll("[data-filter-group]"));
    var items = Array.prototype.slice.call(scope.querySelectorAll("[data-filter-item]"));
    var status = scope.querySelector("[data-filter-status]");
    var empty = scope.querySelector("[data-filter-empty]");
    var state = {};

    function apply() {
      var shown = 0;
      items.forEach(function (item) {
        var tags = (item.getAttribute("data-filter-item") || "").split(/\s+/);
        var text = item.textContent.toLowerCase();
        var ok = true;
        Object.keys(state).forEach(function (group) {
          var value = state[group];
          if (!value || value === "all") return;
          if (group === "search") {
            if (text.indexOf(value.toLowerCase()) === -1) ok = false;
          } else if (tags.indexOf(group + ":" + value) === -1) {
            ok = false;
          }
        });
        item.hidden = !ok;
        if (ok) shown += 1;
      });
      if (empty) empty.hidden = shown !== 0;
      if (status) {
        status.textContent = shown === items.length ? items.length + " shown" : shown + " of " + items.length + " shown";
      }
    }

    buttons.forEach(function (button) {
      button.addEventListener("click", function () {
        var group = button.getAttribute("data-filter-group");
        var value = button.getAttribute("data-filter") || "all";
        state[group] = value;
        buttons.forEach(function (other) {
          if (other.getAttribute("data-filter-group") === group) {
            other.setAttribute("aria-pressed", String(other === button));
          }
        });
        apply();
        var jump = button.getAttribute("data-jump");
        var target = jump ? scope.querySelector(jump) : null;
        if (target && typeof target.scrollIntoView === "function") {
          target.scrollIntoView({ block: "start", behavior: "smooth" });
        }
      });
    });
    scope.querySelectorAll("[data-filter-search]").forEach(function (input) {
      input.addEventListener("input", function () {
        state.search = input.value.trim();
        apply();
      });
    });
    scope.querySelectorAll("[data-filter-select]").forEach(function (select) {
      select.addEventListener("change", function () {
        state[select.getAttribute("data-filter-select")] = select.value;
        apply();
      });
    });
    apply(); // show the initial count
  });

  /* Keep the bibliography download in step with the visible list */
  var year = document.querySelector("[data-year]");
  if (year) year.textContent = String(new Date().getFullYear());
})();
