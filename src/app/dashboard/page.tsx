import Link from "next/link";
import { ProjectCard } from "@/components/dashboard/project-card";
import { StatCard } from "@/components/dashboard/stat-card";
import { UploadCard } from "@/components/dashboard/upload-card";
import { recentProjects, usageStats } from "@/lib/dashboard-data";

export default function DashboardPage() {
  return (
    <div className="mx-auto max-w-7xl space-y-8">
      {/* Welcome */}
      <section className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-medium text-accent">Good afternoon</p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Welcome back, Jane!
          </h1>
          <p className="mt-2 max-w-xl text-sm text-white/60">
            Continue working on your cartoon projects or create a new one in seconds.
          </p>
        </div>
        <Link
          href="/dashboard/create"
          className="inline-flex shrink-0 items-center justify-center rounded-xl bg-gradient-to-r from-primary to-secondary px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-primary/20 transition hover:opacity-90"
        >
          + New Project
        </Link>
      </section>

      {/* Upload + quick stats highlight */}
      <section className="grid gap-6 lg:grid-cols-5">
        <div className="lg:col-span-3">
          <UploadCard />
        </div>
        <div className="grid grid-cols-2 gap-4 lg:col-span-2">
          {usageStats.slice(0, 2).map((stat) => (
            <StatCard key={stat.label} stat={stat} />
          ))}
        </div>
      </section>

      {/* Usage statistics */}
      <section>
        <h2 className="mb-4 text-lg font-semibold text-white">Usage Overview</h2>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {usageStats.map((stat) => (
            <StatCard key={stat.label} stat={stat} />
          ))}
        </div>
      </section>

      {/* Recent projects */}
      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-white">Recent Projects</h2>
          <Link
            href="/dashboard/projects"
            className="text-sm font-medium text-primary transition hover:text-primary/80"
          >
            View all
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {recentProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </section>
    </div>
  );
}
