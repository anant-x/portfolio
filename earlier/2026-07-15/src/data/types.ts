export type ProjectCategory =
  | "AI"
  | "Web applications"
  | "Sports technology"
  | "Automation"
  | "Experiments";

export type SkillLevel =
  "Comfortable" | "Working knowledge" | "Currently learning";

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProjectVisual {
  src: string;
  alt: string;
  label: string;
}

export interface ProjectFeature {
  title: string;
  detail: string;
}

export interface ArchitectureItem {
  label: string;
  detail: string;
}

export interface Project {
  title: string;
  slug: string;
  summary: string;
  longDescription: string;
  problem: string;
  solution: string;
  features: string[];
  technologies: string[];
  status: string;
  year: string;
  image: string;
  imageAlt: string;
  visuals?: ProjectVisual[];
  liveUrl: string | null;
  githubUrl: string | null;
  featured: boolean;
  category: ProjectCategory;
  role: string;
  scope: string;
  featureDetails: ProjectFeature[];
  architecture: ArchitectureItem[];
  decisions: string[];
  outcome: string;
  lessons: string[];
  metrics: ProjectMetric[];
  process: string[];
  challenges: string[];
}

export interface Skill {
  name: string;
  level: SkillLevel;
}

export interface SkillGroupData {
  title: string;
  description: string;
  skills: Skill[];
}

export interface Achievement {
  title: string;
  detail: string;
  category: "Academic" | "Building" | "Sport" | "Strategy" | "Creator";
  icon: string;
}

export interface EducationItem {
  institution: string;
  programme: string;
  period: string;
  description: string;
}

export interface SocialLink {
  label: string;
  url: string | null;
  handle: string;
  icon: "github" | "linkedin" | "mail";
}

export interface Interest {
  name: string;
  description: string;
  icon: string;
}

export interface TimelineItem {
  label: string;
  title: string;
  description: string;
}
