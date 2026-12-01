import type { ServiceCopy, ServiceDefinition } from "@/content/types";
import type { LocationDefinition } from "@/content/locations";
import { localizePath, type Locale } from "@/lib/i18n/config";
import { CONTACT, LOGO_PATH, OG_IMAGE, SITE_NAME, SITE_URL, SOCIAL, absoluteUrl } from "@/lib/site";

type Json = Record<string, unknown>;

export const ids = {
  organization: `${SITE_URL}/#organization`,
  website: (locale: Locale) => `${SITE_URL}/${locale}#website`,
  location: (slug: string) => `${SITE_URL}/#clinic-${slug}`,
  logo: `${SITE_URL}/#logo`,
};

export function graph(...nodes: (Json | null | undefined | false)[]): Json {
  return { "@context": "https://schema.org", "@graph": nodes.filter(Boolean) };
}

const hours = {
  "@type": "OpeningHoursSpecification",
  dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
  opens: CONTACT.hours.opens,
  closes: CONTACT.hours.closes,
};

export function organizationNode(locations: LocationDefinition[], description: string): Json {
  return {
    "@type": ["MedicalOrganization", "Organization"],
    "@id": ids.organization,
    name: SITE_NAME,
    alternateName: "ARIAD",
    url: SITE_URL,
    description,
    logo: {
      "@type": "ImageObject",
      "@id": ids.logo,
      url: absoluteUrl(LOGO_PATH),
      width: 512,
      height: 512,
      caption: SITE_NAME,
    },
    image: absoluteUrl(OG_IMAGE.path),
    email: CONTACT.email,
    telephone: CONTACT.phone,
    founder: { "@type": "Person", name: "Isoken Adodo", jobTitle: "Licensed Psychologist" },
    knowsAbout: [
      "ADHD evaluation",
      "Autism spectrum disorder assessment",
      "Psychoeducational testing",
      "Neuropsychological evaluation",
      "MMPI-3",
      "Pre-surgical psychological evaluation",
    ],
    areaServed: { "@type": "State", name: "Texas" },
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: CONTACT.phone,
        email: CONTACT.email,
        contactType: "customer service",
        areaServed: "US",
        availableLanguage: ["English"],
      },
    ],
    sameAs: Object.values(SOCIAL),
    department: locations.map((l) => ({ "@id": ids.location(l.slug) })),
  };
}

export function clinicNode(location: LocationDefinition, locale: Locale): Json {
  return {
    "@type": "MedicalClinic",
    "@id": ids.location(location.slug),
    name: `${SITE_NAME} — ${location.copy[locale].city}`,
    url: absoluteUrl(localizePath(locale, `/locations/${location.slug}`)),
    image: absoluteUrl(OG_IMAGE.path),
    telephone: location.phone,
    email: CONTACT.email,
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: location.street,
      addressLocality: location.locality,
      addressRegion: location.region,
      postalCode: location.postalCode,
      addressCountry: location.country,
    },
    geo: { "@type": "GeoCoordinates", latitude: location.lat, longitude: location.lng },
    hasMap: location.directions,
    openingHoursSpecification: [hours],
    areaServed: location.areaServed.map((name) => ({ "@type": "Place", name })),
    parentOrganization: { "@id": ids.organization },
  };
}

export function websiteNode(locale: Locale): Json {
  return {
    "@type": "WebSite",
    "@id": ids.website(locale),
    url: absoluteUrl(localizePath(locale, "/")),
    name: SITE_NAME,
    inLanguage: locale,
    publisher: { "@id": ids.organization },
  };
}

export function webPageNode(opts: {
  locale: Locale;
  path: string;
  name: string;
  description: string;
  type?: "WebPage" | "CollectionPage" | "ItemPage" | "AboutPage" | "ContactPage" | "FAQPage";
  image?: string;
  hasBreadcrumb?: boolean;
  about?: Json;
  extra?: Json;
}): Json {
  const url = absoluteUrl(localizePath(opts.locale, opts.path));
  return {
    "@type": opts.type ?? "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: opts.name,
    description: opts.description,
    inLanguage: opts.locale,
    isPartOf: { "@id": ids.website(opts.locale) },
    publisher: { "@id": ids.organization },
    ...(opts.image ? { primaryImageOfPage: { "@type": "ImageObject", url: absoluteUrl(opts.image) } } : {}),
    ...(opts.hasBreadcrumb !== false ? { breadcrumb: { "@id": `${url}#breadcrumb` } } : {}),
    ...(opts.about ? { about: opts.about } : {}),
    ...opts.extra,
  };
}

export interface Crumb {
  name: string;
  /** Locale-less path */
  path: string;
}

export function breadcrumbNode(locale: Locale, path: string, crumbs: Crumb[]): Json {
  const url = absoluteUrl(localizePath(locale, path));
  return {
    "@type": "BreadcrumbList",
    "@id": `${url}#breadcrumb`,
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: absoluteUrl(localizePath(locale, c.path)),
    })),
  };
}

function parsePrice(amount: string): { min?: number; max?: number } {
  const nums = amount.replace(/,/g, "").match(/\d+(\.\d+)?/g)?.map(Number) ?? [];
  if (!nums.length) return {};
  return { min: Math.min(...nums), max: Math.max(...nums) };
}

export function serviceNode(service: ServiceDefinition, locale: Locale): Json {
  const copy: ServiceCopy = service.copy[locale];
  const url = absoluteUrl(localizePath(locale, `/services/${service.slug}`));
  const price = copy.pricing ? parsePrice(copy.pricing.amount) : {};

  return {
    "@type": "Service",
    "@id": `${url}#service`,
    name: copy.name,
    serviceType: service.serviceType,
    description: copy.summary,
    url,
    inLanguage: locale,
    provider: { "@id": ids.organization },
    areaServed: [
      { "@type": "City", name: "Dallas" },
      { "@type": "City", name: "Houston" },
    ],
    audience: { "@type": "Audience", audienceType: copy.audience },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: copy.name,
      itemListElement: (copy.packages
        ? copy.packages.items.map((p) => ({ name: p.title, description: p.body, amount: p.rate, unit: p.unit }))
        : copy.offers.map((name) => ({ name, description: undefined, amount: copy.pricing?.amount, unit: copy.pricing?.unit }))
      ).map((offer) => {
        const p = offer.amount ? parsePrice(offer.amount) : price;
        return {
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: offer.name, ...(offer.description ? { description: offer.description } : {}) },
          ...(p.min
            ? {
                priceSpecification: {
                  "@type": "UnitPriceSpecification",
                  priceCurrency: "USD",
                  ...(p.min === p.max ? { price: p.min } : { minPrice: p.min, maxPrice: p.max }),
                  ...(offer.unit ? { unitText: offer.unit } : {}),
                },
              }
            : {}),
        };
      }),
    },
  };
}

export function faqNode(items: { q: string; a: string }[], idBase: string): Json {
  return {
    "@type": "FAQPage",
    "@id": `${idBase}#faq`,
    mainEntity: items.map((i) => ({
      "@type": "Question",
      name: i.q,
      acceptedAnswer: { "@type": "Answer", text: i.a },
    })),
  };
}

export function itemListNode(id: string, items: { name: string; url: string }[]): Json {
  return {
    "@type": "ItemList",
    "@id": id,
    numberOfItems: items.length,
    itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, url: it.url })),
  };
}
