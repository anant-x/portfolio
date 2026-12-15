import { cn } from "@/lib/utils";

export function PageHero({
  eyebrow,
  title,
  description,
  aside,
  className,
}: {
  eyebrow: string;
  title: string;
  description: string;
  aside?: React.ReactNode;
  className?: string;
}) {
  return (
    <section
      className={cn("hero-grid page-hero relative overflow-hidden", className)}
    >
      <div className="hero-glow" aria-hidden="true" />
      <div className="site-container relative grid gap-10 py-16 sm:py-20 lg:grid-cols-[1.25fr_.75fr] lg:items-end lg:py-28">
        <div>
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="mt-6 max-w-6xl text-balance text-[clamp(3rem,7vw,7rem)] font-semibold leading-[.92] tracking-[-0.068em]">
            {title}
          </h1>
          <p className="mt-7 max-w-3xl text-pretty text-base leading-8 text-muted-foreground sm:text-lg">
            {description}
          </p>
        </div>
        {aside ? <div className="lg:justify-self-end">{aside}</div> : null}
      </div>
    </section>
  );
}
