export interface NowEntry {
  label: "Building" | "Learning" | "Next";
  value: string;
  detail: string;
  href?: string;
}

export const nowSignal = {
  lastUpdated: "16 July 2026",
  entries: [
    {
      label: "Building",
      value: "Placement Prep AI",
      detail:
        "Refining the mock-interview loop and the evidence behind each readiness score.",
      href: "/projects/placement-prep-ai",
    },
    {
      label: "Learning",
      value: "System design and reliable AI workflows",
      detail:
        "Studying how product state, evaluation, and failure handling fit together.",
    },
    {
      label: "Next",
      value: "Computer and Mathematical Science at PolyU",
      detail:
        "Starting at The Hong Kong Polytechnic University in August 2026.",
    },
  ] satisfies NowEntry[],
} as const;
