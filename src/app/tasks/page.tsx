"use client";

import { useState } from "react";
import { CheckCircle2, Circle, Mail, Phone, Calendar as CalendarIcon, FileText } from "lucide-react";
import { tasks as initialTasks, activity } from "@/lib/mock-data";
import type { TaskType } from "@/lib/types";

const typeIcon: Record<TaskType, typeof Mail> = {
  email: Mail,
  call: Phone,
  meeting: CalendarIcon,
  task: FileText,
};

const filters = ["All", "Today", "Upcoming", "Overdue", "Completed"] as const;

export default function TasksPage() {
  const [tasks, setTasks] = useState(initialTasks);
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");

  function toggle(id: string) {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  }

  const visible = tasks.filter((t) => {
    if (filter === "All") return true;
    if (filter === "Completed") return t.completed;
    if (filter === "Overdue") return !t.completed && (t.dueDate ?? "") < "2026-06-20";
    if (filter === "Today") return t.dueDate === "2026-06-20";
    if (filter === "Upcoming") return !t.completed && (t.dueDate ?? "") > "2026-06-20";
    return true;
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Tasks</h1>
          <p className="mt-1 text-sm text-slate-500">Manage your activities and follow-ups</p>
        </div>
        <div className="flex gap-4 text-sm">
          <div className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-center">
            <p className="text-lg font-bold text-slate-900">{tasks.length}</p>
            <p className="text-xs text-slate-400">Total Tasks</p>
          </div>
          <div className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-center">
            <p className="text-lg font-bold text-emerald-600">{tasks.filter((t) => t.completed).length}</p>
            <p className="text-xs text-slate-400">Completed</p>
          </div>
        </div>
      </div>

      <div className="flex gap-2 rounded-lg border border-slate-200 bg-white p-1">
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`flex-1 rounded-md px-3 py-2 text-sm font-medium ${
              filter === f ? "bg-violet-600 text-white" : "text-slate-500 hover:bg-slate-50"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="rounded-xl border border-slate-200 bg-white">
        <div className="border-b border-slate-100 px-5 py-3">
          <h2 className="text-sm font-semibold text-slate-700">Tasks</h2>
        </div>
        <ul className="divide-y divide-slate-100">
          {visible.map((t) => {
            const Icon = typeIcon[t.type];
            return (
              <li key={t.id} className="flex items-start gap-3 px-5 py-4">
                <button onClick={() => toggle(t.id)} className="mt-0.5 text-slate-300 hover:text-violet-600">
                  {t.completed ? <CheckCircle2 size={20} className="text-emerald-500" /> : <Circle size={20} />}
                </button>
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-violet-50 text-violet-600">
                  <Icon size={15} />
                </div>
                <div className="flex-1">
                  <p className={`text-sm font-medium ${t.completed ? "text-slate-400 line-through" : "text-slate-900"}`}>
                    {t.title}
                  </p>
                  {t.description && <p className="text-xs text-slate-400">{t.description}</p>}
                  <div className="mt-1.5 flex items-center gap-2">
                    <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-500">
                      {t.type}
                    </span>
                    {t.dueDate && <span className="text-[11px] text-slate-400">{t.dueDate}</span>}
                    {t.relatedLeadName && (
                      <span className="text-[11px] text-slate-400">· {t.relatedLeadName}</span>
                    )}
                  </div>
                </div>
              </li>
            );
          })}
          {visible.length === 0 && (
            <li className="px-5 py-10 text-center text-sm text-slate-400">No tasks in this view.</li>
          )}
        </ul>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white">
        <div className="border-b border-slate-100 px-5 py-3">
          <h2 className="text-sm font-semibold text-slate-700">Activity Feed</h2>
          <p className="text-xs text-slate-400">System-generated events — separate from tasks you create</p>
        </div>
        <ul className="divide-y divide-slate-100">
          {activity.map((a) => (
            <li key={a.id} className="flex items-center gap-3 px-5 py-3">
              <div className="h-1.5 w-1.5 shrink-0 rounded-full bg-violet-400" />
              <p className="flex-1 text-sm text-slate-700">{a.label}</p>
              <span className="rounded-full bg-slate-900 px-2 py-0.5 text-[10px] font-medium text-white">
                {a.eventType}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
