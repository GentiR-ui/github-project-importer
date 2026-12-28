import { useEffect, useRef } from "react";

type Ripple = { x: number; y: number; born: number; strength: number };

/** A quiet water surface, drawn behind the chrome letter and never taking input. */
export function OceanSurface() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d", { alpha: true });
    if (!canvas || !ctx) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let width = 0;
    let height = 0;
    let frame = 0;
    let active = true;
    let ripples: Ripple[] = [];
    let lastMove = 0;
    let lastX = -100;
    let lastY = -100;
    let pixels: ImageData;
    let renderWidth = 0;
    let renderHeight = 0;

    const draw = (now: number) => {
      const time = motion.matches ? 0 : now * 0.00024;
      ripples = ripples.filter((r) => now - r.born < 2400);
      canvas.dataset["ripples"] = String(ripples.length);
      // Shade a continuous, irregular height field instead of drawing wave outlines.
      // The small raster is smoothly enlarged: quiet liquid reflections, not a grid.
      const data = pixels.data;
      for (let row = 0; row < renderHeight; row++) {
        const y = row / renderHeight * height;
        for (let col = 0; col < renderWidth; col++) {
          const x = col / renderWidth * width;
          const u = x * 0.011;
          const v = y * 0.014;
          const a = u * 0.7 + v * 0.8 + time;
          const b = u * -0.9 + v * 0.5 - time * 0.8;
          const warp = Math.sin(a) * 1.4 + Math.sin(b) * 0.9;
          const c = u * 1.7 - v * 1.1 + warp + time * 0.45;
          const d = u * 0.8 + v * 2.2 - warp * 0.7 - time * 0.6;
          let nx = Math.cos(a) * 0.28 - Math.cos(b) * 0.24
            + Math.cos(c) * 0.3 + Math.cos(d) * 0.12;
          let ny = Math.cos(a) * 0.32 + Math.cos(b) * 0.2
            - Math.cos(c) * 0.2 + Math.cos(d) * 0.3;
          for (const r of ripples) {
            const age = (now - r.born) / 1000;
            const dx = x - r.x;
            const dy = (y - r.y) * 1.2;
            const distance = Math.hypot(dx, dy) + 0.001;
            const front = distance - age * 115;
            const slope = Math.cos(front * 0.075) * Math.exp(-front * front / 2600)
              * Math.pow(1 - age / 2.4, 2) * Math.min(1, age * 10) * r.strength;
            nx += dx / distance * slope * 1.4;
            ny += dy / distance * slope * 1.4;
          }
          const normal = Math.sqrt(nx * nx + ny * ny + 1);
          const reflection = Math.max(0, (nx * -0.28 + ny * -0.35 + 0.89) / normal);
          const glint = Math.pow(reflection, 18);
          const pool = Math.exp(-Math.pow((x / width - 0.65) * 1.6, 2)
            - Math.pow((y / height - 0.48) * 1.25, 2));
          const index = (row * renderWidth + col) * 4;
          data[index] = 148;
          data[index + 1] = 153;
          data[index + 2] = 151;
          data[index + 3] = Math.round((3 + glint * 51) * pool);
        }
      }
      ctx.putImageData(pixels, 0, 0);
    };

    const tick = (now: number) => {
      draw(now);
      frame = requestAnimationFrame(tick);
    };
    const sync = () => {
      const vh = window.innerHeight;
      const max = document.documentElement.scrollHeight - vh;
      active = !document.hidden && (window.scrollY < vh * 1.05 || window.scrollY > max - vh * 1.05);
      cancelAnimationFrame(frame);
      ripples = [];
      if (active && !motion.matches) frame = requestAnimationFrame(tick);
      else draw(performance.now());
    };
    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const scale = Math.min(1, 240 / width, 300 / height);
      renderWidth = Math.max(1, Math.round(width * scale));
      renderHeight = Math.max(1, Math.round(height * scale));
      canvas.width = renderWidth;
      canvas.height = renderHeight;
      pixels = ctx.createImageData(renderWidth, renderHeight);
      sync();
    };
    const disturb = (e: PointerEvent, click: boolean) => {
      if (!active || motion.matches) return;
      const target = e.target instanceof Element ? e.target : null;
      if (target?.closest("a, button, input, textarea, select, [role='button']")) return;
      // Only react where the transparent backdrop can actually be seen.
      let element = target;
      while (element && element !== document.body) {
        const color = getComputedStyle(element).backgroundColor;
        if (color !== "rgba(0, 0, 0, 0)" && color !== "transparent") return;
        element = element.parentElement;
      }
      const now = performance.now();
      if (!click && (e.pointerType !== "mouse" || now - lastMove < 90
        || Math.hypot(e.clientX - lastX, e.clientY - lastY) < 18)) return;
      lastMove = now;
      lastX = e.clientX;
      lastY = e.clientY;
      ripples.push({ x: e.clientX, y: e.clientY, born: now, strength: click ? 1 : 0.32 });
      if (ripples.length > 16) ripples.shift();
      canvas.dataset["ripples"] = String(ripples.length);
    };
    const move = (e: PointerEvent) => disturb(e, false);
    const down = (e: PointerEvent) => { if (e.button === 0) disturb(e, true); };
    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerdown", down, { passive: true });
    document.addEventListener("visibilitychange", sync);
    motion.addEventListener("change", sync);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", sync);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", down);
      document.removeEventListener("visibilitychange", sync);
      motion.removeEventListener("change", sync);
    };
  }, []);

  return <canvas ref={ref} data-testid="ocean-surface" data-ripples="0" aria-hidden="true" className="absolute inset-0 h-full w-full" />;
}