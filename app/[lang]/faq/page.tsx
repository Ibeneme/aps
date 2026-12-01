import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Phone } from "lucide-react";
import { faq, flatFaq } from "@/content/faq";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageHero } from "@/components/site/PageHero";
import { Accordion } from "@/components/ui/Accordion";
import { buttonClasses } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { getDictionary } from "@/lib/i18n";
import { localizePath, type Locale } from "@/lib/i18n/config";
import { breadcrumbNode, graph, webPageNode } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";
import { CONTACT } from "@/lib/site";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  const t = getDictionary(lang).faqPage;
  return buildMetadata({
    locale: lang as Locale,
    path: "/faq",
    title: t.metaTitle,
    description: t.metaDescription,
  });
}

export default async function FaqPage({ params }: Props) {
  const { lang } = await params;
  const locale = lang as Locale;
  const dict = getDictionary(locale);
  const t = dict.faqPage;
  const groups = faq[locale];
  const crumbs = [
    { name: dict.common.breadcrumbHome, path: "/" },
    { name: dict.nav.faq, path: "/faq" },
  ];

  return (
    <>
      <PageHero
        locale={locale}
        crumbs={crumbs}
        breadcrumbLabel={dict.nav.primary}
        eyebrow={t.eyebrow}
        title={t.title}
        lead={t.lead}
      >
        <ul className="flex flex-wrap gap-2">
          {t.badges.map((b) => (
            <li
              key={b}
              className="inline-flex items-center gap-2 rounded-full  bg-[#111]/[0.03] px-3.5 py-1.5 text-xs font-medium text-[#111]/80  dark:bg-white/[0.04] dark:text-white/80"
            >
              <span
                aria-hidden
                className="h-1.5 w-1.5 rounded-full bg-[#7bc490]"
              />
              {b}
            </li>
          ))}
        </ul>
      </PageHero>

      {/* Main FAQ Split: Sticky Category Index Left + Grouped Accordion Cards Right */}
      <section className="overflow-x-clip border-b border-black/10 bg-white py-16 text-[#111] transition-colors duration-300  dark:bg-[#111] dark:text-white sm:py-24">
        <Container className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          <nav aria-label={t.eyebrow} className="lg:col-span-4">
            <div className="rounded-3xl  bg-[#111]/[0.02] p-5  dark:bg-white/[0.03] lg:sticky lg:top-32">
              <p className="px-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#2e6f40] dark:text-[#98d8aa]">
                Jump to topic
              </p>
              <ul className="mt-3 space-y-1.5">
                {groups.map((g, idx) => (
                  <li key={g.id}>
                    <a
                      href={`#${g.id}`}
                      className="flex items-center justify-between gap-3 rounded-2xl px-3.5 py-2.5 text-sm font-medium text-[#111]/80 transition-colors hover:bg-[#98d8aa]/25 hover:text-[#111] dark:text-white/80 dark:hover:bg-[#7bc490]/20 dark:hover:text-white"
                    >
                      <span className="flex items-center gap-3">
                        <span className="font-mono text-xs font-semibold text-[#23533a] dark:text-[#98d8aa]">
                          0{idx + 1}
                        </span>
                        <span>{g.title}</span>
                      </span>
                      <span className="font-mono text-[11px] text-[#111]/45 dark:text-white/45">
                        {g.items.length}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </nav>

          <div className="space-y-8 lg:col-span-8">
            {groups.map((g, gi) => (
              <section
                key={g.id}
                id={g.id}
                aria-labelledby={`${g.id}-title`}
                className="scroll-mt-28 rounded-3xl  bg-[#111]/[0.02] p-6 transition-colors duration-300  dark:bg-white/[0.03] sm:p-8"
              >
                <div className="mb-5 flex items-center justify-between gap-4 border-b border-black/10 pb-4 ">
                  <div className="flex items-center gap-3">
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#98d8aa]/30 font-mono text-xs font-semibold text-[#23533a] dark:bg-[#7bc490]/20 dark:text-[#98d8aa]">
                      0{gi + 1}
                    </span>
                    <h2
                      id={`${g.id}-title`}
                      className="text-xl font-medium tracking-[-0.025em] text-[#111] dark:text-white sm:text-2xl"
                    >
                      {g.title}
                    </h2>
                  </div>
                  <span className="font-mono text-xs text-[#111]/50 dark:text-white/50">
                    {g.items.length} Q&amp;As
                  </span>
                </div>

                <div className="[&_button]:!text-[#111] dark:[&_button]:!text-white [&_div]:!text-[#111]/70 dark:[&_div]:!text-white/70">
                  <Accordion
                    items={g.items}
                    defaultOpen={gi === 0 ? 0 : null}
                  />
                </div>
              </section>
            ))}
          </div>
        </Container>
      </section>

      {/* Still Have Questions Banner */}
      <section
        aria-labelledby="still-title"
        className="overflow-x-clip bg-white py-16 text-[#111] transition-colors duration-300 dark:bg-[#111] dark:text-white sm:py-24"
      >
        <Container>
          <div className="flex flex-col gap-8 rounded-3xl bg-[#98d8aa] p-8 text-[#111] dark:bg-[#7bc490] sm:p-12 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-[#111]/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#111]">
                <span
                  aria-hidden
                  className="h-1.5 w-1.5 rounded-full bg-[#111]"
                />
                Direct Support
              </span>
              <h2
                id="still-title"
                className="mt-4 text-[clamp(1.75rem,3.8vw,3rem)] font-medium leading-[1.08] tracking-[-0.03em] text-[#111]"
              >
                {t.stillTitle}
              </h2>
              <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-[#111]/80 sm:text-base">
                {t.stillBody}
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                href={localizePath(locale, "/contact")}
                className={`${buttonClasses("invert", "lg")} group`}
              >
                {t.stillCta}
                <ArrowUpRight
                  aria-hidden
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>
              <a
                href={`tel:${CONTACT.phone}`}
                className="inline-flex h-12 items-center gap-2 rounded-full border border-[#111]/25 bg-white/85 px-6 text-sm font-medium text-[#111] transition-colors hover:bg-white"
              >
                <Phone aria-hidden className="h-4 w-4" />
                {CONTACT.phoneDisplay}
              </a>
            </div>
          </div>
        </Container>
      </section>

      <JsonLd
        data={graph(
          webPageNode({
            locale,
            path: "/faq",
            name: t.metaTitle,
            description: t.metaDescription,
            type: "FAQPage",
            extra: {
              mainEntity: flatFaq(locale).map((i) => ({
                "@type": "Question",
                name: i.q,
                acceptedAnswer: { "@type": "Answer", text: i.a },
              })),
            },
          }),
          breadcrumbNode(locale, "/faq", crumbs),
        )}
      />
    </>
  );
}
