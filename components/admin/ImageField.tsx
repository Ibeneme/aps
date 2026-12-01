"use client";

import { useId, useRef, useState } from "react";
import { ImageIcon, Loader2, Trash2, Upload } from "lucide-react";
import { ALLOWED_IMAGE_TYPES, MAX_IMAGE_BYTES, validateImageFile, type UploadFolder } from "@/lib/uploads";
import { uploadImage } from "@/lib/client/upload";
import { useAdmin } from "./AdminProvider";

/** Image picker that uploads straight to Supabase Storage with live progress. */
export function ImageField({
  label,
  hint,
  value,
  folder,
  onChange,
  aspect = "aspect-[16/9]",
}: {
  label: string;
  hint?: string;
  value: string;
  folder: UploadFolder;
  onChange: (url: string) => void;
  aspect?: string;
}) {
  const { token } = useAdmin();
  const inputRef = useRef<HTMLInputElement>(null);
  const [progress, setProgress] = useState<number | null>(null);
  const [error, setError] = useState("");
  const [dragging, setDragging] = useState(false);
  const id = useId();

  const handle = async (file: File | undefined) => {
    if (!file || !token) return;
    const invalid = validateImageFile(file);
    if (invalid) {
      setError(invalid);
      return;
    }
    setError("");
    setProgress(0);
    try {
      const url = await uploadImage(file, { folder, token, onProgress: setProgress });
      onChange(url);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Upload failed.");
    } finally {
      setProgress(null);
    }
  };

  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between gap-2">
        <p id={`${id}-label`} className="text-sm font-semibold text-[#111] dark:text-white">
          {label}
        </p>
        {value && (
          <span className="rounded-full bg-[#98d8aa]/30 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#23533a] dark:bg-[#7bc490]/20 dark:text-[#98d8aa]">
            Attached
          </span>
        )}
      </div>

      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          void handle(e.dataTransfer.files?.[0]);
        }}
        className={`relative ${aspect} overflow-hidden rounded-2xl border transition-colors duration-200 ${
          dragging
            ? "border-[#7bc490] bg-[#98d8aa]/25 dark:border-[#98d8aa] dark:bg-[#7bc490]/20"
            : "border-dashed border-black/15 bg-[#f6f7f8] dark:border-white/15 dark:bg-[#18181b]"
        }`}
      >
        {value ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={value} alt="" className="absolute inset-0 h-full w-full object-cover" />
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 p-4 text-center text-sm text-[#111]/75 dark:text-white/75">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-[#98d8aa]/30 text-[#23533a] dark:bg-[#7bc490]/20 dark:text-[#98d8aa]">
              <ImageIcon aria-hidden className="h-5 w-5" />
            </span>
            <span className="font-medium text-[#111] dark:text-white">
              Drop an image or choose a file
            </span>
            <span className="font-mono text-xs text-[#111]/60 dark:text-white/60">
              JPEG, PNG, WebP, GIF, AVIF · max {Math.round(MAX_IMAGE_BYTES / 1024 / 1024)} MB
            </span>
          </div>
        )}

        {progress !== null && (
          <div
            className="absolute inset-x-0 bottom-0 border-t border-black/10 bg-white/95 p-3 backdrop-blur-xs dark:border-white/10 dark:bg-[#141416]/95"
            role="status"
            aria-live="polite"
          >
            <div className="flex items-center gap-3 text-xs font-medium text-[#111] dark:text-white">
              <Loader2
                aria-hidden
                className="h-3.5 w-3.5 animate-spin text-[#23533a] dark:text-[#98d8aa]"
              />
              <div className="h-2 flex-1 overflow-hidden rounded-full bg-black/10 dark:bg-white/10">
                <div
                  className="h-full rounded-full bg-[#98d8aa] transition-[width] dark:bg-[#7bc490]"
                  style={{ width: `${Math.round(progress * 100)}%` }}
                />
              </div>
              <span className="tabular w-10 text-right font-mono text-[#23533a] dark:text-[#98d8aa]">
                {Math.round(progress * 100)}%
              </span>
            </div>
          </div>
        )}
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          disabled={progress !== null}
          aria-describedby={`${id}-label`}
          className="inline-flex h-9 items-center gap-1.5 rounded-full border border-black/10 bg-white px-3.5 text-sm font-medium text-[#111] transition-colors hover:border-[#7bc490] hover:bg-[#98d8aa]/20 disabled:opacity-50 dark:border-white/10 dark:bg-[#141416] dark:text-white dark:hover:border-[#98d8aa] dark:hover:bg-[#7bc490]/15"
        >
          <Upload aria-hidden className="h-4 w-4 text-[#23533a] dark:text-[#98d8aa]" />
          {value ? "Replace" : "Upload"}
        </button>

        {value && (
          <button
            type="button"
            onClick={() => onChange("")}
            className="inline-flex h-9 items-center gap-1.5 rounded-full border border-black/10 bg-white px-3.5 text-sm font-medium text-[#111]/75 transition-colors hover:border-red-500/50 hover:bg-red-500/10 hover:text-red-600 dark:border-white/10 dark:bg-[#141416] dark:text-white/75 dark:hover:border-red-400/50 dark:hover:text-red-400"
          >
            <Trash2 aria-hidden className="h-4 w-4" /> Remove
          </button>
        )}
      </div>

      {hint && <p className="text-xs text-[#111]/65 dark:text-white/65">{hint}</p>}

      {error && (
        <p role="alert" className="text-sm font-medium text-red-600 dark:text-red-400">
          {error}
        </p>
      )}

      <input
        ref={inputRef}
        type="file"
        accept={ALLOWED_IMAGE_TYPES.join(",")}
        hidden
        onChange={(e) => {
          void handle(e.target.files?.[0]);
          e.target.value = "";
        }}
      />
    </div>
  );
}