import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import "../globals.css";
import { locationsData } from "@/content/locations";
import { services } from "@/content/services";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { JsonLd } from "@/components/seo/JsonLd";
import { ThemeProvider } from "@/components/theme/ThemeProvider";
import { themeInitScript } from "@/components/theme/theme-script";
import { bricolage } from "@/lib/fonts";
import { getDictionary } from "@/lib/i18n";
import { isLocale, localeMeta, locales, type Locale } from "@/lib/i18n/config";
import { clinicNode, graph, organizationNode, websiteNode } from "@/lib/schema";
import { INDEX_ROBOTS, clampDescription } from "@/lib/seo";
import { SITE_NAME, SITE_URL } from "@/lib/site";

// No `dynamicParams = false` here: it is inherited by every child route and
// would 404 on-demand pages such as /blog/[slug]. Invalid locales hit notFound() below.

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f6f6f3" },
    { media: "(prefers-color-scheme: dark)", color: "#0a1112" },
  ],
};

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  const dict = getDictionary(lang);
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: dict.meta.siteTitle, template: `%s | ARIAD` },
    description: clampDescription(dict.meta.siteDescription),
    applicationName: SITE_NAME,
    authors: [{ name: SITE_NAME, url: SITE_URL }],
    creator: SITE_NAME,
    publisher: SITE_NAME,
    category: "health",
    formatDetection: { telephone: true, email: true, address: true },
    robots: INDEX_ROBOTS,
    other: { "geo.region": "US-TX", "geo.placename": "Dallas; Houston" },
    // Set these in Vercel to verify the site in Google Search Console / Bing Webmaster Tools.
    verification: {
      ...(process.env.GOOGLE_SITE_VERIFICATION ? { google: process.env.GOOGLE_SITE_VERIFICATION } : {}),
      ...(process.env.BING_SITE_VERIFICATION
        ? { other: { "msvalidate.01": process.env.BING_SITE_VERIFICATION } }
        : {}),
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const locale: Locale = lang;
  const dict = getDictionary(locale);

  const headerServices = services.map((s) => ({
    slug: s.slug,
    name: s.copy[locale].name,
    short: s.copy[locale].short,
  }));

  return (
    <html lang={localeMeta[locale].htmlLang} className={bricolage.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-dvh bg-bg font-sans text-fg antialiased">
        <ThemeProvider>
          <MotionProvider>
            <Header
              locale={locale}
              services={headerServices}
              labels={{
                skip: dict.nav.skip,
                primary: dict.nav.primary,
                home: dict.nav.home,
                about: dict.nav.about,
                services: dict.nav.services,
                allServices: dict.nav.allServices,
                blog: dict.nav.blog,
                faq: dict.nav.faq,
                locations: dict.nav.locations,
                contact: dict.nav.contact,
                cta: dict.nav.cta,
                openMenu: dict.nav.openMenu,
                closeMenu: dict.nav.closeMenu,
                language: dict.nav.language,
                servicesBlurb: dict.nav.servicesBlurb,
                theme: dict.nav.theme,
              }}
            />
            <main id="main" tabIndex={-1} className="outline-none">
              {children}
            </main>
            <Footer locale={locale} dict={dict} />
          </MotionProvider>
        </ThemeProvider>
        <JsonLd
          data={graph(
            organizationNode(locationsData, dict.meta.siteDescription),
            websiteNode(locale),
            ...locationsData.map((l) => clinicNode(l, locale)),
          )}
        />
      </body>
    </html>
  );
}
