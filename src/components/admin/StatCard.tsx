import { LucideIcon } from "lucide-react";

interface StatCardProps {
  label: string;
  value: number | string;
  description?: string;
  icon: LucideIcon;
  accent?: boolean;
}

export function StatCard({
  label,
  value,
  description,
  icon: Icon,
  accent = false,
}: StatCardProps) {
  return (
    <div className="rounded-2xl border border-white/15 bg-white/5 p-5 transition hover:border-white/20">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-medium uppercase tracking-wider text-white/70">
            {label}
          </p>
          <p className="mt-2 text-3xl font-bold tracking-tight text-white">
            {value}
          </p>
          {description && (
            <p className="mt-1 text-xs text-white/70">{description}</p>
          )}
        </div>
        <div
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${
            accent
              ? "border-transparent bg-primary text-white"
              : "border-white/20 bg-panel text-white/80"
          }`}
        >
          <Icon className="h-5 w-5" />
        </div>
      </div>
    </div>
  );
}
