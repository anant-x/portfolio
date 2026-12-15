import { nowSignal } from "@/data/now";
import { noteThreads } from "@/data/notes";
import { siteConfig } from "@/data/portfolio";
import { projects } from "@/data/projects";
import { skillGroups } from "@/data/skills";
import { usesGroups } from "@/data/life";
import type { Project } from "@/data/types";

type Source = {
  label: string;
  href: string;
};

type PortfolioAgentResponse = {
  reply: string;
  sources: Source[];
  steps: string[];
};

type Intent =
  | "projects"
  | "agentic-ai"
  | "skills"
  | "now"
  | "notes"
  | "contact"
  | "general";

const MAX_MESSAGE_LENGTH = 800;

const projectKeywords: Record<string, string[]> = {
  "placement-prep-ai": [
    "placement",
    "interview",
    "candidate",
    "readiness",
    "prep",
  ],
  "ball-by-ball-cricket-predictor": [
    "cricket",
    "ball",
    "prediction",
    "predictor",
    "leaderboard",
  ],
  "ai-video-creation-platform": ["video", "creator", "creation", "content"],
  "cricket-tournament-platform": ["tournament", "fixture", "sports", "arena"],
  "ai-travel-itinerary-website": ["travel", "itinerary", "trip", "destination"],
  "youtube-shorts-automation": ["youtube", "shorts", "automation", "automate"],
};

function source(label: string, href: string): Source {
  return { label, href };
}

function includesAny(message: string, patterns: string[]) {
  return patterns.some((pattern) => message.includes(pattern));
}

function detectIntent(message: string): Intent {
  if (
    includesAny(message, [
      "agentic",
      "autonomous",
      "orchestrate",
      "orchestration",
      "tool use",
      "tool-use",
      "ai workflow",
      "reliable ai",
    ])
  ) {
    return "agentic-ai";
  }

  if (
    includesAny(message, [
      "contact",
      "email",
      "reach",
      "hire",
      "available",
      "collaborat",
      "message",
    ])
  ) {
    return "contact";
  }

  if (
    includesAny(message, [
      "skill",
      "stack",
      "technology",
      "technologies",
      "tool",
      "language",
      "framework",
      "experience",
      "use",
    ])
  ) {
    return "skills";
  }

  if (
    includesAny(message, [
      "now",
      "currently",
      "current focus",
      "learning",
      "building",
      "polyu",
      "next chapter",
    ])
  ) {
    return "now";
  }

  if (
    includesAny(message, [
      "notes",
      "writing",
      "reading",
      "idea",
      "thought",
      "thinking",
    ])
  ) {
    return "notes";
  }

  if (
    includesAny(message, [
      "project",
      "portfolio",
      "work",
      "case study",
      "demo",
      "cricket",
      "tournament",
      "video",
      "travel",
      "placement",
      "interview",
      "shorts",
      "automation",
    ])
  ) {
    return "projects";
  }

  return "general";
}

function selectedProjects(message: string, limit = 3): Project[] {
  const matched = projects
    .map((project) => {
      const keywords = projectKeywords[project.slug] ?? [];
      const haystack = [
        project.title,
        project.slug,
        project.category,
        project.summary,
        project.technologies.join(" "),
      ]
        .join(" ")
        .toLowerCase();

      const keywordScore = keywords.filter((keyword) =>
        message.includes(keyword),
      ).length;
      const titleScore = project.title
        .toLowerCase()
        .split(/[^a-z0-9]+/)
        .filter((word) => word.length > 2 && message.includes(word)).length;
      const technologyScore = project.technologies.filter((technology) =>
        message.includes(technology.toLowerCase()),
      ).length;
      const categoryScore = message.includes(project.category.toLowerCase())
        ? 1
        : 0;

      return {
        project,
        score:
          keywordScore * 4 +
          titleScore * 3 +
          technologyScore * 2 +
          categoryScore +
          (haystack.includes(message) ? 1 : 0),
      };
    })
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(({ project }) => project);

  return matched.length > 0
    ? matched
    : projects.filter((project) => project.featured).slice(0, limit);
}

function projectResponse(message: string): PortfolioAgentResponse {
  const matchingProjects = selectedProjects(message);
  const details = matchingProjects
    .map(
      (project) => `${project.title} (${project.status}): ${project.summary}`,
    )
    .join(" ");

  return {
    reply: `Here are the most relevant published case studies. ${details}`,
    sources: matchingProjects.map((project) =>
      source(project.title, `/projects/${project.slug}`),
    ),
    steps: [
      "Matched the question against published project names, categories, technologies, and summaries.",
      "Returned case-study details that are already documented in the portfolio.",
    ],
  };
}

