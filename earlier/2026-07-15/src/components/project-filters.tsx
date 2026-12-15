"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { SearchX } from "lucide-react";
import { useState } from "react";

import { ProjectCard } from "@/components/project-card";
import { Button } from "@/components/ui/button";
import { projectCategories } from "@/data/projects";
import type { Project, ProjectCategory } from "@/data/types";
import { cn } from "@/lib/utils";

type Filter = "All" | ProjectCategory;

export function ProjectFilters({ projects }: { projects: Project[] }) {
  const [activeFilter, setActiveFilter] = useState<Filter>("All");
  const reduceMotion = useReducedMotion();
  const filtered =
    activeFilter === "All"
      ? projects
      : projects.filter((project) => project.category === activeFilter);

  return (
    <div>
      <div
        className="mb-9 overflow-x-auto pb-2"
        aria-label="Project category filters"
      >
        <div
          className="flex min-w-max gap-2"
          role="toolbar"
          aria-label="Filter projects"
        >
          {projectCategories.map((category) => (
            <Button
              key={category}
              type="button"
              variant={activeFilter === category ? "default" : "outline"}
              aria-pressed={activeFilter === category}
              onClick={() => setActiveFilter(category)}
              className={cn(
                "min-h-10",
                activeFilter !== category && "bg-card/40",
              )}
            >
              {category}
            </Button>
          ))}
        </div>
      </div>
      <p
        className="mb-5 font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground"
        aria-live="polite"
      >
        Showing {filtered.length} of {projects.length} projects
      </p>
      <motion.div
        layout={!reduceMotion}
        className="grid gap-5 md:grid-cols-2 lg:grid-cols-3"
      >
        <AnimatePresence mode="popLayout" initial={false}>
          {filtered.map((project) => (
            <motion.div
              layout={!reduceMotion}
              key={project.slug}
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
              transition={{ duration: 0.22 }}
            >
              <ProjectCard project={project} className="h-full" />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
      {filtered.length === 0 ? (
        <div className="grid min-h-72 place-items-center border border-dashed border-border bg-card/30 p-8 text-center">
          <div>
            <SearchX className="mx-auto size-8 text-muted-foreground" />
            <h2 className="mt-4 text-xl font-semibold">No projects found</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Try another category to see more work.
            </p>
          </div>
        </div>
      ) : null}
    </div>
  );
}
