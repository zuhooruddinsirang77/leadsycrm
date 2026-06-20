"use client";

import { Users, Target, TrendingUp, DollarSign, ArrowUpRight, Calendar } from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import Link from "next/link";
import { useLeads } from "@/lib/leads-store";
import { kpis, pipelineByStage, tasks } from "@/lib/mock-data";
import { KpiCard } from "@/components/kpi-card";
import { StageBadge } from "@/components/badges";

export default function DashboardPage() {
  const { leads } = useLeads();
  const stats = kpis(leads);
  const pipeline = pipelineByStage(leads).filter(
    (p) => !["Closed Won", "Closed Lost"].includes(p.stage)
  );
  const recentLeads = [...leads]
    .sort((a, b) => (a.updatedAt < b.updatedAt ? 1 : -1))
    .slice(0, 8);
  const upcomingTasks = tasks.filter((t) => !t.completed);
  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">{greeting}, Zuhoor! 👋</h1>
          <p className="mt-1 text-sm text-slate-500">Here&apos;s your sales overview for today.</p>
        </div>
        <div className="flex gap-3">
          <Link
            href="/analytics"
            className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            <TrendingUp size={16} /> View Analytics
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KpiCard
          icon={Users}
          iconClass="bg-sky-100 text-sky-600"
          label="Total Leads"
          value={String(stats.totalLeads)}
          sublabel={`${stats.activeLeads} active`}
          trend="up"
        />
        <KpiCard
          icon={Target}
          iconClass="bg-emerald-100 text-emerald-600"
          label="Conversion Rate"
          value={`${stats.conversionRate.toFixed(1)}%`}
          sublabel="Closed vs qualified"
          trend="down"
        />
        <KpiCard
          icon={ArrowUpRight}
          iconClass="bg-violet-100 text-violet-600"
          label="Deals Won"
          value={String(stats.dealsWon)}
          sublabel="Closed successfully"
          trend="up"
        />
        <KpiCard
          icon={DollarSign}
          iconClass="bg-amber-100 text-amber-600"
          label="Total Revenue"
          value={`$${stats.totalRevenue.toLocaleString()}`}
          sublabel="From closed deals"
          trend="up"
        />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-5 lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-semibold text-slate-900">Pipeline Overview</h2>
            <Link href="/analytics" className="text-sm font-medium text-violet-600 hover:underline">
              View Analytics →
            </Link>
          </div>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={pipeline}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="stage" tick={{ fontSize: 12, fill: "#64748b" }} />
                <YAxis allowDecimals={false} tick={{ fontSize: 12, fill: "#64748b" }} />
                <Tooltip />
                <Bar dataKey="count" fill="#7c3aed" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-semibold text-slate-900">Upcoming Tasks</h2>
            <Link href="/tasks" className="text-sm font-medium text-violet-600 hover:underline">
              View All →
            </Link>
          </div>
          {upcomingTasks.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <Calendar size={28} className="mb-3 text-slate-300" />
              <p className="text-sm text-slate-400">No upcoming tasks</p>
            </div>
          ) : (
            <ul className="space-y-3">
              {upcomingTasks.slice(0, 5).map((t) => (
                <li key={t.id} className="text-sm">
                  <p className="font-medium text-slate-800">{t.title}</p>
                  <p className="text-xs text-slate-400">{t.relatedLeadName}</p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-5">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-semibold text-slate-900">Recent Leads</h2>
          <Link href="/leads" className="text-sm font-medium text-violet-600 hover:underline">
            View All →
          </Link>
        </div>
        <div className="divide-y divide-slate-100">
          {recentLeads.map((lead) => (
            <div key={lead.id} className="flex items-center justify-between py-3">
              <div className="flex items-center gap-3">
                <div
                  className={`flex h-9 w-9 items-center justify-center rounded-full text-xs font-semibold ${lead.avatarColor}`}
                >
                  {lead.firstName[0]}
                  {lead.lastName[0]}
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-900">
                    {lead.firstName} {lead.lastName}
                  </p>
                  <p className="text-xs text-slate-400">{lead.company}</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <StageBadge stage={lead.stage} />
                <span className="w-20 text-right text-sm font-medium text-slate-700">
                  ${lead.estimatedValue.toLocaleString()}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
