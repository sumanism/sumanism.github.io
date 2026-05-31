(function () {
  "use strict";

  const menuToggle = document.getElementById("menuToggle");
  const nav = document.getElementById("nav");
  const overlay = document.getElementById("navOverlay");
  const header = document.querySelector(".header");

  if (!menuToggle || !nav) return;

  function setMenuOpen(isOpen) {
    nav.classList.toggle("is-open", isOpen);
    menuToggle.classList.toggle("is-open", isOpen);
    overlay?.classList.toggle("is-open", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    document.body.style.overflow = isOpen ? "hidden" : "";
  }

  function closeMenu() {
    setMenuOpen(false);
  }

  menuToggle.addEventListener("click", () => {
    const isOpen = nav.classList.contains("is-open");
    setMenuOpen(!isOpen);
    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Open menu" : "Close menu"
    );
  });

  overlay?.addEventListener("click", closeMenu);

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });

  if (header) {
    const onScroll = () => {
      header.classList.toggle("is-scrolled", window.scrollY > 8);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }
})();
