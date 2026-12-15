"use client";

import { ArrowRight, ArrowUpRight, Code2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

import type { Project } from "@/data/types";

function ProjectLinks({ project }: { project: Project }) {
  return (
    <div className="lens-links">
      <Link href={`/projects/${project.slug}`}>
        Case study <ArrowRight />
      </Link>
      {project.liveUrl ? (
        <a href={project.liveUrl} target="_blank" rel="noreferrer">
          Live app <ArrowUpRight />
        </a>
      ) : null}
      {project.githubUrl ? (
        <a href={project.githubUrl} target="_blank" rel="noreferrer">
          <Code2 /> Repository
        </a>
      ) : null}
    </div>
  );
}

function LensDetails({
  project,
  compact = false,
}: {
  project: Project;
  compact?: boolean;
}) {
  return (
    <div className={compact ? "project-inline-lens" : "project-lens-panel"}>
      <p className="project-label">Project lens</p>
      <dl>
        <div>
          <dt>Challenge</dt>
          <dd>{project.challenges[0]}</dd>
        </div>
        <div>
          <dt>Approach</dt>
          <dd>{project.decisions[0]}</dd>
        </div>
        <div>
          <dt>Next improvement</dt>
          <dd>{project.outcome}</dd>
        </div>
      </dl>
    </div>
  );
}

export function ProjectLens({ projects }: { projects: Project[] }) {
  const [activeSlug, setActiveSlug] = useState(projects[0]?.slug ?? "");
  const activeProject =
    projects.find((project) => project.slug === activeSlug) ?? projects[0];

  if (!activeProject) return null;

  return (
    <div className="lens-work-grid">
      <div className="lens-projects">
        {projects.map((project, index) => (
          <article
            key={project.slug}
            className="lens-project"
            data-layout={
              index === 0 ? "flagship" : index === 1 ? "split" : "compact"
            }
            data-active={activeSlug === project.slug}
            onPointerEnter={() => setActiveSlug(project.slug)}
            onFocusCapture={() => setActiveSlug(project.slug)}
          >
            <Link
              href={`/projects/${project.slug}`}
              className="lens-project-media"
              aria-label={`Read the ${project.title} case study`}
            >
              <Image
                src={project.image}
                alt={project.imageAlt}
                fill
                priority={index === 0}
                sizes={
                  index === 0
                    ? "(max-width: 1024px) 100vw, 900px"
                    : "(max-width: 1024px) 100vw, 520px"
                }
                className="object-cover object-top"
              />
              <span>0{index + 1}</span>
            </Link>
            <div className="lens-project-copy">
              <div className="lens-project-meta">
                <span>{project.status}</span>
                <span>{project.role}</span>
              </div>
              <h3>{project.title}</h3>
              <p>{project.summary}</p>
              <ul aria-label={`${project.title} technologies`}>
                {project.technologies.slice(0, 4).map((technology) => (
                  <li key={technology}>{technology}</li>
                ))}
              </ul>
              <ProjectLinks project={project} />
            </div>
            <LensDetails project={project} compact />
          </article>
        ))}
      </div>
      <aside className="lens-sidebar" aria-live="polite">
        <LensDetails project={activeProject} />
      </aside>
    </div>
  );
}
