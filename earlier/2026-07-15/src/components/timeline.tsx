import type { TimelineItem } from "@/data/types";

export function Timeline({ items }: { items: TimelineItem[] }) {
  return (
    <ol className="relative border-l border-border/80">
      {items.map((item, index) => (
        <li
          key={`${item.label}-${item.title}`}
          className="relative ml-7 pb-10 last:pb-0"
        >
          <span
            className="absolute -left-[2.08rem] top-1.5 size-2.5 border-2 border-background bg-primary shadow-[0_0_0_4px_var(--background)]"
            aria-hidden="true"
          />
          <div className="grid gap-2 sm:grid-cols-[7rem_1fr] sm:gap-6">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-primary">
              {item.label}
            </p>
            <div>
              <h3 className="text-lg font-semibold tracking-tight">
                {item.title}
              </h3>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">
                {item.description}
              </p>
              <span className="mt-4 block font-mono text-[10px] text-muted-foreground/60">
                0{index + 1}
              </span>
            </div>
          </div>
        </li>
      ))}
    </ol>
  );
}
