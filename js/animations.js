(function () {
  "use strict";

  let revealObserver = null;

  function getRevealObserver() {
    if (revealObserver) return revealObserver;

    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible", "show");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -32px 0px" }
    );

    return revealObserver;
  }

  function initRevealAnimations() {
    const revealSelector = ".reveal, .slide-in";
    const elements = document.querySelectorAll(revealSelector);
    const observer = getRevealObserver();

    elements.forEach((el) => {
      if (el.classList.contains("is-visible") || el.dataset.revealInit) return;
      el.dataset.revealInit = "true";
      observer.observe(el);
    });

    const legacyBars = document.querySelectorAll(".bar div[data-level]:not([data-bar-init])");
    const skillFills = document.querySelectorAll(".skill-meter__fill[data-level]:not([data-bar-init])");
    const bars = [...legacyBars, ...skillFills];

    if (bars.length) {
      const barObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const level = entry.target.getAttribute("data-level");
              if (level) entry.target.style.width = `${level}%`;
              entry.target.setAttribute("data-bar-init", "true");
              barObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.25 }
      );

      bars.forEach((bar) => barObserver.observe(bar));
    }
  }

  window.initRevealAnimations = initRevealAnimations;

  document.addEventListener("DOMContentLoaded", initRevealAnimations);
})();
