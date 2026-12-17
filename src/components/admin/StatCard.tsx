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
    <div className="rounded-2xl border border-slate-800/80 bg-[#121722] p-5 transition hover:border-slate-700">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
            {label}
          </p>
          <p className="mt-2 text-3xl font-extrabold tracking-tight text-white">
            {value}
          </p>
          {description && (
            <p className="mt-1 text-xs text-slate-400">{description}</p>
          )}
        </div>
        <div
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${
            accent
              ? "border-rose-500/30 bg-rose-500/15 text-rose-400"
              : "border-slate-700/80 bg-[#19202e] text-slate-300"
          }`}
        >
          <Icon className="h-5 w-5" />
        </div>
      </div>
    </div>
  );
}
