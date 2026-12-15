import type { Achievement } from "@/data/types";

export const achievements: Achievement[] = [
  {
    title: "Class X · 93.4%",
    detail: "A strong academic foundation across a broad school curriculum.",
    category: "Academic",
    icon: "GraduationCap",
  },
  {
    title: "Class XII · Best 4: 90.25%",
    detail: "Best 5 result: 89%, completed at Silver Line Prestige School.",
    category: "Academic",
    icon: "GraduationCap",
  },
  {
    title: "Duolingo English Test · 125",
    detail: "Demonstrated readiness to communicate and study in English.",
    category: "Academic",
    icon: "Languages",
  },
  {
    title: "Mathematics & Cyber Olympiads",
    // VERIFY BEFORE PUBLISHING: Confirm Olympiad names and reported school-level rank of 6th.
    detail:
      "Participated in the International Mathematics Olympiad and National Cyber Olympiad; reported school-level rank: 6th.",
    category: "Academic",
    icon: "Medal",
  },
  {
    title: "Multiple product prototypes",
    detail:
      "Built and deployed independent web-product experiments across AI, sport, travel, and media.",
    category: "Building",
    icon: "Rocket",
  },
  {
    title: "Inter-house medals",
    detail: "Earned medals through football and kabaddi competitions.",
    category: "Sport",
    icon: "Trophy",
  },
  {
    title: "Beat a 1700-rated chess engine",
    detail: "A personal strategy milestone built on patience and calculation.",
    category: "Strategy",
    icon: "Crown",
  },
  {
    title: "Expert Sudoku · about nine minutes",
    detail: "A personal best that reflects fast pattern recognition and focus.",
    category: "Strategy",
    icon: "Grid3X3",
  },
  {
    title: "150+ short-form uploads",
    // VERIFY BEFORE PUBLISHING: Confirm creator upload and view statistics.
    detail:
      "More than 15,000 reported total views across consistent short-form publishing.",
    category: "Creator",
    icon: "Clapperboard",
  },
];

export const achievementHighlights = [
  { value: "6", label: "product prototypes" },
  { value: "125", label: "DET score" },
  // VERIFY BEFORE PUBLISHING: Confirm creator statistics.
  { value: "150+", label: "short-form uploads" },
  // VERIFY BEFORE PUBLISHING: Confirm creator statistics.
  { value: "15K+", label: "reported content views" },
] as const;
