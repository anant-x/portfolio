import type { Metadata } from "next";
import {
  ArrowRight,
  Bike,
  BrainCircuit,
  CircleDot,
  Code2,
  Crown,
  GraduationCap,
  PanelsTopLeft,
} from "lucide-react";
import Link from "next/link";

import { ContactCta } from "@/components/contact-cta";
import { PageHero } from "@/components/page-hero";
import { buildLoop, profile, siteConfig, timeline } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Anant Arora's journey, product-building philosophy, technical interests, and current direction.",
  alternates: { canonical: `${siteConfig.url}/about` },
};

const currentInterests = [
  {
    icon: BrainCircuit,
    title: "Useful AI",
    text: "Intelligence that improves a real workflow instead of becoming the workflow.",
  },
  {
    icon: PanelsTopLeft,
    title: "Product interfaces",
    text: "Clear systems that make complex actions feel obvious and approachable.",
  },
  {
    icon: Code2,
    title: "Technical foundations",
    text: "Stronger thinking in computing, mathematics, data, and system design.",
  },
];

const personalInterests = [
  {
    icon: CircleDot,
    title: "Cricket",
    text: "Tactics, momentum, teamwork, and the tension of the next ball.",
  },
  {
    icon: Crown,
    title: "Chess",
    text: "Pattern recognition, planning under constraints, and patient decisions.",
  },
  {
    icon: Bike,
    title: "Cycling",
    text: "Endurance, clear thinking, and progress built one kilometre at a time.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About / Curious by default"
        title="Learning deeply, then making the ideas tangible."
        description="I’m a student developer drawn to the overlap between computer science, mathematics, artificial intelligence, and entrepreneurship. Building is how I turn that curiosity into something useful."
        aside={
          <div className="about-aside">
            <GraduationCap />
            <p>
              <strong>Next chapter</strong>
              <br />
              Computer and Mathematical Science at PolyU · August 2026
            </p>
          </div>
        }
      />

      <main>
        <section className="section-space">
          <div className="site-container grid gap-12 lg:grid-cols-[.72fr_1.28fr] lg:gap-20">
            <div>
              <p className="eyebrow">Short version / 01</p>
              <h2 className="mt-5 text-4xl font-semibold tracking-[-0.055em] sm:text-5xl">
                Curiosity became a building habit.
              </h2>
            </div>
            <div className="max-w-[65ch] space-y-5 text-base leading-8 text-muted-foreground sm:text-lg">
              <p>
                I enjoy understanding how a product works from both sides: the
                interface someone touches and the system that makes the
                experience reliable.
              </p>
              <p>
                That has led me to build interview-preparation tools, live
                cricket experiences, tournament platforms, travel planning
                experiments, and creative automation workflows.
              </p>
              <Link
                href="/projects"
                className="inline-flex min-h-11 items-center gap-2 pt-3 text-sm font-semibold text-foreground hover:text-primary"
              >
                See what I&apos;ve built <ArrowRight className="size-4" />
              </Link>
            </div>
          </div>
        </section>

        <section className="journey-section py-20 sm:py-24">
          <div className="site-container">
            <div className="section-intro-grid">
              <p className="eyebrow">Visual journey / 02</p>
              <h2 className="section-title">
                A direction shaped through action.
              </h2>
            </div>
            <ol className="journey-line mt-12">
              {timeline.map((item, index) => (
                <li key={item.label}>
                  <span>0{index + 1}</span>
                  <p className="project-label">{item.label}</p>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="section-space">
          <div className="site-container">
            <div className="section-intro-grid">
              <p className="eyebrow">Current interests / 03</p>
              <div>
                <h2 className="section-title">
                  What I want to understand better.
                </h2>
                <p className="section-description">
                  The areas I keep returning to as I build and prepare for
                  university.
                </p>
              </div>
            </div>
            <div className="mt-12 grid gap-4 md:grid-cols-3">
              {currentInterests.map((item) => {
                const Icon = item.icon;
                return (
                  <article key={item.title} className="interest-block">
                    <Icon />
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="philosophy-section py-20 sm:py-24">
          <div className="site-container">
            <div className="section-intro-grid">
              <p className="eyebrow">Development philosophy / 04</p>
              <div>
                <h2 className="section-title">Keep the feedback loop short.</h2>
                <p className="section-description">
                  Understand the friction, make the smallest convincing version,
                  observe what works, and improve the part that changes the
                  experience.
                </p>
              </div>
            </div>
            <div className="mt-12 grid gap-px overflow-hidden rounded-2xl bg-border sm:grid-cols-2 lg:grid-cols-4">
              {buildLoop.map((item) => (
                <article key={item.step} className="build-step">
                  <span>{item.step}</span>
                  <h3>{item.label}</h3>
                  <p>{item.detail}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section-space">
          <div className="site-container">
            <div className="section-intro-grid">
              <p className="eyebrow">Away from the screen / 05</p>
              <h2 className="section-title">
                Three things that keep me sharp.
              </h2>
            </div>
            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {personalInterests.map((item) => {
                const Icon = item.icon;
                return (
                  <article key={item.title} className="personal-interest">
                    <Icon />
                    <div>
                      <h3>{item.title}</h3>
                      <p>{item.text}</p>
                    </div>
                  </article>
                );
              })}
            </div>
            <div className="mt-14 flex flex-col gap-6 border-t border-border/65 pt-8 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="project-label">Current goal</p>
                <p className="mt-2 max-w-3xl text-lg leading-8">
                  {profile.currentGoal}
                </p>
              </div>
              <Link
                href="/contact"
                className="inline-flex min-h-12 shrink-0 items-center gap-2 rounded-lg bg-primary px-5 text-sm font-semibold text-primary-foreground hover:bg-primary/85"
              >
                Start a conversation <ArrowRight className="size-4" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <ContactCta />
    </>
  );
}
