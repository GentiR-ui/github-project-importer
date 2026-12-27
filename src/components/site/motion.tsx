import { createContext, useContext, useRef, type ReactNode, type MouseEvent } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import { cn } from "@/lib/utils";

export const EASE = [0.16, 1, 0.3, 1] as const;

/** True once the opening curtain has lifted; hero animations wait for it. */
export const IntroContext = createContext(true);
export const useIntroDone = () => useContext(IntroContext);

type Token = { word: string; style: "plain" | "accent" | "dim" };

/** `*word*` renders in the italic serif accent, `_word_` renders dimmed. */
function tokenize(text: string): Token[] {
  return text
    .split(/\s+/)
    .filter(Boolean)
    .map((raw) => {
      const m = /^([*_])(.+)\1([.,!?]*)$/.exec(raw);
      if (!m) return { word: raw, style: "plain" as const };
      return {
        word: `${m[2] ?? ""}${m[3] ?? ""}`,
        style: m[1] === "*" ? ("accent" as const) : ("dim" as const),
      };
    });
}

type SplitProps = {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
  /** When set, the animation follows this flag instead of scrolling into view. */
  active?: boolean;
};

/** Heading text that rises word by word from behind a mask. */
export function Split({ text, className, delay = 0, stagger = 0.055, active }: SplitProps) {
  const tokens = tokenize(text);
  const reduce = useReducedMotion();
  const plain = tokens.map((t) => t.word).join(" ");
  const controlled = active !== undefined;
  return (
    <span className={cn("inline", className)}>
      <span className="sr-only">{plain}</span>
      {tokens.map((t, i) => (
        <span
          key={`${t.word}-${i}`}
          aria-hidden="true"
          className="-mb-[0.18em] inline-block overflow-hidden pb-[0.18em] align-bottom"
        >
          <motion.span
            className={cn(
              "inline-block will-change-transform",
              t.style === "accent" && "font-accent text-gradient-ember pr-[0.08em]",
              t.style === "dim" && "text-muted-foreground",
            )}
            initial={reduce ? false : { y: "115%", rotate: 4 }}
            {...(controlled
              ? { animate: active ? { y: "0%", rotate: 0 } : { y: "115%", rotate: 4 } }
              : { whileInView: { y: "0%", rotate: 0 }, viewport: { once: true, margin: "-8% 0px" } })}
            transition={{ duration: 1, ease: EASE, delay: delay + i * stagger }}
          >
            {t.word}
          </motion.span>
          {i < tokens.length - 1 ? "\u00A0" : null}
        </span>
      ))}
    </span>
  );
}

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  active?: boolean;
};

/** Fades and lifts its children into place. */
export function Reveal({ children, className, delay = 0, y = 28, active }: RevealProps) {
  const reduce = useReducedMotion();
  const shown = { opacity: 1, y: 0, filter: "blur(0px)" };
  const hidden = { opacity: 0, y, filter: "blur(6px)" };
  return (
    <motion.div
      className={className}
      initial={reduce ? false : hidden}
      {...(active !== undefined
        ? { animate: active ? shown : hidden }
        : { whileInView: shown, viewport: { once: true, margin: "-8% 0px" } })}
      transition={{ duration: 0.9, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}

/** Pulls its child gently toward the pointer. */
export function Magnetic({
  children,
  className,
  strength = 0.35,
}: {
  children: ReactNode;
  className?: string;
  strength?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const x = useSpring(useMotionValue(0), { stiffness: 180, damping: 14, mass: 0.4 });
  const y = useSpring(useMotionValue(0), { stiffness: 180, damping: 14, mass: 0.4 });

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el || reduce) return;
    const r = el.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * strength);
    y.set((e.clientY - (r.top + r.height / 2)) * strength);
  };
  const onLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      className={cn("inline-block", className)}
      style={{ x, y }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      {children}
    </motion.div>
  );
}

/** A card that tilts in 3D toward the pointer, with a moving highlight. */
export function Tilt({
  children,
  className,
  max = 9,
}: {
  children: ReactNode;
  className?: string;
  max?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const spring = { stiffness: 160, damping: 18, mass: 0.5 };
  const rotateY = useSpring(useTransform(px, [0, 1], [-max, max]), spring);
  const rotateX = useSpring(useTransform(py, [0, 1], [max, -max]), spring);
  const glareX = useTransform(px, [0, 1], ["0%", "100%"]);
  const glareY = useTransform(py, [0, 1], ["0%", "100%"]);

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el || reduce) return;
    const r = el.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width);
    py.set((e.clientY - r.top) / r.height);
  };
  const onLeave = () => {
    px.set(0.5);
    py.set(0.5);
  };

  return (
    <div className={cn("[perspective:1200px]", className)}>
      <motion.div
        ref={ref}
        className="group/tilt preserve-3d relative h-full w-full"
        style={{ rotateX, rotateY }}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
      >
        {children}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-500 group-hover/tilt:opacity-100"
          style={{
            background: useTransform(
              [glareX, glareY],
              ([gx, gy]) =>
                `radial-gradient(420px circle at ${String(gx)} ${String(gy)}, color-mix(in oklab, var(--foreground) 14%, transparent), transparent 60%)`,
            ),
          }}
        />
      </motion.div>
    </div>
  );
}
