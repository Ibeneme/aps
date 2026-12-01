"use client";

import { Monitor, Moon, Sun } from "lucide-react";
import { useTheme } from "./ThemeProvider";
import type { ThemePreference } from "./theme-script";

export interface ThemeToggleLabels {
  group: string;
  light: string;
  dark: string;
  system: string;
}

const OPTIONS: {
  value: ThemePreference;
  Icon: typeof Sun;
  mobileHidden?: boolean;
}[] = [
  { value: "light", Icon: Sun },
  { value: "dark", Icon: Moon },
  { value: "system", Icon: Monitor, mobileHidden: true },
];

/** Accessible segmented control with light/dark theme support and sage green (#98d8aa / #7bc490) active accents. */
export function ThemeToggle({
  labels,
  className = "",
  tone = "default",
}: {
  labels: ThemeToggleLabels;
  className?: string;
  tone?: "default" | "overlay";
}) {
  const { theme, resolvedTheme, setTheme } = useTheme();
  const base =
    tone === "overlay"
      ? "border-[#98d8aa]/35 bg-[#111]/70 text-white backdrop-blur-sm dark:border-[#98d8aa]/30 dark:bg-[#141416]/80"
      : "border-black/10 bg-[#f6f7f8] text-[#111]/75 transition-colors duration-300 dark:border-white/10 dark:bg-[#18181b] dark:text-white/75";

  return (
    <div
      role="radiogroup"
      aria-label={labels.group}
      className={`inline-flex items-center gap-0.5 rounded-full border p-0.5 ${base} ${className}`}
    >
      {OPTIONS.map(({ value, Icon, mobileHidden }) => {
        const isChecked =
          theme === value ||
          (mobileHidden && theme === "system" && value === resolvedTheme);
        const activeCls =
          tone === "overlay"
            ? "bg-[#98d8aa] font-semibold text-[#111] shadow-sm dark:bg-[#7bc490] dark:text-[#111]"
            : "bg-[#98d8aa] font-semibold text-[#111] shadow-sm dark:bg-[#7bc490] dark:text-[#111]";

        return (
          <button
            key={value}
            type="button"
            role="radio"
            aria-checked={isChecked}
            aria-label={labels[value]}
            title={labels[value]}
            onClick={() => setTheme(value)}
            className={`grid h-8 w-8 place-items-center rounded-full transition-all duration-200 md:h-7 md:w-7 ${
              mobileHidden ? "hidden md:grid" : ""
            } ${
              isChecked
                ? activeCls
                : "text-[#111]/70 hover:bg-[#98d8aa]/25 hover:text-[#23533a] dark:text-white/70 dark:hover:bg-[#7bc490]/20 dark:hover:text-[#98d8aa]"
            }`}
          >
            <Icon aria-hidden className="h-3.5 w-3.5" strokeWidth={2} />
          </button>
        );
      })}
    </div>
  );
}