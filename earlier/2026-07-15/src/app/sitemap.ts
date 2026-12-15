import type { MetadataRoute } from "next";

import { siteConfig } from "@/data/portfolio";
import { projects } from "@/data/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/projects",
    "/about",
    "/notes",
    "/now",
    "/uses",
    "/reading",
    "/contact",
    "/resume",
  ].map((route) => ({
    url: `${siteConfig.url}${route}`,
    lastModified: new Date("2026-07-18"),
    changeFrequency: route === "" ? ("monthly" as const) : ("yearly" as const),
    priority: route === "" ? 1 : route === "/projects" ? 0.9 : 0.7,
  }));
  const projectRoutes = projects.map((project) => ({
    url: `${siteConfig.url}/projects/${project.slug}`,
    lastModified: new Date("2026-07-18"),
    changeFrequency: "yearly" as const,
    priority: project.featured ? 0.8 : 0.65,
  }));
  return [...routes, ...projectRoutes];
}
