import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { ProjectLens } from "@/components/project-lens";
import { featuredProjects } from "@/data/projects";

export function FeaturedProjects() {
  return (
    <section
      id="selected-work"
      className="workbench-section section-space scroll-mt-20"
    >
      <div className="site-container">
        <div className="section-intro-grid">
          <p className="eyebrow">Selected work / 03</p>
          <div>
            <h2 className="section-title">
              Products shaped around a real workflow.
            </h2>
            <p className="section-description">
              Three builds at different stages, each documented with the
              problem, implementation choices, and the work still ahead.
            </p>
          </div>
        </div>
        <ProjectLens projects={featuredProjects.slice(0, 3)} />
        <div className="mt-10 flex justify-end">
          <Link href="/projects" className="workbench-text-link">
            See the full project archive <ArrowRight />
          </Link>
        </div>
      </div>
    </section>
  );
}
