import type { EducationItem, Interest, TimelineItem } from "@/data/types";

export const siteConfig = {
  name: "Anant Arora",
  url: "https://anant-arora-portfolio.vercel.app",
  location: "India",
  email: "contact@example.invalid",
  emailIsPlaceholder: false,
  availability: "Open to internships, freelance projects, and collaborations",
  description:
    "Anant Arora is a full-stack and AI developer building intelligent products, interactive web applications, sports platforms, and automation systems.",
} as const;

export const profile = {
  name: "Anant Arora",
  eyebrow: "Student Developer · Product Builder · Problem Solver",
  primaryTitle:
    "Student Developer Building AI-Powered Products and Interactive Web Experiences",
  secondaryTitle:
    "Incoming Computer and Mathematical Science Student · Developer · Problem Solver",
  heroHeadline:
    "Building digital products where code, intelligence, and real-world ideas meet.",
  shortIntroduction:
    "I am a student developer interested in computer science, mathematics, artificial intelligence, and entrepreneurship. I enjoy turning ideas into functional digital products, experimenting with new technologies, and improving projects through continuous iteration.",
  extendedAbout: [
    "I am driven by curiosity and enjoy understanding how technology can solve practical problems. My interests sit at the intersection of computer science, mathematics, artificial intelligence, product development, and entrepreneurship.",
    "I have worked on projects involving AI-powered interview preparation, ball-by-ball cricket prediction, tournament management, travel planning, short-form video automation, and AI-assisted video creation. Building these products has helped me explore interface design, application logic, databases, APIs, deployment, and user experience.",
    "Outside development, I enjoy cricket, football, tennis, table tennis, chess, Sudoku, cycling, and other competitive activities. These interests have strengthened my patience, strategic thinking, teamwork, discipline, and ability to perform under pressure.",
  ],
  careerStatement:
    "I aim to combine computer science, mathematics, artificial intelligence, and entrepreneurship to create useful technology products that solve real problems.",
  currentGoal:
    "Build deeper foundations in computer and mathematical sciences while continuing to ship thoughtful products, learn from real users, and collaborate with people who care about useful technology.",
} as const;

export const strengths = [
  "Analytical thinking",
  "Problem-solving",
  "Curiosity",
  "Perseverance",
  "Leadership",
  "Teamwork",
  "Self-directed learning",
  "Product thinking",
  "Rapid prototyping",
  "Communication",
  "Continuous improvement",
] as const;

export const education: EducationItem[] = [
  {
    institution: "The Hong Kong Polytechnic University",
    // VERIFY BEFORE PUBLISHING: Programme wording and start date are sourced from the supplied résumé; reconfirm with the university offer before launch.
    programme: "Computer and Mathematical Science",
    period: "Incoming student · August 2026",
    // VERIFY BEFORE PUBLISHING: Reconfirm current education wording immediately before publishing.
    description:
      "Preparing to begin undergraduate study with a focus on rigorous computing, mathematics, and product-building foundations.",
  },
  {
    // VERIFY BEFORE PUBLISHING: School name and results are sourced from the supplied résumé; reconfirm against official records before launch.
    institution: "Silver Line Prestige School, India",
    programme: "Class XII · Best 4: 90.25% · Best 5: 89%",
    period: "2026",
    description:
      "Completed Class XII while building independent product prototypes and participating in Olympiads, clubs, group projects, and competitive sports. Class X: 93.4%.",
  },
];

export const timeline: TimelineItem[] = [
  {
    label: "Foundation",
    title: "Curiosity became a building habit",
    description:
      "Explored programming, mathematics, and the web by moving from small experiments to working applications.",
  },
  {
    label: "Iteration",
    title: "Prototypes became product questions",
    description:
      "Started thinking beyond implementation: who a product helps, what the core workflow is, and how feedback should shape the next version.",
  },
  {
    label: "Now",
    title: "Connecting AI, interfaces, and real problems",
    description:
      "Developing experiments across interview preparation, sports technology, travel planning, and creative automation.",
  },
  {
    label: "Next",
    title: "Study deeply. Build deliberately.",
    description:
      "Preparing for undergraduate study while seeking opportunities to learn with strong teams and ship useful technology.",
  },
];

export const interests: Interest[] = [
  {
    name: "Artificial intelligence",
    description: "Useful, human-centred applications",
    icon: "Sparkles",
  },
  {
    name: "Mathematics",
    description: "Structure, logic, and modelling",
    icon: "Sigma",
  },
  {
    name: "Web development",
    description: "Fast, accessible interfaces",
    icon: "PanelsTopLeft",
  },
  {
    name: "Entrepreneurship",
    description: "Ideas with a path to value",
    icon: "Lightbulb",
  },
  {
    name: "Product design",
    description: "Clear flows and considered details",
    icon: "Component",
  },
  {
    name: "Cricket",
    description: "Prediction, tactics, and teamwork",
    icon: "CircleDot",
  },
  {
    name: "Football",
    description: "Movement, coordination, and resilience",
    icon: "Goal",
  },
  {
    name: "Tennis",
    description: "Focus and point-by-point recovery",
    icon: "Circle",
  },
  {
    name: "Table tennis",
    description: "Reflexes and rapid adaptation",
    icon: "Orbit",
  },
  {
    name: "Kabaddi",
    description: "Courage, awareness, and team play",
    icon: "Shield",
  },
  { name: "Chess", description: "Planning under constraints", icon: "Crown" },
  {
    name: "Sudoku",
    description: "Pattern recognition at speed",
    icon: "Grid3X3",
  },
  {
    name: "Cycling",
    description: "Endurance and steady progress",
    icon: "Bike",
  },
];

export const extracurriculars = [
  "Model United Nations",
  "Mechatronics club",
  "School academic activities",
  "Group projects",
  "Sports competitions",
  "Independent product development",
] as const;

export const buildLoop = [
  { step: "01", label: "Notice", detail: "Find a real friction point" },
  { step: "02", label: "Prototype", detail: "Make the idea tangible" },
  { step: "03", label: "Evaluate", detail: "Test the core workflow" },
  { step: "04", label: "Iterate", detail: "Improve what matters" },
] as const;
