import { ReactNode } from "react";

import type { Metadata } from "next";

import { Inter } from "next/font/google";

import { AuthTimeoutWrapper } from "@/components/auth/AuthTimeoutWrapper";
import MainToast from "@/components/toast/Toast";
import { AuthProvider } from "@/lib/AuthContext";
import { ConfigProvider } from "@/lib/ConfigContext";

import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Lanutria",
  description: "Tu sistema de gestion medica online",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className} suppressHydrationWarning>
        <MainToast />
        <AuthProvider>
            <ConfigProvider>
              <AuthTimeoutWrapper>{children}</AuthTimeoutWrapper>
            </ConfigProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
