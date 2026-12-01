import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { flatFaq } from "@/content/faq";
import { media } from "@/content/media";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageHero } from "@/components/site/PageHero";
import { Accordion } from "@/components/ui/Accordion";
import { buttonClasses } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { getDictionary } from "@/lib/i18n";
import { localizePath, type Locale } from "@/lib/i18n/config";
import { breadcrumbNode, graph, ids, webPageNode } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";

type Props = { params: Promise<{ lang: string }> };

const photos = [media.drAdodo, media.jaswinJohn, null] as const;

function Label({ children }: { children: React.ReactNode }) {
  return (
    <p className="inline-flex w-fit items-center gap-2 rounded-full  bg-[#111]/[0.03] px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#2e6f40] dark:border-white/10 dark:bg-white/[0.04] dark:text-[#98d8aa]">
      <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-[#7bc490]" />
      {children}
    </p>
  );
}

const headingCls =
  "font-medium leading-[1.05] tracking-[-0.035em] text-[clamp(2rem,4.5vw,3.75rem)]";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  const t = getDictionary(lang).about;
  return buildMetadata({
    locale: lang as Locale,
    path: "/about",
    title: t.metaTitle,
    description: t.metaDescription,
    image: {
      url: media.drAdodo.src,
      width: media.drAdodo.width,
      height: media.drAdodo.height,
      alt: t.team[0].imageAlt,
    },
  });
}

