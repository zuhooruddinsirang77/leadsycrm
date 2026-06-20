"use client";

import { useState } from "react";
import { UploadCloud } from "lucide-react";

export default function ImportPage() {
  const [tab, setTab] = useState<"file" | "csv">("file");

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Import Leads</h1>
        <p className="mt-1 text-sm text-slate-500">Upload CSV files or paste data to import leads</p>
      </div>

      <div className="flex rounded-lg border border-slate-200 bg-white p-1">
        <button
          onClick={() => setTab("file")}
          className={`flex-1 rounded-md py-2 text-sm font-medium ${tab === "file" ? "bg-violet-600 text-white" : "text-slate-500"}`}
        >
          File Upload
        </button>
        <button
          onClick={() => setTab("csv")}
          className={`flex-1 rounded-md py-2 text-sm font-medium ${tab === "csv" ? "bg-violet-600 text-white" : "text-slate-500"}`}
        >
          CSV Data
        </button>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-6">
        {tab === "file" ? (
          <>
            <h2 className="mb-3 text-sm font-semibold text-slate-700">Upload CSV File</h2>
            <div className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-200 px-6 py-14 text-center">
              <UploadCloud size={32} className="mb-3 text-slate-300" />
              <p className="font-medium text-slate-700">Upload your leads file</p>
              <p className="mb-4 text-sm text-slate-400">CSV files supported</p>
              <input type="file" accept=".csv" className="text-sm" />
            </div>
            <p className="mt-3 text-xs text-slate-400">
              Field mapping, a downloadable template, and duplicate-email handling (skip / merge / create new)
              are added once this connects to Supabase — see Discovery Q12.
            </p>
          </>
        ) : (
          <>
            <h2 className="mb-3 text-sm font-semibold text-slate-700">Paste CSV Data</h2>
            <textarea
              rows={10}
              placeholder="firstName,lastName,email,company,stage..."
              className="w-full rounded-lg border border-slate-200 p-3 font-mono text-xs"
            />
          </>
        )}
      </div>
    </div>
  );
}
