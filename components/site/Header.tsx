"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { ArrowUpRight, ChevronDown, Menu, Phone, X } from "lucide-react";
import { media } from "@/content/media";
import {
  localeMeta,
  locales,
  localizePath,
  stripLocale,
  type Locale,
} from "@/lib/i18n/config";
import { CONTACT } from "@/lib/site";
import {
  ThemeToggle,
  type ThemeToggleLabels,
} from "@/components/theme/ThemeToggle";
import { useTheme } from "@/components/theme/ThemeProvider";
import { setScrollLocked } from "@/components/motion/MotionProvider";
import { buttonClasses } from "@/components/ui/Button";

export interface HeaderProps {
  locale: Locale;
  labels: {
    skip: string;
    primary: string;
    home: string;
    about: string;
    services: string;
    allServices: string;
    blog: string;
    faq: string;
    locations: string;
    contact: string;
    cta: string;
    openMenu: string;
    closeMenu: string;
    language: string;
    servicesBlurb: string;
    theme: ThemeToggleLabels;
  };
  services: { slug: string; name: string; short: string }[];
}

const LOCALE_FLAGS: Record<string, { flag: string; region: string }> = {
  en: { flag: "🇺🇸", region: "English (US)" },
  es: { flag: "🇪🇸", region: "Español" },
  fr: { flag: "🇫🇷", region: "Français" },
};

function getFlagForLocale(code: string) {
  return LOCALE_FLAGS[code]?.flag ?? "🌐";
}

function subscribeScroll(cb: () => void) {
  window.addEventListener("scroll", cb, { passive: true });
  return () => window.removeEventListener("scroll", cb);
}
const getScrolled = () => window.scrollY > 24;

