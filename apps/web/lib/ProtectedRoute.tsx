"use client";

import { ReactNode } from "react";

import { redirect } from "next/navigation";

import { useAuth } from "./AuthContext";

type ProtectedRouteProps = {
  children: ReactNode;
  requiredStatuses?: string[];
  showLoadingScreen?: boolean;
};

export function ProtectedRoute({ children, requiredStatuses, showLoadingScreen = false }: ProtectedRouteProps) {
  const { isAuthenticated, isLoading, organizations, activeOrganizationId } = useAuth();

  if (isLoading) {
    if (!showLoadingScreen) return null;

    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 text-sm text-slate-600">
        Cargando dashboard...
      </div>
    );
  }

  if (!isAuthenticated) {
    redirect("/");
  }

  if (requiredStatuses && requiredStatuses.length > 0) {
    const activeStatus = organizations?.find((org) => org.organization.id === activeOrganizationId)?.organization.status;
    if (activeStatus && !requiredStatuses.includes(activeStatus)) {
      redirect("/");
    }
  }

  return <>{children}</>;
}
