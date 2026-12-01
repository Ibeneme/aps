import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Check } from "lucide-react";
import { serviceImages } from "@/content/media";
import { getService, services, serviceSlugs } from "@/content/services";
import { CtaBand } from "@/components/home/CtaBand";
import { ProcessSteps } from "@/components/home/ProcessSteps";
import { JsonLd } from "@/components/seo/JsonLd";
import { Accordion } from "@/components/ui/Accordion";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { buttonClasses } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Pill } from "@/components/ui/Pill";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getDictionary } from "@/lib/i18n";
import { localizePath, type Locale } from "@/lib/i18n/config";
import {
  breadcrumbNode,
  faqNode,
  graph,
  serviceNode,
  webPageNode,
} from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";

type Props = { params: Promise<{ lang: string; service: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return serviceSlugs.map((service) => ({ service }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, service } = await params;
  const def = getService(service);
  if (!def) return {};
  const c = def.copy[lang as Locale];
  const img = serviceImages[def.slug];
  return buildMetadata({
    locale: lang as Locale,
    path: `/services/${def.slug}`,
    title: c.metaTitle,
    description: c.metaDescription,
    image: { url: img.src, width: img.width, height: img.height, alt: c.name },
  });
}

export default async function ServicePage({ params }: Props) {
  const { lang, service } = await params;
  const locale = lang as Locale;
  const def = getService(service);
  if (!def) notFound();

  const dict = getDictionary(locale);
  const c = def.copy[locale];
  const path = `/services/${def.slug}`;
  const href = (p: string) => localizePath(locale, p);
  const crumbs = [
    { name: dict.common.breadcrumbHome, path: "/" },
    { name: dict.nav.services, path: "/services" },
    { name: c.name, path },
  ];
  const related = services.filter((s) => s.slug !== def.slug).slice(0, 3);
  const pageUrl = absoluteUrl(href(path));

  return (
    <div className="bg-white text-[#111] transition-colors duration-300 dark:bg-[#111] dark:text-white">
      {/* Hero */}
      <section className="overflow-x-clip border-b border-black/10 pb-16 pt-[112px] dark:border-white/10 sm:pt-[136px]">
        <Container>
          <Breadcrumbs
            locale={locale}
            items={crumbs}
            label={dict.nav.primary}
          />
          <div className="mt-10 grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <Pill>{c.hero.eyebrow}</Pill>
              <h1 className="text-h1 hero-rise mt-6 text-[#111] dark:text-white">
                {c.hero.title}{" "}
                {c.hero.accent && (
                  <span className="inline-block -rotate-[1.5deg] rounded-[0.22em] bg-[#98d8aa] px-[0.22em] pb-[0.06em] text-[#111] dark:bg-[#7bc490]">
                    {c.hero.accent}
                  </span>
                )}
              </h1>
              <p className="text-lead mt-6 max-w-xl text-[#111]/75 dark:text-white/75">
                {c.hero.lead}
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <Link
                  href={`${href("/contact")}?service=${def.slug}`}
                  className={buttonClasses("primary", "lg")}
                >
                  {c.cta.button}
                  <ArrowUpRight aria-hidden className="h-4 w-4" />
                </Link>
                {(c.pricing || c.packages) && (
                  <a href="#pricing" className={buttonClasses("outline", "lg")}>
                    {dict.service.viewPricing}
                  </a>
                )}
              </div>
            </div>
            <div className="lg:col-span-6">
              <div className="relative aspect-[5/4] overflow-hidden rounded-[2rem] border border-black/10 bg-[#f6f7f8] dark:border-white/10 dark:bg-[#141416]">
                <div data-parallax="8" className="absolute inset-[-6%]">
                  <Image
                    src={serviceImages[def.slug]}
                    alt=""
                    fill
                    priority
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    placeholder={
                      serviceImages[def.slug].blurDataURL ? "blur" : "empty"
                    }
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Concise, quotable summary for readers and answer engines */}
          <aside
            aria-labelledby="key-facts"
            className="mt-14 grid gap-4 rounded-3xl border border-black/10 bg-[#f6f7f8] p-6 dark:border-white/10 dark:bg-[#141416] sm:grid-cols-12 sm:p-8"
          >
            <h2
              id="key-facts"
              className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#23533a] dark:text-[#98d8aa] sm:col-span-3"
            >
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-[#7bc490]"
              />
              {dict.common.keyFacts}
            </h2>
            <p className="text-[1.0625rem] leading-relaxed text-[#111] dark:text-white sm:col-span-9">
              {c.summary}
            </p>
          </aside>
        </Container>
      </section>

      {/* Intro */}
      <section aria-labelledby="intro-title" className="py-24 sm:py-32">
        <Container className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Pill>{c.intro.label}</Pill>
          </div>
          <div
            className="rounded-3xl border border-black/10 bg-[#f6f7f8] p-7 dark:border-white/10 dark:bg-[#141416] sm:p-10 lg:col-span-8"
            data-reveal
          >
            <h2
              id="intro-title"
              className="text-statement text-[#111] dark:text-white"
            >
              {c.intro.title}
            </h2>
            <div className="mt-8 grid gap-5 text-lead text-[#111]/75 dark:text-white/75 md:grid-cols-2">
              {c.intro.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Pillars */}
      <section
        aria-labelledby="pillars-title"
        className="border-y border-black/10 bg-[#f6f7f8] py-24 dark:border-white/10 dark:bg-[#141416] sm:py-32"
      >
        <Container>
          <SectionHeading
            id="pillars-title"
            label={c.pillars.label}
            title={c.pillars.title}
            align="left"
          />
          <ol
            className={`mt-14 grid gap-4 sm:grid-cols-2 ${c.pillars.items.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}
            data-reveal-group
          >
            {c.pillars.items.map((item, i) => (
              <li
                key={item.title}
                className="flex flex-col rounded-3xl border border-black/10 bg-white p-7 dark:border-white/10 dark:bg-[#18181b] lg:min-h-[300px]"
              >
                <span
                  aria-hidden
                  className="inline-flex w-fit items-center rounded-full bg-[#98d8aa]/30 px-3 py-1 font-mono text-sm font-semibold text-[#23533a] dark:bg-[#7bc490]/20 dark:text-[#98d8aa]"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-auto pt-10 text-xl font-medium tracking-[-0.025em] text-[#111] dark:text-white">
                  {item.title}
                </h3>
                <p className="mt-3 text-[0.9375rem] leading-relaxed text-[#111]/75 dark:text-white/75">
                  {item.body}
                </p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {c.process && (
        <ProcessSteps
          id="service-process"
          label={c.process.label}
          title={c.process.title}
          steps={c.process.steps}
          stepLabel={dict.service.stepLabel}
        />
      )}

      {c.highlights && (
        <section
          aria-labelledby="highlights-title"
          className="border-t border-black/10 py-24 dark:border-white/10 sm:py-32"
        >
          <Container>
            <SectionHeading
              id="highlights-title"
              label={c.highlights.label}
              title={c.highlights.title}
            />
            <ul className="mt-14 grid gap-4 sm:grid-cols-2" data-reveal-group>
              {c.highlights.items.map((item) => (
                <li
                  key={item.title}
                  className="rounded-3xl border border-black/10 bg-[#f6f7f8] p-8 dark:border-white/10 dark:bg-[#141416] sm:p-10"
                >
                  <span
                    aria-hidden
                    className="grid h-9 w-9 place-items-center rounded-full bg-[#98d8aa]/35 text-[#23533a] dark:bg-[#7bc490]/20 dark:text-[#98d8aa]"
                  >
                    <Check className="h-4 w-4" />
                  </span>
                  <h3 className="mt-6 text-xl font-medium tracking-[-0.025em] text-[#111] dark:text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[0.9375rem] leading-relaxed text-[#111]/75 dark:text-white/75">
                    {item.body}
                  </p>
                </li>
              ))}
            </ul>
          </Container>
        </section>
      )}

      {c.callout && (
        <section aria-labelledby="callout-title" className="pb-24 sm:pb-32">
          <Container>
            <div
              className="grid gap-8 rounded-[2rem] bg-[#111] p-8 text-white dark:bg-[#18181b] sm:p-14 lg:grid-cols-12"
              data-reveal
            >
              <div className="lg:col-span-4">
                <Pill tone="inverse">{c.callout.label}</Pill>
              </div>
              <div className="lg:col-span-8">
                <h2 id="callout-title" className="text-h3 text-white">
                  {c.callout.title}
                </h2>
                <p className="text-lead mt-4 text-white/75">{c.callout.body}</p>
              </div>
            </div>
          </Container>
        </section>
      )}

      {c.pricing && (
        <section
          id="pricing"
          aria-labelledby="pricing-title"
          className="scroll-mt-24 border-t border-black/10 py-24 dark:border-white/10 sm:py-32"
        >
          <Container className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6" data-reveal>
              <Pill>{c.pricing.label}</Pill>
              <h2
                id="pricing-title"
                className="text-h2 mt-6 text-[#111] dark:text-white"
              >
                {c.pricing.title}
              </h2>
              <p className="text-lead mt-6 text-[#111]/75 dark:text-white/75">
                {c.pricing.body}
              </p>
              <p className="mt-6 rounded-2xl bg-[#98d8aa]/20 p-4 text-[0.9375rem] text-[#111] dark:bg-[#7bc490]/15 dark:text-white">
                {c.pricing.note}
              </p>
            </div>
            <div
              className="rounded-[2rem] border border-black/10 bg-[#f6f7f8] p-8 dark:border-white/10 dark:bg-[#141416] sm:p-10 lg:col-span-5 lg:col-start-8"
              data-reveal
            >
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#23533a] dark:text-[#98d8aa]">
                {c.pricing.packageName}
              </p>
              <p className="mt-4 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                {c.pricing.prefix && (
                  <span className="text-lg text-[#111]/70 dark:text-white/70">
                    {c.pricing.prefix}
                  </span>
                )}
                <span className="tabular text-6xl font-medium tracking-[-0.05em] text-[#111] dark:text-white">
                  {c.pricing.amount}
                </span>
                <span className="text-[#111]/70 dark:text-white/70">
                  {c.pricing.unit}
                </span>
              </p>
              <p className="mt-8 text-sm font-semibold text-[#111] dark:text-white">
                {c.pricing.includesLabel}
              </p>
              <ul className="mt-4 space-y-3">
                {c.pricing.includes.map((inc) => (
                  <li
                    key={inc}
                    className="flex items-start gap-3 text-[0.9375rem] text-[#111]/75 dark:text-white/75"
                  >
                    <Check
                      aria-hidden
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#23533a] dark:text-[#98d8aa]"
                    />
                    {inc}
                  </li>
                ))}
              </ul>
              <Link
                href={`${href("/contact")}?service=${def.slug}`}
                className={`${buttonClasses("accent", "lg", "w-full")} mt-10`}
              >
                {dict.service.pricingCta}
              </Link>
            </div>
          </Container>
        </section>
      )}

      {c.packages && (
        <section
          id="pricing"
          aria-labelledby="packages-title"
          className="scroll-mt-24 border-t border-black/10 py-24 dark:border-white/10 sm:py-32"
        >
          <Container>
            <SectionHeading
              id="packages-title"
              label={c.packages.label}
              title={c.packages.title}
              lead={c.packages.lead}
            />
            <ul
              className="mt-14 grid gap-4 md:grid-cols-2 xl:grid-cols-4"
              data-reveal-group
            >
              {c.packages.items.map((p, i) => (
                <li
                  key={p.title}
                  className={`flex flex-col rounded-3xl border p-7 ${
                    i === 0
                      ? "border-[#7bc490] bg-[#98d8aa]/25 text-[#111] dark:bg-[#7bc490]/20 dark:text-white"
                      : "border-black/10 bg-[#f6f7f8] text-[#111] dark:border-white/10 dark:bg-[#141416] dark:text-white"
                  }`}
                >
                  <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#23533a] dark:text-[#98d8aa]">
                    {p.tag}
                  </p>
                  <h3 className="mt-5 text-xl font-medium tracking-[-0.025em]">
                    {p.title}
                  </h3>
                  <p className="mt-3 text-[0.9375rem] leading-relaxed text-[#111]/75 dark:text-white/75">
                    {p.body}
                  </p>
                  <p className="mt-8 flex items-baseline gap-2">
                    <span className="tabular text-4xl font-medium tracking-[-0.045em]">
                      {p.rate}
                    </span>
                    <span className="text-sm text-[#111]/70 dark:text-white/70">
                      {p.unit}
                    </span>
                  </p>
                  <ul className="mt-6 space-y-2 border-t border-black/10 pt-6 text-sm dark:border-white/10">
                    {p.features.map((f) => (
                      <li key={f} className="flex items-center gap-2">
                        <Check
                          aria-hidden
                          className="h-4 w-4 shrink-0 text-[#23533a] dark:text-[#98d8aa]"
                        />
                        {f}
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
            <div
              className="mt-6 flex flex-col gap-2 rounded-3xl border border-black/10 bg-[#f6f7f8] p-6 dark:border-white/10 dark:bg-[#141416] sm:flex-row sm:items-center sm:justify-between"
              data-reveal
            >
              <p className="font-medium text-[#111] dark:text-white">
                {c.packages.intake.title}
              </p>
              <p className="text-[0.9375rem] text-[#111]/75 dark:text-white/75">
                {c.packages.intake.body}
              </p>
            </div>
          </Container>
        </section>
      )}

      {c.faq && (
        <section
          aria-labelledby="service-faq-title"
          className="border-t border-black/10 py-24 dark:border-white/10 sm:py-32"
        >
          <Container className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2
                id="service-faq-title"
                className="text-h2 text-[#111] dark:text-white"
              >
                {dict.service.faqTitle}
              </h2>
            </div>
            <div className="lg:col-span-7 lg:col-start-6">
              <Accordion items={c.faq} />
            </div>
          </Container>
        </section>
      )}

      <CtaBand
        title1={c.cta.title}
        body={c.cta.body}
        button={c.cta.button}
        href={`${href("/contact")}?service=${def.slug}`}
      />

      {/* Related services */}
      <nav
        aria-labelledby="related-title"
        className="border-t border-black/10 py-20 dark:border-white/10"
      >
        <Container>
          <h2
            id="related-title"
            className="text-h3 text-[#111] dark:text-white"
          >
            {dict.service.related}
          </h2>
          <ul className="mt-8 grid gap-3 md:grid-cols-3">
            {related.map((s) => (
              <li key={s.slug}>
                <Link
                  href={href(`/services/${s.slug}`)}
                  className="group flex h-full items-start justify-between gap-4 rounded-3xl border border-black/10 bg-[#f6f7f8] p-6 transition-colors hover:border-[#7bc490] dark:border-white/10 dark:bg-[#141416] dark:hover:border-[#98d8aa]"
                >
                  <span>
                    <span className="block text-lg font-medium tracking-[-0.02em] text-[#111] dark:text-white">
                      {s.copy[locale].name}
                    </span>
                    <span className="mt-1 block text-sm text-[#111]/70 dark:text-white/70">
                      {s.copy[locale].short}
                    </span>
                  </span>
                  <ArrowUpRight
                    aria-hidden
                    className="h-5 w-5 shrink-0 text-[#111]/60 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#23533a] dark:text-white/60 dark:group-hover:text-[#98d8aa]"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </nav>

      <JsonLd
        data={graph(
          webPageNode({
            locale,
            path,
            name: c.metaTitle,
            description: c.metaDescription,
            type: "ItemPage",
            image: serviceImages[def.slug].src,
            about: { "@id": `${pageUrl}#service` },
          }),
          breadcrumbNode(locale, path, crumbs),
          serviceNode(def, locale),
          c.faq ? faqNode(c.faq, pageUrl) : null,
        )}
      />
    </div>
  );
}
