"use client";

import { useState } from "react";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { Container } from "@/components/ui/Container";

type Step = { title: string; body: string };

/**
 * Split-stage process layout synced with light (#fff) / dark (#111) and sage green accents:
 * - Left column: clickable/focusable step selector pills with step numbers and titles.
 * - Right column: active step spotlight card with full description and progress indicator.
 */
export function ProcessSteps({
  label,
  title,
  steps,
  stepLabel,
  id = "process-title",
}: {
  label: string;
  title: string;
  steps: Step[];
  stepLabel: string;
  id?: string;
}) {
  const [active, setActive] = useState(0);
  const currentStep = steps[active] ?? steps[0];

  return (
    <section
      aria-labelledby={id}
      className="overflow-x-clip  bg-white py-14 text-[#111] transition-colors duration-300  dark:bg-[#111] dark:text-white sm:py-20"
    >
      <Container>
        <div className="rounded-3xl  bg-[#111]/[0.02] p-6 text-[#111] transition-colors duration-300  dark:bg-white/[0.03] dark:text-white sm:p-10 lg:p-12">
          {/* Header Row */}
          <div className="grid gap-6  pb-8  lg:grid-cols-12 lg:items-end lg:pb-10">
            <div className="lg:col-span-8">
              <p className="inline-flex items-center gap-2 rounded-full  bg-white px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#2e6f40]  dark:bg-[#111] dark:text-[#98d8aa]">
                <span
                  aria-hidden
                  className="h-1.5 w-1.5 rounded-full bg-[#7bc490]"
                />
                {label}
              </p>
              <h2
                id={id}
                className="mt-5 max-w-[20ch] text-[clamp(2rem,4.5vw,3.5rem)] font-medium leading-[1.05] tracking-[-0.035em] text-[#111] dark:text-white"
              >
                {title}
              </h2>
            </div>

            {/* Step Counter & Progress Dots */}
            <div className="flex items-center justify-between gap-4 lg:col-span-4 lg:justify-end">
              <div className="flex items-center gap-2" aria-hidden="true">
                {steps.map((_, idx) => (
                  <span
                    key={idx}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      idx === active
                        ? "w-8 bg-[#7bc490]"
                        : "w-2 bg-black/15 dark:bg-white/15"
                    }`}
                  />
                ))}
              </div>
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#111]/60 dark:text-white/60">
                0{active + 1} / 0{steps.length}
              </span>
            </div>
          </div>

          {/* Two-Column Split Stage: Left Selector List + Right Spotlight Card */}
          <div
            className="mt-8 grid gap-6 lg:mt-10 lg:grid-cols-12 lg:items-stretch lg:gap-8"
            data-reveal-group
          >
            {/* Left Step Selector Column */}
            <ol className="flex flex-col gap-3 lg:col-span-5">
              {steps.map((step, i) => {
                const isActive = i === active;
                return (
                  <li key={`${step.title}-${i}`}>
                    <button
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => setActive(i)}
                      onFocus={() => setActive(i)}
                      className={`group flex w-full items-center justify-between gap-4 rounded-2xl  px-5 py-4 text-left transition-all duration-300 ${
                        isActive
                          ? "border-[#7bc490] bg-[#98d8aa] text-[#111] shadow-sm dark:border-[#7bc490] dark:bg-[#7bc490] dark:text-[#111]"
                          : "border-black/10 bg-white text-[#111] hover:border-[#7bc490]/60 hover:bg-[#98d8aa]/10  dark:bg-[#111] dark:text-white dark:hover:border-[#7bc490]/50 dark:hover:bg-[#7bc490]/10"
                      }`}
                    >
                      <span className="flex min-w-0 items-center gap-3.5">
                        <span
                          aria-hidden
                          className={`grid h-8 w-8 shrink-0 place-items-center rounded-full font-mono text-xs font-semibold transition-colors ${
                            isActive
                              ? "bg-[#111] text-[#98d8aa]"
                              : " text-[#111]/65  dark:text-white/65"
                          }`}
                        >
                          0{i + 1}
                        </span>
                        <span className="min-w-0">
                          <span
                            className={`block text-[11px] font-medium uppercase tracking-wider ${
                              isActive
                                ? "text-[#111]/70"
                                : "text-[#111]/50 dark:text-white/50"
                            }`}
                          >
                            {stepLabel} {i + 1}
                          </span>
                          <span className="block truncate text-base font-medium tracking-[-0.02em] sm:text-lg">
                            {step.title}
                          </span>
                        </span>
                      </span>

                      <ArrowUpRight
                        aria-hidden
                        className={`h-4 w-4 shrink-0 transition-transform duration-300 ${
                          isActive
                            ? "translate-x-0.5 -translate-y-0.5 text-[#111]"
                            : "text-[#111]/40 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#2e6f40] dark:text-white/40 dark:group-hover:text-[#98d8aa]"
                        }`}
                      />
                    </button>
                  </li>
                );
              })}
            </ol>

            {/* Right Active Step Spotlight Stage */}
            {currentStep && (
              <div className="flex flex-col justify-between rounded-3xl  bg-white p-6 text-[#111] transition-colors duration-300  dark:bg-[#18181b] dark:text-white sm:p-8 lg:col-span-7">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-2 rounded-full bg-[#98d8aa]/25 px-3.5 py-1 text-xs font-semibold text-[#23533a] dark:bg-[#7bc490]/20 dark:text-[#98d8aa]">
                      <CheckCircle2 aria-hidden className="h-3.5 w-3.5" />
                      {stepLabel} 0{active + 1}
                    </span>
                    <span className="font-mono text-xs text-[#111]/45 dark:text-white/45">
                      Step {active + 1} of {steps.length}
                    </span>
                  </div>

                  <h3 className="mt-6 text-2xl font-medium tracking-[-0.03em] text-[#111] dark:text-white sm:text-3xl">
                    {currentStep.title}
                  </h3>

                  <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#111]/75 dark:text-white/75">
                    {currentStep.body}
                  </p>
                </div>

                {/* Bottom Step Switcher Bar */}
                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-black/10 pt-5 ">
                  <p className="text-xs text-[#111]/55 dark:text-white/55">
                    Select a step on the left to preview each stage of your
                    evaluation.
                  </p>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setActive((prev) =>
                          prev === 0 ? steps.length - 1 : prev - 1,
                        )
                      }
                      className="rounded-full  px-3.5 py-1.5 text-xs font-medium text-[#111] transition-colors hover:border-[#111] hover:bg-[#111] hover:text-white  dark:text-white  dark:hover:bg-white dark:hover:text-[#111]"
                    >
                      Previous
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setActive((prev) => (prev + 1) % steps.length)
                      }
                      className="rounded-full bg-[#98d8aa] px-3.5 py-1.5 text-xs font-semibold text-[#111] transition-colors hover:bg-[#7bc490] dark:bg-[#7bc490] dark:hover:bg-[#98d8aa]"
                    >
                      Next step
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
