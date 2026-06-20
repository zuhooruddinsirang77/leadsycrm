import { clsx } from "clsx";
import type { Stage, LeadStatus } from "@/lib/types";

const stageStyles: Record<Stage, string> = {
  New: "bg-slate-100 text-slate-700",
  Contacted: "bg-sky-100 text-sky-700",
  Qualified: "bg-emerald-100 text-emerald-700",
  Proposal: "bg-amber-100 text-amber-700",
  Negotiation: "bg-orange-100 text-orange-700",
  "Closed Won": "bg-green-100 text-green-700",
  "Closed Lost": "bg-red-100 text-red-700",
};

export function StageBadge({ stage }: { stage: Stage }) {
  return (
    <span
      className={clsx(
        "inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium whitespace-nowrap",
        stageStyles[stage]
      )}
    >
      {stage}
    </span>
  );
}

const statusStyles: Record<LeadStatus, string> = {
  Active: "bg-emerald-100 text-emerald-700",
  Inactive: "bg-slate-100 text-slate-500",
  Archived: "bg-slate-200 text-slate-500",
};

export function StatusBadge({ status }: { status: LeadStatus }) {
  return (
    <span
      className={clsx(
        "inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium",
        statusStyles[status]
      )}
    >
      {status}
    </span>
  );
}
