import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

import { PageHero } from "@/components/page-hero";
import { noteThreads } from "@/data/notes";
import { siteConfig } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Notes",
  description:
    "Working notes from Anant Arora on product systems, reliable AI workflows, and learning through building.",
  alternates: { canonical: `${siteConfig.url}/notes` },
};

export default function NotesPage() {
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@graph": noteThreads.map((note, index) => ({
      "@type": "Article",
      headline: note.title,
      description: note.description,
      author: { "@type": "Person", name: "Anant Arora" },
      mainEntityOfPage: `${siteConfig.url}/notes#thread-${index + 1}`,
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(articleJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <PageHero
        eyebrow="Notes / Working threads"
        title="Ideas still being worked out."
        description="Short, manually maintained notes from the projects I am building and the questions I want to understand more deeply. No artificial publishing cadence."
      />
      <main className="section-space">
        <div className="site-container notes-list">
          {noteThreads.map((note, index) => (
            <article key={note.title} id={`thread-${index + 1}`}>
              <span>0{index + 1}</span>
              <div>
                <p className="project-label">{note.label}</p>
                <h2>{note.title}</h2>
                <p>{note.description}</p>
              </div>
              <Link href={note.href}>
                Follow the thread <ArrowUpRight />
              </Link>
            </article>
          ))}
        </div>
      </main>
    </>
  );
}
