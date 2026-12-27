import { cn } from "@/lib/utils";

/** An endless band of words. Decorative, so it is hidden from screen readers. */
export function Marquee({ items, className }: { items: readonly string[]; className?: string }) {
  const row = (
    <div className="flex shrink-0 items-center">
      {items.map((item) => (
        <span key={item} className="flex items-center">
          <span className="font-display px-6 text-[clamp(2.5rem,7vw,6.5rem)] font-semibold whitespace-nowrap md:px-10">
            {item}
          </span>
          <svg viewBox="0 0 24 24" className="size-6 shrink-0 text-ember md:size-10" fill="currentColor">
            <path d="M12 0c.6 6.8 5.2 11.4 12 12-6.8.6-11.4 5.2-12 12-.6-6.8-5.2-11.4-12-12C6.800 11.400 11.400 6.800 12 0Z" />
          </svg>
        </span>
      ))}
    </div>
  );
  return (
    <div aria-hidden="true" className={cn("flex overflow-hidden select-none", className)}>
      <div className="flex animate-marquee">
        {row}
        {row}
      </div>
    </div>
  );
}
