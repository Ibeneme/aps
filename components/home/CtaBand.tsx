import Link from "next/link";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { Container } from "@/components/ui/Container";

/**
 * Closing call-to-action synced with light (#fff) / dark (#111) and sage green accents:
 * - Horizontal split layout on desktop: headline & supporting copy on the left,
 *   action button & availability badge on the right.
 */
export function CtaBand({
  title1,
  highlight,
  title2,
  body,
  button,
  href,
}: {
  title1: string;
  highlight?: string;
  title2?: string;
  body: string;
  button: string;
  href: string;
}) {
  return (
    <section
      aria-labelledby="cta-title"
      className="overflow-x-clip bg-white py-16 text-[#111] transition-colors duration-300 dark:bg-[#111] dark:text-white sm:py-24"
    >
      <Container>
        <div
          className="relative overflow-hidden rounded-3xl border border-black/10 bg-[#111]/[0.02] px-6 py-10 transition-colors duration-300 dark:border-white/10 dark:bg-white/[0.03] sm:px-10 sm:py-14 lg:px-14"
          data-reveal
        >
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
            <div className="text-left lg:col-span-8">
              <span className="inline-flex w-fit items-center gap-2 rounded-full bg-[#98d8aa]/25 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#23533a] dark:bg-[#7bc490]/20 dark:text-[#98d8aa]">
                <Sparkles aria-hidden className="h-3.5 w-3.5" />
                Get Started
              </span>

              <h2
                id="cta-title"
                className="mt-4 max-w-3xl text-[clamp(2rem,4.5vw,3.5rem)] font-medium leading-[1.05] tracking-[-0.035em] text-[#111] dark:text-white"
              >
                {title1}
                {highlight && (
                  <>
                    {" "}
                    <mark className="rounded-[0.2em] bg-[#98d8aa] px-[0.18em] pb-[0.04em] text-[#111] [box-decoration-break:clone] dark:bg-[#7bc490]">
                      {highlight}
                    </mark>
                  </>
                )}
                {title2 && <> {title2}</>}
              </h2>

              <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#111]/70 dark:text-white/70 sm:text-base">
                {body}
              </p>
            </div>

            <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center lg:col-span-4 lg:flex-col lg:items-end">
              <Link
                href={href}
                className="group inline-flex h-12 items-center gap-2.5 rounded-full bg-[#98d8aa] px-6 text-sm font-semibold text-[#111] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#7bc490] dark:bg-[#7bc490] dark:hover:bg-[#98d8aa]"
              >
                <span>{button}</span>
                <ArrowUpRight
                  aria-hidden
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>
              <span className="font-mono text-xs text-[#111]/55 dark:text-white/55">
                Dallas · Houston · Telehealth
              </span>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
