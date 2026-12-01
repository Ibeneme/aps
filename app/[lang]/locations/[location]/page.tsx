import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Clock, MapPin, Phone } from "lucide-react";
import { getLocation, locationSlugs } from "@/content/locations";
import { services } from "@/content/services";
import { JsonLd } from "@/components/seo/JsonLd";
import { LocationMap } from "@/components/site/LocationMap";
import { PageHero } from "@/components/site/PageHero";
import { buttonClasses } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { getDictionary } from "@/lib/i18n";
import { fmt } from "@/lib/i18n/format";
import { localizePath, type Locale } from "@/lib/i18n/config";
import { breadcrumbNode, graph, ids, webPageNode } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";

type Props = { params: Promise<{ lang: string; location: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return locationSlugs.map((location) => ({ location }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, location } = await params;
  const l = getLocation(location);
  if (!l) return {};
  const c = l.copy[lang as Locale];
  return buildMetadata({
    locale: lang as Locale,
    path: `/locations/${l.slug}`,
    title: c.metaTitle,
    description: c.metaDescription,
  });
}

export default async function LocationPage({ params }: Props) {
  const { lang, location } = await params;
  const locale = lang as Locale;
  const l = getLocation(location);
  if (!l) notFound();
  const dict = getDictionary(locale);
  const c = l.copy[locale];
  const path = `/locations/${l.slug}`;
  const crumbs = [
    { name: dict.common.breadcrumbHome, path: "/" },
    { name: dict.nav.locations, path: "/locations" },
    { name: c.name, path },
  ];

  return (
    <>
      <PageHero
        locale={locale}
        crumbs={crumbs}
        breadcrumbLabel={dict.nav.primary}
        eyebrow={c.eyebrow}
        title={c.title}
        lead={c.lead}
      >
        <Link
          href={`${localizePath(locale, "/contact")}?location=${l.locality}`}
          className={`${buttonClasses("invert", "md")} group`}
        >
          {dict.nav.cta}
          <ArrowUpRight
            aria-hidden
            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </Link>
        <a
          href={l.directions}
          target="_blank"
          rel="noopener noreferrer"
          className={buttonClasses("outline-invert", "md")}
        >
          {dict.common.directions}
          <span className="sr-only">{dict.common.newTab}</span>
        </a>
      </PageHero>

      {/* Reversed Split Layout: Map Left (7 cols) + Visit Details Right (5 cols) */}
      <section
        aria-labelledby="visit-title"
        className="overflow-x-clip border-b border-black/10 bg-white py-16 text-[#111] transition-colors duration-300 dark:border-white/10 dark:bg-[#111] dark:text-white sm:py-24"
      >
        <Container className="grid gap-8 lg:grid-cols-12 lg:items-stretch">
          <div className="overflow-hidden rounded-3xl border border-black/10 bg-[#111]/[0.02] p-3 dark:border-white/10 dark:bg-white/[0.03] lg:col-span-7">
            <div className="h-full overflow-hidden rounded-2xl">
              <LocationMap
                src={l.mapEmbed}
                title={fmt(dict.locationsPage.mapTitle, { name: c.title })}
              />
            </div>
          </div>

          <div className="flex flex-col rounded-3xl border border-black/10 bg-[#111]/[0.02] p-7 text-[#111] transition-colors duration-300 dark:border-white/10 dark:bg-white/[0.03] dark:text-white sm:p-10 lg:col-span-5">
            <span className="inline-flex w-fit items-center gap-2 rounded-full bg-[#98d8aa]/25 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#23533a] dark:bg-[#7bc490]/20 dark:text-[#98d8aa]">
              <span
                aria-hidden
                className="h-1.5 w-1.5 rounded-full bg-[#7bc490]"
              />
              {c.city}
            </span>

            <h2
              id="visit-title"
              className="mt-5 text-2xl font-medium tracking-[-0.03em] text-[#111] dark:text-white sm:text-3xl"
            >
              {c.visitTitle}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#111]/70 dark:text-white/70 sm:text-base">
              {c.visitBody}
            </p>

            <dl className="mt-8 space-y-5">
              <div className="flex gap-4">
                <dt className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#98d8aa]/25 text-[#23533a] dark:bg-[#7bc490]/20 dark:text-[#98d8aa]">
                  <MapPin aria-hidden className="h-4 w-4" />
                  <span className="sr-only">{dict.common.addressLabel}</span>
                </dt>
                <dd>
                  <address className="not-italic text-sm leading-relaxed text-[#111] dark:text-white sm:text-base">
                    {l.street}
                    <br />
                    {l.locality}, {l.region} {l.postalCode}
                  </address>
                </dd>
              </div>

              <div className="flex gap-4">
                <dt className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#98d8aa]/25 text-[#23533a] dark:bg-[#7bc490]/20 dark:text-[#98d8aa]">
                  <Phone aria-hidden className="h-4 w-4" />
                  <span className="sr-only">{dict.common.phoneLabel}</span>
                </dt>
                <dd className="flex items-center">
                  <a
                    href={`tel:${l.phone}`}
                    className="tabular text-sm font-medium text-[#111] transition-colors hover:text-[#2e6f40] dark:text-white dark:hover:text-[#98d8aa] sm:text-base"
                  >
                    {l.phoneDisplay}
                  </a>
                </dd>
              </div>

              <div className="flex gap-4">
                <dt className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#98d8aa]/25 text-[#23533a] dark:bg-[#7bc490]/20 dark:text-[#98d8aa]">
                  <Clock aria-hidden className="h-4 w-4" />
                  <span className="sr-only">{dict.common.hoursLabel}</span>
                </dt>
                <dd className="flex items-center text-sm text-[#111] dark:text-white sm:text-base">
                  {dict.common.hours}
                </dd>
              </div>
            </dl>

            <p className="mt-8 border-t border-black/10 pt-5 text-xs leading-relaxed text-[#111]/65 dark:border-white/10 dark:text-white/65 sm:text-sm">
              {c.serving}
            </p>
          </div>
        </Container>
      </section>

      {/* Services Available at Location */}
      <section
        aria-labelledby="loc-services-title"
        className="overflow-x-clip border-b border-black/10 bg-white py-16 text-[#111] transition-colors duration-300 dark:border-white/10 dark:bg-[#111] dark:text-white sm:py-24"
      >
        <Container>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <h2
              id="loc-services-title"
              className="text-[clamp(2rem,4.5vw,3.5rem)] font-medium leading-[1.05] tracking-[-0.035em] text-[#111] dark:text-white"
            >
              {dict.nav.services} · {c.city}
            </h2>
            <span className="font-mono text-xs uppercase tracking-wider text-[#2e6f40] dark:text-[#98d8aa]">
              {services.length} Evaluations Available
            </span>
          </div>

          <ul
            className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
            data-reveal-group
          >
            {services.map((s, idx) => (
              <li key={s.slug}>
                <Link
                  href={localizePath(locale, `/services/${s.slug}`)}
                  className="group flex h-full flex-col justify-between gap-4 rounded-2xl border border-black/10 bg-[#111]/[0.02] p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#7bc490] hover:bg-[#98d8aa]/15 dark:border-white/10 dark:bg-white/[0.03] dark:hover:border-[#7bc490] dark:hover:bg-[#7bc490]/15"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold text-[#23533a] dark:text-[#98d8aa]">
                      0{idx + 1}
                    </span>
                    <ArrowUpRight
                      aria-hidden
                      className="h-4 w-4 text-[#111]/45 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#111] dark:text-white/45 dark:group-hover:text-white"
                    />
                  </div>
                  <span className="text-base font-medium leading-snug text-[#111] dark:text-white">
                    {s.copy[locale].name}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>


      <JsonLd
        data={graph(
          webPageNode({
            locale,
            path,
            name: c.metaTitle,
            description: c.metaDescription,
            about: { "@id": ids.location(l.slug) },
          }),
          breadcrumbNode(locale, path, crumbs),
        )}
      />
    </>
  );
}
