(function () {
  "use strict";

  const canvas = document.getElementById("particleCanvas");
  if (!canvas) return;

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (prefersReducedMotion) return;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let particles = [];
  let animationId = null;
  let width = 0;
  let height = 0;

  const PARTICLE_COUNT = 32;

  function resize() {
    const hero = canvas.closest(".hero");
    if (!hero) return;

    width = hero.offsetWidth;
    height = hero.offsetHeight;
    canvas.width = width;
    canvas.height = height;
  }

  function createParticles() {
    particles = Array.from({ length: PARTICLE_COUNT }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: Math.random() * 1.5 + 0.5,
      speedX: (Math.random() - 0.5) * 0.3,
      speedY: (Math.random() - 0.5) * 0.3,
      opacity: Math.random() * 0.4 + 0.1,
    }));
  }

  function draw() {
    ctx.clearRect(0, 0, width, height);

    particles.forEach((particle) => {
      particle.x += particle.speedX;
      particle.y += particle.speedY;

      if (particle.x < 0) particle.x = width;
      if (particle.x > width) particle.x = 0;
      if (particle.y < 0) particle.y = height;
      if (particle.y > height) particle.y = 0;

      ctx.beginPath();
      ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(94, 234, 212, ${particle.opacity * 0.6})`;
      ctx.fill();
    });

    animationId = requestAnimationFrame(draw);
  }

  function init() {
    resize();
    createParticles();
    draw();
  }

  function destroy() {
    if (animationId) cancelAnimationFrame(animationId);
  }

  init();

  window.addEventListener("resize", () => {
    destroy();
    resize();
    createParticles();
    draw();
  });

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      destroy();
    } else {
      draw();
    }
  });
})();
