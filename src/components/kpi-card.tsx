import { LucideIcon, ArrowUpRight, ArrowDownRight } from "lucide-react";
import { clsx } from "clsx";

export function KpiCard({
  icon: Icon,
  iconClass,
  label,
  value,
  sublabel,
  trend,
}: {
  icon: LucideIcon;
  iconClass: string;
  label: string;
  value: string;
  sublabel: string;
  trend?: "up" | "down";
}) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5">
      <div className="flex items-start justify-between">
        <div className={clsx("flex h-10 w-10 items-center justify-center rounded-lg", iconClass)}>
          <Icon size={18} />
        </div>
        {trend && (
          <span className={trend === "up" ? "text-emerald-500" : "text-rose-500"}>
            {trend === "up" ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />}
          </span>
        )}
      </div>
      <p className="mt-4 text-sm text-slate-500">{label}</p>
      <p className="mt-1 text-2xl font-bold text-slate-900">{value}</p>
      <p className="mt-1 text-xs text-slate-400">{sublabel}</p>
    </div>
  );
}
