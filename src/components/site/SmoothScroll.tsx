import { useEffect } from "react";
import { useLocation } from "@tanstack/react-router";
import Lenis from "lenis";

let lenis: Lenis | null = null;

/** Eased wheel scrolling; switched off for visitors who prefer reduced motion. */
export function SmoothScroll() {
  const pathname = useLocation({ select: (l) => l.pathname });

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const instance = new Lenis({ duration: 1.15, smoothWheel: true });
    lenis = instance;
    let frame = 0;
    const raf = (time: number) => {
      instance.raf(time);
      frame = requestAnimationFrame(raf);
    };
    frame = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(frame);
      instance.destroy();
      lenis = null;
    };
  }, []);

  useEffect(() => {
    if (lenis) lenis.scrollTo(0, { immediate: true, force: true });
    else window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}
