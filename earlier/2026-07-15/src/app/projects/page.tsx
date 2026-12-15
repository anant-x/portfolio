import type { Metadata } from "next";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { PageHero } from "@/components/page-hero";
import { projects } from "@/data/projects";
import { siteConfig } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Explore Anant Arora's AI, web application, sports technology, automation, and product experiments.",
  alternates: { canonical: `${siteConfig.url}/projects` },
};

export default function ProjectsPage() {
  const featured = projects.filter((project) => project.featured);
  const experiments = projects.filter((project) => !project.featured);

  return (
    <>
      <PageHero
        eyebrow="Project directory / 06 builds"
        title="Projects I’ve designed, built, and tested."
        description="Six independent builds across AI, web applications, sports technology, travel, and automation. Each page records what works, how it is structured, and what still needs work."
        aside={
          <div className="project-count">
            <strong>03</strong>
            <span>featured products</span>
            <strong>03</strong>
            <span>focused experiments</span>
          </div>
        }
      />

      <main>
        <section className="section-space">
          <div className="site-container">
            <div className="section-intro-grid">
              <p className="eyebrow">Featured products</p>
              <h2 className="section-title">
                Three builds with complete product flows.
              </h2>
            </div>
            <div className="project-bento-grid mt-12">
              {featured.map((project, index) => (
                <article
                  key={project.slug}
                  className={`directory-project project-bento-card grid overflow-hidden ${index === 0 ? "lg:col-span-2 lg:grid-cols-[1.06fr_.94fr]" : "lg:grid-cols-1"}`}
                  data-layout={index === 0 ? "wide" : "standard"}
                  data-reveal
                >
                  <Link
                    href={`/projects/${project.slug}`}
                    className="relative min-h-72 overflow-hidden bg-card"
                    aria-label={`Read ${project.title} case study`}
                  >
                    <Image
                      src={project.image}
                      alt={project.imageAlt}
                      fill
                      priority={index === 0}
                      sizes="(max-width: 1024px) 100vw, 56vw"
                      className="object-cover object-top transition-transform duration-500 hover:scale-[1.02]"
                    />
                  </Link>
                  <div className="flex flex-col justify-between p-6 sm:p-9 lg:p-12">
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-primary">
                        0{index + 1} / {project.category}
                      </p>
                      <h2 className="mt-5 text-4xl font-semibold tracking-[-0.055em] sm:text-5xl">
                        {project.title}
                      </h2>
                      <p className="mt-5 max-w-[60ch] leading-7 text-muted-foreground">
                        {project.summary}
                      </p>
                      <ul
                        className="mt-7 flex flex-wrap gap-2"
                        aria-label="Technology stack"
                      >
                        {project.technologies.slice(0, 5).map((technology) => (
                          <li key={technology} className="tech-chip">
                            {technology}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="mt-10 flex flex-wrap items-center gap-5 text-sm font-semibold">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="project-text-link"
                      >
                        View project <ArrowRight />
                      </Link>
                      {project.liveUrl ? (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="project-text-link text-muted-foreground"
                        >
                          Open live app <ArrowUpRight />
                        </a>
                      ) : null}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="experiments-section py-20 sm:py-24">
          <div className="site-container">
            <div className="section-intro-grid">
              <p className="eyebrow">More projects</p>
              <div>
                <h2 className="section-title">
                  Additional products and focused experiments.
                </h2>
                <p className="section-description">
                  A mix of live applications and narrower prototypes, with each
                  page stating exactly what is implemented and what remains
                  conceptual.
                </p>
              </div>
            </div>
            <div className="mt-10 divide-y divide-border/65 border-y border-border/65">
              {experiments.map((project, index) => (
                <article
                  key={project.slug}
                  className="experiment-row grid gap-5 py-6 sm:grid-cols-[3rem_1fr_auto] sm:items-center"
                  data-reveal
                >
                  <span className="font-mono text-xs text-primary">
                    0{index + 1}
                  </span>
                  <div>
                    <p className="project-label">
                      {project.category} · {project.status}
                    </p>
                    <h3 className="mt-2 text-xl font-semibold tracking-[-0.025em]">
                      {project.title}
                    </h3>
                    <p className="mt-2 max-w-3xl text-sm leading-6 text-muted-foreground">
                      {project.summary}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-4">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold hover:text-primary"
                    >
                      View project <ArrowRight className="size-4" />
                    </Link>
                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-muted-foreground hover:text-primary"
                      >
                        Open live app <ArrowUpRight className="size-4" />
                      </a>
                    ) : null}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
