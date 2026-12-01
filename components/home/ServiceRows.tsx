"use client";

import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ArrowUpRight } from "lucide-react";

export interface ServiceRow {
  href: string;
  name: string;
  short: string;
  image: StaticImageData;
}

/**
 * Service list rows with a cursor-following image preview on desktop
 * (reference: "Professional Climate Services"). Rows are plain links — the
 * preview is decorative, so keyboard/touch users lose nothing.
 */
export function ServiceRows({ rows }: { rows: ServiceRow[] }) {
  const listRef = useRef<HTMLUListElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<number | null>(null);

  useEffect(() => {
    const list = listRef.current;
    const preview = previewRef.current;
    if (!list || !preview) return;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine) and (min-width: 1024px)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!fine.matches) return;

    const xTo = gsap.quickTo(preview, "x", { duration: reduce.matches ? 0 : 0.55, ease: "power3.out" });
    const yTo = gsap.quickTo(preview, "y", { duration: reduce.matches ? 0 : 0.55, ease: "power3.out" });

    const onMove = (e: PointerEvent) => {
      const rect = list.getBoundingClientRect();
      xTo(e.clientX - rect.left - preview.offsetWidth / 2);
      yTo(e.clientY - rect.top - preview.offsetHeight / 2);
    };
    list.addEventListener("pointermove", onMove);
    return () => list.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <div className="relative">
      <ul
        ref={listRef}
        className="relative border-t border-line"
        onPointerLeave={() => setActive(null)}
        data-reveal-group
      >
        {rows.map((row, i) => (
          <li key={row.href} className="border-b border-line">
            <Link
              href={row.href}
              onPointerEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              onBlur={() => setActive(null)}
              className="group relative grid grid-cols-[auto_1fr_auto] items-center gap-5 rounded-2xl px-2 py-7 transition-colors duration-300 hover:bg-signal hover:text-signal-fg focus-visible:bg-signal focus-visible:text-signal-fg sm:gap-8 sm:px-5"
            >
              <span className="tabular w-8 text-sm text-subtle group-hover:text-signal-fg/70">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span>
                <span className="block text-2xl font-medium tracking-[-0.03em] sm:text-[2rem]">{row.name}</span>
                <span className="mt-1.5 block max-w-xl text-[0.9375rem] text-muted group-hover:text-signal-fg/75">
                  {row.short}
                </span>
              </span>
              <span className="grid h-11 w-11 place-items-center rounded-full border border-line transition-all duration-300 group-hover:rotate-45 group-hover:border-signal-fg group-hover:bg-signal-fg group-hover:text-signal">
                <ArrowUpRight aria-hidden className="h-5 w-5" />
              </span>
            </Link>
          </li>
        ))}
      </ul>

      <div
        ref={previewRef}
        aria-hidden
        className={`pointer-events-none absolute left-0 top-0 z-10 hidden aspect-[4/3] w-[320px] overflow-hidden rounded-2xl border border-line bg-surface-2 transition-[opacity,scale] duration-300 lg:block ${
          active === null ? "scale-90 opacity-0" : "scale-100 opacity-100"
        }`}
      >
        {rows.map((row, i) => (
          <Image
            key={row.href}
            src={row.image}
            alt=""
            fill
            sizes="320px"
            className={`object-cover transition-opacity duration-300 ${active === i ? "opacity-100" : "opacity-0"}`}
          />
        ))}
      </div>
    </div>
  );
}
