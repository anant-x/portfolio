"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

import { ProjectImage } from "@/components/project-image";
import type { Project } from "@/data/types";

export function ProjectShowcase({ projects }: { projects: Project[] }) {
  const [activeSlug, setActiveSlug] = useState(projects[0]?.slug ?? "");
  const reduceMotion = useReducedMotion();
  const activeProject =
    projects.find((project) => project.slug === activeSlug) ?? projects[0];

  if (!activeProject) return null;

  return (
    <div className="mt-12 grid gap-10 lg:grid-cols-[.92fr_1.08fr] lg:gap-14">
      <ol className="border-t border-border" aria-label="Featured projects">
        {projects.map((project, index) => {
          const active = project.slug === activeProject.slug;

          return (
            <li key={project.slug} className="border-b border-border">
              <Link
                href={`/projects/${project.slug}`}
                onPointerEnter={() => setActiveSlug(project.slug)}
                onFocus={() => setActiveSlug(project.slug)}
                className="project-runway-row group block py-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset sm:py-7"
                aria-label={`Read ${project.title} case study`}
              >
                <div className="grid grid-cols-[2.25rem_1fr_auto] items-start gap-3 sm:grid-cols-[3rem_1fr_auto] sm:gap-5">
                  <span className="pt-1 font-mono text-[10px] tracking-[0.16em] text-muted-foreground">
                    0{index + 1}
                  </span>
                  <div>
                    <h3
                      className={`text-[clamp(1.65rem,3.5vw,3.8rem)] font-semibold leading-[.95] tracking-[-0.055em] transition-colors ${active ? "text-primary" : "text-foreground"}`}
                    >
                      {project.title}
                    </h3>
                    <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
                      <span>{project.category}</span>
                      <span aria-hidden="true">/</span>
                      <span>{project.status}</span>
                    </div>
                  </div>
                  <span className="grid size-9 place-items-center border border-border transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground sm:size-11">
                    <ArrowUpRight className="size-4 sm:size-5" />
                  </span>
                </div>

                <div className="mt-5 aspect-[16/10] overflow-hidden border border-border bg-card lg:hidden">
                  <ProjectImage
                    src={project.image}
                    alt={project.imageAlt}
                    title={project.title}
                    className="transition-transform duration-700 group-hover:scale-[1.025]"
                  />
                </div>
              </Link>
            </li>
          );
        })}
      </ol>

      <div
        className="relative hidden min-h-[31rem] lg:block"
        aria-hidden="true"
      >
        <div className="sticky top-24 overflow-hidden border border-border bg-foreground p-3 shadow-[18px_18px_0_var(--primary)]">
          <div className="relative aspect-[4/3] overflow-hidden bg-card">
            <AnimatePresence initial={false} mode="wait">
              <motion.div
                key={activeProject.slug}
                className="absolute inset-0"
                initial={
                  reduceMotion
                    ? { opacity: 0 }
                    : { opacity: 0, scale: 1.035, y: 18 }
                }
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={
                  reduceMotion
                    ? { opacity: 0 }
                    : { opacity: 0, scale: 0.985, y: -12 }
                }
                transition={{
                  duration: reduceMotion ? 0.01 : 0.38,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <ProjectImage
                  src={activeProject.image}
                  alt=""
                  title={activeProject.title}
                  priority={activeProject.slug === projects[0]?.slug}
                />
              </motion.div>
            </AnimatePresence>
          </div>
          <div className="flex items-center justify-between gap-4 px-2 pt-4 pb-1 text-background">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em]">
              Live preview / selected work
            </p>
            <p className="text-sm font-semibold">{activeProject.year}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
