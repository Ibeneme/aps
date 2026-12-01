"use client";

import { useState } from "react";
import { Check, Share2 } from "lucide-react";

export function ShareButton({
  title,
  text,
  labels,
}: {
  title: string;
  text: string;
  labels: { share: string; copied: string };
}) {
  const [copied, setCopied] = useState(false);

  const share = async () => {
    const url = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({ title, text, url });
        return;
      }
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch (err) {
      if ((err as Error).name !== "AbortError") console.error(err);
    }
  };

  return (
    <button
      type="button"
      onClick={share}
      className={`group inline-flex h-11 items-center gap-2.5 rounded-full border py-1.5 pl-1.5 pr-4 text-sm font-medium transition-all duration-200 ${
        copied
          ? "border-[#7bc490] bg-[#98d8aa]/25 text-[#111] dark:border-[#7bc490] dark:bg-[#7bc490]/20 dark:text-white"
          : "border-black/15 bg-[#f6f7f8] text-[#111] hover:border-[#7bc490] hover:bg-[#98d8aa]/15 dark:border-white/15 dark:bg-[#18181b] dark:text-white dark:hover:border-[#7bc490] dark:hover:bg-[#7bc490]/15"
      }`}
    >
      <span
        className={`grid h-8 w-8 place-items-center rounded-full transition-colors duration-200 ${
          copied
            ? "bg-[#7bc490] text-[#111]"
            : "bg-[#98d8aa] text-[#111] group-hover:bg-[#7bc490] dark:bg-[#7bc490] dark:group-hover:bg-[#98d8aa]"
        }`}
      >
        {copied ? (
          <Check aria-hidden="true" className="h-4 w-4 text-[#111]" />
        ) : (
          <Share2 aria-hidden="true" className="h-4 w-4 text-[#111]" />
        )}
      </span>
      <span
        aria-live="polite"
        className={
          copied ? "font-semibold text-[#23533a] dark:text-[#98d8aa]" : ""
        }
      >
        {copied ? labels.copied : labels.share}
      </span>
    </button>
  );
}