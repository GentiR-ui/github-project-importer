import { useRef } from "react";
import { createFileRoute, Link, notFound, type ErrorComponentProps } from "@tanstack/react-router";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Band } from "@/components/site/PageHeader";
import { Reveal, Split, useIntroDone } from "@/components/site/motion";
import { ShowcaseDeck } from "@/components/site/ShowcaseDeck";
import { projects, type Project } from "@/lib/content";

export const Route = createFileRoute("/work/$slug")({
  loader: ({ params }) => {
    const index = projects.findIndex((p) => p.slug === params.slug);
    const project = projects[index];
    if (!project) throw notFound();
    const next = projects[(index + 1) % projects.length] ?? project;
    return { project, next, index };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Project — Studio G" }, { name: "robots", content: "noindex" }] };
    }
    const { project } = loaderData;
    const title = `${project.name} — ${project.sector} — Studio G`;
    return {
      meta: [
        { title },
        { name: "description", content: project.line },
        { property: "og:title", content: title },
        { property: "og:description", content: project.line },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: ProjectPage,
  notFoundComponent: ProjectMissing,
  errorComponent: ProjectError,
});

function ProjectMissing() {
  return (
    <section className="wrap flex min-h-svh flex-col items-start justify-center gap-6 pt-32">
      <p className="eyebrow text-muted-foreground">Work</p>
      <h1 className="font-display text-[clamp(2.6rem,6vw,6rem)] leading-[0.95] font-semibold">
        This project isn't here.
      </h1>
      <Link to="/work" className="inline-flex items-center gap-2 border-b border-ember pb-1 text-lg">
        <ArrowLeft className="size-4" /> All work
      </Link>
    </section>
  );
}

function ProjectError({ error }: ErrorComponentProps) {
  console.error(error);
  return (
    <section className="wrap flex min-h-svh flex-col items-start justify-center gap-6 pt-32">
      <h1 className="font-display text-[clamp(2.6rem,6vw,6rem)] leading-[0.95] font-semibold">
        This project didn't load.
      </h1>
      <Link to="/work" className="inline-flex items-center gap-2 border-b border-ember pb-1 text-lg">
        <ArrowLeft className="size-4" /> All work
      </Link>
    </section>
  );
}

/** The cover lies tilted back like a sheet on a table and stands up to face you as you scroll. */
function Stage({ project }: { project: Project }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 0.18"] });
  const p = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.4 });
  const rotateX = useTransform(p, [0, 1], [46, 0]);
  const scale = useTransform(p, [0, 1], [0.78, 1]);
  const y = useTransform(p, [0, 1], ["-8%", "0%"]);
  const glow = useTransform(p, [0, 1], [0, 1]);
  return (
    <div ref={ref} className="wrap py-16 [perspective:1800px] md:py-24">
      <motion.div
        className="relative origin-bottom"
        style={reduce ? {} : { rotateX, scale, y }}
      >
        <motion.div
          aria-hidden="true"
          className="absolute -inset-x-6 -bottom-10 h-1/2 bg-glow-ember blur-3xl"
          style={{ opacity: reduce ? 0.6 : glow }}
        />
        <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-line bg-surface md:aspect-[16/9]">
          <img
            src={project.image}
            alt={`${project.name}, concept visual for a ${project.sector.toLowerCase()}`}
            width={1472}
            height={1104}
            loading="eager"
            fetchPriority="high"
            decoding="async"
            className="h-full w-full object-cover"
          />
        </div>
      </motion.div>
    </div>
  );
}

