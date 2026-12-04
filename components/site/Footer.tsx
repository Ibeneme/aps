import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Clock, Mail, Phone } from "lucide-react";
import { media } from "@/content/media";
import { locationsData } from "@/content/locations";
import { services } from "@/content/services";
import type { Dictionary } from "@/lib/i18n";
import { localizePath, type Locale } from "@/lib/i18n/config";
import { CONTACT } from "@/lib/site";
import { SocialLinks } from "./SocialLinks";

const linkClass =
  "group/link inline-flex items-center gap-1.5 text-sm text-[#111]/75 transition-colors hover:text-[#23533a] focus-visible:text-[#23533a] dark:text-white/75 dark:hover:text-[#98d8aa] dark:focus-visible:text-[#98d8aa]";

const headingClass =
  "inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#23533a] dark:text-[#98d8aa]";

export function Footer({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const t = dict.footer;
  const href = (p: string) => localizePath(locale, p);
  const year = new Date().getFullYear();

  const explore = [
    { path: "/about", label: dict.nav.about },
    { path: "/services", label: dict.nav.allServices },
    { path: "/locations", label: dict.nav.locations },
    { path: "/blog", label: dict.nav.blog },
    { path: "/faq", label: dict.nav.faq },
    { path: "/contact", label: dict.nav.contact },
  ];

  return (
    <footer
      id="footer-heading"
      className="relative w-full overflow-x-clip bg-[#f6f7f8] text-[#111] transition-colors duration-300  dark:bg-[#111] dark:text-white"
    >
      <div className="mx-auto w-full max-w-[1320px] px-4 pt-12 sm:px-6 sm:pt-16 lg:px-10">
        {/* Top bento layout: Brand & Socials left (4 cols) + Navigation & Offices right (8 cols) */}
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="flex flex-col justify-between rounded-3xl  bg-white p-6 transition-colors duration-300  dark:bg-[#18181b] sm:p-8 lg:col-span-4">
            <div className="space-y-4">
              <Link
                href={href("/")}
                className="group/brand inline-flex items-center gap-3 text-[#111] dark:text-white"
                aria-label="ARIAD Psychology"
              >
                <span className="grid h-10 w-10 shrink-0 place-items-center overflow-hidden rounded-full border border-[#111]/15 bg-[#98d8aa]/25 transition-colors group-hover/brand:border-[#7bc490] group-hover/brand:bg-[#98d8aa]/40 dark:border-white/20 dark:bg-[#7bc490]/15 dark:group-hover/brand:border-[#98d8aa]">
                  <Image
                    src={media.logoMark}
                    alt=""
                    width={30}
                    height={30}
                    className="h-[26px]  rounded-full  w-[26px] object-contain"
                  />
                </span>
                <span className="flex flex-col leading-none">
                  <span className="inline-flex items-center gap-1.5 text-base font-semibold tracking-[-0.02em] text-[#111] dark:text-white">
                    <span>ARIAD</span>
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-[#7bc490] dark:bg-[#98d8aa]"
                    />
                  </span>
                  <span className="mt-1 text-xs font-medium text-[#23533a] dark:text-[#98d8aa]">
                    Psychology
                  </span>
                </span>
              </Link>
              <p className="text-lg font-medium leading-snug tracking-[-0.02em] text-[#111] dark:text-white">
                {t.tagline}
              </p>
            </div>

            <div className="mt-8 pt-6  [&_a]:rounded-full [&_a]:border-black/15 [&_a]:bg-[#f6f7f8] [&_a]:text-[#111] [&_a:hover]:border-[#7bc490] [&_a:hover]:bg-[#98d8aa] [&_a:hover]:text-[#111] dark:[&_a]:border-white/15 dark:[&_a]:bg-[#141416] dark:[&_a]:text-white dark:[&_a:hover]:border-[#98d8aa] dark:[&_a:hover]:bg-[#7bc490] dark:[&_a:hover]:text-[#111] [&_svg]:text-current">
              <SocialLinks label={t.follow} newTab={dict.common.newTab} />
            </div>
          </div>

          <div className="grid gap-6 rounded-3xl  bg-white p-6 transition-colors duration-300  dark:bg-[#18181b] sm:grid-cols-2 sm:p-8 lg:col-span-8 lg:grid-cols-3">
            {/* Explore */}
            <nav aria-label={t.explore}>
              <h3 className={headingClass}>
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-[#7bc490]"
                />
                {t.explore}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {explore.map((l) => (
                  <li key={l.path}>
                    <Link href={href(l.path)} className={linkClass}>
                      <span>{l.label}</span>
                      <ArrowUpRight
                        aria-hidden="true"
                        className="h-3.5 w-3.5 opacity-0 transition-all duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 group-hover/link:opacity-100"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Services */}
            <nav aria-label={t.servicesTitle}>
              <h3 className={headingClass}>
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-[#7bc490]"
                />
                {t.servicesTitle}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {services.map((s) => (
                  <li key={s.slug}>
                    <Link
                      href={href(`/services/${s.slug}`)}
                      className={linkClass}
                    >
                      <span>{s.copy[locale].name}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Visit & Contact */}
            <div className="sm:col-span-2 lg:col-span-1">
              <h3 className={headingClass}>
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-[#7bc490]"
                />
                {t.visit}
              </h3>
              <ul className="mt-4 space-y-4">
                {locationsData.map((l) => (
                  <li
                    key={l.slug}
                    className="rounded-2xl bg-[#f6f7f8] p-3.5 transition-colors hover:bg-[#98d8aa]/15 dark:bg-[#141416] dark:hover:bg-[#7bc490]/15"
                  >
                    <Link
                      href={href(`/locations/${l.slug}`)}
                      className="group block"
                    >
                      <span className="block text-sm font-semibold text-[#111] transition-colors group-hover:text-[#23533a] dark:text-white dark:group-hover:text-[#98d8aa]">
                        {l.copy[locale].name}
                      </span>
                      <address className="mt-1 text-xs not-italic leading-relaxed text-[#111]/70 dark:text-white/70">
                        {l.street}
                        <br />
                        {l.locality}, {l.region} {l.postalCode}
                      </address>
                    </Link>
                  </li>
                ))}

                <li className="space-y-2.5 pt-1">
                  <a href={`tel:${CONTACT.phone}`} className={linkClass}>
                    <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#98d8aa]/30 text-[#23533a] dark:bg-[#7bc490]/20 dark:text-[#98d8aa]">
                      <Phone aria-hidden="true" className="h-3.5 w-3.5" />
                    </span>
                    <span className="tabular">{CONTACT.phoneDisplay}</span>
                  </a>
                  <a href={`mailto:${CONTACT.email}`} className={linkClass}>
                    <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#98d8aa]/30 text-[#23533a] dark:bg-[#7bc490]/20 dark:text-[#98d8aa]">
                      <Mail aria-hidden="true" className="h-3.5 w-3.5" />
                    </span>
                    <span className="break-all">{CONTACT.email}</span>
                  </a>
                  <p className="flex items-center gap-2 text-xs text-[#111]/75 dark:text-white/75 sm:text-sm">
                    <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#98d8aa]/30 text-[#23533a] dark:bg-[#7bc490]/20 dark:text-[#98d8aa]">
                      <Clock aria-hidden="true" className="h-3.5 w-3.5" />
                    </span>
                    <span>{dict.common.hours}</span>
                  </p>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Emergency notice + copyright */}
        <div className="mt-10 space-y-4 pt-6 ">
          <p className="max-w-3xl text-xs leading-relaxed text-[#111]/70 dark:text-white/70 sm:text-sm">
            {t.emergency}
          </p>
          <div className="flex flex-col gap-2 text-xs text-[#111]/70 dark:text-white/70 sm:flex-row sm:items-center sm:justify-between sm:text-sm">
            <p>
              © {year} ARIAD Psychological Services, PLLC. {t.rights}
            </p>
            <p className="tabular font-medium text-[#23533a] dark:text-[#98d8aa]">
              Dallas · Houston · Texas
            </p>
          </div>
        </div>

        {/* Giant wordmark: scales to the full width and sits on the bottom edge */}
        <div aria-hidden="true" className="mt-8 w-full">
          <svg
            viewBox="0 0 1000 250"
            className="mr-auto block h-[calc(22vw-100px)] min-h-[72px] max-h-[160px] w-auto max-w-full select-none text-[#111] transition-colors duration-300 dark:text-[#fff]"
            role="presentation"
            focusable="false"
          >
            <text
              x="0"
              y="235"
              textAnchor="start"
              fill="currentColor"
              fontSize="220"
              fontWeight="900"
              letterSpacing="-6"
            >
              ARIAD
            </text>
          </svg>
        </div>
      </div>
    </footer>
  );
}
