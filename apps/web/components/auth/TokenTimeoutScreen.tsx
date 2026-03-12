"use client";

import { useEffect, useState } from "react";

import { Clock, LogIn } from "lucide-react";

import { Button } from "@/src/components/ui/button";

interface TokenTimeoutScreenProps {
  onLogin: () => void;
  message?: string;
}

export function TokenTimeoutScreen({ onLogin, message }: TokenTimeoutScreenProps) {
  const [countdown, setCountdown] = useState(5);

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          onLogin();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [onLogin]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-background rounded-lg shadow-xl p-6">
        <div className="text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-orange-100">
            <Clock className="h-8 w-8 text-orange-600" />
          </div>
          <h1 className="text-2xl font-semibold text-foreground mb-2">Session Timeout</h1>
          <p className="text-base text-muted-foreground mb-6">
            {message || "Your session has expired due to inactivity. You'll be redirected to the login page shortly."}
          </p>
        </div>

        <div className="space-y-6">
          <div className="text-center">
            <div className="text-3xl font-bold text-orange-600 mb-2">{countdown}</div>
            <p className="text-sm text-muted-foreground">
              Redirecting to login in {countdown} second{countdown !== 1 ? "s" : ""}...
            </p>
          </div>

          <div className="space-y-3">
            <Button onClick={onLogin} className="w-full" size="lg">
              <LogIn className="mr-2 h-4 w-4" />
              Go to Login Now
            </Button>
          </div>

          <div className="text-xs text-muted-foreground text-center space-y-1">
            <p>
              <strong>Tip:</strong> This usually happens when you've been away from the page for a while.
            </p>
            <p>Your work is safe and will be preserved when you log back in.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

// Hook for managing token timeout state
export function useTokenTimeout() {
  const [showTimeout, setShowTimeout] = useState(false);
  const [timeoutMessage, setTimeoutMessage] = useState<string | null>(null);

  const showTimeoutScreen = (message?: string) => {
    setTimeoutMessage(message || null);
    setShowTimeout(true);
  };

  const hideTimeoutScreen = () => {
    setShowTimeout(false);
    setTimeoutMessage(null);
  };

  const redirectToLogin = () => {
    hideTimeoutScreen();
    // Redirect to login page
    window.location.href = "/";
  };

  return {
    showTimeout,
    timeoutMessage,
    showTimeoutScreen,
    hideTimeoutScreen,
    redirectToLogin,
  };
}
