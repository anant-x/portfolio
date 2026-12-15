import type { Metadata } from "next";
import { ArrowUpRight, CalendarClock } from "lucide-react";
import Link from "next/link";

import { PageHero } from "@/components/page-hero";
import { nowSignal } from "@/data/now";
import { siteConfig } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Now",
  description:
    "What Anant Arora is currently building, learning, and preparing for.",
  alternates: { canonical: `${siteConfig.url}/now` },
};

export default function NowPage() {
  return (
    <>
      <PageHero
        eyebrow="Now / July 2026"
        title="A live snapshot, not a polished history."
        description="The work, questions, and next chapter receiving most of my attention right now. I update this page manually when the signal changes."
        aside={
          <div className="page-signal-stamp">
            <CalendarClock />
            <span>Last updated</span>
            <strong>{nowSignal.lastUpdated}</strong>
          </div>
        }
      />
      <main className="section-space">
        <div className="site-container now-bento" data-reveal>
          {nowSignal.entries.map((entry, index) => (
            <article
              id={`now-${index + 1}`}
              key={entry.label}
              data-size={index === 0 ? "wide" : "standard"}
            >
              <div className="bento-index">0{index + 1}</div>
              <p className="eyebrow">{entry.label}</p>
              <h2>{entry.value}</h2>
              <p>{entry.detail}</p>
              {entry.href ? (
                <Link href={entry.href}>
                  Open the build <ArrowUpRight />
                </Link>
              ) : null}
            </article>
          ))}
          <aside>
            <p className="project-label">Update policy</p>
            <p>
              Monthly when possible; immediately when the focus changes. No
              automated activity feed and no artificial streak.
            </p>
          </aside>
        </div>
      </main>
    </>
  );
}
