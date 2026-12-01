"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Check, ChevronDown } from "lucide-react";

export type SelectOption = {
  value: string;
  label: string;
  description?: string;
};

export function Select({
  name,
  value,
  onChange,
  options,
  placeholder = "Select an option",
  required = false,
  id,
}: {
  name?: string;
  value: string;
  onChange: (value: string) => void;
  options: SelectOption[];
  placeholder?: string;
  required?: boolean;
  id?: string;
}) {
  const [open, setOpen] = useState(false);
  const autoId = useId();
  const buttonId = id ?? autoId;
  const containerRef = useRef<HTMLDivElement>(null);

  const selected = options.find((opt) => opt.value === value);

  useEffect(() => {
    if (!open) return;

    function handleOutsideClick(e: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    }

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpen(false);
      }
    }

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  return (
    <div ref={containerRef} className="relative w-full">
      {name && (
        <input type="hidden" name={name} value={value} required={required} />
      )}

      <button
        id={buttonId}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className={`flex h-12 w-full items-center justify-between gap-3 rounded-2xl border px-4 text-left text-sm transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#7bc490] ${
          open
            ? "border-[#7bc490] bg-white text-[#111] dark:bg-[#18181b] dark:text-white"
            : "border-black/15 bg-white text-[#111] hover:border-[#7bc490]/70 dark:border-white/15 dark:bg-[#18181b] dark:text-white dark:hover:border-[#7bc490]/60"
        }`}
      >
        <span
          className={
            selected
              ? "truncate font-medium text-[#111] dark:text-white"
              : "truncate text-[#111]/45 dark:text-white/45"
          }
        >
          {selected ? selected.label : placeholder}
        </span>
        <ChevronDown
          aria-hidden="true"
          className={`h-4 w-4 shrink-0 text-[#2e6f40] transition-transform duration-200 dark:text-[#98d8aa] ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {open && (
        <ul
          role="listbox"
          aria-labelledby={buttonId}
          className="absolute left-0 right-0 z-30 mt-2 max-h-64 overflow-y-auto rounded-2xl border border-black/10 bg-white p-1.5 text-[#111] shadow-xl dark:border-white/10 dark:bg-[#18181b] dark:text-white"
        >
          {options.map((opt) => {
            const isSelected = opt.value === value;
            return (
              <li key={opt.value} role="option" aria-selected={isSelected}>
                <button
                  type="button"
                  onClick={() => {
                    onChange(opt.value);
                    setOpen(false);
                  }}
                  className={`flex w-full items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-left text-sm transition-colors ${
                    isSelected
                      ? "bg-[#98d8aa] font-semibold text-[#111] dark:bg-[#7bc490]"
                      : "text-[#111]/85 hover:bg-[#98d8aa]/20 dark:text-white/85 dark:hover:bg-[#7bc490]/15"
                  }`}
                >
                  <span className="min-w-0">
                    <span className="block truncate">{opt.label}</span>
                    {opt.description && (
                      <span className="block truncate text-xs opacity-70">
                        {opt.description}
                      </span>
                    )}
                  </span>
                  {isSelected && (
                    <Check
                      aria-hidden="true"
                      className="h-4 w-4 shrink-0 text-[#111]"
                    />
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
