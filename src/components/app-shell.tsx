"use client";

import { ReactNode } from "react";
import { Sidebar } from "./sidebar";
import { Topbar } from "./topbar";
import { AddLeadProvider } from "./add-lead-context";
import { AddLeadModal } from "./add-lead-modal";
import { LeadsProvider } from "@/lib/leads-store";

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <LeadsProvider>
      <AddLeadProvider>
        <div className="flex h-screen bg-slate-50">
          <Sidebar />
          <div className="flex flex-1 flex-col overflow-hidden">
            <Topbar />
            <main className="flex-1 overflow-y-auto p-6">{children}</main>
          </div>
        </div>
        <AddLeadModal />
      </AddLeadProvider>
    </LeadsProvider>
  );
}
