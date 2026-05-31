(function () {
  "use strict";

  const dialog = document.getElementById("archModal");
  if (!dialog) return;

  const titleEl = dialog.querySelector("[data-modal-title]");
  const subtitleEl = dialog.querySelector("[data-modal-subtitle]");
  const bodyEl = dialog.querySelector("[data-modal-body]");
  const closeBtn = dialog.querySelector("[data-modal-close]");
  const { escapeHtml, trapFocus } = window.PortfolioUtils;
  let releaseFocusTrap = null;
  let triggerEl = null;

  function buildSection(label, content, isDiagram, isOpen) {
    const inner = isDiagram
      ? `<div class="mermaid-wrap" data-mermaid-source="${encodeURIComponent(content)}"></div>`
      : `<p>${escapeHtml(content)}</p>`;

    return `
      <details class="modal-section"${isOpen ? " open" : ""}>
        <summary>${label}</summary>
        <div class="modal-section__content">${inner}</div>
      </details>`;
  }

  function buildStackSection(stack) {
    const tags = stack.map((t) => `<li>${escapeHtml(t)}</li>`).join("");
    return `
      <details class="modal-section">
        <summary>Tech Stack</summary>
        <div class="modal-section__content">
          <ul class="tag-list">${tags}</ul>
        </div>
      </details>`;
  }

  async function renderMermaidIn(container) {
    const source = container.getAttribute("data-mermaid-source");
    if (!source || !window.MermaidLoader) return;
    await window.MermaidLoader.renderDiagram(container, decodeURIComponent(source));
    container.removeAttribute("data-mermaid-source");
  }

  async function openProjectModal(project, sourceButton) {
    if (!project) return;

    triggerEl = sourceButton || document.activeElement;
    titleEl.textContent = project.title;
    subtitleEl.textContent = project.tagline;

    bodyEl.innerHTML =
      buildSection("Problem", project.problem, false, true) +
      buildSection("Solution", project.solution) +
      buildSection("Architecture", project.architecture, true, true) +
      buildStackSection(project.stack) +
      buildSection("Impact", project.impact);

    bodyEl.querySelectorAll("details.modal-section").forEach((details) => {
      details.addEventListener("toggle", async () => {
        if (!details.open) return;
        const wrap = details.querySelector("[data-mermaid-source]");
        if (wrap) await renderMermaidIn(wrap);
      });
    });

    dialog.showModal();
    document.body.classList.add("modal-open");
    releaseFocusTrap = trapFocus(dialog);

    const diagramEls = bodyEl.querySelectorAll("[data-mermaid-source]");
    for (const el of diagramEls) {
      const parent = el.closest("details");
      if (!parent || parent.open) await renderMermaidIn(el);
    }
  }

  function closeModal() {
    releaseFocusTrap?.();
    releaseFocusTrap = null;
    dialog.close();
    document.body.classList.remove("modal-open");
    bodyEl.innerHTML = "";
    if (triggerEl && typeof triggerEl.focus === "function") triggerEl.focus();
  }

  closeBtn.addEventListener("click", closeModal);

  dialog.addEventListener("click", (e) => {
    const rect = dialog.getBoundingClientRect();
    const inDialog =
      e.clientX >= rect.left &&
      e.clientX <= rect.right &&
      e.clientY >= rect.top &&
      e.clientY <= rect.bottom;
    if (!inDialog) closeModal();
  });

  dialog.addEventListener("cancel", () => {
    releaseFocusTrap?.();
    releaseFocusTrap = null;
    document.body.classList.remove("modal-open");
    bodyEl.innerHTML = "";
    triggerEl?.focus?.();
  });

  window.ProjectModal = { open: openProjectModal, close: closeModal };
})();
