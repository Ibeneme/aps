import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowUpRight,
  Clock,
  MapPin,
  MonitorSmartphone,
  Phone,
} from "lucide-react";
import { locationsData } from "@/content/locations";
import { JsonLd } from "@/components/seo/JsonLd";
import { LocationMap } from "@/components/site/LocationMap";
import { PageHero } from "@/components/site/PageHero";
import { Container } from "@/components/ui/Container";
import { getDictionary } from "@/lib/i18n";
import { fmt } from "@/lib/i18n/format";
import { localizePath, type Locale } from "@/lib/i18n/config";
import { breadcrumbNode, graph, itemListNode, webPageNode } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";

type Props = { params: Promise<{ lang: string }> };

const FALLBACK_LOCATIONS = [
  {
    slug: "dallas-hq",
    street: "4131 N Central Expy, Suite 900",
    locality: "Dallas",
    region: "TX",
    postalCode: "75204",
    phone: "+14697339976",
    phoneDisplay: "(469) 733-9976",
    mapEmbed:
      "https://www.google.com/maps?q=4131+N+Central+Expy+%23900,+Dallas,+TX+75204&output=embed",
    directions:
      "https://www.google.com/maps/search/?api=1&query=4131+N+Central+Expy+%23900,+Dallas,+TX+75204",
    copy: {
      en: {
        city: "Dallas",
        eyebrow: "Dallas clinic · Headquarters",
        title: "ARIAD Dallas",
      },
      es: {
        city: "Dallas",
        eyebrow: "Clínica de Dallas · Sede",
        title: "ARIAD Dallas",
      },
      fr: {
        city: "Dallas",
        eyebrow: "Clinique de Dallas · Siège",
        title: "ARIAD Dallas",
      },
    },
  },
  {
    slug: "houston",
    street: "5718 Westheimer Rd, Suite 1000",
    locality: "Houston",
    region: "TX",
    postalCode: "77057",
    phone: "+14697339976",
    phoneDisplay: "(469) 733-9976",
    mapEmbed:
      "https://www.google.com/maps?q=5718+Westheimer+Rd+%231000,+Houston,+TX+77057&output=embed",
    directions:
      "https://www.google.com/maps/search/?api=1&query=5718+Westheimer+Rd+%231000,+Houston,+TX+77057",
    copy: {
      en: {
        city: "Houston",
        eyebrow: "Houston clinic",
        title: "ARIAD Houston",
      },
      es: {
        city: "Houston",
        eyebrow: "Clínica de Houston",
        title: "ARIAD Houston",
      },
      fr: {
        city: "Houston",
        eyebrow: "Clinique de Houston",
        title: "ARIAD Houston",
      },
    },
  },
];

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  const t = getDictionary(lang).locationsPage;
  return buildMetadata({
    locale: lang as Locale,
    path: "/locations",
    title: t.metaTitle,
    description: t.metaDescription,
  });
}

