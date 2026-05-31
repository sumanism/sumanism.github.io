(function () {
  "use strict";

  const root = document.documentElement;
  const THEME_COLORS = { dark: "#070b14", light: "#f8fafc" };

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
    updateIcon(theme);
    updateThemeColor(theme);
  }

  function updateIcon(theme) {
    const icon = document.querySelector("#themeToggle i");
    if (!icon) return;
    icon.className = theme === "light" ? "fas fa-sun" : "fas fa-moon";
  }

  function updateThemeColor(theme) {
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", THEME_COLORS[theme] || THEME_COLORS.dark);
  }

  function toggleTheme() {
    const current = root.getAttribute("data-theme") || "dark";
    applyTheme(current === "dark" ? "light" : "dark");
  }

  document.addEventListener("DOMContentLoaded", () => {
    const savedTheme = localStorage.getItem("theme") || "dark";
    applyTheme(savedTheme);

    const btn = document.getElementById("themeToggle");
    if (btn) btn.addEventListener("click", toggleTheme);
  });
})();
