"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";

export function ThemeProvider({
  children,
  ...props
}: React.ComponentProps<typeof NextThemesProvider>) {
  return (
    <NextThemesProvider
      attribute="class"
      // One theme everywhere (Owen, 2026-12-08: "I don't know why Embassy has a
      // dark mode and a light mode"). Light is the face his latest UI was
      // designed in (2026-11-08), so a stored or system choice no longer applies.
      forcedTheme="light"
      defaultTheme="light"
      enableSystem={false}
      disableTransitionOnChange
      // Our own key: localhost:3000 is shared with other local projects, and a
      // generic `theme` one of them wrote used to flip this app's mode.
      storageKey="e-embassy-theme"
      {...props}
    >
      {children}
    </NextThemesProvider>
  );
}
