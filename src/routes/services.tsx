import { createFileRoute } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { Band, PageHeader } from "@/components/site/PageHeader";
import { Marquee } from "@/components/site/Marquee";
import { Process } from "@/components/site/Process";
import { services } from "@/lib/content";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — Studio G" },
      {
        name: "description",
        content:
          "Brand identity, web design, development, motion & 3D, AI for websites and search visibility — from Studio G in Prishtina.",
      },
      { property: "og:title", content: "Services — Studio G" },
      {
        property: "og:description",
        content:
          "Brand identity, web design, development, motion & 3D, AI for websites and search visibility — from Studio G in Prishtina.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <>
      <PageHeader eyebrow="Services" title="From first idea to *launch.*">
        Six things we do well. Pick one, or let us carry the whole project from the first sketch to
        the day it goes live.
      </PageHeader>

      <Band className="border-t border-line">
        <div className="wrap pt-20 pb-28 md:pt-28 md:pb-40">
          {/* Cards stack on top of each other as you scroll. */}
          <div className="space-y-6">
            {services.map((s, i) => (
              <article
                key={s.slug}
                id={s.slug}
                className="sticky scroll-mt-28 rounded-[2rem] border border-line bg-surface p-7 shadow-[0_-30px_60px_-30px_rgba(0,0,0,0.7)] md:p-14"
                style={{ top: `calc(5.5rem + ${i * 0.9}rem)` }}
              >
                <div className="grid gap-10 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] md:gap-16">
                  <div>
                    <p className="eyebrow flex items-center gap-3 text-ember">
                      <span>{String(i + 1).padStart(2, "0")}</span>
                      <span className="h-px w-8 bg-ember" />
                      <span className="text-muted-foreground">of {String(services.length).padStart(2, "0")}</span>
                    </p>
                    <h2 className="font-display mt-6 text-[clamp(2.3rem,5.5vw,5rem)] leading-[0.92] font-semibold">
                      {s.title}
                    </h2>
                    <p className="font-accent mt-5 text-2xl text-muted-foreground md:text-3xl">{s.short}</p>
                  </div>
                  <div className="md:pt-12">
                    <p className="text-lg text-muted-foreground">{s.body}</p>
                    <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                      {s.items.map((item) => (
                        <li key={item} className="flex items-center gap-3 border-t border-line pt-3 text-sm">
                          <Check className="size-4 shrink-0 text-ember" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </Band>

      <Band className="border-y border-line py-6 md:py-10">
        <Marquee items={["Strategy", "Identity", "Interface", "Code", "Motion", "3D", "AI"]} />
      </Band>
      <Band className="border-b border-line">
        <Process />
      </Band>
    </>
  );
}
