"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  return (
    <NextThemesProvider
      attribute="data-palette"
      themes={["midnight", "solar", "cyber"]}
      defaultTheme="midnight"
      enableSystem={false}
      storageKey="anant-portfolio-palette"
    >
      {children}
    </NextThemesProvider>
  );
}
