import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { SkillGroupData, SkillLevel } from "@/data/types";
import { cn } from "@/lib/utils";

const levelStyles: Record<SkillLevel, string> = {
  Comfortable: "border-primary/25 bg-primary/10 text-primary",
  "Working knowledge": "border-border bg-secondary text-secondary-foreground",
  "Currently learning":
    "border-violet-400/20 bg-violet-400/10 text-violet-700 dark:text-violet-300",
};

export function SkillGroup({
  group,
  index,
}: {
  group: SkillGroupData;
  index: number;
}) {
  return (
    <Card className="h-full border-border/75 bg-card/45">
      <CardHeader className="border-b border-border/60 pb-5">
        <p className="font-mono text-xs text-primary">0{index + 1}</p>
        <CardTitle className="mt-2 text-xl">{group.title}</CardTitle>
        <p className="text-sm leading-6 text-muted-foreground">
          {group.description}
        </p>
      </CardHeader>
      <CardContent className="space-y-3 pt-5">
        {group.skills.map((skill) => (
          <div
            key={skill.name}
            className="flex items-center justify-between gap-3 border-b border-border/50 pb-3 last:border-0 last:pb-0"
          >
            <span className="text-sm font-medium">{skill.name}</span>
            <Badge
              variant="outline"
              className={cn(
                "shrink-0 font-mono text-[9px] uppercase tracking-[0.08em]",
                levelStyles[skill.level],
              )}
            >
              {skill.level}
            </Badge>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