function agenticAiResponse(): PortfolioAgentResponse {
  const placementPrep = projects.find(
    (project) => project.slug === "placement-prep-ai",
  );
  const learningEntry = nowSignal.entries.find(
    (entry) => entry.label === "Learning",
  );
  const relatedNote = noteThreads.find(
    (note) => note.label === "AI product systems",
  );

  const workflow = placementPrep
    ? `${placementPrep.title} is the closest published example: it documents interview setup, question generation, rubric scoring, evidence-backed feedback, and a next practice session.`
    : "The published portfolio does not currently list a dedicated agentic-AI case study.";
  const learning = learningEntry
    ? `The current learning focus is ${learningEntry.value.toLowerCase()}: ${learningEntry.detail}`
    : "";

  return {
    reply:
      `The portfolio does not currently claim a deployed agentic-AI product. ${workflow} ${learning}`.trim(),
    sources: [
      ...(placementPrep
        ? [source(placementPrep.title, `/projects/${placementPrep.slug}`)]
        : []),
      source("Now", "/now"),
      ...(relatedNote ? [source(relatedNote.title, "/notes")] : []),
    ],
    steps: [
      "Recognised agentic-AI and reliable-workflow terms.",
      "Checked the published AI case study, current-focus entry, and related working note.",
      "Kept the response separate from any capability that is not documented as deployed.",
    ],
  };
}

function skillsResponse(): PortfolioAgentResponse {
  const groups = skillGroups.map((group) => group.title).join(", ");
  const stack = usesGroups[0]?.items.join(", ") ?? "";

  return {
    reply: `The published skill profile is organised around ${groups}. The interface stack listed on the Uses page is ${stack}. Skill levels are shown in the resume view, while the Uses page records the practical delivery stack.`,
    sources: [
      source("Uses", "/uses"),
      source("Skills and experience", "/resume"),
    ],
    steps: [
      "Read the published skill groups and working-stack inventory.",
      "Returned the labels and tools documented on the portfolio rather than estimating proficiency.",
    ],
  };
}

function nowResponse(): PortfolioAgentResponse {
  const entries = nowSignal.entries
    .map((entry) => `${entry.label}: ${entry.value}. ${entry.detail}`)
    .join(" ");

  return {
    reply: `Last updated ${nowSignal.lastUpdated}. ${entries}`,
    sources: [source("Now", "/now")],
    steps: [
      "Read the manually maintained Now entries.",
      "Returned the published update date and current focus without extrapolating from it.",
    ],
  };
}

function notesResponse(): PortfolioAgentResponse {
  const notes = noteThreads
    .map((note) => `${note.title}: ${note.description}`)
    .join(" ");

  return {
    reply: `The published working-note threads are: ${notes}`,
    sources: [source("Notes", "/notes")],
    steps: [
      "Read the published note threads.",
      "Returned their titles and descriptions without adding conclusions that are not published.",
    ],
  };
}

function contactResponse(): PortfolioAgentResponse {
  return {
    reply: `The best contact route is ${siteConfig.email}. Published availability: ${siteConfig.availability}.`,
    sources: [source("Contact", "/contact")],
    steps: [
      "Read the public contact details and availability statement.",
      "Returned the portfolio's listed contact route without making any scheduling or response-time promise.",
    ],
  };
}

function generalResponse(): PortfolioAgentResponse {
  return {
    reply:
      "I can help with documented portfolio details: projects and case studies, AI workflow work, skills and tools, current focus, notes, or contact information. Try asking about a specific project, what is being built now, or the tools behind the work.",
    sources: [
      source("Projects", "/projects"),
      source("Now", "/now"),
      source("Uses", "/uses"),
      source("Contact", "/contact"),
    ],
    steps: [
      "Matched the question to the portfolio's supported topics.",
      "Suggested only pages that contain published source material.",
    ],
  };
}

function createResponse(message: string): PortfolioAgentResponse {
  switch (detectIntent(message)) {
    case "projects":
      return projectResponse(message);
    case "agentic-ai":
      return agenticAiResponse();
    case "skills":
      return skillsResponse();
    case "now":
      return nowResponse();
    case "notes":
      return notesResponse();
    case "contact":
      return contactResponse();
    default:
      return generalResponse();
  }
}

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return Response.json(
      { error: "Request body must be valid JSON." },
      { status: 400 },
    );
  }

  const message =
    typeof body === "object" && body !== null && "message" in body
      ? body.message
      : undefined;

  if (typeof message !== "string" || message.trim().length === 0) {
    return Response.json(
      { error: "A non-empty message string is required." },
      { status: 400 },
    );
  }

  if (message.length > MAX_MESSAGE_LENGTH) {
    return Response.json(
      { error: `Message must be ${MAX_MESSAGE_LENGTH} characters or fewer.` },
      { status: 400 },
    );
  }

  return Response.json(createResponse(message.trim().toLowerCase()));
}
