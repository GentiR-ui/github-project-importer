import { useEffect, useRef, useState } from "react";
import { reelPosition, reelLetter, REEL_DURATION, REVEAL_START, TOTAL_DURATION } from "./preloader-reel";

/** Three-letter opening curtain. Animation writes only to this small DOM subtree. */
export function Preloader({ onDone, onExited }: { onDone: () => void; onExited?: () => void }) {
  const root = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(true);

  useEffect(() => {
    const curtain = root.current;
    if (!curtain) return;
    const letters = Array.from(curtain.querySelectorAll<HTMLElement>("[data-reel-letter]"));
    const progress = curtain.querySelector<HTMLElement>("[data-reel-progress]");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    let notified = false;
    const start = performance.now();
    const finish = () => {
      if (!notified) {
        notified = true;
        onDone();
      }
    };
    const tick = (now: number) => {
      const elapsed = now - start;
      if (reduce) {
        curtain.dataset["phase"] = "reduced";
        if (progress) progress.style.transform = "scaleX(1)";
        if (elapsed >= 180) {
          finish();
          setOpen(false);
          onExited?.();
          return;
        }
      } else {
        const position = reelPosition(elapsed);
        const center = Math.round(position);
        const fraction = position - center;
        const settled = elapsed >= REEL_DURATION;
        curtain.dataset["phase"] = settled ? "settled" : "spinning";
        letters.forEach((letter, i) => {
          const offset = i - 1 - fraction;
          const distance = Math.min(1, Math.abs(offset));
          const softness = distance * distance * (3 - 2 * distance);
          // Recycle each outer glyph only after it has faded out of the window.
          const edge = Math.min(1, Math.max(0, (Math.abs(offset) - 1) * 2));
          const edgeFade = 1 - edge * edge * (3 - 2 * edge);
          const glyph = reelLetter(center + i - 1);
          if (letter.textContent !== glyph) {
            letter.textContent = glyph;
            letter.dataset["glyph"] = glyph;
          }
          const bounce = settled && i === 1
            ? -1.5 * Math.sin(Math.min(1, (elapsed - REEL_DURATION) / 120) * Math.PI)
            : 0;
          letter.style.transform = `translateX(${offset * 100}%) translateY(${bounce}px) scale(${1 - softness * 0.42})`;
          letter.style.opacity = String((1 - softness * 0.78) * edgeFade);
          letter.style.filter = `blur(${softness * 2.5 + (settled ? 0 : Math.max(0, 1 - elapsed / REEL_DURATION) * 0.65)}px)`;
        });
        if (progress) progress.style.transform = `scaleX(${(position - 1) / 57})`;
        if (elapsed >= REVEAL_START) {
          finish();
          const p = Math.min(1, (elapsed - REVEAL_START) / (TOTAL_DURATION - REVEAL_START));
          curtain.style.transform = `translateY(${-100 * (1 - Math.pow(1 - p, 3))}%)`;
          if (p === 1) {
            setOpen(false);
            onExited?.();
            return;
          }
        }
      }
      frame = requestAnimationFrame(tick);
    };
    tick(start);
    return () => cancelAnimationFrame(frame);
  }, [onDone, onExited]);

  if (!open) return null;
  return (
    <div ref={root} aria-hidden="true" data-testid="studio-preloader" className="studio-preloader fixed inset-0 z-[100] p-6 sm:p-10">
      <span className="eyebrow text-muted-foreground">Studio G — Prishtina</span>
      <div className="preloader-reel" data-testid="alphabet-reel">
        <div className="preloader-window">
          {["F", "G", "H"].map((letter, i) => (
            <span key={i} data-reel-letter data-glyph={letter} data-testid={`reel-letter-${i}`} className="preloader-letter font-display" style={{ transform: `translateX(${(i - 1) * 100}%) scale(${i === 1 ? 1 : 0.58})`, opacity: i === 1 ? 1 : 0.22, filter: i === 1 ? "none" : "blur(2.5px)" }}>
              {letter}
            </span>
          ))}
        </div>
        <span className="preloader-bracket preloader-bracket-left" />
        <span className="preloader-bracket preloader-bracket-right" />
      </div>
      <span className="eyebrow absolute right-6 bottom-6 text-ember sm:right-10 sm:bottom-10">Loading</span>
      <div data-reel-progress data-testid="reel-progress" className="preloader-progress absolute bottom-0 left-0 h-px w-full origin-left bg-ember" />
    </div>
  );
}