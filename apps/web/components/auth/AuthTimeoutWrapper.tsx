"use client";

import React, { useEffect } from "react";

import { getAndClearTimeoutMessage } from "@/lib/token-utils";

import { TokenTimeoutScreen, useTokenTimeout } from "./TokenTimeoutScreen";

interface AuthTimeoutWrapperProps {
  children: React.ReactNode;
}

export function AuthTimeoutWrapper({ children }: AuthTimeoutWrapperProps) {
  const { showTimeout, timeoutMessage, showTimeoutScreen, redirectToLogin } = useTokenTimeout();

  // Check for stored timeout message on mount
  useEffect(() => {
    const storedMessage = getAndClearTimeoutMessage();
    if (storedMessage) {
      showTimeoutScreen(storedMessage);
    }
  }, [showTimeoutScreen]);

  // Show timeout screen if token is expired
  if (showTimeout) {
    return <TokenTimeoutScreen onLogin={redirectToLogin} message={timeoutMessage || undefined} />;
  }

  return <>{children}</>;
}
