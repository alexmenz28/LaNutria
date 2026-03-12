"use client";

import { useEffect, useState } from "react";

import { Search } from "lucide-react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";


export default function Header() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isDark = mounted && resolvedTheme === "dark";

  const headerClass = "flex h-16 w-full items-center justify-end gap-4 px-0";

  const controlClass = isDark
    ? "inline-flex h-10 w-10 items-center justify-center rounded-xl bg-transparent text-slate-300 hover:bg-white/5"
    : "inline-flex h-10 w-10 items-center justify-center rounded-xl bg-transparent text-slate-600 hover:bg-slate-200/60";

  const searchWrapClass = isDark
    ? "flex w-full items-center gap-2 rounded-xl border-2 border-slate-500 bg-slate-800/70 px-3 py-2 text-slate-300"
    : "flex w-full items-center gap-2 rounded-xl border-2 border-slate-400 bg-slate-100 px-3 py-2 text-slate-600";

  const handleThemeToggle = () => {
    if (!mounted) return;
    setTheme(isDark ? "light" : "dark");
  };

  return (
    <header className={headerClass}>

      <div className="hidden max-w-xl items-center md:flex md:w-full">
        <div className={searchWrapClass}>
          <Search className={`h-4 w-4 ${isDark ? "text-slate-500" : "text-slate-400"}`} />
          <input
            type="search"
            placeholder="Search dashboard..."
            className={`w-full bg-transparent text-sm outline-none ${isDark ? "text-slate-200 placeholder:text-slate-500" : "text-slate-700 placeholder:text-slate-400"}`}
          />
        </div>
      </div>

      <div className="flex items-center gap-2">
        <button
          type="button"
          className={controlClass}
          aria-label="Toggle theme"
          onClick={handleThemeToggle}
        >
          {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </button>
        {/* <button
          type="button"
          className={controlClass}
          aria-label="Notifications"
        >
          <Bell className="h-4 w-4" />
        </button>
        <button
          type="button"
          className={controlClass}
          aria-label="Inbox"
        >
          <Mail className="h-4 w-4" />
        </button> */}
      </div>
    </header>
  );
}
