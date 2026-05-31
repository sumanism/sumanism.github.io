(function () {
  "use strict";

  const { escapeHtml } = window.PortfolioUtils || {
    escapeHtml: (s) => String(s),
  };

  function renderSkills(container, skillsData, options = {}) {
    if (!container || !skillsData) return;

    const { variant = "dashboard", revealClass = "reveal" } = options;
    const categories = Object.entries(skillsData);

    if (variant === "dashboard") {
      container.classList.add("skills-dashboard", "skills-dashboard--five");
      container.innerHTML = categories
        .map(
          ([name, items]) => `
        <div class="skill-category ${revealClass}">
          <h3 class="skill-category__title">${escapeHtml(name)}</h3>
          ${items
            .map(
              (skill) => `
            <div class="skill-meter">
              <div class="skill-meter__row">
                <span class="skill-meter__name">${escapeHtml(skill.name)}</span>
                <span class="skill-meter__value">${skill.level}%</span>
              </div>
              <div class="skill-meter__track" role="progressbar" aria-valuenow="${skill.level}" aria-valuemin="0" aria-valuemax="100" aria-label="${escapeHtml(skill.name)} proficiency">
                <div class="skill-meter__fill" data-level="${skill.level}"></div>
              </div>
            </div>`
            )
            .join("")}
        </div>`
        )
        .join("");
      return;
    }

    container.classList.add("skills-grid");
    container.innerHTML = categories
      .map(
        ([name, items], i) => `
      <div class="skill-card ${revealClass}${i === 1 ? " reveal--delay" : ""}">
        <h3>${escapeHtml(name)}</h3>
        ${items
          .map(
            (skill) => `
          <div class="skill">
            <span>${escapeHtml(skill.name)}</span>
            <div class="bar" role="progressbar" aria-valuenow="${skill.level}" aria-valuemin="0" aria-valuemax="100" aria-label="${escapeHtml(skill.name)} proficiency">
              <div data-level="${skill.level}"></div>
            </div>
          </div>`
          )
          .join("")}
      </div>`
      )
      .join("");
  }

  window.renderSkills = renderSkills;
})();
