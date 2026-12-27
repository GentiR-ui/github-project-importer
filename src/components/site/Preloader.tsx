import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { EASE } from "./motion";

/** Opening curtain with a counter. Calls onDone when the page may animate in. */
export function Preloader({ onDone }: { onDone: () => void }) {
  const [count, setCount] = useState(0);
  const [open, setOpen] = useState(true);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setOpen(false);
      onDone();
      return;
    }
    const start = performance.now();
    const length = 1300;
    let frame = 0;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / length);
      setCount(Math.round((1 - Math.pow(1 - p, 3)) * 100));
      if (p < 1) frame = requestAnimationFrame(tick);
      else {
        setOpen(false);
        onDone();
      }
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [onDone]);

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          key="curtain"
          aria-hidden="true"
          className="fixed inset-0 z-[100] flex flex-col justify-between bg-background p-6 sm:p-10"
          exit={{ y: "-100%" }}
          transition={{ duration: 0.9, ease: EASE }}
        >
          <span className="eyebrow text-muted-foreground">Studio G — Prishtina</span>
          <div className="flex items-end justify-between">
            <span className="font-display text-[22vw] leading-[0.8] font-semibold sm:text-[14vw]">
              {String(count).padStart(3, "0")}
            </span>
            <span className="eyebrow mb-2 text-ember">Loading</span>
          </div>
          <div
            className="absolute bottom-0 left-0 h-1 bg-gradient-ember"
            style={{ width: `${count}%` }}
          />
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