export default async function AboutPage({ params }: Props) {
  const { lang } = await params;
  const locale = lang as Locale;
  const dict = getDictionary(locale);
  const t = dict.about;
  const crumbs = [
    { name: dict.common.breadcrumbHome, path: "/" },
    { name: dict.nav.about, path: "/about" },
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
      />

      {/* Mission + Core Pillars Split Band */}
      <section
        aria-labelledby="about-mission"
        className="overflow-x-clip  bg-white py-16 text-[#111] transition-colors duration-300 dark:border-white/10 dark:bg-[#111] dark:text-white sm:py-24"
      >
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
            {/* Left Featured Mission Callout */}
            <div className="rounded-3xl bg-[#98d8aa] p-7 text-[#111] dark:bg-[#7bc490] sm:p-9 lg:col-span-6">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#111]/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#111]">
                <span
                  aria-hidden
                  className="h-1.5 w-1.5 rounded-full bg-[#111]"
                />
                {t.missionLabel}
              </span>

              <p
                id="about-mission"
                className="mt-6 text-[clamp(1.5rem,2.7vw,2.35rem)] font-medium leading-[1.15] tracking-[-0.03em] text-[#111]"
              >
                {t.mission}
              </p>
            </div>

            {/* Right Values Stack */}
            <div className="space-y-5 lg:col-span-6">
              <div className="flex items-center justify-between gap-4">
                <h2
                  id="values-title"
                  className="text-2xl font-medium tracking-[-0.03em] text-[#111] dark:text-white sm:text-3xl"
                >
                  {t.valuesLabel}
                </h2>
                <span className="font-mono text-xs text-[#111]/50 dark:text-white/50">
                  0{t.values.length} PILLARS
                </span>
              </div>

              <ol className="space-y-4">
                {t.values.map((v, i) => (
                  <li
                    key={v.title}
                    className="rounded-2xl  bg-[#111]/[0.02] p-5 transition-colors hover:border-[#7bc490]/60 dark:border-white/10 dark:bg-white/[0.03] dark:hover:border-[#7bc490]/50 sm:p-6"
                  >
                    <div className="flex items-center gap-3">
                      <span
                        aria-hidden
                        className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#98d8aa]/30 font-mono text-xs font-semibold text-[#23533a] dark:bg-[#7bc490]/20 dark:text-[#98d8aa]"
                      >
                        0{i + 1}
                      </span>
                      <h3 className="text-lg font-medium tracking-[-0.02em] text-[#111] dark:text-white">
                        {v.title}
                      </h3>
                    </div>
                    <p className="mt-2.5 pl-10 text-sm leading-relaxed text-[#111]/70 dark:text-white/70">
                      {v.body}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </Container>
      </section>

      {/* Team: All Team Members Rendered in 3-Column Grid */}
      <section
        aria-labelledby="team-title"
        className="overflow-x-clip  bg-white py-16 text-[#111] transition-colors duration-300 dark:border-white/10 dark:bg-[#111] dark:text-white sm:py-24"
      >
        <Container>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <Label>{t.teamLabel}</Label>
              <h2
                id="team-title"
                className={`${headingCls} mt-4 max-w-[18ch] text-[#111] dark:text-white`}
              >
                {t.teamTitle}
              </h2>
            </div>
            <div className="flex flex-col items-start gap-2 sm:items-end">
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#2e6f40] dark:text-[#98d8aa]">
                0{t.team.length} Team Members
              </span>
              <p className="max-w-xs text-sm leading-relaxed text-[#111]/65 dark:text-white/65 sm:text-right">
                Licensed clinicians and leadership dedicated to thoughtful
                neurodiversity care across Texas.
              </p>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {t.team.map((person, i) => {
              const photo = photos[i] ?? null;
              const initials = person.name
                .split(" ")
                .map((w) => w[0])
                .join("");

              return (
                <article
                  key={`${person.name}-${i}`}
                  className="group flex h-full flex-col justify-between rounded-3xl  bg-[#111]/[0.02] p-5 opacity-100 transition-all duration-300 hover:-translate-y-1 hover:border-[#7bc490]/60 dark:border-white/10 dark:bg-white/[0.03] dark:hover:border-[#7bc490]/50"
                >
                  <div>
                    {/* Portrait / Monogram Frame */}
                    <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-[#98d8aa]/30 dark:bg-[#7bc490]/15">
                      {photo ? (
                        <Image
                          src={photo}
                          alt={person.imageAlt}
                          fill
                          sizes="(min-width: 1024px) 32vw, (min-width: 768px) 48vw, 100vw"
                          placeholder="blur"
                          className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                        />
                      ) : (
                        <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#98d8aa]/45 via-[#98d8aa]/20 to-transparent p-6 text-center dark:from-[#7bc490]/25 dark:via-[#7bc490]/10">
                          <span
                            aria-hidden
                            className="grid h-20 w-20 place-items-center rounded-full border border-[#7bc490]/50 bg-[#98d8aa] text-2xl font-semibold tracking-tight text-[#111] shadow-sm dark:bg-[#7bc490]"
                          >
                            {initials}
                          </span>
                          <span className="mt-3 text-xs font-medium text-[#111]/60 dark:text-white/60">
                            ARIAD Leadership
                          </span>
                        </div>
                      )}

                      <span
                        aria-hidden
                        className="absolute right-3 top-3 rounded-full bg-black/65 px-2.5 py-1 font-mono text-[11px] font-medium text-white backdrop-blur-sm"
                      >
                        0{i + 1}
                      </span>
                    </div>

                    {/* Role & Name */}
                    <div className="mt-5">
                      <span className="inline-block rounded-full bg-[#98d8aa]/25 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#23533a] dark:bg-[#7bc490]/20 dark:text-[#98d8aa]">
                        {person.role}
                      </span>
                      <h3 className="mt-3 text-xl font-medium tracking-[-0.025em] text-[#111] dark:text-white sm:text-2xl">
                        {person.name}
                      </h3>
                    </div>

                    {/* Bio Paragraphs */}
                    <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#111]/70 dark:text-white/70">
                      {person.bio.map((p) => (
                        <p key={p}>{p}</p>
                      ))}
                    </div>
                  </div>

                  {/* Subtle Footer Accent Bar */}
                  <div className="mt-6 flex items-center justify-between border-t border-black/10 pt-4 text-xs text-[#111]/55 dark:border-white/10 dark:text-white/55">
                    <span>ARIAD Psychological Services</span>
                    <span
                      aria-hidden
                      className="h-1.5 w-1.5 rounded-full bg-[#7bc490]"
                    />
                  </div>
                </article>
              );
            })}
          </div>
        </Container>
      </section>

      {/* FAQ */}
      <section
        aria-labelledby="about-faq"
        className="overflow-x-clip  bg-white py-16 text-[#111] transition-colors duration-300 dark:border-white/10 dark:bg-[#111] dark:text-white sm:py-24"
      >
        <Container>
          <div className="grid gap-10 rounded-3xl  bg-[#111]/[0.02] p-6 transition-colors duration-300 dark:border-white/10 dark:bg-white/[0.03] sm:p-10 lg:grid-cols-12 lg:gap-14 lg:p-12">
            <div className="flex flex-col items-start lg:col-span-5">
              <h2
                id="about-faq"
                className={`${headingCls} max-w-[14ch] text-[#111] dark:text-white`}
              >
                {t.faqTitle}
              </h2>
              <Link
                href={localizePath(locale, "/faq")}
                className={`${buttonClasses("invert", "lg")} group mt-8 lg:mt-auto`}
              >
                {dict.home.faq.cta}
                <ArrowUpRight
                  aria-hidden
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>
            </div>
            <div className="lg:col-span-7 [&_button]:!text-[#111] dark:[&_button]:!text-white [&_div]:!text-[#111]/70 dark:[&_div]:!text-white/70">
              <Accordion items={flatFaq(locale).slice(0, 4)} />
            </div>
          </div>
        </Container>
      </section>

      <JsonLd
        data={graph(
          webPageNode({
            locale,
            path: "/about",
            name: t.metaTitle,
            description: t.metaDescription,
            type: "AboutPage",
            about: { "@id": ids.organization },
            extra: {
              mentions: t.team.map((p) => ({
                "@type": "Person",
                name: p.name,
                jobTitle: p.role,
                worksFor: { "@id": ids.organization },
                ...(photos[t.team.indexOf(p)]
                  ? { image: absoluteUrl(photos[t.team.indexOf(p)]!.src) }
                  : {}),
              })),
            },
          }),
          breadcrumbNode(locale, "/about", crumbs),
        )}
      />
    </>
  );
}
