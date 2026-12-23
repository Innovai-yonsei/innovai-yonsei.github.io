/**
 * InnovAI Interactive Hero Canvas Engine
 * Supports two modes via <canvas id="innovai-hero-canvas" data-mode="...">:
 *   - "neural-flow" (default): Flowing particles with mouse-reactive attraction & synaptic links
 *   - "dot-field": Minimal grid dot field with mouse repulsion wave
 */
(function () {
  "use strict";

  const canvas = document.getElementById("innovai-hero-canvas");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const mode = canvas.getAttribute("data-mode") || "neural-flow";
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let width = 0;
  let height = 0;
  let dpr = 1;
  let rafId = null;
  let isVisible = true;
  let time = 0;

  const mouse = {
    x: null,
    y: null,
    active: false,
    radius: mode === "neural-flow" ? 185 : 160,
  };

  let particles = [];

  function clamp(val, min, max) {
    return Math.max(min, Math.min(max, val));
  }

  function resize() {
    const rect = canvas.parentElement ? canvas.parentElement.getBoundingClientRect() : { width: window.innerWidth, height: window.innerHeight };
    width = rect.width || window.innerWidth;
    height = rect.height || window.innerHeight;
    dpr = clamp(window.devicePixelRatio || 1, 1, 2);

    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = width + "px";
    canvas.style.height = height + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    initParticles();
    if (reducedMotion) {
      drawFrame();
    }
  }

  function initParticles() {
    particles = [];

    if (mode === "dot-field") {
      const gap = width < 640 ? 38 : 34;
      const cols = Math.ceil(width / gap) + 1;
      const rows = Math.ceil(height / gap) + 1;
      const offsetX = (width - (cols - 1) * gap) * 0.5;
      const offsetY = (height - (rows - 1) * gap) * 0.5;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const ox = offsetX + c * gap;
          const oy = offsetY + r * gap;
          particles.push({
            ox,
            oy,
            x: ox,
            y: oy,
            vx: 0,
            vy: 0,
            radius: 1.5,
            phase: (c + r) * 0.35,
          });
        }
      }
      return;
    }

    // Default: "neural-flow"
    const area = width * height;
    const targetCount = width < 640 ? clamp(Math.floor(area / 16000), 38, 65) : clamp(Math.floor(area / 11500), 65, 115);

    for (let i = 0; i < targetCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.45,
        vy: (Math.random() - 0.5) * 0.45,
        baseRadius: Math.random() * 1.4 + 1.1,
        radius: 1.5,
        alpha: Math.random() * 0.4 + 0.45,
        seed: Math.random() * Math.PI * 2,
      });
    }
  }

  function updateNeuralFlow() {
    time += 0.008;
    const linkDist = width < 640 ? 105 : 132;

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];

      // Smooth organic flow field
      const angle = Math.sin(p.x * 0.0032 + time + p.seed * 0.15) * Math.cos(p.y * 0.0032 - time * 0.8) * Math.PI * 1.5;
      p.vx += Math.cos(angle) * 0.022;
      p.vy += Math.sin(angle) * 0.022;

      let boost = 0;

      // Mouse-reactive flow & gentle swirl
      if (mouse.active && mouse.x !== null && mouse.y !== null) {
        const dx = mouse.x - p.x;
        const dy = mouse.y - p.y;
        const dist = Math.hypot(dx, dy);

        if (dist > 0.001 && dist < mouse.radius) {
          const factor = (mouse.radius - dist) / mouse.radius;
          const nx = dx / dist;
          const ny = dy / dist;

          // Gentle attraction + tangential swirl around pointer
          p.vx += nx * factor * 0.16 - ny * factor * 0.09;
          p.vy += ny * factor * 0.16 + nx * factor * 0.09;
          boost = factor;
        }
      }

      // Damping & speed cap
      p.vx *= 0.965;
      p.vy *= 0.965;
      const speed = Math.hypot(p.vx, p.vy);
      if (speed > 2.2) {
        p.vx = (p.vx / speed) * 2.2;
        p.vy = (p.vy / speed) * 2.2;
      }

      p.x += p.vx;
      p.y += p.vy;
      p.radius = p.baseRadius + boost * 1.6;
      p.currentAlpha = clamp(p.alpha + boost * 0.45, 0.25, 0.98);

      // Wrap seamlessly around viewport edges
      if (p.x < -20) p.x = width + 20;
      if (p.x > width + 20) p.x = -20;
      if (p.y < -20) p.y = height + 20;
      if (p.y > height + 20) p.y = -20;
    }

    // Draw synaptic links
    ctx.lineWidth = 1;
    for (let i = 0; i < particles.length; i++) {
      const a = particles[i];
      for (let j = i + 1; j < particles.length; j++) {
        const b = particles[j];
        const dx = a.x - b.x;
        const dy = a.y - b.y;
        const dist = Math.hypot(dx, dy);

        if (dist < linkDist) {
          const lineAlpha = (1 - dist / linkDist) * 0.24;
          ctx.strokeStyle = "rgba(56, 189, 248, " + lineAlpha.toFixed(3) + ")";
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }

      // Connect nearby nodes softly to pointer
      if (mouse.active && mouse.x !== null && mouse.y !== null) {
        const mdx = a.x - mouse.x;
        const mdy = a.y - mouse.y;
        const mdist = Math.hypot(mdx, mdy);
        if (mdist < mouse.radius * 0.85) {
          const mAlpha = (1 - mdist / (mouse.radius * 0.85)) * 0.35;
          ctx.strokeStyle = "rgba(125, 211, 252, " + mAlpha.toFixed(3) + ")";
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.stroke();
        }
      }
    }

    // Draw glowing nodes
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(125, 211, 252, " + (p.currentAlpha || p.alpha).toFixed(3) + ")";
      ctx.fill();
    }
  }

  function updateDotField() {
    time += 0.02;

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      const waveX = Math.sin(time + p.phase) * 1.6;
      const waveY = Math.cos(time + p.phase * 0.8) * 1.6;
      let targetX = p.ox + waveX;
      let targetY = p.oy + waveY;
      let boost = 0;

      if (mouse.active && mouse.x !== null && mouse.y !== null) {
        const dx = p.x - mouse.x;
        const dy = p.y - mouse.y;
        const dist = Math.hypot(dx, dy);
        if (dist > 0.001 && dist < mouse.radius) {
          const factor = (mouse.radius - dist) / mouse.radius;
          const push = factor * 28;
          targetX += (dx / dist) * push;
          targetY += (dy / dist) * push;
          boost = factor;
        }
      }

      p.vx = (p.vx + (targetX - p.x) * 0.12) * 0.78;
      p.vy = (p.vy + (targetY - p.y) * 0.12) * 0.78;
      p.x += p.vx;
      p.y += p.vy;

      const alpha = 0.25 + boost * 0.65;
      const r = p.radius + boost * 1.6;

      ctx.beginPath();
      ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(125, 211, 252, " + alpha.toFixed(3) + ")";
      ctx.fill();
    }
  }

  function drawFrame() {
    ctx.clearRect(0, 0, width, height);
    if (mode === "dot-field") {
      updateDotField();
    } else {
      updateNeuralFlow();
    }
  }

  function animate() {
    if (!isVisible || document.hidden || reducedMotion) {
      rafId = null;
      return;
    }
    drawFrame();
    rafId = window.requestAnimationFrame(animate);
  }

  function startLoop() {
    if (!rafId && isVisible && !document.hidden && !reducedMotion) {
      rafId = window.requestAnimationFrame(animate);
    }
  }

  function updatePointer(clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    mouse.x = clientX - rect.left;
    mouse.y = clientY - rect.top;
    mouse.active = true;
  }

  window.addEventListener(
    "mousemove",
    (e) => {
      updatePointer(e.clientX, e.clientY);
    },
    { passive: true }
  );

  window.addEventListener("mouseleave", () => {
    mouse.active = false;
  });

  window.addEventListener(
    "touchmove",
    (e) => {
      if (e.touches && e.touches.length > 0) {
        updatePointer(e.touches[0].clientX, e.touches[0].clientY);
      }
    },
    { passive: true }
  );

  window.addEventListener("touchend", () => {
    mouse.active = false;
  });

  window.addEventListener("resize", resize);

  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) startLoop();
  });

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0].isIntersecting;
        if (isVisible) startLoop();
      },
      { threshold: 0.05 }
    );
    observer.observe(canvas);
  }

  resize();
  startLoop();
})();
