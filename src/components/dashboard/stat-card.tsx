import type { UsageStat } from "@/lib/dashboard-data";

interface StatCardProps {
  stat: UsageStat;
}

export function StatCard({ stat }: StatCardProps) {
  return (
    <div className="rounded-2xl border border-white/10 bg-surface p-5 transition hover:border-white/15 hover:bg-surface-hover">
      <p className="text-sm text-white/50">{stat.label}</p>
      <p className="mt-2 text-2xl font-bold tracking-tight text-white">{stat.value}</p>
      <p
        className={`mt-1 text-xs font-medium ${
          stat.trend === "up"
            ? "text-emerald-400"
            : stat.trend === "down"
              ? "text-red-400"
              : "text-white/40"
        }`}
      >
        {stat.change}
      </p>
    </div>
  );
}