function ProjectPage() {
  const { project, next, index } = Route.useLoaderData();
  const ready = useIntroDone();
  const facts = [
    { label: "Client", value: project.name },
    { label: "Sector", value: project.sector },
    { label: "Year", value: project.year },
  ];

  return (
    <>
      <section className="wrap flex min-h-[78svh] flex-col justify-end pt-36 pb-14">
        <Reveal active={ready}>
          <Link
            to="/work"
            className="eyebrow mb-8 inline-flex items-center gap-2 text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="size-3.5" /> All work
          </Link>
          <p className="eyebrow mb-6 flex items-center gap-3 text-muted-foreground">
            <span className="h-px w-10 bg-ember" />
            {String(index + 1).padStart(2, "0")} — {project.sector}
          </p>
        </Reveal>
        <h1 className="font-display max-w-[11ch] text-[clamp(3.2rem,9vw,10rem)] leading-[0.88] font-semibold">
          <Split text={project.name} active={ready} delay={0.1} />
        </h1>
        <Reveal active={ready} delay={0.45} className="mt-8 max-w-md text-lg text-muted-foreground">
          {project.line}
        </Reveal>
      </section>

      <Band className="overflow-hidden border-t border-line">
        <Stage project={project} />
      </Band>

      <Band>
        <div className="wrap grid gap-14 pb-24 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] md:gap-20 md:pb-32">
          <Reveal>
            <dl className="border-t border-line">
              {facts.map((f) => (
                <div key={f.label} className="grid grid-cols-[7rem_minmax(0,1fr)] gap-4 border-b border-line py-4">
                  <dt className="eyebrow pt-1 text-muted-foreground">{f.label}</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
              <div className="grid grid-cols-[7rem_minmax(0,1fr)] gap-4 border-b border-line py-4">
                <dt className="eyebrow pt-1 text-muted-foreground">What we did</dt>
                <dd>
                  <ul className="flex flex-wrap gap-2">
                    {project.scope.map((s) => (
                      <li key={s} className="rounded-full border border-line px-3 py-1 text-sm">
                        {s}
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            </dl>
            {project.url ? (
              <a
                href={project.url}
                target="_blank"
                rel="noreferrer"
                className="group mt-8 inline-flex items-center gap-2 rounded-full bg-ember px-6 py-3.5 font-medium text-primary-foreground shadow-ember"
              >
                Visit the live site
                <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            ) : null}
          </Reveal>
          <div className="space-y-14">
            <div>
              <p className="eyebrow mb-5 text-muted-foreground">The brief</p>
              <p className="font-display text-[clamp(1.6rem,2.8vw,2.6rem)] leading-[1.1] font-medium">
                <Split text={project.brief} stagger={0.02} />
              </p>
            </div>
            <Reveal>
              <p className="eyebrow mb-5 text-muted-foreground">What we made</p>
              <p className="max-w-xl text-lg text-muted-foreground">{project.approach}</p>
            </Reveal>
          </div>
        </div>
      </Band>

      <Band className="border-t border-line py-20 md:py-28">
        <div className="wrap flex flex-wrap items-end justify-between gap-6">
          <h2 className="font-display text-[clamp(2.2rem,6vw,5.5rem)] leading-[0.95] font-semibold">
            <Split text="The *showcase*" />
          </h2>
          <p className="max-w-xs text-muted-foreground">
            Drag the pictures, use the arrows or pick one from the side.
          </p>
        </div>
        <ShowcaseDeck key={project.slug} shots={project.shots} name={project.name} />
      </Band>

      <Band className="border-y border-line">
        <Link
          to="/work/$slug"
          params={{ slug: next.slug }}
          data-cursor="Next"
          className="group wrap grid items-center gap-8 py-16 md:grid-cols-[minmax(0,1fr)_auto] md:py-24"
        >
          <span>
            <span className="eyebrow text-muted-foreground">Next project</span>
            <span className="font-display mt-4 flex items-center gap-4 text-[clamp(2.8rem,8vw,8rem)] leading-[0.9] font-semibold transition-colors duration-500 group-hover:text-ember">
              {next.name}
              <ArrowUpRight className="size-[0.7em] shrink-0 transition-transform duration-500 ease-out-expo group-hover:translate-x-2 group-hover:-translate-y-2" />
            </span>
          </span>
          <span className="block w-full [perspective:1000px] md:w-80">
            <span className="block aspect-[4/3] overflow-hidden rounded-2xl border border-line transition-transform duration-700 ease-out-expo group-hover:[transform:rotateY(-14deg)_rotateX(6deg)_scale(1.04)]">
              <img
                src={next.image}
                alt=""
                width={1472}
                height={1104}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
            </span>
          </span>
        </Link>
      </Band>
    </>
  );
}
