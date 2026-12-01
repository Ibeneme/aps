"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";

export interface ServiceRow {
  href: string;
  name: string;
  short: string;
  image?: StaticImageData | string;
}

/**
 * Full-width Services slider:
 * - Edge-to-edge full-bleed layout in light (#fff) and dark (#111) modes with borderless service cards.
 * - Top: label + large headline (left), lead copy (right).
 * - Bottom: big "01 /08" counter with prev / next buttons (left), full-bleed swipeable cards (right).
 */
export function ServicesShowcase({
  id = "services-title",
  label,
  title,
  lead,
  rows,
  allLabel,
  allHref,
  prevLabel = "Previous",
  nextLabel = "Next",
}: {
  id?: string;
  label: string;
  title: string;
  lead?: string;
  rows: ServiceRow[];
  allLabel: string;
  allHref: string;
  prevLabel?: string;
  nextLabel?: string;
}) {
  const trackRef = useRef<HTMLUListElement>(null);
  const [index, setIndex] = useState(0);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const update = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const cards = Array.from(el.children) as HTMLElement[];
    if (!cards.length) return;
    let best = 0;
    let bestDist = Infinity;
    cards.forEach((c, i) => {
      const d = Math.abs(c.offsetLeft - el.scrollLeft - cards[0].offsetLeft);
      if (d < bestDist) {
        bestDist = d;
        best = i;
      }
    });
    setIndex(Math.min(best, rows.length - 1));
    setAtStart(el.scrollLeft <= 4);
    setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 4);
  }, [rows.length]);

  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [update]);

  const scrollByCard = (dir: 1 | -1) => {
    const el = trackRef.current;
    const first = el?.firstElementChild as HTMLElement | null;
    if (!el || !first) return;
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    el.scrollBy({
      left: dir * (first.offsetWidth + 20),
      behavior: reduce ? "auto" : "smooth",
    });
  };

  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <section
      id="services"
      aria-labelledby={id}
      className="w-full overflow-x-clip bg-white py-16 text-[#111] transition-colors duration-300 dark:bg-[#111] dark:text-white sm:py-24 lg:py-28"
    >
      {/* Full-width Header Row */}
      <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="inline-flex items-center gap-2 rounded-full bg-[#111]/[0.05] px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#1f5c31] dark:bg-white/[0.08] dark:text-[#98d8aa]">
              <span
                aria-hidden
                className="h-1.5 w-1.5 rounded-full bg-[#7bc490]"
              />
              {label}
            </p>
            <h2
              id={id}
              className="mt-5 max-w-[20ch] text-[clamp(2rem,4.5vw,3.75rem)] font-medium leading-[1.05] tracking-[-0.035em] text-[#111] dark:text-white"
            >
              {title}
            </h2>
          </div>
          {lead && (
            <p className="max-w-sm text-sm leading-relaxed text-[#111]/70 dark:text-white/70 sm:text-base lg:col-span-4 lg:justify-self-end">
              {lead}
            </p>
          )}
        </div>
      </div>

      {/* Full-width Counter + Edge-to-Edge Slider Track */}
      <div className="mt-12 grid w-full gap-8 lg:mt-16 lg:grid-cols-12 lg:gap-10">
        {/* Left Counter & Navigation Controls */}
        <div className="flex items-end justify-between gap-6 px-5 sm:px-8 lg:col-span-3 lg:flex-col lg:items-start lg:justify-between lg:pl-12 lg:pr-0 xl:pl-16">
          <p
            aria-live="polite"
            className="flex items-baseline gap-2 tabular-nums"
          >
            <span className="text-7xl font-medium leading-none tracking-[-0.05em] text-[#111] dark:text-white sm:text-8xl">
              {pad(index + 1)}
            </span>
            <span className="text-lg text-[#111]/50 dark:text-white/50">
              /{pad(rows.length)}
            </span>
          </p>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => scrollByCard(-1)}
              disabled={atStart}
              aria-label={prevLabel}
              className="grid h-12 w-12 place-items-center rounded-full bg-[#111]/[0.06] text-[#111] transition-colors hover:bg-[#111] hover:text-white disabled:pointer-events-none disabled:opacity-35 dark:bg-white/[0.08] dark:text-white dark:hover:bg-white dark:hover:text-[#111]"
            >
              <ArrowLeft aria-hidden className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollByCard(1)}
              disabled={atEnd}
              aria-label={nextLabel}
              className="grid h-12 w-12 place-items-center rounded-full bg-[#98d8aa] text-[#111] transition-colors hover:bg-[#7bc490] disabled:pointer-events-none disabled:opacity-35 dark:bg-[#7bc490] dark:hover:bg-[#98d8aa]"
            >
              <ArrowRight aria-hidden className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Right Full-Bleed Horizontal Track */}
        <ul
          ref={trackRef}
          onScroll={update}
          className="relative flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:px-8 lg:col-span-9 lg:pl-0 lg:pr-12 xl:pr-16 [&::-webkit-scrollbar]:hidden"
        >
          {rows.map((row, i) => {
            const photo = i % 2 === 1 && row.image;
            return (
              <li
                key={row.href}
                className="h-[23rem] w-[min(80vw,18.5rem)] shrink-0 snap-start sm:h-[25rem]"
              >
                <Link
                  href={row.href}
                  className="group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl bg-[#18181b] p-6 text-white transition-transform duration-300 hover:-translate-y-1 dark:bg-[#1a1d1b]"
                >
                  {photo && (
                    <>
                      <Image
                        src={row.image as StaticImageData | string}
                        alt=""
                        fill
                        sizes="300px"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <span
                        aria-hidden
                        className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/15"
                      />
                    </>
                  )}

                  <span className="relative flex items-center justify-between gap-3">
                    <span className="font-mono text-sm text-white/75">
                      {pad(i + 1)}
                    </span>
                    <span className="grid h-9 w-9 place-items-center rounded-full bg-white/10 text-white transition-all duration-300 group-hover:rotate-45 group-hover:bg-[#98d8aa] group-hover:text-[#111]">
                      <ArrowUpRight aria-hidden className="h-4 w-4" />
                    </span>
                  </span>

                  <span className="relative block">
                    <span
                      className={`block break-words font-medium tracking-[-0.03em] text-white ${
                        photo ? "text-2xl" : "text-3xl leading-[1.1]"
                      }`}
                    >
                      {row.name}
                    </span>
                    <span
                      className={`mt-3 block text-sm leading-relaxed text-white/80 ${
                        photo ? "line-clamp-2" : "line-clamp-4"
                      }`}
                    >
                      {row.short}
                    </span>
                  </span>
                </Link>
              </li>
            );
          })}

          {/* All services */}
          <li className="h-[23rem] w-[min(80vw,18.5rem)] shrink-0 snap-start sm:h-[25rem]">
            <Link
              href={allHref}
              className="group flex h-full flex-col justify-between rounded-3xl bg-[#98d8aa] p-6 text-[#111] transition-all duration-300 hover:-translate-y-1 hover:bg-[#7bc490] dark:bg-[#7bc490] dark:hover:bg-[#98d8aa]"
            >
              <span className="grid h-9 w-9 place-items-center self-end rounded-full bg-[#111] text-white transition-transform duration-300 group-hover:rotate-45">
                <ArrowUpRight aria-hidden className="h-4 w-4" />
              </span>
              <span className="block text-3xl font-medium leading-[1.1] tracking-[-0.03em] text-[#111]">
                {allLabel}
              </span>
            </Link>
          </li>
        </ul>
      </div>
    </section>
  );
}
