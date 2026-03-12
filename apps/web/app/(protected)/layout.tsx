"use client";

import { ReactNode } from "react";


import SideNavigation from "../../components/SideNavigation";
import { ProtectedRoute } from "../../lib/ProtectedRoute";
import { useSidebarStore } from "../../zustand/ui/sidebarStore";

import { ThemeProvider } from "next-themes";

export default function ProtectedLayout({ children }: { children: ReactNode }) {
  const { isOpen } = useSidebarStore();

  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <ProtectedRoute showLoadingScreen={true}>
        <main className="relative flex h-screen w-full overflow-hidden bg-slate-100 dark:bg-slate-900 text-slate-900 dark:text-slate-100 print:block print:h-auto">
          <SideNavigation />

          {/* Mobile overlay */}
          {isOpen && (
            <div
              role="button"
              tabIndex={0}
              aria-label="Close sidebar"
              className="fixed inset-0 backdrop-blur-sm bg-black/20 z-40 md:hidden"
              onClick={() => useSidebarStore.getState().close()}
              onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") useSidebarStore.getState().close(); }}
              data-print-hide
            />
          )}

          <div className={`flex h-full w-full flex-col transition-[margin-left] duration-300 ease-in-out print:ml-0! print:w-full! print:h-auto ${isOpen ? "md:ml-72" : "md:ml-24"}`}>
            <div className="h-full w-full flex-1 overflow-hidden print:h-auto! print:p-0!">{children}</div>
          </div>
        </main>
      </ProtectedRoute>
    </ThemeProvider>
  );
}
