import type { Locale } from "@/lib/i18n/config";

export interface TextItem {
  title: string;
  body: string;
}

export interface ServiceCopy {
  /** Short name used in nav, cards and breadcrumbs. */
  name: string;
  /** One-line description for menus and cards. */
  short: string;
  metaTitle: string;
  metaDescription: string;
  /** Concise, factual summary — surfaced to answer engines (GEO) and in llms.txt. */
  summary: string;
  hero: { eyebrow: string; title: string; accent: string; lead: string };
  intro: { label: string; title: string; paragraphs: string[] };
  pillars: { label: string; title: string; items: TextItem[] };
  process?: { label: string; title: string; steps: TextItem[]; note: string };
  highlights?: { label: string; title: string; items: TextItem[] };
  callout?: { label: string; title: string; body: string };
  pricing?: {
    label: string;
    title: string;
    body: string;
    note: string;
    packageName: string;
    prefix?: string;
    amount: string;
    unit: string;
    includesLabel: string;
    includes: string[];
  };
  packages?: {
    label: string;
    title: string;
    lead: string;
    items: { tag: string; title: string; body: string; rate: string; unit: string; features: string[] }[];
    intake: { title: string; body: string };
  };
  faq?: { q: string; a: string }[];
  cta: { title: string; body: string; button: string };
  /** Used to build the Schema.org OfferCatalog. */
  offers: string[];
  audience: string;
}

export interface ServiceDefinition {
  slug: string;
  serviceType: string;
  copy: Record<Locale, ServiceCopy>;
}
