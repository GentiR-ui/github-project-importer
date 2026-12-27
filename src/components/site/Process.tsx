import { process } from "@/lib/content";
import { Reveal, Split } from "./motion";

export function Process() {
  return (
    <div className="wrap py-28 md:py-40">
      <div className="grid gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
        <div>
          <p className="eyebrow mb-5 text-muted-foreground">How it goes</p>
          <h2 className="font-display text-[clamp(2.2rem,5vw,4.5rem)] leading-[0.95] font-semibold">
            <Split text="Four steps, *no* surprises." />
          </h2>
        </div>
        <ol className="grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2">
          {process.map((step, i) => (
            <li key={step.title} className="group relative bg-background p-8 md:p-10">
              <Reveal delay={i * 0.08}>
                <span className="font-accent text-6xl text-ember transition-transform duration-500 ease-out-expo group-hover:-translate-y-1 inline-block">
                  {i + 1}
                </span>
                <h3 className="font-display mt-6 text-2xl font-medium">{step.title}</h3>
                <p className="mt-3 text-muted-foreground">{step.body}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
