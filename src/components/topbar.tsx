"use client";

import { Search, Bell, ChevronDown, Plus } from "lucide-react";
import { useAddLead } from "./add-lead-context";
import { useState } from "react";

export function Topbar() {
  const { open } = useAddLead();
  const [notifOpen, setNotifOpen] = useState(false);

  return (
    <header className="flex items-center justify-between gap-4 border-b border-slate-200 bg-white px-6 py-4">
      <div className="relative max-w-md flex-1">
        <Search
          size={16}
          className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-slate-400"
        />
        <input
          type="text"
          placeholder="Search leads..."
          className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2 pr-3 pl-9 text-sm text-slate-700 placeholder:text-slate-400 focus:border-violet-400 focus:bg-white focus:ring-2 focus:ring-violet-100 focus:outline-none"
        />
      </div>

      <div className="flex items-center gap-3">
        <button
          onClick={open}
          className="flex items-center gap-2 rounded-lg bg-violet-600 px-4 py-2 text-sm font-medium text-white hover:bg-violet-700"
        >
          <Plus size={16} />
          Add Lead
        </button>

        <div className="relative">
          <button
            onClick={() => setNotifOpen((v) => !v)}
            className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
            aria-label="Notifications"
          >
            <Bell size={18} />
          </button>
          {notifOpen && (
            <div className="absolute right-0 z-20 mt-2 w-72 rounded-lg border border-slate-200 bg-white p-4 shadow-lg">
              <p className="text-sm font-medium text-slate-900">Notifications</p>
              <p className="mt-2 text-sm text-slate-400">You&apos;re all caught up.</p>
            </div>
          )}
        </div>

        <button className="flex items-center gap-2 rounded-lg px-2 py-1.5 hover:bg-slate-100">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-violet-100 text-xs font-semibold text-violet-700">
            ZU
          </div>
          <span className="text-sm font-medium text-slate-700">Zuhoor Uddin</span>
          <ChevronDown size={14} className="text-slate-400" />
        </button>
      </div>
    </header>
  );
}
