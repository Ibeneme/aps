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

const OPTIONS: { value: ThemePreference; Icon: typeof Sun }[] = [
  { value: "light", Icon: Sun },
  { value: "dark", Icon: Moon },
  { value: "system", Icon: Monitor },
];

/** Accessible segmented control: Light / Dark / System. */
export function ThemeToggle({
  labels,
  className = "",
  tone = "default",
}: {
  labels: ThemeToggleLabels;
  className?: string;
  tone?: "default" | "overlay";
}) {
  const { theme, setTheme } = useTheme();
  const base =
    tone === "overlay"
      ? "border-white/25 bg-white/10 text-white"
      : "border-line bg-surface text-muted";

  return (
    <div
      role="radiogroup"
      aria-label={labels.group}
      className={`inline-flex items-center gap-0.5 rounded-full border p-0.5 ${base} ${className}`}
    >
      {OPTIONS.map(({ value, Icon }) => {
        const active = theme === value;
        const activeCls =
          tone === "overlay" ? "bg-white text-[#0d1a1b]" : "bg-fg text-bg";
        return (
          <button
            key={value}
            type="button"
            role="radio"
            aria-checked={active}
            aria-label={labels[value]}
            title={labels[value]}
            onClick={() => setTheme(value)}
            className={`grid h-7 w-7 place-items-center rounded-full transition-colors duration-200 ${
              active ? activeCls : "hover:text-current hover:opacity-100 opacity-75"
            }`}
          >
            <Icon aria-hidden className="h-3.5 w-3.5" strokeWidth={2} />
          </button>
        );
      })}
    </div>
  );
}
