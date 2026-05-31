(function () {
  "use strict";

  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  function escapeHtml(str) {
    const div = document.createElement("div");
    div.textContent = str;
    return div.innerHTML;
  }

  /* ?? Projects ?? */
  function renderProjects() {
    const grid = document.getElementById("projects-grid");
    if (!grid || !data.projects) return;

    grid.innerHTML = data.projects
      .map(
        (p, i) => `
      <article class="project-card reveal${i > 0 ? " reveal--delay" : ""}" data-project-id="${p.id}">
        <div class="project-card__visual project-card__visual--${p.id}">
          <img
            src="${p.image}"
            alt="${escapeHtml(p.imageAlt)}"
            loading="lazy"
            decoding="async"
            width="800"
            height="500"
          />
        </div>
        <div class="project-card__body">
          <span class="project-card__tagline">${escapeHtml(p.tagline)}</span>
          <h3 class="project-card__title">${escapeHtml(p.title)}</h3>
          <p class="project-card__desc">${escapeHtml(p.description)}</p>
          <ul class="tag-list" aria-label="Technologies">${p.stack.slice(0, 5).map((t) => `<li>${escapeHtml(t)}</li>`).join("")}</ul>
          <div class="project-card__actions">
            <a href="${p.github}" class="btn ghost" target="_blank" rel="noopener noreferrer">
              <i class="fab fa-github" aria-hidden="true"></i> GitHub
            </a>
            ${
              p.demo
                ? `<a href="${p.demo}" class="btn ghost" target="_blank" rel="noopener noreferrer">
              <i class="fas fa-external-link-alt" aria-hidden="true"></i> Live Demo
            </a>`
                : ""
            }
            <button type="button" class="btn primary" data-arch-btn="${p.id}">
              Architecture
            </button>
          </div>
        </div>
      </article>`
      )
      .join("");

    grid.querySelectorAll("[data-arch-btn]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const project = data.projects.find((p) => p.id === btn.getAttribute("data-arch-btn"));
        if (project && window.ProjectModal) window.ProjectModal.open(project);
      });
    });
  }

  /* ?? Experience ?? */
  function renderTimeline() {
    const container = document.getElementById("experience-timeline");
    if (!container || !data.experience) return;

    container.innerHTML = data.experience
      .map(
        (item) => `
      <article class="timeline-item reveal${item.current ? " is-current" : ""}">
        <div class="timeline-item__header">
          <h3 class="timeline-item__role">${escapeHtml(item.role)}</h3>
          <span class="timeline-item__company">${escapeHtml(item.company)}</span>
          ${item.current ? '<span class="timeline-item__badge">Current</span>' : ""}
        </div>
        <p class="timeline-item__meta">${escapeHtml(item.period)} ù ${escapeHtml(item.location)}</p>
        <ul class="timeline-item__list">
          ${item.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join("")}
        </ul>
        <ul class="tag-list">${item.stack.map((t) => `<li>${escapeHtml(t)}</li>`).join("")}</ul>
      </article>`
      )
      .join("");
  }

  /* ?? Skills Dashboard ?? */
  function renderSkills() {
    const container = document.getElementById("skills-dashboard");
    if (!container || !data.skills) return;

    const categories = Object.entries(data.skills);
    container.classList.add("skills-dashboard--five");

    container.innerHTML = categories
      .map(
        ([name, items]) => `
      <div class="skill-category reveal">
        <h3 class="skill-category__title">${escapeHtml(name)}</h3>
        ${items
          .map(
            (skill) => `
          <div class="skill-meter">
            <div class="skill-meter__row">
              <span class="skill-meter__name">${escapeHtml(skill.name)}</span>
              <span class="skill-meter__value">${skill.level}%</span>
            </div>
            <div class="skill-meter__track" role="progressbar" aria-valuenow="${skill.level}" aria-valuemin="0" aria-valuemax="100" aria-label="${escapeHtml(skill.name)}">
              <div class="skill-meter__fill" data-level="${skill.level}"></div>
            </div>
          </div>`
          )
          .join("")}
      </div>`
      )
      .join("");
  }

  /* ?? Architecture Patterns ?? */
  async function renderArchitecture() {
    const container = document.getElementById("architecture-patterns");
    if (!container || !data.architecturePatterns) return;

    container.innerHTML = data.architecturePatterns
      .map(
        (pattern) => `
      <details class="arch-panel reveal" data-pattern-id="${pattern.id}">
        <summary>
          <div>
            <h3 class="arch-panel__title">${escapeHtml(pattern.title)}</h3>
            <p class="arch-panel__summary">${escapeHtml(pattern.summary)}</p>
          </div>
          <i class="fas fa-chevron-down arch-panel__chevron" aria-hidden="true"></i>
        </summary>
        <div class="arch-panel__body">
          <div class="arch-panel__diagram" data-mermaid-id="${pattern.id}"></div>
          ${pattern.details
            .map(
              (d) => `
            <div class="arch-detail">
              <h4>${escapeHtml(d.heading)}</h4>
              <p>${escapeHtml(d.body)}</p>
            </div>`
            )
            .join("")}
        </div>
      </details>`
      )
      .join("");

    container.querySelectorAll(".arch-panel").forEach((panel) => {
      panel.addEventListener("toggle", async () => {
        if (!panel.open || !window.MermaidLoader) return;
        const id = panel.getAttribute("data-pattern-id");
        const pattern = data.architecturePatterns.find((p) => p.id === id);
        const diagramEl = panel.querySelector(".arch-panel__diagram");
        if (pattern && diagramEl && !diagramEl.querySelector("svg")) {
          await window.MermaidLoader.renderDiagram(diagramEl, pattern.diagram);
        }
      });
    });
  }

  /* ?? Achievements ?? */
  function renderAchievements() {
    const container = document.getElementById("achievements-grid");
    if (!container || !data.achievements) return;

    container.innerHTML = data.achievements
      .map(
        (a, i) => `
      <article class="achievement-card reveal${i % 3 === 1 ? " reveal--delay" : ""}${i % 3 === 2 ? " reveal--delay-2" : ""}">
        <div class="achievement-card__metric">${escapeHtml(a.metric)}</div>
        <h3 class="achievement-card__label">${escapeHtml(a.label)}</h3>
        <p class="achievement-card__detail">${escapeHtml(a.detail)}</p>
      </article>`
      )
      .join("");
  }

  document.addEventListener("DOMContentLoaded", () => {
    renderProjects();
    renderTimeline();
    renderSkills();
    renderAchievements();
    renderArchitecture();

    if (window.initRevealAnimations) window.initRevealAnimations();
  });
})();
