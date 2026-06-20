"use client";

import { useState } from "react";
import { FileDown } from "lucide-react";

const options = [
  { key: "leads", label: "Leads Data", desc: "Contact information, stages, scores" },
  { key: "activities", label: "Activities Data", desc: "Tasks, emails, calls, meetings" },
  { key: "teams", label: "Teams Data", desc: "Team information and members" },
];

const formats = ["CSV", "Excel (.xlsx)", "JSON"] as const;

export default function ExportPage() {
  const [selected, setSelected] = useState<string[]>(["leads"]);
  const [format, setFormat] = useState<(typeof formats)[number]>("CSV");

  function toggle(key: string) {
    setSelected((prev) => (prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]));
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Export Data</h1>
        <p className="mt-1 text-sm text-slate-500">Download your CRM data</p>
      </div>

      <div className="max-w-xl rounded-xl border border-slate-200 bg-white p-6">
        <h2 className="mb-4 flex items-center gap-2 text-sm font-semibold text-slate-700">
          <FileDown size={16} /> Select Data to Export
        </h2>
        <div className="space-y-3">
          {options.map((o) => (
            <label key={o.key} className="flex cursor-pointer items-start gap-3">
              <input
                type="checkbox"
                checked={selected.includes(o.key)}
                onChange={() => toggle(o.key)}
                className="mt-1"
              />
              <span>
                <span className="block text-sm font-medium text-slate-800">{o.label}</span>
                <span className="block text-xs text-slate-400">{o.desc}</span>
              </span>
            </label>
          ))}
        </div>

        <div className="mt-5">
          <label className="mb-1.5 block text-sm font-medium text-slate-700">Format</label>
          <select
            value={format}
            onChange={(e) => setFormat(e.target.value as (typeof formats)[number])}
            className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
          >
            {formats.map((f) => (
              <option key={f}>{f}</option>
            ))}
          </select>
        </div>

        <button className="mt-5 w-full rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-medium text-white hover:bg-slate-800">
          Export Selected Data
        </button>
      </div>
    </div>
  );
}
