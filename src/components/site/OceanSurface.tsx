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
    const colors = getComputedStyle(document.documentElement);
    const bone = colors.getPropertyValue("--foreground").trim();
    const ember = colors.getPropertyValue("--ember").trim();

    const draw = (now: number) => {
      ctx.clearRect(0, 0, width, height);
      const time = motion.matches ? 0 : now * 0.00018;
      ripples = ripples.filter((r) => now - r.born < 2400);
      canvas.dataset["ripples"] = String(ripples.length);
      // Sparse, low-contrast reflections suggest water, rather than a visible grid.
      ctx.lineWidth = 0.7;
      ctx.strokeStyle = bone;
      const spacing = 26;
      for (let row = -1; row < height / spacing + 1; row++) {
        const base = row * spacing;
        ctx.globalAlpha = 0.025 + 0.018 * (0.5 + 0.5 * Math.sin(row * 0.73));
        ctx.beginPath();
        for (let x = 0; x <= width + 12; x += 12) {
          let y = base + Math.sin(x * 0.006 + row * 0.32 + time) * 5
            + Math.sin(x * 0.011 - row * 0.41 - time * 0.7) * 2.5;
          for (const r of ripples) {
            const age = (now - r.born) / 1000;
            const distance = Math.hypot(x - r.x, (base - r.y) * 1.25);
            const front = distance - age * 100;
            y += Math.sin(front * 0.065) * Math.exp(-(front * front) / 4200)
              * Math.pow(1 - age / 2.4, 2) * r.strength * 6;
          }
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
      // Soft concentric highlights dissipate into the surface after a touch.
      for (const r of ripples) {
        const age = (now - r.born) / 1000;
        for (let ring = 0; ring < 3; ring++) {
          const radius = age * 100 - ring * 17;
          if (radius <= 0) continue;
          const fade = Math.pow(1 - age / 2.4, 2) * Math.min(1, age * 5);
          ctx.globalAlpha = fade * r.strength * (ring === 0 ? 0.11 : 0.055);
          ctx.strokeStyle = ring === 1 ? ember : bone;
          ctx.lineWidth = 0.8;
          ctx.beginPath();
          ctx.ellipse(r.x, r.y, radius, radius * 0.8, 0, 0, Math.PI * 2);
          ctx.stroke();
        }
      }
      ctx.globalAlpha = 1;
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
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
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