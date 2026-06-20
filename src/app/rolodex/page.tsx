"use client";

import { useMemo, useState } from "react";
import { Building2, Mail, Phone, Link2 } from "lucide-react";
import { useLeads } from "@/lib/leads-store";

const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

export default function RolodexPage() {
  const { leads } = useLeads();
  const [query, setQuery] = useState("");
  const [letter, setLetter] = useState("All");

  const contacts = useMemo(() => {
    return [...leads]
      .filter((l) => {
        const matchesQuery =
          !query ||
          `${l.firstName} ${l.lastName} ${l.company ?? ""}`.toLowerCase().includes(query.toLowerCase());
        const matchesLetter = letter === "All" || l.lastName[0]?.toUpperCase() === letter;
        return matchesQuery && matchesLetter;
      })
      .sort((a, b) => a.lastName.localeCompare(b.lastName));
  }, [leads, query, letter]);

  const grouped = contacts.reduce((map, c) => {
    const key = c.lastName[0]?.toUpperCase() ?? "#";
    if (!map.has(key)) map.set(key, []);
    map.get(key)!.push(c);
    return map;
  }, new Map<string, typeof contacts>());

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Rolodex</h1>
        <p className="mt-1 text-sm text-slate-500">Your contact directory — sorted by last name</p>
      </div>

      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search contacts..."
        className="w-full rounded-lg border border-slate-200 px-4 py-2.5 text-sm focus:border-violet-400 focus:ring-2 focus:ring-violet-100 focus:outline-none"
      />

      <div className="flex flex-wrap gap-1">
        <button
          onClick={() => setLetter("All")}
          className={`rounded-md px-2.5 py-1 text-xs font-medium ${
            letter === "All" ? "bg-violet-600 text-white" : "bg-white text-slate-500 hover:bg-slate-100"
          }`}
        >
          All
        </button>
        {alphabet.map((l) => (
          <button
            key={l}
            onClick={() => setLetter(l)}
            className={`rounded-md px-2.5 py-1 text-xs font-medium ${
              letter === l ? "bg-violet-600 text-white" : "bg-white text-slate-500 hover:bg-slate-100"
            }`}
          >
            {l}
          </button>
        ))}
      </div>

      {[...grouped.keys()].sort().map((key) => (
        <div key={key}>
          <h2 className="mb-2 text-lg font-bold text-slate-300">{key}</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {grouped.get(key)!.map((c) => (
              <div key={c.id} className="rounded-xl border border-slate-200 bg-white p-4">
                <div className="flex items-start gap-3">
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-xs font-semibold ${c.avatarColor}`}
                  >
                    {c.firstName[0]}
                    {c.lastName[0]}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-medium text-slate-900">
                      {c.firstName} {c.lastName}
                    </p>
                    {c.company && (
                      <p className="flex items-center gap-1.5 text-xs text-slate-500">
                        <Building2 size={12} /> {c.company}
                      </p>
                    )}
                    <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-500">
                      <Mail size={12} /> {c.email}
                    </p>
                    {c.phone && (
                      <p className="flex items-center gap-1.5 text-xs text-slate-500">
                        <Phone size={12} /> {c.phone}
                      </p>
                    )}
                    <div className="mt-2 flex gap-2 text-slate-300">
                      <Link2 size={14} />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}

      {contacts.length === 0 && (
        <p className="py-12 text-center text-sm text-slate-400">No contacts match this filter.</p>
      )}
    </div>
  );
}
