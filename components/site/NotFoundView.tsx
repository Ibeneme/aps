"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import en from "@/lib/i18n/dictionaries/en";
import es from "@/lib/i18n/dictionaries/es";
import fr from "@/lib/i18n/dictionaries/fr";
import { defaultLocale, isLocale, localizePath } from "@/lib/i18n/config";
import { buttonClasses } from "@/components/ui/Button";

const copy = { en: en.notFound, fr: fr.notFound, es: es.notFound };

export function NotFoundView() {
  const segment = usePathname()?.split("/")[1];
  const locale = isLocale(segment) ? segment : defaultLocale;
  const t = copy[locale];

  return (
    <section className="relative overflow-hidden bg-white pb-24 pt-[140px] text-[#111] transition-colors duration-300 dark:bg-[#111] dark:text-white sm:pt-[180px]">
      <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-10">
        <div className="grid items-center gap-8 rounded-[2rem] border border-black/10 bg-[#f6f7f8] p-8 transition-colors duration-300 dark:border-white/10 dark:bg-[#141416] sm:p-12 lg:grid-cols-12 lg:gap-12 lg:p-14">
          {/* Left Status Card */}
          <div className="flex flex-col justify-between gap-6 rounded-3xl border border-black/10 bg-[#98d8aa]/20 p-8 dark:border-white/10 dark:bg-[#7bc490]/10 lg:col-span-5">
            <span className="inline-flex w-fit items-center gap-2 rounded-full bg-white px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#23533a] dark:bg-[#18181b] dark:text-[#98d8aa]">
              <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-[#7bc490]" />
              Page Not Found
            </span>
            <p
              aria-hidden
              className="tabular select-none text-7xl font-semibold tracking-[-0.05em] text-[#23533a] dark:text-[#98d8aa] sm:text-8xl"
            >
              404
            </p>
            <p className="text-xs leading-relaxed text-[#111]/70 dark:text-white/70">
              The requested page may have moved, been renamed, or no longer exists.
            </p>
          </div>

          {/* Right Message & Actions */}
          <div className="lg:col-span-7">
            <h1 className="text-h1 text-[#111] dark:text-white">{t.title}</h1>
            <p className="text-lead mt-4 max-w-xl text-[#111]/75 dark:text-white/75">{t.body}</p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link
                href={localizePath(locale, "/")}
                className={`${buttonClasses("primary", "lg")} bg-[#111] text-white hover:bg-[#98d8aa] hover:text-[#111] dark:bg-white dark:text-[#111] dark:hover:bg-[#7bc490]`}
              >
                {t.home}
                <ArrowUpRight aria-hidden className="h-4 w-4" />
              </Link>
              <Link
                href={localizePath(locale, "/contact")}
                className={`${buttonClasses("outline", "lg")} border-black/15 bg-white text-[#111] hover:border-[#7bc490] hover:bg-[#98d8aa]/20 dark:border-white/15 dark:bg-[#18181b] dark:text-white dark:hover:border-[#98d8aa] dark:hover:bg-[#7bc490]/15`}
              >
                {t.contact}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}