(function () {
  "use strict";

  let mermaidReady = null;

  function loadMermaid() {
    if (mermaidReady) return mermaidReady;

    mermaidReady = new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = "https://cdn.jsdelivr.net/npm/mermaid@11/dist/mermaid.min.js";
      script.async = true;
      script.onload = () => {
        window.mermaid.initialize({
          startOnLoad: false,
          theme: document.documentElement.getAttribute("data-theme") === "light" ? "neutral" : "dark",
          securityLevel: "strict",
          fontFamily: "JetBrains Mono, ui-monospace, monospace",
        });
        resolve(window.mermaid);
      };
      script.onerror = () => reject(new Error("Failed to load Mermaid"));
      document.head.appendChild(script);
    });

    return mermaidReady;
  }

  async function renderDiagram(container, definition) {
    if (!container || !definition) return;

    const mermaid = await loadMermaid();
    const id = `mmd-${Math.random().toString(36).slice(2, 9)}`;

    try {
      const { svg } = await mermaid.render(id, definition.trim());
      container.innerHTML = svg;
    } catch (err) {
      container.innerHTML = `<pre class="mono" style="font-size:12px;color:var(--color-text-muted)">${definition.trim()}</pre>`;
      console.warn("Mermaid render fallback:", err);
    }
  }

  window.MermaidLoader = { loadMermaid, renderDiagram };
})();
