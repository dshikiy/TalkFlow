import {
  BookOpen,
  CheckCircle2,
  Headphones,
  Mic,
  PenTool,
  type LucideIcon,
} from "lucide-react";

export type SkillKey = "speaking" | "reading" | "listening" | "writing";

export const skillHighlights: Array<{
  key: SkillKey;
  title: string;
  description: string;
  icon: LucideIcon;
  color: string;
  bg: string;
  href: string;
  progress: number;
}> = [
  {
    key: "speaking",
    title: "Speaking",
    description: "Practice English with teachers and speaking clubs.",
    icon: Mic,
    color: "text-primary",
    bg: "bg-primary/10",
    href: "/speaking",
    progress: 68,
  },
  {
    key: "reading",
    title: "Reading",
    description: "Read level-based books and stories.",
    icon: BookOpen,
    color: "text-sky-500",
    bg: "bg-sky-100",
    href: "/reading",
    progress: 74,
  },
  {
    key: "listening",
    title: "Listening",
    description: "Learn through podcasts, videos and conversations.",
    icon: Headphones,
    color: "text-violet-500",
    bg: "bg-violet-100",
    href: "/listening",
    progress: 61,
  },
  {
    key: "writing",
    title: "Writing",
    description: "Improve grammar and writing through exercises.",
    icon: PenTool,
    color: "text-emerald-500",
    bg: "bg-emerald-100",
    href: "/writing",
    progress: 52,
  },
];

export const dashboardActivity = [
  { title: "Joined beginner speaking club", detail: "12 minutes of guided practice", icon: Mic },
  { title: "Read A2 story: A New City", detail: "18 new words reviewed", icon: BookOpen },
  { title: "Completed daily writing task", detail: "Checked grammar and structure", icon: CheckCircle2 },
];
