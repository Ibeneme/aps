"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ExternalLink, LogOut, Plus } from "lucide-react";
import { media } from "@/content/media";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { ConfirmDialog } from "./ConfirmDialog";
import { useAdmin } from "./AdminProvider";

const THEME_LABELS = {
  group: "Color theme",
  light: "Light",
  dark: "Dark",
  system: "System",
};

export function AdminShell({
  children,
  title,
  actions,
}: {
  children: React.ReactNode;
  title: string;
  actions?: React.ReactNode;
}) {
  const { email, signOut } = useAdmin();
  const pathname = usePathname();
  const [confirmOut, setConfirmOut] = useState(false);

  const nav = [
    { href: "/admin/dashboard", label: "Dashboard" },
    { href: "/admin/posts/new", label: "New post" },
  ];

  return (
    <div className="min-h-dvh bg-[#f6f7f8] text-[#111] transition-colors duration-300 dark:bg-[#111] dark:text-white">
      <header className="sticky top-0 z-40 border-b border-black/10 bg-white/90 backdrop-blur-md transition-colors duration-300 dark:border-white/10 dark:bg-[#141416]/90">
        <div className="mx-auto flex h-16 max-w-[1400px] items-center gap-4 px-4 sm:px-6">
          <Link
            href="/admin/dashboard"
            className="group flex items-center gap-2.5"
          >
            <span className="grid h-9 w-9 place-items-center overflow-hidden rounded-full border border-black/10 bg-[#98d8aa]/25 transition-colors group-hover:border-[#7bc490] dark:border-white/10 dark:bg-[#7bc490]/15">
              <Image
                src={media.logoMark}
                alt=""
                width={26}
                height={26}
                className="h-[26px] w-[26px] object-contain"
              />
            </span>
            <span className="flex items-center gap-2 font-semibold tracking-[-0.02em] text-[#111] dark:text-white">
              <span>ARIAD Admin</span>
              <span className="hidden rounded-full bg-[#98d8aa]/30 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#23533a] dark:bg-[#7bc490]/20 dark:text-[#98d8aa] sm:inline-block">
                CMS
              </span>
            </span>
          </Link>

          <nav
            aria-label="Admin"
            className="ml-4 hidden items-center gap-1.5 md:flex"
          >
            {nav.map((n) => {
              const active = pathname === n.href;
              return (
                <Link
                  key={n.href}
                  href={n.href}
                  aria-current={active ? "page" : undefined}
                  className={`rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors ${
                    active
                      ? "bg-[#98d8aa]/35 text-[#23533a] dark:bg-[#7bc490]/25 dark:text-[#98d8aa]"
                      : "text-[#111]/70 hover:bg-black/5 hover:text-[#111] dark:text-white/70 dark:hover:bg-white/5 dark:hover:text-white"
                  }`}
                >
                  {n.label}
                </Link>
              );
            })}
          </nav>

          <div className="ml-auto flex items-center gap-2">
            <a
              href="/en"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden h-9 items-center gap-1.5 rounded-full border border-black/10 bg-[#f6f7f8] px-3.5 text-sm font-medium text-[#111] transition-colors hover:border-[#7bc490] hover:bg-[#98d8aa]/20 dark:border-white/10 dark:bg-[#18181b] dark:text-white dark:hover:border-[#98d8aa] dark:hover:bg-[#7bc490]/15 sm:inline-flex"
            >
              View site <ExternalLink aria-hidden className="h-3.5 w-3.5" />
            </a>
            <ThemeToggle labels={THEME_LABELS} />
            <span className="hidden rounded-full bg-[#98d8aa]/20 px-3 py-1 text-xs font-medium text-[#23533a] dark:bg-[#7bc490]/15 dark:text-[#98d8aa] lg:inline">
              {email}
            </span>
            <button
              type="button"
              onClick={() => setConfirmOut(true)}
              className="inline-flex h-9 items-center gap-1.5 rounded-full border border-black/10 bg-white px-3.5 text-sm font-medium text-[#111] transition-colors hover:border-red-500/50 hover:bg-red-500/10 hover:text-red-600 dark:border-white/10 dark:bg-[#18181b] dark:text-white dark:hover:border-red-400/50 dark:hover:text-red-400"
            >
              <LogOut aria-hidden className="h-4 w-4" />
              <span className="hidden sm:inline">Log out</span>
            </button>
          </div>
        </div>
      </header>

      <main
        id="main"
        className="mx-auto max-w-[1400px] px-4 py-8 sm:px-6 sm:py-10"
      >
        <div className="rounded-3xl border border-black/10 bg-white p-6 transition-colors duration-300 dark:border-white/10 dark:bg-[#141416] sm:p-8">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-black/10 pb-6 dark:border-white/10">
            <div className="space-y-2">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#98d8aa]/30 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#23533a] dark:bg-[#7bc490]/20 dark:text-[#98d8aa]">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-[#7bc490]"
                />
                Workspace
              </span>
              <h1 className="text-h2 text-[#111] dark:text-white">{title}</h1>
            </div>

            <div className="flex flex-wrap gap-2">
              {actions ?? (
                <Link
                  href="/admin/posts/new"
                  className="inline-flex h-11 items-center gap-2 rounded-full bg-[#111] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#98d8aa] hover:text-[#111] dark:bg-white dark:text-[#111] dark:hover:bg-[#7bc490]"
                >
                  <Plus aria-hidden className="h-4 w-4" /> New post
                </Link>
              )}
            </div>
          </div>
          {children}
        </div>
      </main>

      <ConfirmDialog
        open={confirmOut}
        title="Log out?"
        body="You'll need to sign in again to manage posts and inquiries."
        confirmLabel="Log out"
        onConfirm={signOut}
        onClose={() => setConfirmOut(false)}
      />
    </div>
  );
}
