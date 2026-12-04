"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Layers, ShieldCheck, Users } from "lucide-react";
import type { Dictionary } from "@/lib/i18n";
import { Container } from "@/components/ui/Container";

gsap.registerPlugin(ScrollTrigger);

const MISSION_IMAGE_URL =
  "https://images.unsplash.com/photo-1580377968154-e234b38fcf9d?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D";

const STAT_META = [
  {
    icon: Layers,
    badge: "Clinical Scope",
    detail: "ADHD, Autism, Learning, Neuropsych & more",
    featured: true,
  },
  {
    icon: Users,
    badge: "Direct Guidance",
    detail: "Dedicated clinician walkthrough & written plan",
    featured: false,
  },
  {
    icon: ShieldCheck,
    badge: "Care Standard",
    detail: "Strengths-based, private & judgment-free",
    featured: false,
  },
];

/** Split the statement into words so GSAP can brighten them on scroll. Text stays fully in the DOM. */
function Words({ text, className = "" }: { text: string; className?: string }) {
  return (
    <>
      {text.split(/(\s+)/).map((part, i) =>
        /^\s+$/.test(part) ? (
          part
        ) : (
          <span key={i} data-word className={className}>
            {part}
          </span>
        ),
      )}
    </>
  );
}

/** Editorial mission section with split-column narrative, parallax visual, and animated metric rows. */
export function Mission({ dict }: { dict: Dictionary }) {
  const t = dict.home.mission;
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // 1. Split header entrance (left badge + right statement)
      gsap.from("[data-mission-header]", {
        y: 24,
        opacity: 0,
        duration: 0.75,
        stagger: 0.12,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: section,
          start: "top 82%",
          once: true,
        },
      });

      // 2. Smooth scroll-linked parallax on the mission image
      const parallaxTarget =
        section.querySelector<HTMLElement>("[data-parallax]");
      const triggerEl =
        section.querySelector<HTMLElement>("[data-parallax-container]") ??
        parallaxTarget;

      if (parallaxTarget && triggerEl) {
        const speed = Number(parallaxTarget.dataset.parallax) || 10;
        gsap.fromTo(
          parallaxTarget,
          { yPercent: -speed },
          {
            yPercent: speed,
            ease: "none",
            scrollTrigger: {
              trigger: triggerEl,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.5,
              invalidateOnRefresh: true,
            },
          },
        );
      }

      // 3. Staggered slide-in + hairline expansion + count-up for the metric rows
      gsap.from("[data-mission-row]", {
        y: 26,
        opacity: 0,
        duration: 0.7,
        stagger: 0.14,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: "[data-mission-stats]",
          start: "top 84%",
          once: true,
        },
      });

      gsap.from("[data-mission-line]", {
        scaleX: 0,
        transformOrigin: "left center",
        duration: 0.85,
        stagger: 0.14,
        ease: "power3.out",
        scrollTrigger: {
          trigger: "[data-mission-stats]",
          start: "top 84%",
          once: true,
        },
      });

      section
        .querySelectorAll<HTMLElement>("[data-count-val]")
        .forEach((el) => {
          const raw = el.dataset.countVal ?? "";
          const match = raw.match(/^(\d+)(\D*)$/);
          if (!match) return;
          const target = Number(match[1]);
          const suffix = match[2] ?? "";
          const counter = { val: 0 };

          gsap.to(counter, {
            val: target,
            duration: 1.25,
            ease: "power2.out",
            scrollTrigger: {
              trigger: "[data-mission-stats]",
              start: "top 84%",
              once: true,
            },
            onUpdate: () => {
              el.textContent = `${Math.round(counter.val)}${suffix}`;
            },
          });
        });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="mission-title"
      className="relative overflow-x-clip border-b border-black/10 bg-white py-20 text-[#111] transition-colors duration-300 dark:border-white/10 dark:bg-[#111] dark:text-white sm:py-28 lg:py-36"
    >
      <Container className="relative space-y-14 sm:space-y-20">
        {/* Top Editorial Split Header: Left Eyebrow + Right Statement */}
        <div className="grid items-start gap-6 lg:grid-cols-12 lg:gap-10">
          <div data-mission-header className="lg:col-span-4">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-black/10 bg-[#111]/[0.03] px-3.5 py-1.5 dark:border-white/10 dark:bg-white/[0.04]">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-[#7bc490]"
              />
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#2e6f40] dark:text-[#98d8aa]">
                {t.label}
              </span>
            </div>
          </div>

          <h2
            id="mission-title"
            data-mission-header
            className="text-statement text-[#111] dark:text-white lg:col-span-8"
            data-scrub-text
          >
            <Words text={t.strong} />{" "}
            <Words
              text={t.soft}
              className="text-[#111]/55 dark:text-white/55"
            />
          </h2>
        </div>

        {/* Full-Width Parallax Visual */}
        <div
          data-parallax-container
          className="group relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-black/10 bg-[#111]/5 dark:border-white/10 dark:bg-white/5 sm:aspect-[21/9] sm:rounded-3xl"
          data-reveal
        >
          <div
            data-parallax="10"
            className="absolute inset-x-0 -top-[14%] h-[128%] w-full will-change-transform"
          >
            <Image
              src={MISSION_IMAGE_URL}
              alt={t.label}
              fill
              unoptimized
              sizes="(min-width: 1280px) 1240px, 100vw"
              className="object-cover object-[50%_25%] transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-t from-black/30 via-transparent to-transparent"
          />
        </div>

        {/* Bottom Split Layout: Sticky Pillar Intro Left + Interactive Architectural Metric Rows Right */}
        <div
          data-mission-stats
          className="grid items-start gap-10 pt-2 lg:grid-cols-12 lg:gap-12"
        >
          {/* Left Sticky Summary Column */}
          <div className="space-y-4 lg:sticky lg:top-32 lg:col-span-4">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#2e6f40] dark:text-[#98d8aa]">
              By the numbers
            </p>
            <h3 className="text-2xl font-medium tracking-[-0.03em] text-[#111] dark:text-white sm:text-3xl">
              Built around clarity, direct feedback, and respect.
            </h3>
            <p className="text-sm leading-relaxed text-[#111]/65 dark:text-white/65">
              Every evaluation combines gold-standard clinical testing with
              practical, everyday recommendations you can act on immediately.
            </p>
          </div>

          {/* Right Interactive Metric Rows */}
          <div className="divide-y divide-black/10 border-y border-black/10 dark:divide-white/10 dark:border-white/10 lg:col-span-8">
            {t.stats.map((s, idx) => {
              const meta = STAT_META[idx] ?? STAT_META[0];
              const Icon = meta.icon;
              const isFeatured = meta.featured;

              return (
                <div
                  key={s.label}
                  data-mission-row
                  className={`group relative grid grid-cols-1 gap-5 px-4 py-7 transition-all duration-300 sm:grid-cols-12 sm:items-center sm:gap-6 sm:px-6 sm:py-8 ${
                    isFeatured
                      ? "bg-[#98d8aa]/20 hover:bg-[#98d8aa]/30 dark:bg-[#7bc490]/15 dark:hover:bg-[#7bc490]/25"
                      : "hover:bg-[#111]/[0.025] dark:hover:bg-white/[0.03]"
                  }`}
                >
                  {/* Animated left accent indicator on hover */}
                  <span
                    data-mission-line
                    aria-hidden="true"
                    className={`absolute inset-y-3 left-0 w-1 rounded-r-full transition-opacity duration-300 ${
                      isFeatured
                        ? "bg-[#7bc490] opacity-100"
                        : "bg-[#7bc490] opacity-0 group-hover:opacity-100"
                    }`}
                  />

                  {/* Index + Category Badge */}
                  <div className="flex items-center gap-3 sm:col-span-4">
                    <span
                      aria-hidden="true"
                      className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full font-mono text-xs font-semibold transition-colors duration-300 ${
                        isFeatured
                          ? "bg-[#98d8aa] text-[#111] dark:bg-[#7bc490]"
                          : "border border-black/15 text-[#111]/60 group-hover:border-[#7bc490] group-hover:text-[#111] dark:border-white/15 dark:text-white/60 dark:group-hover:text-white"
                      }`}
                    >
                      0{idx + 1}
                    </span>

                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#7bc490]/35 bg-[#98d8aa]/15 px-3 py-1 text-xs font-semibold tracking-wide text-[#23533a] dark:border-[#7bc490]/25 dark:bg-[#7bc490]/15 dark:text-[#98d8aa]">
                      <Icon aria-hidden="true" className="h-3.5 w-3.5" />
                      {meta.badge}
                    </span>
                  </div>

                  {/* Description & Supporting Detail */}
                  <div className="sm:col-span-5">
                    <p className="text-base font-semibold leading-snug text-[#111] dark:text-white sm:text-lg">
                      {s.label}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#111]/60 dark:text-white/60 sm:text-sm">
                      {meta.detail}
                    </p>
                  </div>

                  {/* Right Metric Number + Hover Arrow */}
                  <div className="flex items-center justify-between sm:col-span-3 sm:justify-end sm:gap-3">
                    <p
                      data-count-val={s.value}
                      className="tabular-nums text-4xl font-semibold tracking-[-0.05em] text-[#111] transition-transform duration-300 group-hover:-translate-x-1 dark:text-white sm:text-5xl"
                    >
                      {s.value}
                    </p>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="h-4 w-4 text-[#2e6f40] opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100 dark:text-[#98d8aa]"
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
