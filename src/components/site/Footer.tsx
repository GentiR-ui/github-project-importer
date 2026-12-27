import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { navLinks, studio } from "@/lib/content";
import { Magnetic, Reveal, Split } from "./motion";

function LocalTime() {
  const [time, setTime] = useState<string | null>(null);
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      timeZone: studio.timeZone,
    });
    const update = () => setTime(fmt.format(new Date()));
    update();
    const id = window.setInterval(update, 20_000);
    return () => window.clearInterval(id);
  }, []);
  return <span className="tabular-nums">{time ?? "--:--"}</span>;
}

export function Footer() {
  const [year, setYear] = useState<number | null>(null);
  useEffect(() => setYear(new Date().getFullYear()), []);

  return (
    <footer className="relative z-10">
      {/* Transparent on purpose: the 3D letter shows through here. */}
      <section className="wrap flex min-h-[92svh] flex-col justify-end pt-40 pb-10">
        <p className="eyebrow mb-6 flex items-center gap-3 text-muted-foreground">
          <span className="size-2 animate-pulse rounded-full bg-ember" />
          Taking on new projects
        </p>
        <h2 className="font-display max-w-[11ch] text-[clamp(2.8rem,7vw,7.5rem)] leading-[0.92] font-semibold">
          <Split text="Have an idea? Let's give it *shape.*" />
        </h2>

        <Reveal className="mt-10 flex flex-wrap items-center gap-4" delay={0.2}>
          <Magnetic>
            <Link
              to="/contact"
              data-cursor="Go"
              className="group inline-flex items-center gap-3 rounded-full bg-ember px-7 py-4 text-base font-medium text-primary-foreground shadow-ember transition-transform duration-300 hover:scale-[1.03]"
            >
              Start a project
              <ArrowUpRight className="size-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </Magnetic>
          <a
            href={`mailto:${studio.email}`}
            className="group inline-flex items-center gap-2 rounded-full border border-line bg-background/40 px-7 py-4 text-base backdrop-blur-md transition-colors hover:border-ember"
          >
            {studio.email}
          </a>
        </Reveal>

        <div className="mt-20 grid gap-8 border-t border-line pt-8 text-sm sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="eyebrow mb-3 text-muted-foreground">Studio</p>
            <p>
              {studio.city}, {studio.country}
            </p>
            <p className="text-muted-foreground">
              Local time <LocalTime />
            </p>
          </div>
          <nav aria-label="Footer">
            <p className="eyebrow mb-3 text-muted-foreground">Explore</p>
            <ul className="space-y-1">
              {navLinks.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="transition-colors hover:text-ember">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <p className="eyebrow mb-3 text-muted-foreground">Say hello</p>
            <a href={`mailto:${studio.email}`} className="transition-colors hover:text-ember">
              {studio.email}
            </a>
          </div>
          <div className="lg:text-right">
            <p className="eyebrow mb-3 text-muted-foreground">© {year ?? ""}</p>
            <p>Studio G</p>
            <p className="text-muted-foreground">Brands, websites & motion</p>
          </div>
        </div>
      </section>
    </footer>
  );
}
