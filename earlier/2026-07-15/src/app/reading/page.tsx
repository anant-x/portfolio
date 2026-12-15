import type { Metadata } from "next";

import { PageHero } from "@/components/page-hero";
import { readingList } from "@/data/life";
import { siteConfig } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Reading",
  description:
    "An honest public reading queue across systems, product design, mathematics, and AI.",
  alternates: { canonical: `${siteConfig.url}/reading` },
};

export default function ReadingPage() {
  const readingJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Anant Arora's public reading queue",
    itemListElement: readingList.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: { "@type": "CreativeWork", name: item.title, creator: item.author },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(readingJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <PageHero
        eyebrow="Reading / Open queue"
        title="Ideas I want to understand more deeply."
        description="This is deliberately an honest queue, not a shelf staged to imply every title is finished. It records what I am reading around and why it matters to the work."
      />
      <main className="section-space">
        <ol className="site-container reading-grid">
          {readingList.map((item, index) => (
            <li id={`reading-${index + 1}`} key={item.title} data-reveal>
              <span>0{index + 1}</span>
              <p className="project-label">{item.format}</p>
              <h2>{item.title}</h2>
              <p className="reading-author">{item.author}</p>
              <p>{item.note}</p>
            </li>
          ))}
        </ol>
      </main>
    </>
  );
}
