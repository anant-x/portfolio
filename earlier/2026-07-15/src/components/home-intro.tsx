import { ArrowRight, FileText } from "lucide-react";
import Link from "next/link";

import { IdentityMark } from "@/components/identity-mark";

export function HomeIntro() {
  return (
    <section className="about-workbench section-space">
      <div className="site-container about-workbench-grid">
        <IdentityMark />
        <div className="about-workbench-copy">
          <p className="eyebrow">About / In progress</p>
          <h2 className="section-title">
            I learn by turning unclear ideas into usable systems.
          </h2>
          <div className="about-narrative">
            <p>
              My interests sit between computer science, mathematics, artificial
              intelligence, and entrepreneurship. Building products is how I
              test those interests against real constraints.
            </p>
            <p>
              I grew up and studied in India. In August 2026, I&apos;ll begin
              Computer and Mathematical Science at The Hong Kong Polytechnic
              University—carrying the same habit of learning through useful work
              into Hong Kong.
            </p>
          </div>
          <dl className="about-facts">
            <div>
              <dt>Interested in</dt>
              <dd>AI · mathematics · products</dd>
            </div>
            <div>
              <dt>Working style</dt>
              <dd>Clarify · build · test · refine</dd>
            </div>
            <div>
              <dt>Transition</dt>
              <dd>India → Hong Kong</dd>
            </div>
          </dl>
          <div className="about-links">
            <Link href="/about">
              Full story <ArrowRight />
            </Link>
            <Link href="/resume">
              <FileText /> Résumé
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
