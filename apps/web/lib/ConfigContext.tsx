"use client";

import { createContext, ReactNode, useContext, useEffect, useState } from "react";

import axios from "axios";

import PrimaryLoader from "@/components/loader/PrimaryLoader";

interface ApiConfig {
  apiUrl: string;
}

interface ConfigContextType {
  config: ApiConfig | null;
  isLoading: boolean;
  error: string | null;
}

const ConfigContext = createContext<ConfigContextType | undefined>(undefined);

export const ConfigProvider = ({ children }: { children: ReactNode }) => {
  const [config, setConfig] = useState<ApiConfig | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchConfig = async () => {
      try {
        const response = await axios.get<ApiConfig>("/api/config");
        setConfig(response.data);
      } catch (err) {
        console.error("Failed to fetch API config:", err);
        setError("Could not load application configuration. Please try again later.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchConfig();
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center">
        <PrimaryLoader containerSize={128} iconSize={80} />
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-red-50 text-red-700">
        <div className="max-w-md mx-auto text-center p-8">
          <h1 className="text-2xl font-bold mb-4">Application Error</h1>
          <p>{error}</p>
        </div>
      </div>
    );
  }

  return <ConfigContext.Provider value={{ config, isLoading: false, error: null }}>{children}</ConfigContext.Provider>;
};

export const useConfig = (): ConfigContextType => {
  const context = useContext(ConfigContext);
  if (context === undefined) {
    throw new Error("useConfig must be used within a ConfigProvider");
  }
  return context;
};
