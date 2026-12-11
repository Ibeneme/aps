import type { Metadata } from "next";
import { localeMeta, locales, localizePath, type Locale } from "@/lib/i18n/config";
import { OG_IMAGE, SITE_NAME, SITE_URL, absoluteUrl } from "@/lib/site";

export const INDEX_ROBOTS: Metadata["robots"] = {
  index: true,
  follow: true,
  googleBot: {
    index: true,
    follow: true,
    "max-snippet": -1,
    "max-image-preview": "large",
    "max-video-preview": -1,
  },
};

export const NOINDEX_ROBOTS: Metadata["robots"] = {
  index: false,
  follow: false,
  nocache: true,
  googleBot: { index: false, follow: false, noimageindex: true },
};

/** hreflang map for a locale-less path (e.g. "/services/adhd"). */
export function languageAlternates(path: string, available: readonly Locale[] = locales) {
  const languages: Record<string, string> = {};
  for (const l of available) languages[l] = absoluteUrl(localizePath(l, path));
  const xDefault = available.includes("en") ? "en" : available[0];
  languages["x-default"] = absoluteUrl(localizePath(xDefault, path));
  return languages;
}

interface BuildMetadataInput {
  locale: Locale;
  /** Locale-less path, e.g. "/", "/services/adhd". */
  path: string;
  title: string;
  description: string;
  /** Use the title as-is (no " | ARIAD" template). */
  absoluteTitle?: boolean;
  image?: { url: string; width?: number; height?: number; alt?: string };
  imageAlt?: string;
  type?: "website" | "article";
  noindex?: boolean;
  /** Locales this page actually exists in (defaults to all). */
  availableLocales?: readonly Locale[];
  /** Override the self-referencing canonical (e.g. an article's canonical_url). */
  canonical?: string;
  article?: { publishedTime: string; modifiedTime?: string; authors?: string[]; section?: string };
  keywords?: string[];
}

/** Trim a meta description to ~160 chars on a word boundary (what Google shows). */
export function clampDescription(text: string, max = 160): string {
  const clean = (text || "").replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max - 1);
  const lastSpace = cut.lastIndexOf(" ");
  return `${(lastSpace > max * 0.6 ? cut.slice(0, lastSpace) : cut).replace(/[\s,;:.\-–—]+$/, "")}…`;
}

/** Central metadata factory: canonical, hreflang, Open Graph, Twitter and robots. */
export function buildMetadata(input: BuildMetadataInput): Metadata {
  const {
    locale,
    path,
    title,
    absoluteTitle,
    type = "website",
    noindex,
    availableLocales = locales,
    article,
  } = input;

  const description = clampDescription(input.description);
  const url = absoluteUrl(localizePath(locale, path));
  const canonical = input.canonical || url;
  const image = input.image
    ? { width: 1200, height: 630, ...input.image, url: absoluteUrl(input.image.url) }
    : { url: absoluteUrl(OG_IMAGE.path), width: OG_IMAGE.width, height: OG_IMAGE.height };
  const imageAlt = input.image?.alt || input.imageAlt || title;
  const ogLocale = localeMeta[locale].ogLocale;
  const alternateLocale = availableLocales.filter((l) => l !== locale).map((l) => localeMeta[l].ogLocale);

  const openGraphBase = {
    title,
    description,
    url,
    siteName: SITE_NAME,
    locale: ogLocale,
    alternateLocale,
    images: [{ url: image.url, width: image.width, height: image.height, alt: imageAlt }],
  };

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    keywords: input.keywords,
    alternates: {
      canonical,
      languages: languageAlternates(path, availableLocales),
    },
    openGraph:
      type === "article" && article
        ? {
            ...openGraphBase,
            type: "article",
            publishedTime: article.publishedTime,
            modifiedTime: article.modifiedTime,
            authors: article.authors,
            section: article.section,
          }
        : { ...openGraphBase, type: "website" },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [{ url: image.url, alt: imageAlt }],
    },
    robots: noindex ? NOINDEX_ROBOTS : INDEX_ROBOTS,
  };
}

export const siteOrigin = new URL(SITE_URL);
