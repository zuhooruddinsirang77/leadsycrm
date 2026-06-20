"use client";

import { useState } from "react";
import { LayoutGrid, List as ListIcon, Mail, Phone } from "lucide-react";
import { useLeads } from "@/lib/leads-store";
import { stages } from "@/lib/mock-data";
import { StageBadge, StatusBadge } from "@/components/badges";
import { useAddLead } from "@/components/add-lead-context";
import type { Stage } from "@/lib/types";

export default function LeadsPage() {
  const { leads, updateLeadStage } = useLeads();
  const { open } = useAddLead();
  const [view, setView] = useState<"table" | "pipeline">("table");
  const [dragId, setDragId] = useState<string | null>(null);

  const openStages = stages.filter((s) => s !== "Closed Lost");

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Leads</h1>
          <p className="mt-1 text-sm text-slate-500">{leads.length} total leads</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex rounded-lg border border-slate-200 bg-white p-1">
            <button
              onClick={() => setView("table")}
              className={`flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm font-medium ${
                view === "table" ? "bg-violet-600 text-white" : "text-slate-500"
              }`}
            >
              <ListIcon size={14} /> Table
            </button>
            <button
              onClick={() => setView("pipeline")}
              className={`flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm font-medium ${
                view === "pipeline" ? "bg-violet-600 text-white" : "text-slate-500"
              }`}
            >
              <LayoutGrid size={14} /> Pipeline
            </button>
          </div>
          <button
            onClick={open}
            className="rounded-lg bg-violet-600 px-4 py-2 text-sm font-medium text-white hover:bg-violet-700"
          >
            + Add Lead
          </button>
        </div>
      </div>

      {view === "table" ? (
        <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-100 bg-slate-50 text-xs uppercase tracking-wide text-slate-400">
              <tr>
                <th className="px-5 py-3 font-medium">Lead</th>
                <th className="px-5 py-3 font-medium">Company</th>
                <th className="px-5 py-3 font-medium">Stage</th>
                <th className="px-5 py-3 font-medium">Status</th>
                <th className="px-5 py-3 font-medium">Score</th>
                <th className="px-5 py-3 font-medium">Value</th>
                <th className="px-5 py-3 font-medium">Source</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {leads.map((lead) => (
                <tr key={lead.id} className="hover:bg-slate-50">
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-3">
                      <div
                        className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-semibold ${lead.avatarColor}`}
                      >
                        {lead.firstName[0]}
                        {lead.lastName[0]}
                      </div>
                      <div>
                        <p className="font-medium text-slate-900">
                          {lead.firstName} {lead.lastName}
                        </p>
                        <p className="flex items-center gap-1 text-xs text-slate-400">
                          <Mail size={11} /> {lead.email}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-3 text-slate-600">{lead.company || "—"}</td>
                  <td className="px-5 py-3">
                    <StageBadge stage={lead.stage} />
                  </td>
                  <td className="px-5 py-3">
                    <StatusBadge status={lead.status} />
                  </td>
                  <td className="px-5 py-3 text-slate-600">{lead.leadScore}</td>
                  <td className="px-5 py-3 font-medium text-slate-900">
                    ${lead.estimatedValue.toLocaleString()}
                  </td>
                  <td className="px-5 py-3 text-slate-500">{lead.source}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="flex gap-4 overflow-x-auto pb-4">
          {openStages.map((stage) => {
            const stageLeads = leads.filter((l) => l.stage === stage);
            return (
              <div
                key={stage}
                onDragOver={(e) => e.preventDefault()}
                onDrop={() => {
                  if (dragId) updateLeadStage(dragId, stage as Stage);
                  setDragId(null);
                }}
                className="flex w-72 shrink-0 flex-col rounded-xl bg-slate-100/70 p-3"
              >
                <div className="mb-3 flex items-center justify-between px-1">
                  <span className="text-sm font-semibold text-slate-700">{stage}</span>
                  <span className="rounded-full bg-white px-2 py-0.5 text-xs font-medium text-slate-500">
                    {stageLeads.length}
                  </span>
                </div>
                <div className="flex-1 space-y-2">
                  {stageLeads.map((lead) => (
                    <div
                      key={lead.id}
                      draggable
                      onDragStart={() => setDragId(lead.id)}
                      className="cursor-grab rounded-lg border border-slate-200 bg-white p-3 shadow-sm active:cursor-grabbing"
                    >
                      <p className="text-sm font-medium text-slate-900">
                        {lead.firstName} {lead.lastName}
                      </p>
                      <p className="text-xs text-slate-400">{lead.company}</p>
                      <div className="mt-2 flex items-center justify-between">
                        <span className="text-xs font-semibold text-violet-600">
                          ${lead.estimatedValue.toLocaleString()}
                        </span>
                        <span className="text-xs text-slate-400">Score {lead.leadScore}</span>
                      </div>
                    </div>
                  ))}
                  {stageLeads.length === 0 && (
                    <p className="px-1 py-6 text-center text-xs text-slate-400">No leads</p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
