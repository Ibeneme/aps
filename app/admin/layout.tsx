import type { Metadata, Viewport } from "next";
import "../globals.css";
import { AdminProvider } from "@/components/admin/AdminProvider";
import { ThemeProvider } from "@/components/theme/ThemeProvider";
import { themeInitScript } from "@/components/theme/theme-script";
import { bricolage } from "@/lib/fonts";
import { NOINDEX_ROBOTS } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "Admin", template: "%s · ARIAD Admin" },
  robots: NOINDEX_ROBOTS,
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f6f6f3" },
    { media: "(prefers-color-scheme: dark)", color: "#0a1112" },
  ],
};

/** Separate root layout for the private admin area (English UI, never indexed). */
export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={bricolage.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-dvh bg-bg font-sans text-fg antialiased">
        <ThemeProvider>
          <AdminProvider>{children}</AdminProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
