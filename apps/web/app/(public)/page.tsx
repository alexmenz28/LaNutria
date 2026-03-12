"use client";

import { LoginButton } from "@/components/buttons/LoginButton";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 h-80 w-80 rounded-full bg-gradient-to-br from-blue-200 to-purple-200 opacity-20 animate-pulse" />
        <div
          className="absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-gradient-to-br from-purple-200 to-pink-200 opacity-20 animate-pulse"
          style={{ animationDelay: "1s" }}
        />
      </div>

      <main className="relative z-10 flex min-h-screen items-center justify-center p-4">
        <section className="mx-auto max-w-2xl text-center">
          <h1 className="mb-4 text-3xl font-semibold text-foreground md:text-5xl">
            Tu asistente Lanutria
          </h1>
          <p className="mb-8 text-muted-foreground">Fast and reliable staffing for healthcare organizations.</p>

          <div className="mb-4 flex items-center justify-center">
            <LoginButton />
          </div>

          <p className="text-sm text-muted-foreground">
            Need help?{" "}
            <a href="mailto:support@lanutria.app" className="text-blue-600 hover:underline">
              support@lanutria.app
            </a>
          </p>
        </section>
      </main>
    </div>
  );
}
