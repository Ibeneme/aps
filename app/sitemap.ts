import type { MetadataRoute } from "next";
import { locationSlugs } from "@/content/locations";
import { serviceSlugs } from "@/content/services";
import { listPublishedArticles } from "@/lib/data/articles";
import { locales, localizePath } from "@/lib/i18n/config";
import { languageAlternates } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";

export const revalidate = 3600;

type Freq = NonNullable<MetadataRoute.Sitemap[number]["changeFrequency"]>;

const STATIC_ROUTES: { path: string; changeFrequency: Freq; priority: number }[] = [
  { path: "/", changeFrequency: "weekly", priority: 1 },
  { path: "/services", changeFrequency: "monthly", priority: 0.9 },
  ...serviceSlugs.map((slug) => ({ path: `/services/${slug}`, changeFrequency: "monthly" as Freq, priority: 0.85 })),
  { path: "/locations", changeFrequency: "monthly", priority: 0.7 },
  ...locationSlugs.map((slug) => ({ path: `/locations/${slug}`, changeFrequency: "monthly" as Freq, priority: 0.8 })),
  { path: "/about", changeFrequency: "monthly", priority: 0.7 },
  { path: "/faq", changeFrequency: "monthly", priority: 0.7 },
  { path: "/contact", changeFrequency: "yearly", priority: 0.8 },
  { path: "/blog", changeFrequency: "weekly", priority: 0.7 },
];

// Content edits are deployed with the code; use the build time as a stable lastModified.
const BUILD_TIME = new Date();

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages: MetadataRoute.Sitemap = STATIC_ROUTES.flatMap((route) =>
    locales.map((locale) => ({
      url: absoluteUrl(localizePath(locale, route.path)),
      lastModified: BUILD_TIME,
      changeFrequency: route.changeFrequency,
      priority: route.priority,
      alternates: { languages: languageAlternates(route.path) },
    })),
  );

  // Articles are written in one language; list only that URL (no duplicate-content traps).
  const articles = await listPublishedArticles();
  const posts: MetadataRoute.Sitemap = articles
    .filter((a) => !a.canonical_url || a.canonical_url.startsWith(absoluteUrl("/")))
    .map((a) => ({
      url: absoluteUrl(localizePath(a.language, `/blog/${a.slug}`)),
      lastModified: new Date(a.updated_at),
      changeFrequency: "monthly" as Freq,
      priority: 0.6,
      alternates: { languages: languageAlternates(`/blog/${a.slug}`, [a.language]) },
    }));

  return [...pages, ...posts];
}
