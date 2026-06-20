"use client";

import { createContext, useContext, useState, ReactNode } from "react";
import type { Lead } from "./types";
import { leads as seedLeads, colorForName } from "./mock-data";

interface LeadsContextValue {
  leads: Lead[];
  addLead: (input: Omit<Lead, "id" | "avatarColor" | "updatedAt" | "createdBy" | "assignedTo">) => void;
  updateLeadStage: (id: string, stage: Lead["stage"]) => void;
}

const LeadsContext = createContext<LeadsContextValue | null>(null);

export function LeadsProvider({ children }: { children: ReactNode }) {
  const [leads, setLeads] = useState<Lead[]>(seedLeads);

  function addLead(
    input: Omit<Lead, "id" | "avatarColor" | "updatedAt" | "createdBy" | "assignedTo">
  ) {
    const newLead: Lead = {
      ...input,
      id: `l${Date.now()}`,
      avatarColor: colorForName(input.firstName || "Z"),
      createdBy: "Zuhoor Uddin",
      assignedTo: "Zuhoor Uddin",
      updatedAt: new Date().toISOString().slice(0, 10),
    };
    setLeads((prev) => [newLead, ...prev]);
  }

  function updateLeadStage(id: string, stage: Lead["stage"]) {
    setLeads((prev) => prev.map((l) => (l.id === id ? { ...l, stage, updatedAt: new Date().toISOString().slice(0, 10) } : l)));
  }

  return (
    <LeadsContext.Provider value={{ leads, addLead, updateLeadStage }}>{children}</LeadsContext.Provider>
  );
}

export function useLeads() {
  const ctx = useContext(LeadsContext);
  if (!ctx) throw new Error("useLeads must be used within LeadsProvider");
  return ctx;
}
