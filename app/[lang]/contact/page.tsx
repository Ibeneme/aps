import type { Metadata } from "next";
import { Suspense } from "react";
import { Clock, Lock, Mail, MapPin, Phone } from "lucide-react";
import { locationsData } from "@/content/locations";
import { services } from "@/content/services";
import { ContactForm } from "@/components/contact/ContactForm";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Container } from "@/components/ui/Container";
import { getDictionary } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n/config";
import { breadcrumbNode, graph, ids, webPageNode } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";
import { CONTACT } from "@/lib/site";

type Props = { params: Promise<{ lang: string }> };

const FALLBACK_LOCATIONS = [
  {
    slug: "dallas-hq",
    street: "4131 N Central Expy, Suite 900",
    locality: "Dallas",
    region: "TX",
    postalCode: "75204",
    copy: {
      en: { name: "Dallas HQ" },
      es: { name: "Sede de Dallas" },
      fr: { name: "Siège de Dallas" },
    },
  },
  {
    slug: "houston",
    street: "5718 Westheimer Rd, Suite 1000",
    locality: "Houston",
    region: "TX",
    postalCode: "77057",
    copy: {
      en: { name: "Houston" },
      es: { name: "Houston" },
      fr: { name: "Houston" },
    },
  },
];

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  const t = getDictionary(lang).contact;
  return buildMetadata({
    locale: lang as Locale,
    path: "/contact",
    title: t.metaTitle,
    description: t.metaDescription,
  });
}

