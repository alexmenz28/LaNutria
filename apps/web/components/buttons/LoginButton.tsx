import { useState } from "react";
import BaseButton from "./BaseButton";
import { getAuth0LoginUrlFromAPI } from "@/lib/auth-session";
import { cn } from "@/src/lib/utils";

export const LoginButton = ({ isPrimary = false }: { isPrimary?: boolean }) => {
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async () => {
    setIsLoading(true);
    try {
      const loginUrl = await getAuth0LoginUrlFromAPI();
      window.location.href = loginUrl;
    } catch (error) {
      console.error("Error during login:", error);
      setIsLoading(false);
    }
  };

  return (
    <BaseButton
      onClick={handleLogin}
      disabled={isLoading}
      className={cn(
        "transform rounded-lg px-8 py-4 text-lg font-semibold shadow-lg transition-all duration-200 hover:scale-105 hover:shadow-xl focus:ring-4 disabled:transform-none",
        isPrimary
          ? "bg-gradient-to-r from-sky-600 to-violet-700 text-white focus:ring-ring"
          : "bg-background text-foreground border border-border focus:ring-ring"
      )}
    >
      {isLoading ? "Loading..." : "Sign In"}
    </BaseButton>
  );
};
