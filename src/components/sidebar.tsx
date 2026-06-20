"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  CheckSquare,
  BarChart3,
  MessageSquare,
  Contact2,
  Settings,
  Upload,
  Download,
  PanelLeft,
} from "lucide-react";
import { clsx } from "clsx";
import { useState } from "react";

const navItems = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/leads", label: "Leads", icon: Users },
  { href: "/tasks", label: "Tasks", icon: CheckSquare },
  { href: "/analytics", label: "Analytics", icon: BarChart3 },
  { href: "/teams", label: "Teams", icon: MessageSquare },
  { href: "/rolodex", label: "Rolodex", icon: Contact2 },
  { href: "/settings", label: "Settings", icon: Settings },
];

const toolItems = [
  { href: "/import", label: "Import Leads", icon: Upload },
  { href: "/export", label: "Export Data", icon: Download },
];

export function Sidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      className={clsx(
        "flex h-screen flex-col border-r border-slate-200 bg-white transition-all",
        collapsed ? "w-[76px]" : "w-64"
      )}
    >
      <div className="flex items-center justify-between px-4 py-5">
        {!collapsed && (
          <div>
            <p className="text-lg font-bold tracking-tight text-slate-900">
              leadsy<span className="text-violet-600">CRM</span>
            </p>
            <p className="text-[10px] uppercase tracking-wide text-slate-400">
              Transform leads into success
            </p>
          </div>
        )}
        <button
          onClick={() => setCollapsed((c) => !c)}
          className="rounded-md p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
          aria-label="Toggle sidebar"
        >
          <PanelLeft size={18} />
        </button>
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto px-3">
        {navItems.map((item) => {
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={clsx(
                "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                active
                  ? "bg-violet-50 text-violet-700"
                  : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
              )}
            >
              <item.icon size={18} />
              {!collapsed && item.label}
            </Link>
          );
        })}

        <p
          className={clsx(
            "px-3 pt-5 pb-1 text-[11px] font-semibold tracking-wider text-slate-400",
            collapsed && "sr-only"
          )}
        >
          TOOLS
        </p>
        {toolItems.map((item) => {
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={clsx(
                "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                active
                  ? "bg-violet-50 text-violet-700"
                  : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
              )}
            >
              <item.icon size={18} />
              {!collapsed && item.label}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-slate-200 p-3">
        <div className="flex items-center gap-2 rounded-lg px-2 py-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-violet-100 text-xs font-semibold text-violet-700">
            ZU
          </div>
          {!collapsed && (
            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-slate-900">Zuhoor Uddin</p>
              <p className="truncate text-xs text-slate-400">zuhooruddin055@gmail.com</p>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}
