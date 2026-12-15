import { readingList } from "@/data/life";
import { nowSignal } from "@/data/now";
import { noteThreads } from "@/data/notes";
import { siteConfig } from "@/data/portfolio";

export const revalidate = 3600;

function escapeXml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

export async function GET() {
  const entries = [
    ...noteThreads.map((note, index) => ({
      title: note.title,
      description: note.description,
      url: `${siteConfig.url}/notes#thread-${index + 1}`,
    })),
    ...readingList.map((item, index) => ({
      title: item.title,
      description: item.note,
      url: `${siteConfig.url}/reading#reading-${index + 1}`,
    })),
    ...nowSignal.entries.map((entry, index) => ({
      title: `Now: ${entry.value}`,
      description: entry.detail,
      url: `${siteConfig.url}/now#now-${index + 1}`,
    })),
  ];
  const items = entries
    .map(
      (entry) => `
    <item>
      <title>${escapeXml(entry.title)}</title>
      <link>${escapeXml(entry.url)}</link>
      <guid>${escapeXml(entry.url)}</guid>
      <description>${escapeXml(entry.description)}</description>
      <pubDate>${new Date("2026-07-18T00:00:00+05:30").toUTCString()}</pubDate>
    </item>`,
    )
    .join("");

  const xml = `<?xml version="1.0" encoding="UTF-8" ?>
  <rss version="2.0">
    <channel>
      <title>Anant Arora — Workbench Notes</title>
      <link>${siteConfig.url}</link>
      <description>${escapeXml(siteConfig.description)}</description>
      <language>en</language>${items}
    </channel>
  </rss>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
