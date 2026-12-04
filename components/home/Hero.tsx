"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { Dictionary } from "@/lib/i18n";
import { localizePath, type Locale } from "@/lib/i18n/config";
import { buttonClasses } from "@/components/ui/Button";
import heroBg from "../../assets/images/hero.png";

gsap.registerPlugin(ScrollTrigger);

/**
 * Full-bleed background editorial hero:
 * - Full-section parallax background image with light/dark readability scrims.
 * - Small intro line, oversized tight headline with sage green accent pill.
 * - Lead copy + actions on one row, anchored above a frosted glass stat bar.
 */
export function Hero({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
  services?: { slug: string; name: string }[];
}) {
  const t = dict.home.hero;
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      // 1. Background photograph softly settles from a subtle zoom
      tl.from("[data-hero-bg-img]", {
        scale: 1.08,
        duration: 1.3,
        ease: "power2.out",
        clearProps: "transform",
      })
        // 2. Eyebrow & headline text slide up with soft fade
        .from(
          "[data-hero-eyebrow]",
          {
            y: 14,
            opacity: 0,
            duration: 0.55,
            clearProps: "transform,opacity",
          },
          "-=1.0",
        )
        .from(
          "[data-hero-title]",
          {
            y: 26,
            opacity: 0,
            duration: 0.75,
            clearProps: "transform,opacity",
          },
          "-=0.4",
        )
        // 3. Green highlight pill snaps in with a subtle rotational settle
        .from(
          "[data-hero-accent]",
          {
            scale: 0.9,
            rotation: -5,
            opacity: 0,
            duration: 0.65,
            ease: "back.out(1.6)",
            clearProps: "opacity,scale",
          },
          "-=0.45",
        )
        // 4. Lead copy & CTA buttons stagger in cleanly
        .from(
          "[data-hero-lead]",
          {
            y: 18,
            opacity: 0,
            duration: 0.6,
            stagger: 0.08,
            clearProps: "transform,opacity",
          },
          "-=0.4",
        )
        // 5. Bottom stats & arrow pill ripple in sequentially
        .from(
          "[data-hero-stat]",
          {
            y: 14,
            opacity: 0,
            duration: 0.5,
            stagger: 0.07,
            clearProps: "transform,opacity",
          },
          "-=0.45",
        );

      // Full-section scroll-linked parallax on background image
      const parallaxTarget =
        section.querySelector<HTMLElement>("[data-parallax]");
      if (parallaxTarget) {
        const speed = Number(parallaxTarget.dataset.parallax) || 14;
        gsap.fromTo(
          parallaxTarget,
          { yPercent: -speed * 0.4 },
          {
            yPercent: speed,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top top",
              end: "bottom top",
              scrub: 0.5,
              invalidateOnRefresh: true,
            },
          },
        );
      }
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[88svh] flex-col justify-between overflow-hidden bg-white text-[#111] transition-colors duration-300 dark:bg-[#111] dark:text-white"
    >
      {/* Full-bleed Parallax Background Layer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div
          data-parallax="14"
          className="absolute inset-x-0 -top-[14%] h-[128%] w-full will-change-transform"
        >
          <div data-hero-bg-img className="relative h-full w-full">
            <Image
              src={heroBg}
              alt={t.imageAlt}
              fill
              priority
              fetchPriority="high"
              placeholder="blur"
              sizes="100vw"
              quality={85}
              className="-scale-x-100 object-cover object-[28%_24%]"
            />
          </div>
        </div>

        {/* Theme-adaptive readability scrims */}
        <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/85 to-white/45 dark:from-[#111]/95 dark:via-[#111]/82 dark:to-[#111]/45" />
        <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-white/60 dark:from-[#111] dark:via-transparent dark:to-[#111]/60" />
      </div>

      {/* Foreground Content */}
      <div className="mx-auto flex w-full max-w-[1320px] flex-1 flex-col justify-between px-5 pb-12 pt-32 sm:px-8 sm:pb-16 sm:pt-36 lg:px-10 lg:pb-20 lg:pt-44">
        <div>
          {/* Intro line */}
          <p
            data-hero-eyebrow
            className="inline-flex items-center gap-2 text-base font-medium text-[#111]/85 dark:text-white/85"
          >
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-[#7bc490]"
            />
            {t.eyebrow}
          </p>

          {/* Headline */}
          <h1
            id="hero-title"
            data-hero-title
            className="mt-6 max-w-[16ch] text-[clamp(2.75rem,8.5vw,7.5rem)] font-medium leading-[0.96] tracking-[-0.045em] sm:mt-8"
          >
            <span className="sr-only">ARIAD Psychological Services — </span>
            {t.title}{" "}
            <span
              data-hero-accent
              className="inline-block -rotate-[1.5deg] rounded-[0.22em] bg-[#98d8aa] px-[0.22em] pb-[0.06em] text-[#111] transition-transform duration-300 ease-out hover:rotate-0 dark:bg-[#7bc490]"
            >
              {t.accent}
            </span>
          </h1>
        </div>

        <div className="mt-12 sm:mt-16 lg:mt-24">
          {/* Lead + actions */}
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <p
              data-hero-lead
              className="max-w-xl text-base font-medium leading-relaxed text-[#111]/80 dark:text-white/80 sm:text-lg lg:col-span-6"
            >
              {t.lead}
            </p>

            <div
              data-hero-lead
              className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center lg:col-span-6 lg:justify-end"
            >
              <Link
                href={localizePath(locale, "/contact")}
                className={`${buttonClasses("invert", "lg")} group w-full justify-center transition-transform duration-200 active:scale-[0.98] sm:w-auto`}
              >
                {t.primary}
                <ArrowUpRight
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>
              <Link
                href={localizePath(locale, "/services")}
                className={`${buttonClasses("outline-invert", "lg")} w-full justify-center bg-white/50 backdrop-blur-sm transition-transform duration-200 active:scale-[0.98] dark:bg-[#111]/50 sm:w-auto`}
              >
                {t.secondary}
              </Link>
            </div>
          </div>

          {/* Caption row: frosted stat bar left, circular arrow right */}
          <div className="mt-8 flex flex-col justify-between gap-4 rounded-2xl border border-[#111]/10 bg-white/75 p-4 backdrop-blur-md dark:border-white/15 dark:bg-[#111]/75 sm:flex-row sm:items-center sm:px-6 sm:py-5">
            <dl className="grid flex-1 grid-cols-1 divide-y divide-[#111]/10 dark:divide-white/10 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              {t.stats.map((s, idx) => (
                <div
                  key={s.label}
                  data-hero-stat
                  className={`flex flex-col gap-1 ${
                    idx === 0
                      ? "pb-3 sm:pb-0 sm:pr-6"
                      : idx === t.stats.length - 1
                        ? "pt-3 sm:pl-6 sm:pt-0"
                        : "py-3 sm:px-6 sm:py-0"
                  }`}
                >
                  <dd className="inline-flex items-center gap-2 text-xl font-medium tracking-[-0.03em] tabular-nums sm:text-2xl">
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-[#7bc490]"
                    />
                    {s.value}
                  </dd>
                  <dt className="pl-3.5 text-sm leading-snug text-[#111]/65 dark:text-white/65">
                    {s.label}
                  </dt>
                </div>
              ))}
            </dl>

            <Link
              data-hero-stat
              href={localizePath(locale, "/services")}
              aria-label={t.secondary}
              className="group grid h-12 w-full shrink-0 place-items-center rounded-full border border-[#111]/20 bg-white text-[#111] transition-all duration-300 hover:border-[#111] hover:bg-[#111] hover:text-white active:scale-95 dark:border-white/20 dark:bg-[#111] dark:text-white dark:hover:border-white dark:hover:bg-white dark:hover:text-[#111] sm:w-[4.5rem]"
            >
              <ArrowRight
                aria-hidden="true"
                className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
