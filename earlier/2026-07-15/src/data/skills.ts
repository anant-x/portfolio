import type { SkillGroupData } from "@/data/types";

export const skillGroups: SkillGroupData[] = [
  {
    title: "Languages & fundamentals",
    description: "The concepts and tools I use to reason about software.",
    skills: [
      { name: "Python", level: "Comfortable" },
      { name: "HTML", level: "Comfortable" },
      { name: "CSS", level: "Comfortable" },
      { name: "SQL", level: "Working knowledge" },
      { name: "JavaScript fundamentals", level: "Working knowledge" },
      { name: "TypeScript fundamentals", level: "Working knowledge" },
      { name: "Object-oriented programming", level: "Working knowledge" },
      { name: "Data structures fundamentals", level: "Working knowledge" },
      { name: "File handling", level: "Comfortable" },
      { name: "CSV & binary-file processing", level: "Working knowledge" },
      { name: "Computer-networking fundamentals", level: "Currently learning" },
    ],
  },
  {
    title: "Web & product development",
    description: "Building complete, responsive product experiences.",
    skills: [
      { name: "Next.js", level: "Working knowledge" },
      { name: "React", level: "Working knowledge" },
      { name: "Tailwind CSS", level: "Comfortable" },
      { name: "Responsive design", level: "Comfortable" },
      { name: "REST API integration", level: "Working knowledge" },
      { name: "Form validation", level: "Working knowledge" },
      { name: "Database fundamentals", level: "Working knowledge" },
      { name: "Authentication concepts", level: "Currently learning" },
      { name: "UI/UX implementation", level: "Working knowledge" },
      { name: "Deployment workflows", level: "Working knowledge" },
    ],
  },
  {
    title: "Data",
    description: "Structuring, querying, and connecting product data.",
    skills: [
      { name: "MySQL", level: "Working knowledge" },
      { name: "SQL queries", level: "Working knowledge" },
      { name: "Joins", level: "Working knowledge" },
      { name: "Data modelling fundamentals", level: "Currently learning" },
    ],
  },
  {
    title: "Tools & platforms",
    description: "The environment around designing, shipping, and learning.",
    skills: [
      { name: "Codex", level: "Comfortable" },
      { name: "GitHub", level: "Working knowledge" },
      { name: "Git", level: "Working knowledge" },
      { name: "Vercel", level: "Working knowledge" },
      { name: "VS Code", level: "Comfortable" },
      { name: "AI APIs", level: "Working knowledge" },
      { name: "Stripe integration concepts", level: "Currently learning" },
    ],
  },
];
