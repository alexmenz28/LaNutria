import { ReactNode } from "react";

import { create } from "zustand";

export type ToastType = "success" | "error" | "warning" | "info" | "confirmation";

export interface ToastData {
  id?: string;
  type: ToastType;
  title: string;
  description?: string;
  duration?: number;
  children?: ReactNode;
  onConfirm?: () => void;
  onCancel?: () => void;
  onClose?: () => void;
  confirmText?: string;
  cancelText?: string;
  closeText?: string;
  persistent?: boolean;
}

interface ToastStore {
  toasts: ToastData[];
  addToast: (toast: ToastData) => void;
  removeToast: (id: string) => void;
  clearToasts: () => void;
}

const generateId = () => crypto.randomUUID();

const DEDUP_WINDOW_MS = 500;
const recentToasts = new Map<string, number>();

function cleanupRecentToasts() {
  const now = Date.now();
  for (const [key, timestamp] of recentToasts) {
    if (now - timestamp > DEDUP_WINDOW_MS) {
      recentToasts.delete(key);
    }
  }
}


export const useToastStore = create<ToastStore>((set, get) => ({
  toasts: [],

  addToast: (toastData) => {
    // Deduplicate: skip if the same toast was added within the last 500ms (prevents double-clicks)
    const dedupeKey = `${toastData.type}:${toastData.title}:${toastData.description ?? ""}`;
    const now = Date.now();
    const lastAdded = recentToasts.get(dedupeKey);
    if (lastAdded && now - lastAdded < DEDUP_WINDOW_MS) return;
    recentToasts.set(dedupeKey, now);
    cleanupRecentToasts();

    const id = toastData.id || generateId();
    const toast: ToastData = {
      ...toastData,
      id,
      duration: toastData.duration ?? (toastData.type === "confirmation" || toastData.type === "error" ? 0 : 2000),
      confirmText: toastData.confirmText ?? "Confirm",
      cancelText: toastData.cancelText ?? "Cancel",
      closeText: toastData.closeText ?? "Close",
    };

    set((state) => ({
      toasts: [...state.toasts, toast],
    }));
  },

  removeToast: (id) => {
    set((state) => ({
      toasts: state.toasts.filter((toast) => toast.id !== id),
    }));
  },

  clearToasts: () => {
    set({ toasts: [] });
  },
}));
