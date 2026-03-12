"use client";

import { Home, LayoutDashboard } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { useSidebarStore } from "../zustand/ui/sidebarStore";

const links = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/", label: "Inicio", icon: Home },
];

export default function SideNavigation() {
  const pathname = usePathname();
  const { isOpen, close } = useSidebarStore();

  return (
    <aside
      className={`fixed bottom-4 left-4 top-4 z-50 flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white text-slate-700 transition-all duration-300 ease-in-out dark:border-blue-400/40 dark:bg-blue-600 dark:text-blue-50 ${isOpen ? "w-64 translate-x-0" : "w-20 -translate-x-full md:translate-x-0"} md:translate-x-0`}
      aria-label="Main navigation"
    >
      <div className="p-3">
        <div className={`flex items-center rounded-xl px-1 py-3 ${isOpen ? "" : "justify-center"}`}>
          <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600 text-base font-bold text-white dark:bg-white dark:text-blue-700">
            N
          </div>
          {isOpen && (
            <span className="ml-3 text-sm font-semibold tracking-wide text-slate-800 dark:text-blue-50">
              Lanutria
            </span>
          )}
        </div>
      </div>

      <div className="flex flex-1 items-center">
        <nav className="flex w-full flex-col gap-2 p-3">
          {links.map((link) => {
            const isActive = pathname === link.href;
            const Icon = link.icon;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={close}
                className={`flex items-center rounded-xl px-3 py-3 text-sm transition-colors ${isOpen ? "" : "justify-center"} ${
                  isActive
                    ? "bg-slate-900 text-white dark:bg-blue-400 dark:text-blue-950"
                    : "text-slate-700 hover:bg-slate-100 dark:text-blue-50 dark:hover:bg-blue-500"
                }`}
              >
                <Icon className="h-5 w-5 shrink-0" />
                {isOpen && <span className="ml-3">{link.label}</span>}
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="p-3">
        <div className="flex items-center rounded-xl bg-slate-100 px-3 py-2 dark:bg-blue-500/70">
          <div className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-blue-600 text-xs font-semibold text-white dark:bg-white dark:text-blue-700">
            AD
          </div>
          {isOpen && (
            <div className="ml-3">
              <p className="text-xs font-medium text-slate-800 dark:text-blue-50">Admin</p>
              <p className="text-[11px] text-slate-500 dark:text-blue-100">admin@lanutria.app</p>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}
