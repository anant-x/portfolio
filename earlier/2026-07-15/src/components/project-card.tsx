import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { ProjectActions } from "@/components/project-actions";
import { ProjectImage } from "@/components/project-image";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import type { Project } from "@/data/types";
import { cn } from "@/lib/utils";

export function ProjectCard({
  project,
  featured = false,
  priority = false,
  className,
}: {
  project: Project;
  featured?: boolean;
  priority?: boolean;
  className?: string;
}) {
  return (
    <Card
      className={cn(
        "project-card group overflow-hidden border-border/75 bg-card/60 p-0",
        featured && "min-h-full",
        className,
      )}
    >
      <Link
        href={`/projects/${project.slug}`}
        className={cn(
          "relative block overflow-hidden border-b border-border/70",
          featured ? "aspect-[16/10]" : "aspect-[16/10]",
        )}
        aria-label={`Read ${project.title} case study`}
      >
        <ProjectImage
          src={project.image}
          alt={project.imageAlt}
          title={project.title}
          priority={priority}
          className="transition-transform duration-700 ease-out group-hover:scale-[1.025]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        <span className="absolute right-4 bottom-4 inline-flex size-10 translate-y-2 items-center justify-center rounded-full bg-white text-black opacity-0 shadow-lg transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100">
          <ArrowRight className="size-4" />
        </span>
      </Link>
      <CardContent
        className={cn("flex h-full flex-col p-5 sm:p-6", featured && "lg:p-7")}
      >
        <div className="flex flex-wrap items-center gap-2">
          <Badge
            variant="secondary"
            className="font-mono text-[10px] uppercase tracking-[0.14em]"
          >
            {project.category}
          </Badge>
          <span className="text-xs text-muted-foreground">
            {project.status}
          </span>
        </div>
        <Link
          href={`/projects/${project.slug}`}
          className="mt-5 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <h3
            className={cn(
              "font-semibold tracking-[-0.03em] transition-colors group-hover:text-primary",
              featured ? "text-2xl sm:text-3xl" : "text-xl sm:text-2xl",
            )}
          >
            {project.title}
          </h3>
        </Link>
        <p className="mt-3 text-sm leading-6 text-muted-foreground sm:text-base">
          {project.summary}
        </p>
        <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Technologies">
          {project.technologies.slice(0, featured ? 5 : 4).map((technology) => (
            <li
              key={technology}
              className="border border-border/70 bg-background/50 px-2 py-1 font-mono text-[10px] uppercase tracking-[0.08em] text-muted-foreground"
            >
              {technology}
            </li>
          ))}
        </ul>
        <div className="mt-auto pt-6">
          <div className="mb-4">
            <Link
              href={`/projects/${project.slug}`}
              className="inline-flex items-center gap-2 text-sm font-semibold text-foreground hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              Read case study <ArrowRight className="size-4" />
            </Link>
          </div>
          <ProjectActions project={project} compact />
        </div>
      </CardContent>
    </Card>
  );
}
