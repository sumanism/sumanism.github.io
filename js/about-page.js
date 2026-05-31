(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", () => {
    const container = document.getElementById("about-skills-grid");
    const skills = window.PORTFOLIO_DATA?.skills;

    if (container && skills && window.renderSkills) {
      window.renderSkills(container, skills, { variant: "cards" });
    }

    window.initRevealAnimations?.();
  });
})();
