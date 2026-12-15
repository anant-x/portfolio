import { cn } from "@/lib/utils";

export function CaseStudySection({
  id,
  index,
  title,
  children,
  className,
}: {
  id?: string;
  index: string;
  title: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section
      id={id}
      className={cn(
        "scroll-mt-28 border-t border-border/70 py-14 sm:py-20",
        className,
      )}
    >
      <div className="mb-8 grid gap-3 sm:grid-cols-[12rem_1fr] sm:items-baseline">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-primary">
          {index}
        </p>
        <h2 className="text-3xl font-semibold tracking-[-0.045em] sm:text-4xl">
          {title}
        </h2>
      </div>
      <div className="min-w-0 sm:pl-48">{children}</div>
    </section>
  );
}
