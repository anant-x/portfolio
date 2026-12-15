import {
  ArrowDownRight,
  Code2,
  ContactRound,
  GraduationCap,
} from "lucide-react";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { FuturisticStage } from "@/components/futuristic-stage";
import { PortfolioAgent } from "@/components/portfolio-agent";

export function Hero() {
  return (
    <section className="living-hero">
      <FuturisticStage />
      <div className="site-container living-hero-grid">
        <div className="living-hero-copy">
          <div className="availability-badge">
            <span aria-hidden="true" /> Open to internships and collaborations
          </div>
          <p className="living-hero-kicker">
            Anant Arora · Full-stack systems and AI workflows
          </p>
          <h1>
            <span>I build ideas</span>
            <span className="hero-kinetic-word">into useful</span>
            <span>digital products.</span>
          </h1>
          <p className="living-hero-description">
            I work across interfaces, AI workflows, and full-stack
            systems—turning unclear product ideas into dependable experiences
            people can understand and use.
          </p>
          <div className="living-hero-actions">
            <Button asChild size="lg">
              <Link href="#selected-work">
                View selected work <ArrowDownRight />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="#contact">Contact me</Link>
            </Button>
          </div>
          <dl className="hero-readout" aria-label="Portfolio snapshot">
            <div>
              <dt>Focus</dt>
              <dd>Full-stack × AI</dd>
            </div>
            <div>
              <dt>Archive</dt>
              <dd>06 documented builds</dd>
            </div>
            <div>
              <dt>Base</dt>
              <dd>PolyU · Hong Kong</dd>
            </div>
          </dl>
          <div className="living-hero-notes">
            <div className="living-socials">
              <a
                href="https://github.com/anant-x"
                target="_blank"
                rel="noreferrer"
              >
                <Code2 /> GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/anant-arora-b3aab6269/"
                target="_blank"
                rel="noreferrer"
              >
                <ContactRound /> LinkedIn
              </a>
            </div>
            <p>
              <GraduationCap /> Computer and Mathematical Science · PolyU
            </p>
          </div>
        </div>
        <PortfolioAgent />
      </div>
    </section>
  );
}
