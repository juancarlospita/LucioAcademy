"use client";

import React from "react";
import { Providers } from "../Provider";
import { SessionProvider } from "next-auth/react";
import { ThemeProvider } from "../utils/theme-provider";

interface ClientProvidersProps {
  children: React.ReactNode;
}

export default function ClientProviders({ children }: ClientProvidersProps) {
  return (
    <Providers>
      <SessionProvider>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          {children}
        </ThemeProvider>
      </SessionProvider>
    </Providers>
  );
} 