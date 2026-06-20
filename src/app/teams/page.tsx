"use client";

import { useState } from "react";
import { Plus, Send, MessageSquare } from "lucide-react";
import { teams } from "@/lib/mock-data";

export default function TeamsPage() {
  const [activeTeam, setActiveTeam] = useState<string | null>(null);
  const [messages, setMessages] = useState<{ from: string; text: string }[]>([]);
  const [draft, setDraft] = useState("");

  const team = teams.find((t) => t.id === activeTeam);

  function send() {
    if (!draft.trim()) return;
    setMessages((m) => [...m, { from: "You", text: draft.trim() }]);
    setDraft("");
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Teams</h1>
          <p className="mt-1 text-sm text-slate-500">Collaborate with your team members</p>
        </div>
        <button className="flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800">
          <Plus size={16} /> Create Team
        </button>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <h2 className="mb-3 text-sm font-semibold text-slate-700">Your Teams</h2>
          <div className="space-y-2">
            {teams.map((t) => (
              <button
                key={t.id}
                onClick={() => setActiveTeam(t.id)}
                className={`w-full rounded-lg border px-4 py-3 text-left transition-colors ${
                  activeTeam === t.id
                    ? "border-violet-300 bg-violet-50"
                    : "border-slate-200 hover:bg-slate-50"
                }`}
              >
                <p className="font-medium text-slate-900">{t.name}</p>
                <p className="text-xs text-slate-400">{t.members.length} members</p>
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col rounded-xl border border-slate-200 bg-white lg:col-span-2">
          {!team ? (
            <div className="flex flex-1 flex-col items-center justify-center py-20 text-center">
              <MessageSquare size={28} className="mb-3 text-slate-300" />
              <p className="text-sm text-slate-400">Select a team to start chatting</p>
            </div>
          ) : (
            <>
              <div className="border-b border-slate-100 px-5 py-3">
                <p className="font-medium text-slate-900">{team.name}</p>
                <div className="mt-2 flex -space-x-2">
                  {team.members.map((m) => (
                    <div
                      key={m.id}
                      title={`${m.name} · ${m.role}`}
                      className={`flex h-7 w-7 items-center justify-center rounded-full border-2 border-white text-[10px] font-semibold ${m.avatarColor}`}
                    >
                      {m.name.split(" ").map((n) => n[0]).join("")}
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex-1 space-y-3 overflow-y-auto px-5 py-4">
                {messages.length === 0 && (
                  <p className="text-center text-sm text-slate-400">
                    No messages yet — say hello to {team.name}.
                  </p>
                )}
                {messages.map((m, i) => (
                  <div key={i} className="flex justify-end">
                    <div className="max-w-xs rounded-lg rounded-br-sm bg-violet-600 px-3 py-2 text-sm text-white">
                      {m.text}
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex items-center gap-2 border-t border-slate-100 p-3">
                <input
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && send()}
                  placeholder="Message the team..."
                  className="flex-1 rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-violet-400 focus:ring-2 focus:ring-violet-100 focus:outline-none"
                />
                <button
                  onClick={send}
                  className="rounded-lg bg-violet-600 p-2.5 text-white hover:bg-violet-700"
                  aria-label="Send"
                >
                  <Send size={16} />
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
