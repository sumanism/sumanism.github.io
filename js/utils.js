(function () {
  "use strict";

  window.PortfolioUtils = {
    escapeHtml(str) {
      const div = document.createElement("div");
      div.textContent = str;
      return div.innerHTML;
    },

    trapFocus(container) {
      const focusable = container.querySelectorAll(
        'a[href], button:not([disabled]), textarea, input, select, details summary, [tabindex]:not([tabindex="-1"])'
      );
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      function handleTab(e) {
        if (e.key !== "Tab") return;
        if (focusable.length === 0) return;

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }

      container.addEventListener("keydown", handleTab);
      first?.focus();

      return () => container.removeEventListener("keydown", handleTab);
    },
  };
})();
