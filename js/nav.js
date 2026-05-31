(function () {
  "use strict";

  const menuToggle = document.getElementById("menuToggle");
  const nav = document.getElementById("nav");
  const overlay = document.getElementById("navOverlay");
  const header = document.querySelector(".header");
  const main = document.getElementById("main-content");

  if (!menuToggle || !nav) return;

  function setMenuOpen(isOpen) {
    nav.classList.toggle("is-open", isOpen);
    menuToggle.classList.toggle("is-open", isOpen);
    overlay?.classList.toggle("is-open", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
    overlay?.setAttribute("aria-hidden", String(!isOpen));
    document.body.style.overflow = isOpen ? "hidden" : "";
    main?.toggleAttribute("inert", isOpen);
  }

  function closeMenu() {
    setMenuOpen(false);
  }

  menuToggle.addEventListener("click", () => {
    setMenuOpen(!nav.classList.contains("is-open"));
  });

  overlay?.addEventListener("click", closeMenu);

  nav.querySelectorAll("a, .nav-contact__item").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && nav.classList.contains("is-open")) closeMenu();
  });

  if (header) {
    const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }
})();
