import { createFileRoute } from "@tanstack/react-router";
import { Band, PageHeader } from "@/components/site/PageHeader";
import { Marquee } from "@/components/site/Marquee";
import { Reveal, Split, Tilt } from "@/components/site/motion";
import { principles, studio } from "@/lib/content";

export const Route = createFileRoute("/studio")({
  head: () => ({
    meta: [
      { title: "Studio — Studio G" },
      {
        name: "description",
        content: "Studio G is a design studio in Prishtina, Kosova. How we think about brands, websites and motion.",
      },
      { property: "og:title", content: "Studio — Studio G" },
      {
        property: "og:description",
        content: "Studio G is a design studio in Prishtina, Kosova. How we think about brands, websites and motion.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: StudioPage,
});

function StudioPage() {
  return (
    <>
      <PageHeader eyebrow="Studio" title="Design that doesn't sit *still.*">
        Studio G works where brand, web and motion meet — from {studio.city}, {studio.country}.
      </PageHeader>

      <Band className="border-t border-line">
        <div className="wrap grid gap-12 py-28 md:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] md:py-40">
          <p className="eyebrow text-muted-foreground">Why we exist</p>
          <div>
            <h2 className="font-display text-[clamp(2rem,4.6vw,4.2rem)] leading-[1] font-medium">
              <Split text="Most websites are read. The good ones are *felt.*" />
            </h2>
            <Reveal className="mt-10 max-w-2xl space-y-5 text-lg text-muted-foreground" delay={0.15}>
              <p>
                A brand is more than a logo and a website is more than pages. People remember how
                something moved, how quickly it answered, how sure of itself it seemed.
              </p>
              <p>
                That is the part we care about. We design the identity, the interface and the motion
                as one piece of work, then build it ourselves so it reaches the browser exactly as
                intended.
              </p>
            </Reveal>
          </div>
        </div>
      </Band>

      <Band className="border-y border-line py-6 md:py-10">
        <Marquee items={["Made in Prishtina", "Brands", "Websites", "Motion", "3D"]} />
      </Band>

      <Band className="border-b border-line">
        <div className="wrap py-28 md:py-40">
          <h2 className="font-display mb-14 text-[clamp(2.2rem,6vw,5.5rem)] leading-[0.95] font-semibold">
            <Split text="How we *work*" />
          </h2>
          <div className="grid gap-6 md:grid-cols-2">
            {principles.map((p, i) => (
              <Reveal key={p.title} delay={(i % 2) * 0.1}>
                <Tilt max={5} className="h-full">
                  <div className="flex h-full min-h-64 flex-col justify-between rounded-3xl border border-line bg-surface p-8 md:p-10">
                    <span className="font-accent text-5xl text-ember">{i + 1}</span>
                    <div className="mt-10">
                      <h3 className="font-display text-3xl font-medium">{p.title}</h3>
                      <p className="mt-3 max-w-md text-muted-foreground">{p.body}</p>
                    </div>
                  </div>
                </Tilt>
              </Reveal>
            ))}
          </div>
        </div>
      </Band>
    </>
  );
}
