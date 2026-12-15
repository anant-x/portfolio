import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

import { PageHero } from "@/components/page-hero";
import { usesGroups } from "@/data/life";
import { siteConfig } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Uses",
  description:
    "The software, stack, and delivery tools Anant Arora uses to build products.",
  alternates: { canonical: `${siteConfig.url}/uses` },
};

export default function UsesPage() {
  return (
    <>
      <PageHero
        eyebrow="Uses / Working stack"
        title="The tools behind the work."
        description="A practical inventory of the stack I actually reach for. It changes when a better tool earns its place—not when a new logo becomes fashionable."
      />
      <main className="section-space">
        <div className="site-container uses-bento" data-reveal>
          {usesGroups.map((group, index) => (
            <section
              key={group.title}
              data-size={index === 0 ? "wide" : "standard"}
            >
              <span className="bento-index">0{index + 1}</span>
              <h2>{group.title}</h2>
              <p>{group.note}</p>
              <ul>
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
          ))}
        </div>
        <div className="site-container uses-note" data-reveal>
          <p className="eyebrow">One principle</p>
          <p>
            Choose the smallest dependable stack that makes the product easy to
            understand, test, and hand over.
          </p>
          <Link href="/projects">
            See it in the case studies <ArrowUpRight />
          </Link>
        </div>
      </main>
    </>
  );
}
