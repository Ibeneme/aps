"use client";

import { useEffect, useRef } from "react";
import { AlertTriangle, Loader2 } from "lucide-react";

/** Native <dialog> confirmation (focus trap, Esc and backdrop handled by the browser). */
export function ConfirmDialog({
  open,
  title,
  body,
  confirmLabel,
  cancelLabel = "Cancel",
  busy,
  tone = "danger",
  onConfirm,
  onClose,
}: {
  open: boolean;
  title: string;
  body: React.ReactNode;
  confirmLabel: string;
  cancelLabel?: string;
  busy?: boolean;
  tone?: "danger" | "default";
  onConfirm: () => void;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
      className="m-auto w-[min(92vw,440px)] rounded-3xl border border-black/10 bg-white p-0 text-[#111] shadow-xl backdrop:bg-black/60 backdrop:backdrop-blur-xs transition-colors duration-300 dark:border-white/10 dark:bg-[#141416] dark:text-white"
    >
      <div className="p-7 sm:p-8">
        <div className="flex items-center justify-between gap-3">
          <span
            aria-hidden
            className={`grid h-12 w-12 place-items-center rounded-2xl ${
              tone === "danger"
                ? "bg-red-500/15 text-red-600 dark:bg-red-500/20 dark:text-red-400"
                : "bg-[#98d8aa]/30 text-[#23533a] dark:bg-[#7bc490]/20 dark:text-[#98d8aa]"
            }`}
          >
            <AlertTriangle className="h-6 w-6" />
          </span>
          <span
            className={`rounded-full px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] ${
              tone === "danger"
                ? "bg-red-500/10 text-red-600 dark:bg-red-500/15 dark:text-red-400"
                : "bg-[#98d8aa]/30 text-[#23533a] dark:bg-[#7bc490]/20 dark:text-[#98d8aa]"
            }`}
          >
            {tone === "danger" ? "Confirm Action" : "Confirmation"}
          </span>
        </div>

        <h2 className="mt-6 text-2xl font-semibold tracking-[-0.025em] text-[#111] dark:text-white">
          {title}
        </h2>
        <div className="mt-2.5 text-sm leading-relaxed text-[#111]/75 dark:text-white/75 sm:text-base">
          {body}
        </div>

        <div className="mt-8 flex gap-3 border-t border-black/10 pt-6 dark:border-white/10">
          <button
            type="button"
            onClick={onClose}
            className="h-11 flex-1 rounded-full border border-black/10 bg-[#f6f7f8] text-sm font-medium text-[#111] transition-colors hover:bg-black/5 dark:border-white/10 dark:bg-[#18181b] dark:text-white dark:hover:bg-white/10"
          >
            {cancelLabel}
          </button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={busy}
            className={`inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-full text-sm font-semibold transition-colors disabled:opacity-60 ${
              tone === "danger"
                ? "bg-red-600 text-white hover:bg-red-700 dark:bg-red-500 dark:hover:bg-red-400"
                : "bg-[#111] text-white hover:bg-[#98d8aa] hover:text-[#111] dark:bg-white dark:text-[#111] dark:hover:bg-[#7bc490]"
            }`}
          >
            {busy && <Loader2 aria-hidden className="h-4 w-4 animate-spin" />}
            {confirmLabel}
          </button>
        </div>
      </div>
    </dialog>
  );
}
