import { useEffect, useRef, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { Band } from "@/components/site/PageHeader";
import { Marquee } from "@/components/site/Marquee";
import { Magnetic, Reveal, Split, useIntroDone } from "@/components/site/motion";
import { Process } from "@/components/site/Process";
import { WorkCard } from "@/components/site/WorkCard";
import { projects, services, studio } from "@/lib/content";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Studio G — Brands, websites & motion from Prishtina" },
      {
        name: "description",
        content:
          "Studio G designs brand identities, websites, motion and 3D, and builds them. A design studio based in Prishtina, Kosova.",
      },
      { property: "og:title", content: "Studio G — Brands, websites & motion from Prishtina" },
      {
        property: "og:description",
        content:
          "Studio G designs brand identities, websites, motion and 3D, and builds them. A design studio based in Prishtina, Kosova.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Hero() {
  const ready = useIntroDone();
  return (
    <section className="wrap relative flex min-h-svh flex-col justify-end pt-32 pb-8 sm:pb-10">
      <Reveal active={ready}>
        <p className="eyebrow mb-5 flex items-center gap-3 text-muted-foreground sm:mb-7">
          <span className="h-px w-10 bg-ember" />
          Design & motion studio — {studio.city}, {studio.country}
        </p>
      </Reveal>
      <h1 className="font-display max-w-[11ch] text-[clamp(3.1rem,min(7.2vw,12svh),9rem)] leading-[0.88] font-semibold">
        <Split text="We shape brands, websites & motion that *move* people." active={ready} delay={0.1} />
      </h1>

      <div className="mt-8 grid gap-8 sm:mt-12 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
        <Reveal active={ready} delay={0.6} className="max-w-md">
          <p className="text-lg text-muted-foreground">
            Identity, web design, development, 3D and AI — designed, animated and built by one
            studio.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Magnetic>
              <Link
                to="/work"
                data-cursor="View"
                className="group inline-flex items-center gap-2 rounded-full bg-ember px-6 py-3.5 font-medium text-primary-foreground shadow-ember"
              >
                See the work
                <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </Magnetic>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 rounded-full border border-line bg-background/40 px-6 py-3.5 backdrop-blur-md transition-colors hover:border-ember"
            >
              What we do
            </Link>
          </div>
        </Reveal>

        <Reveal active={ready} delay={0.8} className="hidden items-center gap-4 md:flex">
          <span className="eyebrow text-muted-foreground">Scroll</span>
          <span className="flex size-12 items-center justify-center rounded-full border border-line">
            <ArrowDown className="size-4 animate-bounce" />
          </span>
        </Reveal>
      </div>
    </section>
  );
}

function Word({ children, progress, range }: { children: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.16, 1]);
  return <motion.span style={{ opacity }}>{children} </motion.span>;
}

function Statement() {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.45"] });
  const text = `Studio G is a design studio from ${studio.city}. We give companies a face, a home on the web and a way of moving — so the people they are for stop, look and remember.`;
  const words = text.split(" ");
  return (
    <div className="wrap py-28 md:py-44">
      <p className="eyebrow mb-8 text-muted-foreground">The studio</p>
      <p
        ref={ref}
        className="font-display max-w-[22ch] text-[clamp(2rem,5.4vw,5.2rem)] leading-[1.02] font-medium"
      >
        {reduce
          ? text
          : words.map((w, i) => (
              <Word
                key={`${w}-${i}`}
                progress={scrollYProgress}
                range={[i / words.length, Math.min(1, (i + 3) / words.length)]}
              >
                {w}
              </Word>
            ))}
      </p>
      <Reveal className="mt-12">
        <Link to="/studio" className="group inline-flex items-center gap-2 border-b border-ember pb-1 text-lg">
          About the studio
          <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
      </Reveal>
    </div>
  );
}

