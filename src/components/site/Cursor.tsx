import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

/** A soft ring that trails the pointer and grows over interactive things. */
export function Cursor() {
  const [enabled, setEnabled] = useState(false);
  const [label, setLabel] = useState<string | null>(null);
  const [hover, setHover] = useState(false);
  const [visible, setVisible] = useState(false);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 420, damping: 34, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 420, damping: 34, mass: 0.4 });

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce) return;
    setEnabled(true);

    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);
      const target = e.target instanceof Element ? e.target : null;
      const tagged = target?.closest<HTMLElement>("[data-cursor]") ?? null;
      setLabel(tagged ? (tagged.dataset["cursor"] ?? null) : null);
      setHover(Boolean(target?.closest("a, button, [role='button'], input, textarea, label")));
    };
    const leave = () => setVisible(false);
    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, [x, y]);

  if (!enabled) return null;
  const size = label ? 92 : hover ? 54 : 18;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[90]"
      style={{ x: sx, y: sy, opacity: visible ? 1 : 0 }}
    >
      <motion.div
        className="flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full"
        animate={{
          width: size,
          height: size,
          backgroundColor: label ? "var(--ember)" : "rgba(0,0,0,0)",
          borderColor: label ? "var(--ember)" : hover ? "var(--ember)" : "var(--foreground)",
        }}
        transition={{ type: "spring", stiffness: 300, damping: 26 }}
        style={{ borderWidth: 1, borderStyle: "solid" }}
      >
        {label ? (
          <span className="eyebrow text-[0.62rem] text-primary-foreground">{label}</span>
        ) : null}
      </motion.div>
    </motion.div>
  );
}
