import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Anant Arora · The Living Workbench",
    short_name: "Anant Arora",
    description:
      "The evolving portfolio of Anant Arora, a full-stack and AI developer building useful intelligent products.",
    start_url: "/",
    display: "standalone",
    background_color: "#080a13",
    theme_color: "#080a13",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