/** Scrolling down moves the project strip sideways while the section stays pinned. */
function WorkStrip() {
  const section = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [distance, setDistance] = useState(0);
  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], [0, -distance]);
  const bar = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  useEffect(() => {
    const el = track.current;
    if (!el || reduce) return;
    const measure = () => setDistance(Math.max(0, el.scrollWidth - window.innerWidth));
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [reduce]);

  const cards = (
    <>
      {projects.map((p, i) => (
        <WorkCard key={p.slug} project={p} index={i} className="w-[min(82vw,52svh)] shrink-0 sm:w-[min(58vw,56svh)] lg:w-[min(42vw,56svh)]" />
      ))}
      <Link
        to="/work"
        data-cursor="All"
        className="group flex aspect-[4/3] w-[min(82vw,52svh)] shrink-0 flex-col justify-between rounded-3xl border border-line bg-surface p-8 transition-colors duration-500 hover:bg-ember hover:text-primary-foreground sm:w-[min(58vw,56svh)] lg:w-[min(42vw,56svh)]"
      >
        <span className="eyebrow">Next</span>
        <span className="font-display flex items-end justify-between text-[clamp(2.2rem,4.5vw,4.5rem)] leading-[0.9] font-semibold">
          All work
          <ArrowUpRight className="size-[1em] transition-transform duration-500 ease-out-expo group-hover:translate-x-2 group-hover:-translate-y-2" />
        </span>
      </Link>
    </>
  );

  const heading = (
    <div className="wrap flex items-end justify-between gap-6">
      <h2 className="font-display text-[clamp(2.2rem,6vw,5.5rem)] leading-[0.95] font-semibold">
        <Split text="Selected *work*" />
      </h2>
      <p className="eyebrow hidden text-muted-foreground sm:block">
        {String(projects.length).padStart(2, "0")} projects
      </p>
    </div>
  );

  if (reduce) {
    return (
      <div className="py-24">
        {heading}
        <div className="mt-12 flex gap-8 overflow-x-auto px-[clamp(1.25rem,4vw,3.5rem)] pb-6">{cards}</div>
      </div>
    );
  }

  return (
    <div ref={section} style={{ height: `calc(100svh + ${distance}px)` }}>
      <div className="sticky top-0 flex h-svh flex-col justify-center overflow-hidden pt-24 pb-10">
        {heading}
        <motion.div
          ref={track}
          style={{ x }}
          className="mt-8 flex w-max gap-6 px-[clamp(1.25rem,4vw,3.5rem)] will-change-transform md:mt-12 md:gap-10"
        >
          {cards}
        </motion.div>
        <div className="wrap mt-8">
          <div className="h-px w-full bg-line">
            <motion.div className="h-px bg-ember" style={{ width: bar }} />
          </div>
        </div>
      </div>
    </div>
  );
}

function ServiceRows() {
  return (
    <div className="wrap py-28 md:py-40">
      <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
        <h2 className="font-display text-[clamp(2.2rem,6vw,5.5rem)] leading-[0.95] font-semibold">
          <Split text="What we *do*" />
        </h2>
        <p className="max-w-sm text-muted-foreground">
          Take one service or the whole thing. It works best when brand, site and motion are made
          together.
        </p>
      </div>
      <ul className="border-t border-line">
        {services.map((s, i) => (
          <li key={s.slug} className="border-b border-line">
            <Link
              to="/services"
              hash={s.slug}
              className="group relative grid items-center gap-x-8 gap-y-2 overflow-hidden px-2 py-7 md:grid-cols-[4rem_minmax(0,1.2fr)_minmax(0,1fr)_auto] md:px-6 md:py-9"
            >
              <span
                aria-hidden="true"
                className="absolute inset-0 origin-bottom scale-y-0 bg-ember transition-transform duration-500 ease-out-expo group-hover:scale-y-100 group-focus-visible:scale-y-100"
              />
              <span className="eyebrow relative text-muted-foreground transition-colors duration-300 group-hover:text-primary-foreground">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="font-display relative text-[clamp(1.9rem,4.4vw,4rem)] leading-none font-medium transition-[color,transform] duration-500 ease-out-expo group-hover:translate-x-3 group-hover:text-primary-foreground">
                {s.title}
              </span>
              <span className="relative text-muted-foreground transition-colors duration-300 group-hover:text-primary-foreground">
                {s.short}
              </span>
              <ArrowUpRight className="relative hidden size-8 -translate-x-3 opacity-0 transition-all duration-500 ease-out-expo group-hover:translate-x-0 group-hover:text-primary-foreground group-hover:opacity-100 md:block" />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Index() {
  return (
    <>
      <Hero />
      <Band className="border-y border-line py-6 md:py-10">
        <Marquee items={services.map((s) => s.title)} />
      </Band>
      <Band>
        <Statement />
      </Band>
      <Band>
        <WorkStrip />
      </Band>
      <Band>
        <ServiceRows />
      </Band>
      <Band className="border-b border-line">
        <Process />
      </Band>
    </>
  );
}
