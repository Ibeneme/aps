import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { serviceImages } from "@/content/media";
import { services } from "@/content/services";
import { CtaBand } from "@/components/home/CtaBand";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageHero } from "@/components/site/PageHero";
import { Container } from "@/components/ui/Container";
import { getDictionary } from "@/lib/i18n";
import { localizePath, type Locale } from "@/lib/i18n/config";
import { breadcrumbNode, graph, itemListNode, webPageNode } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  const t = getDictionary(lang).servicesIndex;
  return buildMetadata({
    locale: lang as Locale,
    path: "/services",
    title: t.metaTitle,
    description: t.metaDescription,
  });
}

export default async function ServicesIndexPage({ params }: Props) {
  const { lang } = await params;
  const locale = lang as Locale;
  const dict = getDictionary(locale);
  const t = dict.servicesIndex;
  const crumbs = [
    { name: dict.common.breadcrumbHome, path: "/" },
    { name: dict.nav.services, path: "/services" },
  ];

  const [featured, ...rest] = services.map((s, idx) => ({ s, idx }));

  return (
    <>
      <PageHero
        locale={locale}
        crumbs={crumbs}
        breadcrumbLabel={dict.nav.primary}
        eyebrow={t.eyebrow}
        title={t.title}
        lead={t.lead}
      />

      <section
        aria-label={dict.nav.services}
        className="overflow-x-clip border-b border-black/10 bg-white py-16 text-[#111] transition-colors duration-300 dark:border-white/10 dark:bg-[#111] dark:text-white sm:py-24"
      >
        <Container className="space-y-8">
          {/* Featured First Service Card (Horizontal Split) */}
          {featured &&
            (() => {
              const c = featured.s.copy[locale];
              const pricingText =
                c.pricing || c.packages
                  ? c.pricing
                    ? `${c.pricing.prefix ?? ""} ${c.pricing.amount} ${c.pricing.unit}`.trim()
                    : `${t.pricingFrom} ${c.packages!.items[0].rate} ${c.packages!.items[0].unit}`
                  : null;

              return (
                <article className="group grid gap-6 overflow-hidden rounded-3xl bg-[#111]/[0.02] p-4 transition-colors duration-300 hover:bg-[#98d8aa]/15 dark:bg-white/[0.03] dark:hover:bg-[#7bc490]/10 sm:p-6 lg:grid-cols-12 lg:items-center lg:gap-10">
                  <Link
                    href={localizePath(locale, `/services/${featured.s.slug}`)}
                    className="relative block aspect-[4/3] overflow-hidden rounded-2xl bg-[#111]/5 dark:bg-white/5 lg:col-span-6"
                    tabIndex={-1}
                    aria-hidden
                  >
                    <Image
                      src={serviceImages[featured.s.slug]}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 50vw, 100vw"
                      placeholder={
                        serviceImages[featured.s.slug].blurDataURL
                          ? "blur"
                          : "empty"
                      }
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                    <span className="tabular absolute left-4 top-4 rounded-full bg-[#98d8aa] px-3 py-1 font-mono text-xs font-semibold text-[#111] dark:bg-[#7bc490]">
                      01 · Featured
                    </span>
                  </Link>

                  <div className="flex flex-col p-2 sm:p-4 lg:col-span-6">
                    <span className="inline-flex w-fit items-center gap-2 rounded-full bg-[#98d8aa]/25 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#23533a] dark:bg-[#7bc490]/20 dark:text-[#98d8aa]">
                      <span
                        aria-hidden
                        className="h-1.5 w-1.5 rounded-full bg-[#7bc490]"
                      />
                      {dict.nav.services}
                    </span>

                    <h2 className="mt-4 text-3xl font-medium tracking-[-0.03em] text-[#111] dark:text-white sm:text-4xl">
                      <Link
                        href={localizePath(
                          locale,
                          `/services/${featured.s.slug}`,
                        )}
                        className="underline-offset-4 group-hover:underline"
                      >
                        {c.name}
                      </Link>
                    </h2>

                    <p className="mt-3 text-base leading-relaxed text-[#111]/70 dark:text-white/70">
                      {c.short}
                    </p>

                    <div className="mt-8 flex items-center justify-between gap-4 border-t border-black/10 pt-5 dark:border-white/10">
                      {pricingText && (
                        <p className="tabular text-sm font-semibold text-[#23533a] dark:text-[#98d8aa]">
                          {pricingText}
                        </p>
                      )}
                      <Link
                        href={localizePath(
                          locale,
                          `/services/${featured.s.slug}`,
                        )}
                        className="ml-auto inline-flex h-11 items-center gap-2 rounded-full bg-[#111] px-5 text-sm font-medium text-white transition-colors hover:bg-[#98d8aa] hover:text-[#111] dark:bg-white dark:text-[#111] dark:hover:bg-[#7bc490]"
                      >
                        {dict.common.learnMore}
                        <ArrowUpRight aria-hidden className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })()}

          {/* Remaining Services in 3-Column Borderless Grid */}
          <ul
            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
            data-reveal-group
          >
            {rest.map(({ s, idx }) => {
              const c = s.copy[locale];
              const pricingText =
                c.pricing || c.packages
                  ? c.pricing
                    ? `${c.pricing.prefix ?? ""} ${c.pricing.amount} ${c.pricing.unit}`.trim()
                    : `${t.pricingFrom} ${c.packages!.items[0].rate} ${c.packages!.items[0].unit}`
                  : null;

              return (
                <li key={s.slug}>
                  <article className="group flex h-full flex-col justify-between rounded-3xl bg-[#111]/[0.02] p-4 transition-all duration-300 hover:-translate-y-1 hover:bg-[#98d8aa]/15 dark:bg-white/[0.03] dark:hover:bg-[#7bc490]/10 sm:p-5">
                    <div>
                      <Link
                        href={localizePath(locale, `/services/${s.slug}`)}
                        className="relative block aspect-[4/3] overflow-hidden rounded-2xl bg-[#111]/5 dark:bg-white/5"
                        tabIndex={-1}
                        aria-hidden
                      >
                        <Image
                          src={serviceImages[s.slug]}
                          alt=""
                          fill
                          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                          placeholder={
                            serviceImages[s.slug].blurDataURL ? "blur" : "empty"
                          }
                          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                        />
                        <span className="tabular absolute left-3.5 top-3.5 rounded-full bg-white/95 px-3 py-1 font-mono text-xs font-semibold text-[#111] shadow-sm dark:bg-[#111]/90 dark:text-white">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                      </Link>

                      <div className="pt-5">
                        <h2 className="text-xl font-medium tracking-[-0.025em] text-[#111] dark:text-white sm:text-2xl">
                          <Link
                            href={localizePath(locale, `/services/${s.slug}`)}
                            className="underline-offset-4 group-hover:underline"
                          >
                            {c.name}
                          </Link>
                        </h2>
                        <p className="mt-2 text-sm leading-relaxed text-[#111]/70 dark:text-white/70">
                          {c.short}
                        </p>
                      </div>
                    </div>

                    <div className="mt-6 flex items-center justify-between gap-4 border-t border-black/10 pt-4 dark:border-white/10">
                      {pricingText && (
                        <p className="tabular text-xs font-semibold text-[#23533a] dark:text-[#98d8aa] sm:text-sm">
                          {pricingText}
                        </p>
                      )}
                      <Link
                        href={localizePath(locale, `/services/${s.slug}`)}
                        aria-label={c.name}
                        className="ml-auto grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#111]/[0.06] text-[#111] transition-all duration-300 group-hover:rotate-45 group-hover:bg-[#98d8aa] group-hover:text-[#111] dark:bg-white/[0.08] dark:text-white dark:group-hover:bg-[#7bc490] dark:group-hover:text-[#111]"
                      >
                        <ArrowUpRight aria-hidden className="h-4 w-4" />
                      </Link>
                    </div>
                  </article>
                </li>
              );
            })}
          </ul>
        </Container>
      </section>

      <CtaBand {...dict.home.cta} href={localizePath(locale, "/contact")} />

      <JsonLd
        data={graph(
          webPageNode({
            locale,
            path: "/services",
            name: t.metaTitle,
            description: t.metaDescription,
            type: "CollectionPage",
          }),
          breadcrumbNode(locale, "/services", crumbs),
          itemListNode(
            absoluteUrl(`${localizePath(locale, "/services")}#list`),
            services.map((s) => ({
              name: s.copy[locale].name,
              url: absoluteUrl(localizePath(locale, `/services/${s.slug}`)),
            })),
          ),
        )}
      />
    </>
  );
}
