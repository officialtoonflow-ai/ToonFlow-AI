import Link from "next/link";
import type { Project } from "@/lib/dashboard-data";
import { statusStyles } from "@/lib/dashboard-data";
import { PlayIcon } from "./icons";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const status = statusStyles[project.status];

  return (
    <article className="group overflow-hidden rounded-2xl border border-white/10 bg-surface transition hover:border-white/15 hover:bg-surface-hover">
      <div className={`relative aspect-video bg-gradient-to-br ${project.thumbnail}`}>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-black/40 text-white opacity-0 backdrop-blur-sm transition group-hover:opacity-100">
            <PlayIcon className="h-5 w-5 pl-0.5" />
          </div>
        </div>
        <span
          className={`absolute right-3 top-3 rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset ${status.className}`}
        >
          {status.label}
        </span>
      </div>

      <div className="p-4">
        <h3 className="truncate font-semibold text-white">{project.name}</h3>
        <div className="mt-1 flex items-center gap-2 text-xs text-white/50">
          <span>{project.style}</span>
          <span aria-hidden="true">·</span>
          <span>{project.createdAt}</span>
        </div>

        <div className="mt-4 flex gap-2">
          <Link
            href={`/dashboard/projects/${project.id}`}
            className="flex-1 rounded-lg bg-white/10 py-2 text-center text-xs font-semibold text-white transition hover:bg-white/15"
          >
            Open
          </Link>
          <button
            type="button"
            className="rounded-lg px-3 py-2 text-xs font-medium text-white/50 transition hover:bg-red-500/10 hover:text-red-400"
          >
            Delete
          </button>
        </div>
      </div>
    </article>
  );
}
