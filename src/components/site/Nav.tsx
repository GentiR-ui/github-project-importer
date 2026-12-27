import { useEffect, useState } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { navLinks, studio } from "@/lib/content";
import { cn } from "@/lib/utils";
import { EASE, Magnetic } from "./motion";

export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={cn("font-display text-xl font-semibold tracking-tight", className)}>
      Studio <span className="font-accent text-[1.35em] leading-none text-ember">G</span>
    </span>
  );
}

export function Nav() {
  const pathname = useLocation({ select: (l) => l.pathname });
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-[60]">
        <div
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute inset-x-0 top-0 h-28 bg-linear-to-b from-background via-background/70 to-transparent transition-opacity duration-500",
            scrolled && !open ? "opacity-100" : "opacity-0",
          )}
        />
        <div className="wrap relative flex items-center justify-between py-4 sm:py-5">
          <Link to="/" aria-label="Studio G, home" className="relative">
            <Wordmark />
          </Link>

          <nav
            aria-label="Main"
            className={cn(
              "hidden items-center gap-1 rounded-full border px-2 py-1.5 transition-colors duration-500 md:flex",
              scrolled ? "border-line bg-background/70 backdrop-blur-xl" : "border-transparent",
            )}
          >
            {navLinks
              .filter((l) => l.to !== "/contact")
              .map((l) => (
                <Link
                  key={l.to}
                  to={l.to}
                  className="group relative rounded-full px-4 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
                  activeProps={{ className: "text-foreground" }}
                >
                  {l.label}
                  <span className="absolute inset-x-4 bottom-1 h-px origin-left scale-x-0 bg-ember transition-transform duration-500 ease-out-expo group-hover:scale-x-100 group-data-[status=active]:scale-x-100" />
                </Link>
              ))}
          </nav>

          <div className="flex items-center gap-2">
            <Magnetic className="hidden md:inline-block">
              <Link
                to="/contact"
                className="group inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background transition-colors duration-300 hover:bg-ember"
              >
                Start a project
                <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </Magnetic>
            <button
              type="button"
              aria-expanded={open}
              aria-controls="site-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((v) => !v)}
              className="relative flex size-11 items-center justify-center rounded-full border border-line bg-background/70 backdrop-blur-xl md:hidden"
            >
              <span className="relative block h-3 w-5">
                <span
                  className={cn(
                    "absolute left-0 h-px w-5 bg-foreground transition-all duration-300",
                    open ? "top-1.5 rotate-45" : "top-0",
                  )}
                />
                <span
                  className={cn(
                    "absolute left-0 h-px w-5 bg-foreground transition-all duration-300",
                    open ? "top-1.5 -rotate-45" : "top-3",
                  )}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="site-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="fixed inset-0 z-[55] flex flex-col justify-between bg-background px-6 pt-28 pb-10 md:hidden"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            <nav aria-label="Mobile" className="flex flex-col">
              {navLinks.map((l, i) => (
                <div key={l.to} className="overflow-hidden border-b border-line">
                  <motion.div
                    initial={{ y: "100%" }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.8, ease: EASE, delay: 0.15 + i * 0.07 }}
                  >
                    <Link
                      to={l.to}
                      className="flex items-baseline justify-between py-4 font-display text-5xl font-medium"
                      activeProps={{ className: "text-ember" }}
                    >
                      {l.label}
                      <span className="eyebrow text-muted-foreground">0{i + 1}</span>
                    </Link>
                  </motion.div>
                </div>
              ))}
            </nav>
            <div className="space-y-2">
              <a href={`mailto:${studio.email}`} className="block font-display text-2xl">
                {studio.email}
              </a>
              <p className="eyebrow text-muted-foreground">
                {studio.city}, {studio.country}
              </p>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
