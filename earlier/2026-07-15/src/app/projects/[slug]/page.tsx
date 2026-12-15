import type { Metadata } from "next";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { CaseStudySection } from "@/components/case-study-section";
import { ProjectActions } from "@/components/project-actions";
import { ScrollProgress } from "@/components/scroll-progress";
import { Button } from "@/components/ui/button";
import { getProject, getRelatedProjects, projects } from "@/data/projects";
import { siteConfig } from "@/data/portfolio";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: "Project not found" };
  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `${siteConfig.url}/projects/${project.slug}` },
    openGraph: {
      title: `${project.title} · Anant Arora`,
      description: project.summary,
      url: `${siteConfig.url}/projects/${project.slug}`,
      type: "article",
    },
  };
}

const internalNavigation = [
  ["Overview", "overview"],
  ["Product", "features"],
  ["Implementation", "architecture"],
  ["Decisions", "challenges"],
  ["Current state", "result"],
] as const;

export default async function ProjectCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  const related = getRelatedProjects(project);
  const visuals = project.visuals ?? [
    { src: project.image, alt: project.imageAlt, label: "Product overview" },
  ];
  const projectJsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    description: project.summary,
    creator: { "@type": "Person", name: "Anant Arora" },
    url: `${siteConfig.url}/projects/${project.slug}`,
    image: `${siteConfig.url}${project.image}`,
    keywords: project.technologies.join(", "),
  };

  return (
    <>
      <ScrollProgress />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(projectJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <article>
        <header className="case-study-hero hero-grid">
          <div className="hero-glow" aria-hidden="true" />
          <div className="site-container relative py-12 sm:py-16 lg:py-24">
            <Button
              asChild
              variant="ghost"
              className="-ml-2 mb-10 text-muted-foreground"
            >
              <Link href="/projects">
                <ArrowLeft /> All projects
              </Link>
            </Button>
            <div className="grid gap-10 lg:grid-cols-[1.13fr_.87fr] lg:items-end">
              <div>
                <p className="eyebrow">
                  {project.category} / {project.year}
                </p>
                <h1 className="mt-6 max-w-[12ch] text-balance text-[clamp(3.2rem,7.4vw,7.4rem)] font-semibold leading-[.9] tracking-[-0.072em]">
                  {project.title}
                </h1>
              </div>
              <div>
                <p className="max-w-[58ch] text-lg leading-8 text-muted-foreground">
                  {project.longDescription}
                </p>
                <ProjectActions project={project} className="mt-8" />
              </div>
            </div>

            <figure className="browser-frame browser-frame-static mt-12 lg:mt-16">
              <div className="browser-bar">
                <span />
                <span />
                <span />
                <figcaption>{visuals[0].label}</figcaption>
              </div>
              <div className="relative aspect-[16/8.5] min-h-64 overflow-hidden bg-card">
                <Image
                  src={visuals[0].src}
                  alt={visuals[0].alt}
                  fill
                  priority
                  sizes="100vw"
                  className="object-cover object-top"
                />
              </div>
            </figure>

            <dl className="case-study-meta mt-8 grid gap-px overflow-hidden sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <dt>Role</dt>
                <dd>{project.role}</dd>
              </div>
              <div>
                <dt>Built as</dt>
                <dd>{project.scope}</dd>
              </div>
              <div>
                <dt>Status</dt>
                <dd>{project.status}</dd>
              </div>
              <div>
                <dt>Core stack</dt>
                <dd>{project.technologies.slice(0, 3).join(" · ")}</dd>
              </div>
            </dl>
          </div>
        </header>

        <div className="site-container case-study-layout">
          <aside className="case-study-nav" aria-label="Case study sections">
            <p className="project-label">On this page</p>
            <nav>
              {internalNavigation.map(([label, href], index) => (
                <a key={href} href={`#${href}`}>
                  <span>0{index + 1}</span>
                  {label}
                </a>
              ))}
            </nav>
          </aside>

          <div className="min-w-0">
            <CaseStudySection
              id="overview"
              index="01 / Overview"
              title="The product story"
            >
              <p className="case-study-lede">{project.summary}</p>
              <div className="case-study-bento mt-10">
                <article data-size="wide">
                  <p className="project-label">The problem</p>
                  <p>{project.problem}</p>
                </article>
                <article>
                  <p className="project-label">The process</p>
                  <ol>
                    {project.process.slice(0, 3).map((step, index) => (
                      <li key={step}>
                        <span>0{index + 1}</span>
                        {step}
                      </li>
                    ))}
                  </ol>
                </article>
                <article data-accent="true">
                  <p className="project-label">The solution</p>
                  <p>{project.solution}</p>
                </article>
                <article data-size="wide" className="case-impact-card">
                  <div>
                    <p className="project-label">Impact evidence</p>
                    <p className="impact-note">
                      Current, verifiable product signals—no invented vanity
                      numbers.
                    </p>
                  </div>
                  <dl>
                    {project.metrics.map((metric) => (
                      <div key={metric.label}>
                        <dt>{metric.label}</dt>
                        <dd>{metric.value}</dd>
                      </div>
                    ))}
                  </dl>
                </article>
              </div>
            </CaseStudySection>

            <CaseStudySection
              id="features"
              index="02 / Product"
              title="What the product actually does"
            >
              <ol className="feature-evidence-list">
                {project.featureDetails.map((feature, index) => (
                  <li key={feature.title}>
                    <span>0{index + 1}</span>
                    <h3>{feature.title}</h3>
                    <p>{feature.detail}</p>
                  </li>
                ))}
              </ol>
              {visuals.length > 1 ? (
                <div className="mt-12 grid gap-5 md:grid-cols-2">
                  {visuals.slice(1, 3).map((visual, index) => (
                    <figure
                      key={visual.src}
                      className={
                        index === 0 && visuals.length === 2
                          ? "md:col-span-2"
                          : ""
                      }
                    >
                      <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-border bg-card">
                        <Image
                          src={visual.src}
                          alt={visual.alt}
                          fill
                          sizes="(max-width: 768px) 100vw, 44vw"
                          className="object-cover object-top"
                        />
                      </div>
                      <figcaption className="mt-3 font-mono text-[10px] uppercase tracking-[0.13em] text-muted-foreground">
                        0{index + 2} · {visual.label}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              ) : null}
            </CaseStudySection>

            <CaseStudySection
              id="architecture"
              index="03 / Implementation"
              title="How this build is structured"
            >
              <div
                className="system-table"
                aria-label="Project implementation layers"
              >
                {project.architecture.map((item, index) => (
                  <div key={item.label}>
                    <span>0{index + 1}</span>
                    <strong>{item.label}</strong>
                    <p>{item.detail}</p>
                  </div>
                ))}
              </div>
              <div className="mt-8">
                <p className="project-label">Tools used in the current build</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.technologies.map((technology) => (
                    <span key={technology} className="tech-chip">
                      {technology}
                    </span>
                  ))}
                </div>
              </div>
              <div className="implementation-proof mt-10">
                <p className="project-label">Implementation proof</p>
                <div>
                  {project.liveUrl ? (
                    <a href={project.liveUrl} target="_blank" rel="noreferrer">
                      Test the live flow <ArrowUpRight />
                    </a>
                  ) : (
                    <span>Live build is not public yet</span>
                  )}
                  {project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Inspect the source <ArrowUpRight />
                    </a>
                  ) : (
                    <span>Source is not published</span>
                  )}
                </div>
              </div>
              <p className="project-label mt-12">Build sequence</p>
              <ol className="mt-10 space-y-5 border-t border-border/65 pt-8">
                {project.process.map((step, index) => (
                  <li key={step} className="grid grid-cols-[2.5rem_1fr] gap-4">
                    <span className="font-mono text-xs text-primary">
                      0{index + 1}
                    </span>
                    <p className="max-w-3xl leading-7 text-muted-foreground">
                      {step}
                    </p>
                  </li>
                ))}
              </ol>
            </CaseStudySection>

            <CaseStudySection
              id="challenges"
              index="04 / Decisions"
              title="Constraints and decisions"
            >
              <div className="decision-list">
                {project.challenges.map((challenge, index) => (
                  <article key={challenge}>
                    <div>
                      <span>Constraint 0{index + 1}</span>
                      <h3>{challenge}</h3>
                    </div>
                    <div>
                      <span>Decision</span>
                      <p>{project.decisions[index]}</p>
                    </div>
                  </article>
                ))}
              </div>
            </CaseStudySection>

            <CaseStudySection
              id="result"
              index="05 / Current state"
              title="Where the project stands"
            >
              <div className="status-summary">
                <div>
                  <p className="project-label">Current outcome</p>
                  <p className="mt-3 text-3xl font-semibold tracking-[-0.04em]">
                    {project.status}
                  </p>
                </div>
                <p className="max-w-2xl leading-8 text-muted-foreground">
                  {project.outcome}
                </p>
              </div>
              <p className="project-label mt-12">
                What I would carry into the next build
              </p>
              <ol className="lesson-list mt-5">
                {project.lessons.map((lesson, index) => (
                  <li key={lesson}>
                    <span>0{index + 1}</span>
                    <p>{lesson}</p>
                  </li>
                ))}
              </ol>
            </CaseStudySection>
          </div>
        </div>
      </article>

      <section className="related-projects py-20 sm:py-24">
        <div className="site-container">
          <div className="flex items-end justify-between gap-5">
            <div>
              <p className="eyebrow">Continue exploring</p>
              <h2 className="mt-4 text-4xl font-semibold tracking-[-0.05em]">
                Related projects
              </h2>
            </div>
            <Link
              href="/projects"
              className="hidden min-h-11 items-center gap-2 text-sm font-semibold hover:text-primary sm:inline-flex"
            >
              View all <ArrowUpRight className="size-4" />
            </Link>
          </div>
          <div className="mt-9 grid gap-4 md:grid-cols-2">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={`/projects/${item.slug}`}
                className="related-project-link"
              >
                <div>
                  <p className="project-label">{item.category}</p>
                  <h3>{item.title}</h3>
                </div>
                <ArrowRight />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
