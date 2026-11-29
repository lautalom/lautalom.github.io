document.addEventListener("DOMContentLoaded", function () {
  document.querySelectorAll("[data-email]").forEach(function (el) {
    var parts = el.getAttribute("data-email").split("|");
    var address = parts[0] + "@" + parts[1];
    el.setAttribute("href", "mailto:" + address);
    if (!el.textContent.trim()) {
      el.textContent = address;
    }
  });

  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });

  var root = document.documentElement;
  var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var mqDark = window.matchMedia("(prefers-color-scheme: dark)");

  function activeTheme() {
    var saved = root.dataset.theme;
    if (saved === "light" || saved === "dark") return saved;
    return mqDark.matches ? "dark" : "light";
  }

  function updateToggle(btn) {
    var current = activeTheme();
    var next = current === "dark" ? "light" : "dark";
    btn.setAttribute("aria-pressed", current === "dark" ? "true" : "false");
    btn.setAttribute("aria-label", "Switch to " + next + " appearance");
    btn.setAttribute("title", "Switch to " + next + " appearance");
  }

  var toggles = document.querySelectorAll("[data-theme-toggle]");
  toggles.forEach(function (btn) {
    updateToggle(btn);
    btn.addEventListener("click", function () {
      var next = activeTheme() === "dark" ? "light" : "dark";
      var apply = function () {
        root.dataset.theme = next;
      };
      if (document.startViewTransition && !reducedMotion) {
        document.startViewTransition(apply);
      } else {
        apply();
      }
      try {
        localStorage.setItem("theme", next);
      } catch (e) {}
      toggles.forEach(updateToggle);
    });
  });

  if (mqDark.addEventListener) {
    mqDark.addEventListener("change", function () {
      if (!root.dataset.theme) {
        toggles.forEach(updateToggle);
      }
    });
  }

  var finePointer = window.matchMedia("(pointer: fine)").matches;
  if (finePointer && !reducedMotion) {
    document.querySelectorAll(".glass-surface").forEach(function (surface) {
      var raf = 0;
      var px = 22;
      var py = 16;

      surface.addEventListener("pointermove", function (e) {
        var rect = surface.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        px = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
        py = Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100));
        if (!raf) {
          raf = window.requestAnimationFrame(function () {
            surface.style.setProperty("--mx", px.toFixed(1) + "%");
            surface.style.setProperty("--my", py.toFixed(1) + "%");
            raf = 0;
          });
        }
      });
    });
  }
});