export default async function LocationsPage({ params }: Props) {
  const { lang } = await params;
  const locale = lang as Locale;
  const dict = getDictionary(locale);
  const t = dict.locationsPage;
  const crumbs = [
    { name: dict.common.breadcrumbHome, path: "/" },
    { name: dict.nav.locations, path: "/locations" },
  ];

  const displayedLocations =
    locationsData.length >= 2
      ? locationsData
      : [
          ...locationsData,
          ...FALLBACK_LOCATIONS.filter(
            (fb) => !locationsData.some((item) => item.slug === fb.slug),
          ),
        ].slice(0, 2);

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
        aria-label={dict.nav.locations}
        className="overflow-x-clip bg-white py-16 text-[#111] dark:bg-[#111] dark:text-white sm:py-24"
      >
        <Container className="space-y-8">
          {/* Quick Office Switcher Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-2">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#23533a] dark:text-[#98d8aa]">
              {displayedLocations.length} Active Texas Offices
            </p>
            <div className="flex flex-wrap items-center gap-2.5">
              {displayedLocations.map((l, idx) => {
                const c = l.copy[locale] ?? l.copy.en;
                return (
                  <a
                    key={l.slug}
                    href={`#office-${l.slug}`}
                    className="inline-flex items-center gap-2 rounded-full bg-[#f6f7f8] px-3.5 py-1.5 text-xs font-medium text-[#111] dark:bg-[#141416] dark:text-white"
                  >
                    <span className="font-mono text-[11px] font-semibold text-[#23533a] dark:text-[#98d8aa]">
                      0{idx + 1}
                    </span>
                    <span>{c.city ?? l.locality}</span>
                  </a>
                );
              })}
            </div>
          </div>

          {/* Side-by-Side 2-Column Clinic Cards (Both Offices Always Visible) */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
            {displayedLocations.map((l, idx) => {
              const c = l.copy[locale] ?? l.copy.en;
              return (
                <article
                  id={`office-${l.slug}`}
                  key={l.slug}
                  className="flex h-full flex-col justify-between overflow-hidden rounded-3xl bg-[#f6f7f8] opacity-100 dark:bg-[#141416]"
                >
                  <div>
                    {/* Top Map Frame */}
                    <div className="p-3 sm:p-4">
                      <div className="h-60 overflow-hidden rounded-2xl bg-white dark:bg-[#18181b] sm:h-64">
                        <LocationMap
                          src={l.mapEmbed}
                          title={fmt(t.mapTitle, { name: c.title })}
                        />
                      </div>
                    </div>

                    {/* Clinic Header + Details */}
                    <div className="px-6 pb-2 pt-2 sm:px-8">
                      <div className="flex items-center justify-between gap-3">
                        <span className="inline-flex items-center gap-2 rounded-full bg-[#98d8aa]/30 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#23533a] dark:bg-[#7bc490]/20 dark:text-[#98d8aa]">
                          <span
                            aria-hidden
                            className="h-1.5 w-1.5 rounded-full bg-[#7bc490]"
                          />
                          {c.eyebrow}
                        </span>
                        <span className="font-mono text-xs font-semibold text-[#23533a] dark:text-[#98d8aa]">
                          0{idx + 1}
                        </span>
                      </div>

                      <h2 className="mt-4 text-2xl font-medium tracking-[-0.03em] text-[#111] dark:text-white sm:text-3xl">
                        <Link
                          href={localizePath(locale, `/locations/${l.slug}`)}
                        >
                          {c.title}
                        </Link>
                      </h2>

                      <div className="mt-5 space-y-3.5 pt-2 text-sm">
                        <div className="flex items-start gap-3 text-[#111]/75 dark:text-white/75">
                          <MapPin
                            aria-hidden
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#23533a] dark:text-[#98d8aa]"
                          />
                          <address className="not-italic leading-relaxed">
                            {l.street}
                            <br />
                            {l.locality}, {l.region} {l.postalCode}
                          </address>
                        </div>

                        <div className="flex items-center gap-3 text-[#111]/75 dark:text-white/75">
                          <Phone
                            aria-hidden
                            className="h-4 w-4 shrink-0 text-[#23533a] dark:text-[#98d8aa]"
                          />
                          <a
                            href={`tel:${l.phone}`}
                            className="tabular font-medium text-[#111] dark:text-white"
                          >
                            {l.phoneDisplay}
                          </a>
                        </div>

                        <div className="flex items-center gap-3 text-[#111]/65 dark:text-white/65">
                          <Clock
                            aria-hidden
                            className="h-4 w-4 shrink-0 text-[#23533a] dark:text-[#98d8aa]"
                          />
                          <span>{dict.common.hours}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Card Actions */}
                  <div className="mt-8 flex flex-wrap items-center gap-3 px-6 pb-6 sm:px-8 sm:pb-8">
                    <Link
                      href={localizePath(locale, `/locations/${l.slug}`)}
                      className="inline-flex h-11 items-center gap-2 rounded-full bg-[#111] px-5 text-sm font-medium text-white dark:bg-white dark:text-[#111]"
                    >
                      {dict.common.learnMore}
                      <ArrowUpRight aria-hidden className="h-4 w-4" />
                    </Link>

                    <a
                      href={l.directions}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-11 items-center gap-2 rounded-full bg-white px-5 text-sm font-medium text-[#111] dark:bg-[#18181b] dark:text-white"
                    >
                      {dict.common.directions}
                      <span className="sr-only">{dict.common.newTab}</span>
                    </a>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Telehealth Banner */}
          <article className="flex flex-col gap-5 rounded-3xl bg-[#98d8aa]/20 p-6 text-[#111] opacity-100 dark:bg-[#7bc490]/15 dark:text-white sm:flex-row sm:items-center sm:gap-8 sm:p-8">
            <span
              aria-hidden
              className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-[#98d8aa] text-[#111] dark:bg-[#7bc490]"
            >
              <MonitorSmartphone className="h-6 w-6" />
            </span>
            <div>
              <h2 className="text-xl font-medium tracking-[-0.025em] text-[#111] dark:text-white sm:text-2xl">
                {t.telehealthTitle}
              </h2>
              <p className="mt-1.5 max-w-3xl text-sm leading-relaxed text-[#111]/75 dark:text-white/75 sm:text-base">
                {t.telehealthBody}
              </p>
            </div>
          </article>
        </Container>
      </section>

      <JsonLd
        data={graph(
          webPageNode({
            locale,
            path: "/locations",
            name: t.metaTitle,
            description: t.metaDescription,
            type: "CollectionPage",
          }),
          breadcrumbNode(locale, "/locations", crumbs),
          itemListNode(
            absoluteUrl(`${localizePath(locale, "/locations")}#list`),
            displayedLocations.map((l) => ({
              name: (l.copy[locale] ?? l.copy.en).title,
              url: absoluteUrl(localizePath(locale, `/locations/${l.slug}`)),
            })),
          ),
        )}
      />
    </>
  );
}
