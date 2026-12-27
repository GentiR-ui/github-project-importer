import { createFileRoute, Link } from "@tanstack/react-router";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { z } from "zod";
import { Band, PageHeader } from "@/components/site/PageHeader";
import { EASE } from "@/components/site/motion";
import { WorkCard } from "@/components/site/WorkCard";
import { projects, projectsForService, workFilters } from "@/lib/content";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/work/")({
  validateSearch: z.object({ service: z.string().optional() }),
  head: () => ({
    meta: [
      { title: "Work — Studio G" },
      {
        name: "description",
        content: "Selected brand, web, motion and 3D projects by Studio G, a design studio in Prishtina.",
      },
      { property: "og:title", content: "Work — Studio G" },
      {
        property: "og:description",
        content: "Selected brand, web, motion and 3D projects by Studio G, a design studio in Prishtina.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: WorkPage,
});

const chip =
  "inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-sm transition-colors duration-300";

function WorkPage() {
  const { service } = Route.useSearch();
  const reduce = useReducedMotion();
  const current = workFilters.find((s) => s.slug === service);
  const shown = projectsForService(service);

  return (
    <>
      <PageHeader eyebrow="Work" title="Things we've *made.*">
        Identities, websites and moving images. Each one started with a single idea and was built
        around it. Open a project to step inside.
      </PageHeader>
      <Band className="border-y border-line">
        <div className="wrap pt-12 md:pt-16">
          <nav aria-label="Show projects by service" className="flex flex-wrap gap-2">
            <Link
              to="/work"
              search={{}}
              resetScroll={false}
              replace
              aria-current={current ? undefined : "true"}
              className={cn(
                chip,
                current
                  ? "border-line text-muted-foreground hover:border-ember hover:text-foreground"
                  : "border-ember bg-ember text-primary-foreground",
              )}
            >
              All
              <span className="eyebrow opacity-70">{projects.length}</span>
            </Link>
            {workFilters.map((s) => {
              const on = current?.slug === s.slug;
              return (
                <Link
                  key={s.slug}
                  to="/work"
                  search={{ service: s.slug }}
                  resetScroll={false}
                  replace
                  aria-current={on ? "true" : undefined}
                  className={cn(
                    chip,
                    on
                      ? "border-ember bg-ember text-primary-foreground"
                      : "border-line text-muted-foreground hover:border-ember hover:text-foreground",
                  )}
                >
                  {s.title}
                  <span className="eyebrow opacity-70">{projectsForService(s.slug).length}</span>
                </Link>
              );
            })}
          </nav>
        </div>
        <div className="wrap grid gap-x-10 gap-y-20 pt-16 pb-24 md:grid-cols-2 md:pb-36">
          <AnimatePresence mode="popLayout" initial={false}>
            {shown.map((p, i) => (
              <motion.div
                key={p.slug}
                layout={!reduce}
                className={i % 2 === 1 ? "md:mt-32" : ""}
                initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.9, rotateX: 18, y: 40 }}
                animate={{ opacity: 1, scale: 1, rotateX: 0, y: 0 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.9, y: 20 }}
                transition={{ duration: 0.7, ease: EASE }}
                style={{ transformPerspective: 1200 }}
              >
                <WorkCard project={p} index={projects.indexOf(p)} priority={i < 2} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </Band>
    </>
  );
}
