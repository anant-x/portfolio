export const usesGroups = [
  {
    title: "Interface layer",
    note: "The default route from an idea to a responsive product surface.",
    items: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Motion",
      "shadcn/ui",
    ],
  },
  {
    title: "Product systems",
    note: "Tools for stateful applications, AI workflows, data, and automation.",
    items: ["AI APIs", "Python", "SQL", "Supabase", "REST APIs", "Resend"],
  },
  {
    title: "Quality and delivery",
    note: "The checks and delivery path behind every public build.",
    items: ["Vercel", "GitHub", "Playwright", "Vitest", "ESLint", "Lighthouse"],
  },
  {
    title: "Working environment",
    note: "A laptop-first setup built around fast feedback and reproducible tooling. Specific hardware is intentionally not part of the public profile yet.",
    items: ["VS Code", "Codex", "Chrome DevTools", "Git", "Terminal"],
  },
] as const;

export const readingList = [
  {
    format: "Book / in the queue",
    title: "Designing Data-Intensive Applications",
    author: "Martin Kleppmann",
    note: "For a deeper vocabulary around reliable state, storage, and distributed product systems.",
  },
  {
    format: "Book / revisit",
    title: "The Design of Everyday Things",
    author: "Don Norman",
    note: "A useful lens for asking whether an interface makes the right action obvious before adding more explanation.",
  },
  {
    format: "Essay thread / ongoing",
    title: "Small products, tight feedback loops",
    author: "Collected product and engineering essays",
    note: "Reading around how small teams test assumptions, narrow scope, and learn from real use instead of feature volume.",
  },
  {
    format: "Study thread / ongoing",
    title: "Mathematical foundations for machine learning",
    author: "Course notes and reference material",
    note: "Following the linear algebra, probability, and optimisation ideas behind the models rather than treating an API as the whole system.",
  },
] as const;
