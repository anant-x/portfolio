import {
  Clapperboard,
  Crown,
  GraduationCap,
  Grid3X3,
  Languages,
  Medal,
  Rocket,
  Trophy,
  type LucideIcon,
} from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import type { Achievement } from "@/data/types";

const icons: Record<string, LucideIcon> = {
  Clapperboard,
  Crown,
  GraduationCap,
  Grid3X3,
  Languages,
  Medal,
  Rocket,
  Trophy,
};

export function AchievementCard({ achievement }: { achievement: Achievement }) {
  const Icon = icons[achievement.icon] ?? Medal;
  return (
    <Card className="h-full border-border/70 bg-card/45 transition-colors hover:border-primary/35">
      <CardContent className="p-5 sm:p-6">
        <div className="flex items-start justify-between gap-5">
          <div className="grid size-10 shrink-0 place-items-center border border-primary/20 bg-primary/10 text-primary">
            <Icon className="size-4" aria-hidden="true" />
          </div>
          <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-muted-foreground">
            {achievement.category}
          </span>
        </div>
        <h3 className="mt-6 text-lg font-semibold tracking-tight">
          {achievement.title}
        </h3>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          {achievement.detail}
        </p>
      </CardContent>
    </Card>
  );
}
