"use client";

import { Target, DollarSign, Users, TrendingUp } from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";
import { useState } from "react";
import { useLeads } from "@/lib/leads-store";
import { kpis, pipelineByStage } from "@/lib/mock-data";
import { KpiCard } from "@/components/kpi-card";

const tabs = ["Pipeline", "Sources", "Conversion", "Lead Scores"] as const;
const sourceColors = ["#7c3aed", "#0ea5e9", "#10b981", "#f59e0b", "#f43f5e", "#6366f1"];

export default function AnalyticsPage() {
  const { leads } = useLeads();
  const stats = kpis(leads);
  const pipeline = pipelineByStage(leads);
  const [tab, setTab] = useState<(typeof tabs)[number]>("Pipeline");

  const bySource = Array.from(
    leads.reduce((map, l) => {
      map.set(l.source, (map.get(l.source) ?? 0) + 1);
      return map;
    }, new Map<string, number>())
  ).map(([name, value]) => ({ name, value }));

  const scoreBuckets = [
    { range: "0-25", count: leads.filter((l) => l.leadScore <= 25).length },
    { range: "26-50", count: leads.filter((l) => l.leadScore > 25 && l.leadScore <= 50).length },
    { range: "51-75", count: leads.filter((l) => l.leadScore > 50 && l.leadScore <= 75).length },
    { range: "76-100", count: leads.filter((l) => l.leadScore > 75).length },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Analytics</h1>
        <p className="mt-1 text-sm text-slate-500">Insights into your sales performance</p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KpiCard
          icon={Target}
          iconClass="bg-violet-100 text-violet-600"
          label="Conversion Rate"
          value={`${stats.conversionRate.toFixed(1)}%`}
          sublabel="Closed Won ÷ Qualified+"
        />
        <KpiCard
          icon={DollarSign}
          iconClass="bg-emerald-100 text-emerald-600"
          label="Total Pipeline Value"
          value={`$${stats.pipelineValue.toLocaleString()}`}
          sublabel="Open deals"
        />
        <KpiCard
          icon={Users}
          iconClass="bg-sky-100 text-sky-600"
          label="Active Leads"
          value={String(stats.activeLeads)}
          sublabel="Status = Active"
        />
        <KpiCard
          icon={TrendingUp}
          iconClass="bg-fuchsia-100 text-fuchsia-600"
          label="Avg. Lead Score"
          value={String(stats.avgLeadScore)}
          sublabel="Out of 100"
        />
      </div>

      <div className="flex gap-2 rounded-lg border border-slate-200 bg-white p-1">
        {tabs.map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`flex-1 rounded-md px-3 py-2 text-sm font-medium ${
              tab === t ? "bg-violet-600 text-white" : "text-slate-500 hover:bg-slate-50"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-5">
        {tab === "Pipeline" && (
          <>
            <h2 className="mb-4 font-semibold text-slate-900">Pipeline by Stage</h2>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={pipeline}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis dataKey="stage" tick={{ fontSize: 11, fill: "#64748b" }} />
                  <YAxis allowDecimals={false} tick={{ fontSize: 12, fill: "#64748b" }} />
                  <Tooltip />
                  <Bar dataKey="count" fill="#7c3aed" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </>
        )}

        {tab === "Sources" && (
          <>
            <h2 className="mb-4 font-semibold text-slate-900">Leads by Source</h2>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={bySource} dataKey="value" nameKey="name" outerRadius={110} label>
                    {bySource.map((_, i) => (
                      <Cell key={i} fill={sourceColors[i % sourceColors.length]} />
                    ))}
                  </Pie>
                  <Legend />
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </>
        )}

        {tab === "Conversion" && (
          <>
            <h2 className="mb-4 font-semibold text-slate-900">Conversion Funnel</h2>
            <div className="space-y-3">
              {pipeline
                .filter((p) => p.stage !== "Closed Lost")
                .map((p) => (
                  <div key={p.stage} className="flex items-center gap-3">
                    <span className="w-28 shrink-0 text-sm text-slate-600">{p.stage}</span>
                    <div className="h-3 flex-1 overflow-hidden rounded-full bg-slate-100">
                      <div
                        className="h-full rounded-full bg-violet-600"
                        style={{ width: `${(p.count / leads.length) * 100}%` }}
                      />
                    </div>
                    <span className="w-6 text-right text-sm font-medium text-slate-700">{p.count}</span>
                  </div>
                ))}
            </div>
          </>
        )}

        {tab === "Lead Scores" && (
          <>
            <h2 className="mb-4 font-semibold text-slate-900">Lead Score Distribution</h2>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={scoreBuckets}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis dataKey="range" tick={{ fontSize: 12, fill: "#64748b" }} />
                  <YAxis allowDecimals={false} tick={{ fontSize: 12, fill: "#64748b" }} />
                  <Tooltip />
                  <Bar dataKey="count" fill="#0ea5e9" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
