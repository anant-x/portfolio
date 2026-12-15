import {
  Bike,
  Circle,
  CircleDot,
  Component,
  Crown,
  Goal,
  Grid3X3,
  Lightbulb,
  Orbit,
  PanelsTopLeft,
  Shield,
  Sigma,
  Sparkles,
  type LucideIcon,
} from "lucide-react";

import type { Interest } from "@/data/types";

const icons: Record<string, LucideIcon> = {
  Bike,
  Circle,
  CircleDot,
  Component,
  Crown,
  Goal,
  Grid3X3,
  Lightbulb,
  Orbit,
  PanelsTopLeft,
  Shield,
  Sigma,
  Sparkles,
};

export function InterestCard({ interest }: { interest: Interest }) {
  const Icon = icons[interest.icon] ?? Sparkles;
  return (
    <article className="group flex min-h-32 flex-col justify-between border border-border/70 bg-card/35 p-4 transition-colors hover:border-primary/30 hover:bg-card/65">
      <Icon
        className="size-5 text-primary transition-transform duration-300 group-hover:-translate-y-0.5"
        aria-hidden="true"
      />
      <div className="mt-6">
        <h3 className="text-sm font-semibold">{interest.name}</h3>
        <p className="mt-1 text-xs leading-5 text-muted-foreground">
          {interest.description}
        </p>
      </div>
    </article>
  );
}
