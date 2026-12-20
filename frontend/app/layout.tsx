import type { Metadata, Viewport } from "next";
import { TerminalShell } from "@/components/layout/TerminalShell";
// Kit tokens first: their Google Fonts @import must stay at the top of the CSS.
import "./tokens.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "HalalBurg Terminal",
  description: "Shariah-compliant financial analysis and portfolio terminal",
};

// Browser bar colour. theme.js changes it when the theme changes.
export const viewport: Viewport = {
  themeColor: "#F4F1E8",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // theme.js sets data-theme on <html> before React hydrates.
    <html lang="en" className="h-full antialiased" suppressHydrationWarning>
      <head>
        {/* The theme must apply before the first paint, so this script is not async. */}
        {/* eslint-disable-next-line @next/next/no-sync-scripts */}
        <script src="/theme.js" />
      </head>
      <body className="h-full">
        <TerminalShell>{children}</TerminalShell>
      </body>
    </html>
  );
}
