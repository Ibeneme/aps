import type { Locale } from "@/lib/i18n/config";
import type { Crumb } from "@/lib/schema";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Container } from "@/components/ui/Container";

const highlightCls =
  "inline-block -rotate-[1.5deg] rounded-[0.22em] bg-[#98d8aa] px-[0.22em] pb-[0.06em] text-[#111] dark:bg-[#7bc490]";

/**
 * Split-layout page header synced with light (#fff) / dark (#111) and sage green accents:
 * - Top bar pairs breadcrumbs on the left with the eyebrow badge on the right.
 * - Main row places the oversized tight headline on the left and lead copy + actions on the right.
 * - Highlights `accent` if provided, or automatically highlights the last word of `title`.
 */
export function PageHero({
  locale,
  crumbs,
  breadcrumbLabel,
  eyebrow,
  title,
  accent,
  lead,
  children,
  aside,
}: {
  locale: Locale;
  crumbs: Crumb[];
  breadcrumbLabel: string;
  eyebrow: string;
  title: string;
  accent?: string;
  lead?: string;
  children?: React.ReactNode;
  aside?: React.ReactNode;
}) {
  const words = title.trim().split(/\s+/).filter(Boolean);
  const hasExplicitAccent = Boolean(accent);
  const leadingWords =
    !hasExplicitAccent && words.length > 1 ? words.slice(0, -1).join(" ") : "";
  const trailingWord =
    !hasExplicitAccent && words.length > 0 ? words[words.length - 1] : "";

  return (
    <section className="overflow-x-clip border-b border-black/10 bg-white pb-12 pt-28 text-[#111] transition-colors duration-300 dark:border-white/10 dark:bg-[#111] dark:text-white sm:pb-14 sm:pt-32 lg:pb-16 lg:pt-36">
      <Container>
        {/* Top Bar: Breadcrumbs Left + Eyebrow Pill Right */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-black/10 pb-5 dark:border-white/10">
          <div className="[&_a]:!text-[#111]/65 [&_a:hover]:!text-[#111] dark:[&_a]:!text-white/65 dark:[&_a:hover]:!text-white [&_li]:!text-[#111]/45 dark:[&_li]:!text-white/45 [&_span[aria-current]]:!text-[#111] dark:[&_span[aria-current]]:!text-white">
            <Breadcrumbs
              locale={locale}
              items={crumbs}
              label={breadcrumbLabel}
            />
          </div>

          <p className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-[#111]/[0.03] px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#2e6f40] dark:border-white/10 dark:bg-white/[0.04] dark:text-[#98d8aa]">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-[#7bc490]"
            />
            {eyebrow}
          </p>
        </div>

        {/* Main Split Row: Headline Left + Lead & Actions Right */}
        <div className="mt-10 grid gap-8 lg:mt-12 lg:grid-cols-12 lg:items-end lg:gap-12">
          <h1 className="hero-rise max-w-[15ch] text-[clamp(2.5rem,6.5vw,5.75rem)] font-medium leading-[0.98] tracking-[-0.045em] text-[#111] dark:text-white lg:col-span-7">
            {hasExplicitAccent ? (
              <>
                {title} <span className={highlightCls}>{accent}</span>
              </>
            ) : words.length <= 1 ? (
              <span className={highlightCls}>{title}</span>
            ) : (
              <>
                {leadingWords}{" "}
                <span className={highlightCls}>{trailingWord}</span>
              </>
            )}
          </h1>

          {(lead || children) && (
            <div className="flex flex-col items-start gap-6 lg:col-span-5 lg:items-end lg:text-right">
              {lead && (
                <p className="max-w-md text-base leading-relaxed text-[#111]/70 dark:text-white/70 sm:text-lg">
                  {lead}
                </p>
              )}
              {children && (
                <div className="flex flex-wrap gap-3 lg:justify-end">
                  {children}
                </div>
              )}
            </div>
          )}
        </div>

        {aside && <div className="mt-10">{aside}</div>}
      </Container>
    </section>
  );
}
