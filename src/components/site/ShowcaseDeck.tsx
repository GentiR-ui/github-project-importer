import { useRef, useState, type KeyboardEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight, Play } from "lucide-react";
import type { Shot } from "@/lib/content";
import { EASE } from "./motion";

/** A project's pictures and videos as a deck in 3D: the chosen one faces you, the rest turn away to the sides. */
export function ShowcaseDeck({ shots, name }: { shots: readonly Shot[]; name: string }) {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState<number | null>(null);
  const dragged = useRef(false);
  const reduce = useReducedMotion();
  const last = shots.length - 1;
  const show = (i: number) => {
    setPlaying(null);
    setActive(Math.min(last, Math.max(0, i)));
  };
  const go = (step: number) => show(active + step);

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") go(1);
    if (e.key === "ArrowLeft") go(-1);
  };

  return (
    <div role="group" aria-roledescription="carousel" aria-label={`${name} showcase`} onKeyDown={onKeyDown}>
      <div className="overflow-hidden py-10 md:py-16">
        <motion.div
          className="relative mx-auto aspect-[4/3] w-[min(74vw,54rem)] cursor-grab touch-pan-y [perspective:1600px] active:cursor-grabbing"
          drag={last > 0 ? "x" : false}
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.18}
          onDragStart={() => {
            dragged.current = true;
          }}
          onDragEnd={(_, info) => {
            if (info.offset.x < -60) go(1);
            else if (info.offset.x > 60) go(-1);
            window.setTimeout(() => {
              dragged.current = false;
            }, 0);
          }}
        >
          {shots.map((shot, i) => {
            const offset = i - active;
            const away = Math.abs(offset);
            return (
              <motion.div
                key={shot.image}
                data-cursor={offset !== 0 ? "Show" : shot.video ? undefined : "Drag"}
                className="absolute inset-0 overflow-hidden rounded-3xl border border-line bg-surface"
                style={{ zIndex: shots.length - away }}
                initial={false}
                animate={{
                  x: `${offset * 62}%`,
                  z: -away * 220,
                  rotateY: offset * -46,
                  scale: 1 - Math.min(away, 2) * 0.1,
                  opacity: away > 2 ? 0 : 1,
                }}
                transition={reduce ? { duration: 0 } : { duration: 1, ease: EASE }}
              >
                {shot.video && playing === i ? (
                  <video
                    src={shot.video}
                    poster={shot.image}
                    controls
                    autoPlay
                    playsInline
                    aria-label={`${name}: ${shot.caption}`}
                    className="h-full w-full bg-background object-cover"
                  />
                ) : (
                  <img
                    src={shot.image}
                    alt={`${name}: ${shot.caption}`}
                    width={1472}
                    height={1104}
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                    className="h-full w-full object-cover"
                  />
                )}
                <motion.span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-background"
                  initial={false}
                  animate={{ opacity: offset === 0 ? 0 : 0.55 }}
                  transition={{ duration: reduce ? 0 : 0.8 }}
                />
                {shot.video && playing !== i ? (
                  <span className="pointer-events-none absolute inset-0 flex items-center justify-center">
                    <span className="flex size-20 items-center justify-center rounded-full bg-ember text-primary-foreground shadow-ember">
                      <Play className="size-7 translate-x-0.5 fill-current" />
                    </span>
                  </span>
                ) : null}
                {offset !== 0 ? (
                  <button
                    type="button"
                    aria-label={`Show ${shot.video ? "video" : "picture"} ${i + 1} of ${shots.length}: ${shot.caption}`}
                    onClick={() => {
                      if (!dragged.current) show(i);
                    }}
                    className="absolute inset-0 rounded-3xl"
                  />
                ) : shot.video && playing !== i ? (
                  <button
                    type="button"
                    aria-label={`Play video: ${shot.caption}`}
                    onClick={() => {
                      if (!dragged.current) setPlaying(i);
                    }}
                    className="absolute inset-0 rounded-3xl"
                  />
                ) : null}
              </motion.div>
            );
          })}
        </motion.div>
      </div>

      <div className="wrap grid grid-cols-[minmax(0,1fr)_auto] items-center gap-6">
        <div className="min-w-0">
          <p className="eyebrow text-muted-foreground" aria-live="polite">
            {String(active + 1).padStart(2, "0")} / {String(shots.length).padStart(2, "0")}
          </p>
          <div className="mt-2 min-h-[2.6em] overflow-hidden">
            <AnimatePresence mode="wait" initial={false}>
              <motion.p
                key={active}
                className="font-display text-2xl font-medium md:text-3xl"
                initial={reduce ? false : { y: "100%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                exit={reduce ? { opacity: 0 } : { y: "-100%", opacity: 0 }}
                transition={{ duration: 0.45, ease: EASE }}
              >
                {shots[active]?.caption}
              </motion.p>
            </AnimatePresence>
          </div>
        </div>
        <div className="flex shrink-0 gap-3">
          <button
            type="button"
            onClick={() => go(-1)}
            disabled={active === 0}
            aria-label="Previous"
            className="flex size-14 items-center justify-center rounded-full border border-line transition-colors hover:border-ember hover:bg-ember hover:text-primary-foreground disabled:pointer-events-none disabled:opacity-30"
          >
            <ArrowLeft className="size-5" />
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            disabled={active === last}
            aria-label="Next"
            className="flex size-14 items-center justify-center rounded-full border border-line transition-colors hover:border-ember hover:bg-ember hover:text-primary-foreground disabled:pointer-events-none disabled:opacity-30"
          >
            <ArrowRight className="size-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
