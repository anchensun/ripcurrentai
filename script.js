(() => {
  // 1. Dynamic copyright year
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // 2. Light / Dark theme toggle (default dark)
  const root = document.documentElement;
  const savedTheme = localStorage.getItem("ripcurrent-theme");
  if (savedTheme === "light" || savedTheme === "dark") {
    root.setAttribute("data-theme", savedTheme);
  }
  const toggleBtn = document.getElementById("theme-toggle");
  if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      localStorage.setItem("ripcurrent-theme", next);
    });
  }

  // 3. Copy email button
  const copyBtn = document.getElementById("copy-email");
  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      const email = copyBtn.getAttribute("data-email") || "contact@ripcurrentai.com";
      try {
        await navigator.clipboard.writeText(email);
        copyBtn.textContent = "Copied";
        setTimeout(() => {
          copyBtn.textContent = "Copy";
        }, 1800);
      } catch {
        copyBtn.textContent = email;
      }
    });
  }

  // 4. Subtle minimalist rip-current streamline canvas
  const canvas = document.getElementById("current-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let width = 0;
  let height = 0;
  let dpr = 1;

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  resize();
  window.addEventListener("resize", resize);

  const NUM_LINES = 18;
  let phase = 0;

  function drawFrame() {
    ctx.clearRect(0, 0, width, height);
    const styles = getComputedStyle(root);
    const lineColor = styles.getPropertyValue("--canvas-line").trim();
    const coreColor = styles.getPropertyValue("--canvas-core").trim();

    // Channel center positioned subtly to the right of hero copy
    const channelX = width * 0.74;
    const channelWidth = Math.max(120, width * 0.14);

    for (let i = 0; i < NUM_LINES; i++) {
      const ratio = i / (NUM_LINES - 1);
      const baseY = height * (0.06 + ratio * 0.88);
      const distFromCore = Math.abs(ratio - 0.38);
      const isCore = distFromCore < 0.14;

      ctx.beginPath();
      ctx.strokeStyle = isCore ? coreColor : lineColor;
      ctx.lineWidth = isCore ? 1.25 : 0.85;

      const steps = 64;
      for (let s = 0; s <= steps; s++) {
        const x = (s / steps) * width;
        // Converging rip-current jet pulling smoothly through a narrow channel
        const dx = (x - channelX) / channelWidth;
        const pinch = Math.exp(-dx * dx);
        const pull = (height * 0.38 - baseY) * 0.34 * pinch;
        const wave =
          Math.sin(x * 0.0045 + phase + i * 0.42) * (10 + 8 * (1 - pinch)) +
          Math.cos(x * 0.0022 - phase * 0.65 + i * 0.2) * 5;
        const y = baseY + pull + wave;

        if (s === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
  }

  if (reducedMotion) {
    drawFrame();
  } else {
    function loop() {
      phase += 0.0045;
      drawFrame();
      requestAnimationFrame(loop);
    }
    requestAnimationFrame(loop);
  }
})();
