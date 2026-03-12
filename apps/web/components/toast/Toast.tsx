"use client";

import * as Toast from "@radix-ui/react-toast";

import { X } from "lucide-react";


import styles from "./toastStyles.module.css";
import { useToastStore } from "@/zustand/ui/toastStore";
import { ToastData } from ".";
import PrimaryButton from "../buttons/PrimaryButton";

// Removed unused getActionVariant function

interface ToastItemProps {
  toast: ToastData;
  onClose: (id: string) => void;
}

function ToastItem({ toast, onClose }: ToastItemProps) {
  const handleConfirm = () => {
    try {
      toast.onConfirm?.();
    } catch {
      // onConfirm may throw to prevent the toast from closing (e.g. validation)
      return;
    }
    onClose(toast.id!);
  };

  const handleCancel = () => {
    toast.onCancel?.();
    onClose(toast.id!);
  };

  const handleClose = () => {
    toast.onClose?.();
    onClose(toast.id!);
  };

  const isConfirmation = toast.type === "confirmation";

  return (
    <Toast.Root
      className={isConfirmation ? styles.ToastRoot : styles.ToastRootCompact}
      data-type={toast.type}
      duration={toast.duration === 0 ? Infinity : (toast.duration || 2000)}
      onOpenChange={(open: boolean) => {
        if (!open) handleClose();
      }}
    >
      {isConfirmation ? (
        <>
          {/* Full toast layout for confirmations */}
          <div className={styles.ToastHeader}>
            <Toast.Title className={styles.ToastTitle}>{toast.title}</Toast.Title>
            <Toast.Close
              className="absolute top-3 right-3 p-1 rounded-md text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
              onClick={handleClose}
            >
              <X size={16} />
            </Toast.Close>
          </div>

          {toast.description && (
            <Toast.Description className={styles.ToastDescription}>{toast.description}</Toast.Description>
          )}

          {toast.children && <div className={styles.ToastContent}>{toast.children}</div>}

          <div className={styles.ToastActions}>
            <button className={`${styles.ToastAction} ${styles.secondary}`} onClick={handleCancel}>
              {toast.cancelText || "Cancel"}
            </button>
            <PrimaryButton
              value={toast.confirmText || "Confirm"}
              onClick={handleConfirm}
              className="h-8 px-3 text-xs"
            />
          </div>
        </>
      ) : (
        <>
          {/* Compact toast — auto-dismisses */}
          <Toast.Title className={styles.ToastTitleCompact}>
            {toast.title}
            {toast.description && <span className={styles.ToastDescriptionInline}> — {toast.description}</span>}
          </Toast.Title>
          <Toast.Close className={styles.ToastCloseCompact} onClick={handleClose}>
            <X size={12} />
          </Toast.Close>
        </>
      )}
    </Toast.Root>
  );
}

export default function ToastContainer() {
  const { toasts, removeToast, clearToasts } = useToastStore();

  if (toasts.length === 0) {
    return null;
  }

  return (
    <div data-toast-container>
      <Toast.Provider swipeDirection="right">
        {toasts.map((toast) => (
          <ToastItem key={toast.id} toast={toast} onClose={removeToast} />
        ))}
        <Toast.Viewport className={styles.ToastViewport} />
      </Toast.Provider>
      {toasts.length >= 2 && (
        <div className={styles.ClearAllWrapper}>
          <button className={styles.ClearAllButton} onClick={clearToasts}>
            Dismiss All
          </button>
        </div>
      )}
    </div>
  );
}
