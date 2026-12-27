import type { ReactNode } from "react";
import { Reveal, Split, useIntroDone } from "./motion";

/** The opening block of an inner page; transparent so the 3D letter shows beside it. */
export function PageHeader({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children?: ReactNode;
}) {
  const ready = useIntroDone();
  return (
    <section className="wrap flex min-h-[78svh] flex-col justify-end pt-40 pb-16">
      <Reveal active={ready}>
        <p className="eyebrow mb-6 flex items-center gap-3 text-muted-foreground">
          <span className="h-px w-10 bg-ember" />
          {eyebrow}
        </p>
      </Reveal>
      <h1 className="font-display max-w-[11ch] text-[clamp(3rem,7.6vw,8rem)] leading-[0.9] font-semibold">
        <Split text={title} active={ready} delay={0.1} />
      </h1>
      {children ? (
        <Reveal active={ready} delay={0.45} className="mt-8 max-w-md text-lg text-muted-foreground">
          {children}
        </Reveal>
      ) : null}
    </section>
  );
}

/** Opaque band that covers the 3D backdrop while content scrolls over it. */
export function Band({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <section className={`relative bg-background ${className}`}>{children}</section>;
}