export function Header({ locale, labels, services }: HeaderProps) {
  const pathname = usePathname() || `/${locale}`;
  const basePath = stripLocale(pathname);
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === "dark";

  const scrolled = useSyncExternalStore(
    subscribeScroll,
    getScrolled,
    () => false,
  );
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);

  const servicesRef = useRef<HTMLDivElement>(null);
  const langRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);
  const servicesMenuId = useId();
  const langMenuId = useId();
  const sheetId = useId();

  const href = (path: string) => localizePath(locale, path);

  // Close menus automatically when route changes.
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setMobileOpen(false);
    setServicesOpen(false);
    setLangOpen(false);
  }

  // Outside click + Escape key handler.
  useEffect(() => {
    const onPointer = (e: PointerEvent) => {
      const target = e.target as Node;
      if (servicesRef.current && !servicesRef.current.contains(target)) {
        setServicesOpen(false);
      }
      if (langRef.current && !langRef.current.contains(target)) {
        setLangOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setServicesOpen(false);
      setLangOpen(false);
      if (mobileOpen) {
        setMobileOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [mobileOpen]);

  // Mobile sheet scroll lock + focus trap.
  useEffect(() => {
    setScrollLocked(mobileOpen);
    if (!mobileOpen) return;

    const sheet = sheetRef.current;
    const focusables = () =>
      Array.from(
        sheet?.querySelectorAll<HTMLElement>(
          "a[href], button:not([disabled]), summary",
        ) ?? [],
      );

    const frame = requestAnimationFrame(() => {
      focusables()[0]?.focus();
    });

    const trap = (e: KeyboardEvent) => {
      if (e.key !== "Tab") return;
      const els = focusables();
      if (!els.length) return;
      const first = els[0];
      const last = els[els.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", trap);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("keydown", trap);
      setScrollLocked(false);
    };
  }, [mobileOpen]);

  const isActive = useCallback(
    (path: string) =>
      path === "/"
        ? basePath === "/"
        : basePath === path || basePath.startsWith(`${path}/`),
    [basePath],
  );

  const links = [
    { path: "/about", label: labels.about },
    { path: "/locations", label: labels.locations },
    { path: "/blog", label: labels.blog },
    { path: "/faq", label: labels.faq },
  ];

  const linkCls = (active: boolean) =>
    `relative inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-2 text-sm font-medium transition-colors duration-200 xl:px-3 ${
      active
        ? "bg-[#98d8aa]/25 text-[#111] dark:bg-[#7bc490]/20 dark:text-white"
        : "text-[#111]/75 hover:bg-[#98d8aa]/15 hover:text-[#111] dark:text-white/75 dark:hover:bg-[#7bc490]/15 dark:hover:text-white"
    }`;

  const outlineCtl =
    "border border-[#111]/20 bg-white text-[#111] transition-colors hover:border-[#7bc490] hover:bg-[#98d8aa]/20 hover:text-[#111] dark:border-white/25 dark:bg-[#18181b] dark:text-white dark:hover:border-[#98d8aa] dark:hover:bg-[#7bc490]/20 dark:hover:text-white";

  return (
    <>
      <a href="#main" className="skip-link">
        {labels.skip}
      </a>

      <header
        className={`fixed inset-x-0 top-0 z-50 border-b border-black/10 text-[#111] transition-[background-color,border-color,color] duration-300 dark:border-white/10 dark:text-white ${
          scrolled || mobileOpen
            ? "bg-white/95 shadow-sm backdrop-blur-md dark:bg-[#111]/95 dark:shadow-none"
            : "bg-white/90 backdrop-blur-sm dark:bg-[#111]/85"
        }`}
      >
        <div className="mx-auto flex h-[68px] w-full max-w-[1320px] items-center justify-between gap-2 px-3.5 sm:h-[76px] sm:gap-3 sm:px-6 lg:px-8 xl:px-10">
          {/* Brand */}
          <Link
            href={href("/")}
            onClick={() => setMobileOpen(false)}
            className="group flex shrink-0 items-center gap-2 text-[#111] dark:text-white sm:gap-3"
            aria-label="ARIAD Psychological Services"
          >
            <span className="grid h-9 w-9 shrink-0 place-items-center overflow-hidden rounded-full border border-[#111]/20 bg-[#98d8aa]/25 transition-colors group-hover:border-[#7bc490] group-hover:bg-[#98d8aa]/40 dark:border-white/25 dark:bg-[#7bc490]/20 dark:group-hover:border-[#98d8aa] sm:h-10 sm:w-10">
              <Image
                src={media.logoMark}
                alt=""
                width={30}
                height={30}
                priority
                className="h-[22px]  rounded-full  w-[22px] object-contain sm:h-[30px] sm:w-[30px]"
              />
            </span>
            <span className="flex flex-col leading-none">
              <span className="inline-flex items-center gap-1.5 text-[0.95rem] font-semibold tracking-[-0.02em] text-[#111] dark:text-white sm:text-[1.0625rem]">
                <span>ARIAD</span>
                <span
                  aria-hidden
                  className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#23533a] dark:bg-[#98d8aa]"
                />
              </span>
              <span className="mt-1 hidden truncate text-[0.6875rem] text-[#111]/65 dark:text-white/65 sm:block">
                Psychological Services
              </span>
            </span>
          </Link>

          {/* Desktop navigation */}
          <nav aria-label={labels.primary} className="hidden lg:block">
            <ul className="flex items-center gap-0.5 xl:gap-1">
              <li>
                <div
                  ref={servicesRef}
                  className="relative"
                  onMouseEnter={() => {
                    setLangOpen(false);
                    setServicesOpen(true);
                  }}
                  onMouseLeave={() => setServicesOpen(false)}
                >
                  <button
                    type="button"
                    aria-expanded={servicesOpen}
                    aria-controls={servicesMenuId}
                    onClick={() => {
                      setLangOpen(false);
                      setServicesOpen((v) => !v);
                    }}
                    className={`${linkCls(isActive("/services"))} inline-flex items-center gap-1`}
                  >
                    <span>{labels.services}</span>
                    <ChevronDown
                      aria-hidden
                      className={`h-4 w-4 shrink-0 transition-transform duration-200 ${servicesOpen ? "rotate-180" : ""}`}
                    />
                  </button>

                  {/* Services dropdown */}
                  <div
                    id={servicesMenuId}
                    hidden={!servicesOpen}
                    className="fixed inset-x-4 top-[68px] z-50 mx-auto max-w-[780px] pt-3 sm:inset-x-6 sm:top-[76px] lg:absolute lg:inset-x-auto lg:left-1/2 lg:top-full lg:w-[min(780px,calc(100vw-4rem))] lg:-translate-x-1/2"
                  >
                    <div className="grid max-h-[calc(100dvh-6.5rem)] grid-cols-1 gap-2 overflow-y-auto rounded-3xl border border-black/10 bg-white p-2 text-[#111] shadow-xl dark:border-white/10 dark:bg-[#141416] dark:text-white dark:shadow-none md:grid-cols-12">
                      <ul className="grid grid-cols-1 gap-1 p-2 sm:grid-cols-2 md:col-span-8">
                        {services.map((s) => (
                          <li key={s.slug}>
                            <Link
                              href={href(`/services/${s.slug}`)}
                              aria-current={
                                isActive(`/services/${s.slug}`)
                                  ? "page"
                                  : undefined
                              }
                              className="block rounded-2xl p-3 transition-colors hover:bg-[#98d8aa]/15 aria-[current=page]:bg-[#98d8aa]/25 dark:hover:bg-[#7bc490]/15 dark:aria-[current=page]:bg-[#7bc490]/20"
                            >
                              <span className="block text-sm font-semibold text-[#111] dark:text-white">
                                {s.name}
                              </span>
                              <span className="mt-1 line-clamp-2 block text-[0.8125rem] leading-snug text-[#111]/70 dark:text-white/70">
                                {s.short}
                              </span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                      <div className="flex flex-col justify-between rounded-2xl border border-[#7bc490]/35 bg-[#98d8aa]/15 p-5 dark:border-[#7bc490]/25 dark:bg-[#7bc490]/10 md:col-span-4">
                        <p className="text-sm leading-snug text-[#111]/80 dark:text-white/80">
                          {labels.servicesBlurb}
                        </p>
                        <Link
                          href={href("/services")}
                          className="mt-6 inline-flex items-center gap-2 text-base font-medium tracking-[-0.02em] text-[#1d4731] transition-colors hover:text-[#111] dark:text-[#98d8aa] dark:hover:text-white"
                        >
                          {labels.allServices}
                          <ArrowUpRight aria-hidden className="h-5 w-5" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </li>
              {links.map((l) => (
                <li key={l.path}>
                  <Link
                    href={href(l.path)}
                    aria-current={isActive(l.path) ? "page" : undefined}
                    className={linkCls(isActive(l.path))}
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Header utilities (no mobile CTA in top bar; CTA lives in drawer & desktop) */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <div ref={langRef} className="relative">
              <button
                type="button"
                aria-expanded={langOpen}
                aria-controls={langMenuId}
                aria-label={`${labels.language}: ${localeMeta[locale].label}`}
                onClick={() => {
                  setServicesOpen(false);
                  setLangOpen((v) => !v);
                }}
                className={`${outlineCtl} inline-flex h-10 items-center gap-1 whitespace-nowrap rounded-full px-2.5 text-xs font-medium sm:gap-1.5 sm:px-3 sm:text-sm`}
              >
                <span aria-hidden className="text-sm leading-none sm:text-base">
                  {getFlagForLocale(locale)}
                </span>
                <span className="uppercase">{localeMeta[locale].short}</span>
                <ChevronDown
                  aria-hidden
                  className={`h-3.5 w-3.5 shrink-0 opacity-80 transition-transform duration-200 ${langOpen ? "rotate-180" : ""}`}
                />
              </button>
              <ul
                id={langMenuId}
                hidden={!langOpen}
                className="absolute right-0 top-full mt-2 w-48 max-w-[calc(100vw-1.5rem)] rounded-2xl border border-black/10 bg-white p-1.5 text-[#111] shadow-lg dark:border-white/10 dark:bg-[#141416] dark:text-white dark:shadow-none"
              >
                {locales.map((l) => {
                  const active = l === locale;
                  return (
                    <li key={l}>
                      <Link
                        href={localizePath(l, basePath)}
                        hrefLang={l}
                        lang={l}
                        aria-current={active ? "true" : undefined}
                        className={`flex items-center justify-between gap-2 rounded-xl px-3 py-2.5 text-sm transition-colors hover:bg-[#98d8aa]/15 dark:hover:bg-[#7bc490]/15 ${
                          active
                            ? "bg-[#98d8aa]/25 font-semibold text-[#111] dark:bg-[#7bc490]/20 dark:text-white"
                            : "text-[#111]/80 dark:text-white/80"
                        }`}
                      >
                        <span className="inline-flex items-center gap-2.5">
                          <span aria-hidden className="text-base leading-none">
                            {getFlagForLocale(l)}
                          </span>
                          <span>{localeMeta[l].label}</span>
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-xs text-[#111]/65 dark:text-white/65">
                          <span>{localeMeta[l].short}</span>
                          {active && (
                            <span
                              aria-hidden
                              className="h-1.5 w-1.5 rounded-full bg-[#23533a] dark:bg-[#98d8aa]"
                            />
                          )}
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>

            <ThemeToggle
              labels={labels.theme}
              className="hidden shrink-0 lg:inline-flex"
            />
            <Link
              href={href("/contact")}
              className={`${buttonClasses(isDark ? "light" : "dark", "sm")} max-lg:hidden shrink-0 whitespace-nowrap lg:inline-flex`}
            >
              {labels.cta}
            </Link>

            {/* Mobile & tablet menu trigger */}
            <button
              ref={menuButtonRef}
              type="button"
              aria-expanded={mobileOpen}
              aria-controls={sheetId}
              aria-label={mobileOpen ? labels.closeMenu : labels.openMenu}
              onClick={() => setMobileOpen((v) => !v)}
              className={`${outlineCtl} grid h-10 w-10 shrink-0 place-items-center rounded-full lg:hidden`}
            >
              {mobileOpen ? (
                <X aria-hidden className="h-5 w-5" />
              ) : (
                <Menu aria-hidden className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile & tablet dropdown drawer */}
      <div
        id={sheetId}
        ref={sheetRef}
        role="dialog"
        aria-modal="true"
        aria-label={labels.primary}
        hidden={!mobileOpen}
        data-lenis-prevent
        className="fixed inset-x-0 bottom-0 top-[68px] z-40 overflow-y-auto overscroll-contain border-t border-black/10 bg-white text-[#111] transition-colors duration-300 dark:border-white/10 dark:bg-[#111] dark:text-white sm:top-[76px] lg:hidden"
      >
        <nav
          aria-label={labels.primary}
          className="mx-auto flex min-h-full max-w-xl flex-col px-4 pb-[max(2rem,env(safe-area-inset-bottom))] pt-3 sm:px-8 sm:pt-4"
        >
          <ul className="divide-y divide-black/10 border-b border-black/10 dark:divide-white/10 dark:border-white/10">
            <li>
              <Link
                href={href("/")}
                onClick={() => setMobileOpen(false)}
                aria-current={isActive("/") ? "page" : undefined}
                className="flex min-h-[52px] items-center justify-between py-3 text-lg font-medium tracking-[-0.02em] text-[#111] aria-[current=page]:font-semibold aria-[current=page]:text-[#1d4731] dark:text-white dark:aria-[current=page]:text-[#98d8aa] sm:py-4 sm:text-2xl"
              >
                <span>{labels.home}</span>
              </Link>
            </li>

            <li>
              <details className="group">
                <summary className="flex min-h-[52px] cursor-pointer list-none items-center justify-between py-3 text-lg font-medium tracking-[-0.02em] text-[#111] dark:text-white [&::-webkit-details-marker]:hidden sm:py-4 sm:text-2xl">
                  <span>{labels.services}</span>
                  <ChevronDown
                    aria-hidden
                    className="h-5 w-5 shrink-0 text-[#111]/75 transition-transform duration-200 group-open:rotate-180 dark:text-white/75"
                  />
                </summary>
                <ul className="grid grid-cols-1 gap-1.5 pb-4 pt-1 sm:grid-cols-2">
                  {services.map((s) => (
                    <li key={s.slug}>
                      <Link
                        href={href(`/services/${s.slug}`)}
                        onClick={() => setMobileOpen(false)}
                        aria-current={
                          isActive(`/services/${s.slug}`) ? "page" : undefined
                        }
                        className="block rounded-2xl border border-black/5 bg-[#f7f8f8] px-3.5 py-2.5 text-[#111] transition-colors hover:border-[#7bc490] hover:bg-[#98d8aa]/15 aria-[current=page]:border-[#7bc490] aria-[current=page]:bg-[#98d8aa]/25 dark:border-white/10 dark:bg-[#18181b] dark:text-white dark:hover:border-[#98d8aa] dark:hover:bg-[#7bc490]/15"
                      >
                        <span className="block text-sm font-semibold text-[#111] dark:text-white">
                          {s.name}
                        </span>
                        <span className="mt-0.5 line-clamp-1 block text-xs text-[#111]/70 dark:text-white/70">
                          {s.short}
                        </span>
                      </Link>
                    </li>
                  ))}
                  <li className="sm:col-span-2">
                    <Link
                      href={href("/services")}
                      onClick={() => setMobileOpen(false)}
                      className="flex min-h-[44px] items-center justify-between rounded-2xl bg-[#98d8aa]/20 px-4 py-2.5 text-sm font-semibold text-[#1d4731] transition-colors hover:bg-[#98d8aa]/30 dark:bg-[#7bc490]/15 dark:text-[#98d8aa] dark:hover:bg-[#7bc490]/25 sm:text-base"
                    >
                      <span>{labels.allServices}</span>
                      <ArrowUpRight aria-hidden className="h-4 w-4" />
                    </Link>
                  </li>
                </ul>
              </details>
            </li>

            {[...links, { path: "/contact", label: labels.contact }].map(
              (l) => (
                <li key={l.path}>
                  <Link
                    href={href(l.path)}
                    onClick={() => setMobileOpen(false)}
                    aria-current={isActive(l.path) ? "page" : undefined}
                    className="flex min-h-[52px] items-center justify-between py-3 text-lg font-medium tracking-[-0.02em] text-[#111] aria-[current=page]:font-semibold aria-[current=page]:text-[#1d4731] dark:text-white dark:aria-[current=page]:text-[#98d8aa] sm:py-4 sm:text-2xl"
                  >
                    <span>{l.label}</span>
                  </Link>
                </li>
              ),
            )}
          </ul>

          {/* Mobile language pills & theme switcher */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 sm:mt-8">
            <ul
              className="flex flex-wrap items-center gap-2"
              aria-label={labels.language}
            >
              {locales.map((l) => {
                const active = l === locale;
                return (
                  <li key={l}>
                    <Link
                      href={localizePath(l, basePath)}
                      hrefLang={l}
                      lang={l}
                      onClick={() => setMobileOpen(false)}
                      aria-current={active ? "true" : undefined}
                      className={`inline-flex h-10 items-center gap-1.5 rounded-full border px-3 text-sm font-medium transition-colors ${
                        active
                          ? "border-[#23533a] bg-[#98d8aa] font-semibold text-[#111] dark:border-[#98d8aa] dark:bg-[#7bc490] dark:text-[#111]"
                          : "border-[#111]/20 bg-[#f6f7f8] text-[#111] hover:border-[#7bc490] hover:bg-[#98d8aa]/20 dark:border-white/25 dark:bg-[#18181b] dark:text-white dark:hover:border-[#98d8aa] dark:hover:bg-[#7bc490]/20"
                      }`}
                    >
                      <span aria-hidden className="text-base leading-none">
                        {getFlagForLocale(l)}
                      </span>
                      <span className="uppercase">{localeMeta[l].short}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
            <ThemeToggle labels={labels.theme} />
          </div>

          {/* Mobile drawer CTA & phone actions */}
          <div className="mt-6 grid gap-3 pt-2 sm:mt-auto sm:pt-10">
            <Link
              href={href("/contact")}
              onClick={() => setMobileOpen(false)}
              className="inline-flex min-h-[48px] w-full items-center justify-center rounded-full bg-[#98d8aa] px-6 text-sm font-semibold text-[#111] transition-colors hover:bg-[#7bc490] dark:bg-[#7bc490] dark:text-[#111] dark:hover:bg-[#98d8aa]"
            >
              {labels.cta}
            </Link>
            <a
              href={`tel:${CONTACT.phone}`}
              onClick={() => setMobileOpen(false)}
              className={`${buttonClasses(isDark ? "outline-light" : "outline-dark", "lg")} min-h-[48px] w-full justify-center`}
            >
              <Phone aria-hidden className="h-4 w-4" />
              <span>{CONTACT.phoneDisplay}</span>
            </a>
          </div>
        </nav>
      </div>
    </>
  );
}
