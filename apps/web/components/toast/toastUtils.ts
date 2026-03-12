import { ReactNode } from "react";

import { getErrorMessage } from "@/lib/utils/errorUtils";
import { type ToastData, useToastStore } from "@/zustand/ui/toastStore";

// Helper functions to create different types of toasts
export const useToast = () => {
  const { addToast } = useToastStore();

  const success = (title: string, description?: string, options?: Partial<ToastData>) => {
    addToast({
      type: "success",
      title,
      description,
      confirmText: "Close",
      ...options,
    });
  };

  const error = (title: string, description?: string, options?: Partial<ToastData>) => {
    // Sanitize description if it's an error object or potentially sensitive
    const sanitizedDescription = description ? getErrorMessage(description) : undefined;

    addToast({
      type: "error",
      title,
      description: sanitizedDescription,
      confirmText: "Close",
      ...options,
    });
  };

  const warning = (title: string, description?: string, options?: Partial<ToastData>) => {
    addToast({
      type: "warning",
      title,
      description,
      confirmText: "Close",
      ...options,
    });
  };

  const info = (title: string, description?: string, options?: Partial<ToastData>) => {
    addToast({
      type: "info",
      title,
      description,
      confirmText: "Close",
      ...options,
    });
  };

  const confirmation = (
    title: string,
    description: string,
    onConfirm: () => void,
    onCancel?: () => void,
    options?: Partial<ToastData>
  ) => {
    addToast({
      type: "confirmation",
      title,
      description,
      onConfirm,
      onCancel,
      confirmText: "Confirm",
      cancelText: "Cancel",
      persistent: true,
      ...options,
    });
  };

  const custom = (toastData: ToastData) => {
    addToast(toastData);
  };

  return {
    success,
    error,
    warning,
    info,
    confirmation,
    custom,
  };
};

export const showSuccess = (title: string, description?: string, options?: Partial<ToastData>) => {
  useToastStore.getState().addToast({
    type: "success",
    title,
    description,
    confirmText: "Close",
    ...options,
  });
};

export const showError = (title: string, description?: string, options?: Partial<ToastData>) => {
  // Sanitize description if it's an error object or potentially sensitive
  const sanitizedDescription = description ? getErrorMessage(description) : undefined;

  useToastStore.getState().addToast({
    type: "error",
    title,
    description: sanitizedDescription,
    confirmText: "Close",
    ...options,
  });
};

export const showWarning = (title: string, description?: string, options?: Partial<ToastData>) => {
  useToastStore.getState().addToast({
    type: "warning",
    title,
    description,
    confirmText: "Close",
    ...options,
  });
};

export const showInfo = (title: string, description?: string, options?: Partial<ToastData>) => {
  useToastStore.getState().addToast({
    type: "info",
    title,
    description,
    confirmText: "Close",
    ...options,
  });
};

export const showConfirmation = (
  title: string,
  description: string,
  onConfirm: () => void,
  onCancel?: () => void,
  children?: ReactNode,
  options?: Partial<ToastData>
) => {
  useToastStore.getState().addToast({
    type: "confirmation",
    title,
    description,
    onConfirm,
    onCancel,
    confirmText: "Confirm",
    cancelText: "Cancel",
    persistent: true,
    children,
    ...options,
  });
};

export const showCustom = (toastData: ToastData) => {
  useToastStore.getState().addToast(toastData);
};

export const toast = (data: Partial<ToastData> & { title: string; type?: ToastData["type"] }) => {
  useToastStore.getState().addToast({
    type: data.type ?? "info",
    confirmText: data.confirmText ?? "Close",
    ...data,
  } as ToastData);
};
