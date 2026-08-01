export type ProjectStatus = "completed" | "processing" | "draft" | "failed";

export interface Project {
  id: string;
  name: string;
  style: string;
  status: ProjectStatus;
  createdAt: string;
  thumbnail: string;
}

export interface UsageStat {
  label: string;
  value: string;
  change: string;
  trend: "up" | "down" | "neutral";
}

export const usageStats: UsageStat[] = [
  { label: "Projects Created", value: "12", change: "+3 this month", trend: "up" },
  { label: "Videos Generated", value: "8", change: "+2 this week", trend: "up" },
  { label: "Storage Used", value: "2.4 GB", change: "of 10 GB", trend: "neutral" },
  { label: "Current Plan", value: "Creator", change: "Renews Apr 15", trend: "neutral" },
];

export const recentProjects: Project[] = [
  {
    id: "1",
    name: "Summer Vlog Cartoon",
    style: "Anime",
    status: "completed",
    createdAt: "Mar 28, 2026",
    thumbnail: "from-primary/30 to-secondary/30",
  },
  {
    id: "2",
    name: "Product Demo Reel",
    style: "Comic",
    status: "processing",
    createdAt: "Mar 27, 2026",
    thumbnail: "from-secondary/30 to-accent/30",
  },
  {
    id: "3",
    name: "Birthday Message",
    style: "Chibi",
    status: "draft",
    createdAt: "Mar 25, 2026",
    thumbnail: "from-accent/30 to-primary/30",
  },
  {
    id: "4",
    name: "Tutorial Intro",
    style: "Cartoon",
    status: "completed",
    createdAt: "Mar 22, 2026",
    thumbnail: "from-primary/20 to-accent/30",
  },
];

export const statusStyles: Record<
  ProjectStatus,
  { label: string; className: string }
> = {
  completed: {
    label: "Completed",
    className: "bg-emerald-500/15 text-emerald-400 ring-emerald-500/30",
  },
  processing: {
    label: "Processing",
    className: "bg-amber-500/15 text-amber-400 ring-amber-500/30",
  },
  draft: {
    label: "Draft",
    className: "bg-white/10 text-white/60 ring-white/20",
  },
  failed: {
    label: "Failed",
    className: "bg-red-500/15 text-red-400 ring-red-500/30",
  },
};
