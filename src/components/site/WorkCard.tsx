import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/content";
import { cn } from "@/lib/utils";
import { Tilt } from "./motion";

/** A project image that tilts in 3D, with its caption underneath; opens the project page. */
export function WorkCard({
  project,
  index,
  priority = false,
  className,
}: {
  project: Project;
  index: number;
  priority?: boolean;
  className?: string;
}) {
  return (
    <article className={cn("group", className)}>
      <Link
        to="/work/$slug"
        params={{ slug: project.slug }}
        data-cursor="Open"
        aria-label={`${project.name}, open the project`}
        className="block rounded-3xl"
      >
        <Tilt className="aspect-[4/3] w-full">
          <div className="relative h-full w-full overflow-hidden rounded-3xl border border-line bg-surface">
            <img
              src={project.image}
              alt={`${project.name}, concept visual for a ${project.sector.toLowerCase()}`}
              width={1472}
              height={1104}
              loading={priority ? "eager" : "lazy"}
              decoding="async"
              className="h-full w-full scale-[1.06] object-cover transition-transform duration-[1400ms] ease-out-expo group-hover:scale-100"
            />
            <div className="absolute inset-x-0 top-0 flex items-start justify-between p-5">
              <span className="eyebrow rounded-full bg-background/60 px-3 py-1.5 backdrop-blur-md">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="eyebrow rounded-full bg-background/60 px-3 py-1.5 backdrop-blur-md">
                Concept
              </span>
            </div>
            <span className="absolute right-5 bottom-5 flex size-12 items-center justify-center rounded-full bg-background/60 backdrop-blur-md transition-colors duration-500 group-hover:bg-ember group-hover:text-primary-foreground">
              <ArrowUpRight className="size-5 transition-transform duration-500 ease-out-expo group-hover:rotate-45" />
            </span>
          </div>
        </Tilt>
        <div className="mt-5 grid gap-2 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-baseline">
          <h3 className="font-display text-3xl font-medium md:text-4xl">{project.name}</h3>
          <p className="eyebrow text-muted-foreground">{project.sector}</p>
        </div>
      </Link>
      <p className="mt-2 line-clamp-3 max-w-xl text-muted-foreground">{project.line}</p>
      <ul className="mt-4 flex flex-wrap gap-2">
        {project.scope.map((s) => (
          <li key={s} className="rounded-full border border-line px-3 py-1 text-xs text-muted-foreground">
            {s}
          </li>
        ))}
      </ul>
    </article>
  );
}