export default async function ContactPage({ params }: Props) {
  const { lang } = await params;
  const locale = lang as Locale;
  const dict = getDictionary(locale);
  const t = dict.contact;
  const crumbs = [
    { name: dict.common.breadcrumbHome, path: "/" },
    { name: dict.nav.contact, path: "/contact" },
  ];
  const serviceOptions = services.map((s) => ({
    slug: s.slug,
    name: s.copy[locale].name,
  }));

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
      <section className="overflow-x-clip bg-white pb-20 pt-28 text-[#111] transition-colors duration-300 dark:bg-[#111] dark:text-white sm:pb-28 sm:pt-36">
        <Container>
          {/* Top Breadcrumb + Header Strip */}
          <div className="pb-8">
            <div className="[&_a]:!text-[#111]/65 [&_a:hover]:!text-[#111] [&_li]:!text-[#111]/50 [&_span[aria-current]]:!text-[#111] dark:[&_a]:!text-white/65 dark:[&_a:hover]:!text-white dark:[&_li]:!text-white/50 dark:[&_span[aria-current]]:!text-white">
              <Breadcrumbs
                locale={locale}
                items={crumbs}
                label={dict.nav.primary}
              />
            </div>

            <div className="mt-8 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div>
                <p className="inline-flex items-center gap-2 rounded-full bg-[#98d8aa]/30 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#23533a] dark:bg-[#7bc490]/20 dark:text-[#98d8aa]">
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-[#7bc490]"
                  />
                  {t.eyebrow}
                </p>

                <h1 className="hero-rise mt-5 max-w-[16ch] text-[clamp(2.5rem,6vw,5.25rem)] font-medium leading-[0.98] tracking-[-0.045em] text-[#111] opacity-100 dark:text-white">
                  {t.title}{" "}
                  {t.accent && (
                    <span className="inline-block -rotate-[1.5deg] rounded-[0.22em] bg-[#98d8aa] px-[0.22em] pb-[0.06em] text-[#111] dark:bg-[#7bc490]">
                      {t.accent}
                    </span>
                  )}
                </h1>
              </div>

              <p className="max-w-md text-base leading-relaxed text-[#111]/75 dark:text-white/75 sm:text-lg">
                {t.lead}
              </p>
            </div>
          </div>

          {/* Two-Column Split: Form Left (7 cols) + Direct Contact & Offices Right (5 cols) */}
          <div className="mt-6 grid gap-8 lg:mt-8 lg:grid-cols-12 lg:items-start lg:gap-10">
            <div className="lg:col-span-7">
              <Suspense
                fallback={
                  <div className="min-h-[640px] rounded-3xl bg-[#f6f7f8] dark:bg-[#141416]" />
                }
              >
                <ContactForm
                  locale={locale}
                  labels={t.form}
                  services={serviceOptions}
                />
              </Suspense>
            </div>

            <aside className="space-y-6 lg:col-span-5">
              {/* Direct Contact & Clinic Locations Card */}
              <div className="rounded-3xl bg-[#f6f7f8] p-6 text-[#111] transition-colors duration-300 dark:bg-[#141416] dark:text-white sm:p-8">
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#23533a] dark:text-[#98d8aa]">
                  Direct Channels &amp; Offices
                </p>

                <ul className="mt-5 space-y-4">
                  <li className="flex items-center gap-3.5 py-1">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#98d8aa]/30 text-[#23533a] dark:bg-[#7bc490]/20 dark:text-[#98d8aa]">
                      <Phone aria-hidden className="h-4 w-4" />
                    </span>
                    <a
                      href={`tel:${CONTACT.phone}`}
                      className="tabular text-sm font-medium text-[#111] transition-colors hover:text-[#23533a] dark:text-white dark:hover:text-[#98d8aa] sm:text-base"
                    >
                      {CONTACT.phoneDisplay}
                    </a>
                  </li>

                  <li className="flex items-center gap-3.5 py-1">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#98d8aa]/30 text-[#23533a] dark:bg-[#7bc490]/20 dark:text-[#98d8aa]">
                      <Mail aria-hidden className="h-4 w-4" />
                    </span>
                    <a
                      href={`mailto:${CONTACT.email}`}
                      className="break-all text-sm font-medium text-[#111] transition-colors hover:text-[#23533a] dark:text-white dark:hover:text-[#98d8aa] sm:text-base"
                    >
                      {CONTACT.email}
                    </a>
                  </li>

                  <li className="flex items-center gap-3.5 py-1">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#98d8aa]/30 text-[#23533a] dark:bg-[#7bc490]/20 dark:text-[#98d8aa]">
                      <Clock aria-hidden className="h-4 w-4" />
                    </span>
                    <span className="text-sm text-[#111]/80 dark:text-white/80 sm:text-base">
                      {dict.common.hours}
                    </span>
                  </li>

                  {displayedLocations.map((l) => (
                    <li
                      key={l.slug}
                      className="flex items-start gap-3.5 rounded-2xl bg-white/75 p-3.5 dark:bg-[#18181b]"
                    >
                      <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#98d8aa]/35 text-[#23533a] dark:bg-[#7bc490]/20 dark:text-[#98d8aa]">
                        <MapPin aria-hidden className="h-4 w-4" />
                      </span>
                      <address className="text-sm not-italic text-[#111] dark:text-white">
                        <span className="font-semibold">
                          {l.copy[locale]?.name ?? l.copy.en.name}
                        </span>
                        <br />
                        <span className="text-[#111]/70 dark:text-white/70">
                          {l.street}, {l.locality}, {l.region} {l.postalCode}
                        </span>
                      </address>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Confidentiality Callout */}
              <div className="flex gap-4 rounded-3xl bg-[#98d8aa]/25 p-6 text-[#111] dark:bg-[#7bc490]/15 dark:text-white">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#98d8aa] text-[#111] dark:bg-[#7bc490]">
                  <Lock aria-hidden className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-medium text-[#111] dark:text-white">
                    {t.privacyTitle}
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-[#111]/80 dark:text-white/80">
                    {t.privacyBody}
                  </p>
                </div>
              </div>
            </aside>
          </div>
        </Container>
      </section>

      <JsonLd
        data={graph(
          webPageNode({
            locale,
            path: "/contact",
            name: t.metaTitle,
            description: t.metaDescription,
            type: "ContactPage",
            about: { "@id": ids.organization },
          }),
          breadcrumbNode(locale, "/contact", crumbs),
        )}
      />
    </>
  );
}
