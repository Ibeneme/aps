import Image from "next/image";
import { ClipboardCheck, MessageCircle, Route } from "lucide-react";
import type { Dictionary } from "@/lib/i18n";
import { Container } from "@/components/ui/Container";

const WHY_IMAGE_URL =
  "https://taylorcounselinggroup.com/wp-content/uploads/2022/01/yehleen-gaffney-raxI_EcyfGw-unsplash-scaled.jpg";
  
const PRACTICE_PILLS = [
  "Neurodiversity-Affirming",
  "Evidence-Based Protocols",
  "Clear Written Reports",
  "Dallas & Houston",
  "Telehealth & In-Person",
];

const CHIP_ICONS = [ClipboardCheck, MessageCircle, Route];

/**
 * "Featured features" layout synced with light (#fff) / dark (#111) and sage green accents:
 * - Left: tall rounded photo with a theme-aware floating summary card.
 * - Right: label, large headline, round icon chips, lead copy, numbered reasons list,
 *   and practice standards pills.
 */
export function WhyGrid({ dict }: { dict: Dictionary }) {
  const t = dict.home.why;
  const items = t.items.slice(0, 3);
  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <section
      aria-labelledby="why-title"
      className="overflow-x-clip border-b border-black/10 bg-white py-16 text-[#111] transition-colors duration-300 dark:border-white/10 dark:bg-[#111] dark:text-white sm:py-24"
    >
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-14">
          {/* Photo + floating summary card */}
          <div className="group relative min-h-[26rem] overflow-hidden rounded-3xl border border-black/10 bg-[#111]/5 dark:border-white/10 dark:bg-white/5 lg:col-span-5 lg:min-h-[34rem]">
            <Image
              src={WHY_IMAGE_URL}
              alt=""
              fill
              unoptimized
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover object-[50%_20%] transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent"
            />

            <div className="absolute inset-x-5 bottom-5 rounded-2xl border border-black/10 bg-white/95 p-5 text-[#111] shadow-sm backdrop-blur-md transition-colors duration-300 dark:border-white/15 dark:bg-[#18181b]/95 dark:text-white sm:inset-x-8 sm:bottom-8">
              <div className="flex items-center justify-between gap-3">
                <p className="flex items-center gap-2 text-sm font-medium">
                  <span
                    aria-hidden
                    className="h-2 w-2 rounded-full bg-[#7bc490]"
                  />
                  Clear Clinical Insights
                </p>
                <span className="rounded-full bg-[#98d8aa] px-2.5 py-1 text-[11px] font-semibold text-[#111] dark:bg-[#7bc490]">
                  {items.length}
                </span>
              </div>
              <p className="mt-1 text-xs text-[#111]/60 dark:text-white/60">
                Validated protocols &amp; plain-language guidance
              </p>

              <ul className="mt-5 grid grid-cols-3 gap-3 border-t border-black/10 pt-4 dark:border-white/10">
                {items.map((item, i) => (
                  <li key={item.title} className="min-w-0">
                    <span className="block text-2xl font-medium tracking-[-0.04em] tabular-nums text-[#111] dark:text-white">
                      {pad(i + 1)}
                    </span>
                    <span className="mt-1 line-clamp-2 block text-[11px] leading-snug text-[#111]/60 dark:text-white/60">
                      {item.title}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right editorial column */}
          <div className="flex flex-col lg:col-span-7">
            <p className="inline-flex w-fit items-center gap-2 rounded-full border border-black/10 bg-[#111]/[0.03] px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#2e6f40] dark:border-white/10 dark:bg-white/[0.04] dark:text-[#98d8aa]">
              <span
                aria-hidden
                className="h-1.5 w-1.5 rounded-full bg-[#7bc490]"
              />
              {t.label}
            </p>

            <h2
              id="why-title"
              className="mt-5 max-w-[18ch] text-[clamp(2rem,4.5vw,3.75rem)] font-medium leading-[1.05] tracking-[-0.035em] text-[#111] dark:text-white"
            >
              {t.title}
            </h2>

            <div aria-hidden className="mt-6 flex items-center gap-3">
              {CHIP_ICONS.slice(0, items.length).map((Icon, i) => (
                <span
                  key={i}
                  className="grid h-14 w-14 place-items-center rounded-full border border-black/10 bg-[#111]/[0.03] text-[#111] transition-colors hover:border-[#7bc490] hover:bg-[#98d8aa]/25 dark:border-white/10 dark:bg-white/[0.04] dark:text-white dark:hover:bg-[#7bc490]/20"
                >
                  <Icon className="h-5 w-5" strokeWidth={1.75} />
                </span>
              ))}
            </div>

            {t.lead && (
              <p className="mt-8 max-w-md text-sm leading-relaxed text-[#111]/70 dark:text-white/70">
                {t.lead}
              </p>
            )}

            <ol
              className="mt-8 divide-y divide-black/10 border-y border-black/10 dark:divide-white/10 dark:border-white/10"
              data-reveal-group
            >
              {items.map((item, i) => (
                <li
                  key={item.title}
                  className="grid gap-3 py-5 sm:grid-cols-12 sm:gap-6"
                >
                  <div className="flex items-start gap-4 sm:col-span-5">
                    <span
                      aria-hidden
                      className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-[#7bc490]/50 bg-[#98d8aa]/15 text-sm font-medium tabular-nums text-[#111] dark:bg-[#7bc490]/15 dark:text-[#98d8aa]"
                    >
                      {i + 1}
                    </span>
                    <h3 className="text-lg font-medium leading-snug tracking-[-0.02em] text-[#111] dark:text-white">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-sm leading-relaxed text-[#111]/70 dark:text-white/70 sm:col-span-7">
                    {item.body}
                  </p>
                </li>
              ))}
            </ol>

            <ul className="mt-8 flex flex-wrap items-center gap-2 lg:mt-auto lg:pt-8">
              {PRACTICE_PILLS.map((pill) => (
                <li
                  key={pill}
                  className="rounded-full border border-black/10 bg-[#111]/[0.03] px-3.5 py-1.5 text-xs font-medium text-[#111]/80 dark:border-white/10 dark:bg-white/[0.04] dark:text-white/80"
                >
                  {pill}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
