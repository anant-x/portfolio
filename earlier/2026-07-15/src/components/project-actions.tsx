import { ArrowUpRight, Code2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import type { Project } from "@/data/types";
import { cn } from "@/lib/utils";

export function ProjectActions({
  project,
  className,
  compact = false,
}: {
  project: Project;
  className?: string;
  compact?: boolean;
}) {
  return (
    <div className={cn("flex flex-wrap gap-2", className)}>
      {project.liveUrl ? (
        <Button asChild size={compact ? "sm" : "default"}>
          <a href={project.liveUrl} target="_blank" rel="noreferrer">
            Open live app <ArrowUpRight />
          </a>
        </Button>
      ) : null}
      {project.githubUrl ? (
        <Button asChild variant="outline" size={compact ? "sm" : "default"}>
          <a href={project.githubUrl} target="_blank" rel="noreferrer">
            <Code2 /> View repository
          </a>
        </Button>
      ) : null}
    </div>
  );
}
