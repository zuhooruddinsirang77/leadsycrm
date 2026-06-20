"use client";

import { useState } from "react";
import { stages } from "@/lib/mock-data";

const tabs = ["Profile", "Pipeline Stages", "Lead Sources", "Users & Roles"] as const;

export default function SettingsPage() {
  const [tab, setTab] = useState<(typeof tabs)[number]>("Profile");

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Settings</h1>
        <p className="mt-1 text-sm text-slate-500">Manage your account and CRM configuration</p>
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

      <div className="rounded-xl border border-slate-200 bg-white p-6">
        {tab === "Profile" && (
          <div className="max-w-md space-y-4">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-700">Full Name</label>
              <input defaultValue="Zuhoor Uddin" className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm" />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-700">Email</label>
              <input defaultValue="zuhooruddin055@gmail.com" className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm" />
            </div>
            <button className="rounded-lg bg-violet-600 px-4 py-2 text-sm font-medium text-white hover:bg-violet-700">
              Save Changes
            </button>
          </div>
        )}

        {tab === "Pipeline Stages" && (
          <div className="space-y-2">
            <p className="mb-3 text-sm text-slate-500">
              Configure the stages leads move through. Drag to reorder (coming soon).
            </p>
            {stages.map((s) => (
              <div key={s} className="flex items-center justify-between rounded-lg border border-slate-200 px-4 py-2.5">
                <span className="text-sm font-medium text-slate-700">{s}</span>
                <button className="text-xs text-violet-600 hover:underline">Edit</button>
              </div>
            ))}
            <button className="mt-2 text-sm font-medium text-violet-600 hover:underline">+ Add Stage</button>
          </div>
        )}

        {tab === "Lead Sources" && (
          <p className="text-sm text-slate-500">
            Lead source options are managed here once the admin configuration module is built —
            see Discovery Q2 for the agreed approach (configurable, not hardcoded).
          </p>
        )}

        {tab === "Users & Roles" && (
          <p className="text-sm text-slate-500">
            User invitations and role assignment (Administrator / Manager / Sales Representative)
            land here in the next pass, once auth is wired to Supabase.
          </p>
        )}
      </div>
    </div>
  );
}
