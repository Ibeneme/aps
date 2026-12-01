import type { Locale } from "@/lib/i18n/config";

export interface LocationCopy {
  name: string;
  city: string;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  title: string;
  lead: string;
  visitTitle: string;
  visitBody: string;
  serving: string;
  ctaTitle: string;
  ctaBody: string;
}

export interface LocationDefinition {
  slug: string;
  street: string;
  locality: string;
  region: string;
  postalCode: string;
  country: string;
  lat: number;
  lng: number;
  phone: string;
  phoneDisplay: string;
  /** Free, keyless Google Maps embed (query-based). */
  mapEmbed: string;
  directions: string;
  areaServed: string[];
  copy: Record<Locale, LocationCopy>;
}

const embed = (q: string) => `https://www.google.com/maps?q=${encodeURIComponent(q)}&output=embed`;
const dir = (q: string) => `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(q)}`;

const DALLAS = "4131 N Central Expy Suite 900, Dallas, TX 75204";
const HOUSTON = "5718 Westheimer Rd Suite 1000, Houston, TX 77057";

export const locationsData: LocationDefinition[] = [
  {
    slug: "dallas-hq",
    street: "4131 N Central Expy, Suite 900",
    locality: "Dallas",
    region: "TX",
    postalCode: "75204",
    country: "US",
    lat: 32.8105,
    lng: -96.7766,
    phone: "+14697339976",
    phoneDisplay: "(469) 733-9976",
    mapEmbed: embed(DALLAS),
    directions: dir(DALLAS),
    areaServed: ["Dallas", "Uptown", "Oak Lawn", "Highland Park", "University Park", "Lakewood", "Plano", "Richardson"],
    copy: {
      en: {
        name: "Dallas HQ",
        city: "Dallas",
        metaTitle: "Psychologist in Dallas, TX — Uptown / N Central Expy",
        metaDescription:
          "Visit ARIAD Psychological Services in Dallas at 4131 N Central Expy, Suite 900. ADHD, autism, psychoeducational and neuropsychological testing for all ages.",
        eyebrow: "Dallas clinic · Headquarters",
        title: "ARIAD Dallas",
        lead:
          "Holistic, neurodiversity-affirming psychological and neuropsychological evaluations in the heart of Dallas.",
        visitTitle: "Visit our clinic",
        visitBody: "Our main testing facility, minutes from Uptown, Oak Lawn and Highland Park, with easy access from US-75.",
        serving: "Serving Dallas, Uptown, Oak Lawn, Highland Park, Lakewood, Plano and Richardson.",
        ctaTitle: "Ready to prioritize your care?",
        ctaBody: "Schedule a confidential intake conversation to find the right evaluation for you or your child.",
      },
      fr: {
        name: "Dallas (siège)",
        city: "Dallas",
        metaTitle: "Psychologue à Dallas (Texas) — Uptown",
        metaDescription:
          "Le cabinet ARIAD de Dallas, 4131 N Central Expy, Suite 900 : évaluations du TDAH, de l'autisme, bilans psychopédagogiques et neuropsychologiques pour tous les âges.",
        eyebrow: "Cabinet de Dallas · Siège",
        title: "ARIAD Dallas",
        lead:
          "Des évaluations psychologiques et neuropsychologiques globales et respectueuses de la neurodiversité, au cœur de Dallas.",
        visitTitle: "Venir au cabinet",
        visitBody: "Notre principal centre d'évaluation, à quelques minutes d'Uptown, d'Oak Lawn et de Highland Park, facilement accessible depuis l'US-75.",
        serving: "Nous accueillons les familles de Dallas, Uptown, Oak Lawn, Highland Park, Lakewood, Plano et Richardson.",
        ctaTitle: "Prêt à prendre soin de vous ?",
        ctaBody: "Planifiez un premier échange confidentiel pour trouver l'évaluation adaptée à vous ou à votre enfant.",
      },
      es: {
        name: "Dallas (sede)",
        city: "Dallas",
        metaTitle: "Psicólogo en Dallas, TX — Uptown / N Central Expy",
        metaDescription:
          "Visite ARIAD en Dallas, 4131 N Central Expy, Suite 900: evaluaciones de TDAH, autismo, psicoeducativas y neuropsicológicas para todas las edades.",
        eyebrow: "Clínica de Dallas · Sede",
        title: "ARIAD Dallas",
        lead:
          "Evaluaciones psicológicas y neuropsicológicas integrales y neuroafirmativas en el corazón de Dallas.",
        visitTitle: "Visite nuestra clínica",
        visitBody: "Nuestro principal centro de evaluación, a minutos de Uptown, Oak Lawn y Highland Park, con fácil acceso desde la US-75.",
        serving: "Atendemos a Dallas, Uptown, Oak Lawn, Highland Park, Lakewood, Plano y Richardson.",
        ctaTitle: "¿Listo para priorizar su bienestar?",
        ctaBody: "Agende una conversación inicial confidencial para encontrar la evaluación adecuada para usted o su hijo.",
      },
    },
  },
  {
    slug: "houston",
    street: "5718 Westheimer Rd, Suite 1000",
    locality: "Houston",
    region: "TX",
    postalCode: "77057",
    country: "US",
    lat: 29.7375,
    lng: -95.48,
    phone: "+14697339976",
    phoneDisplay: "(469) 733-9976",
    mapEmbed: embed(HOUSTON),
    directions: dir(HOUSTON),
    areaServed: ["Houston", "Galleria", "Uptown Houston", "River Oaks", "Bellaire", "West University Place"],
    copy: {
      en: {
        name: "Houston",
        city: "Houston",
        metaTitle: "Psychologist in Houston, TX — Galleria / Westheimer",
        metaDescription:
          "ARIAD Psychological Services in Houston at 5718 Westheimer Rd, Suite 1000. Expert psychological, ADHD, autism and neuropsychological evaluations near the Galleria.",
        eyebrow: "Houston clinic",
        title: "ARIAD Houston",
        lead: "Expert psychological and neuropsychological evaluations for the Greater Houston area.",
        visitTitle: "Visit our Houston office",
        visitBody: "Conveniently located on Westheimer Road near the Galleria and Uptown Houston.",
        serving: "Serving Houston, the Galleria, River Oaks, Bellaire and West University Place.",
        ctaTitle: "Ready to prioritize your care in Houston?",
        ctaBody: "Schedule a confidential intake conversation to begin your evaluation in the Houston area.",
      },
      fr: {
        name: "Houston",
        city: "Houston",
        metaTitle: "Psychologue à Houston (Texas) — Galleria",
        metaDescription:
          "ARIAD à Houston, 5718 Westheimer Rd, Suite 1000 : évaluations psychologiques, du TDAH, de l'autisme et neuropsychologiques près de la Galleria.",
        eyebrow: "Cabinet de Houston",
        title: "ARIAD Houston",
        lead: "Des évaluations psychologiques et neuropsychologiques expertes pour le Grand Houston.",
        visitTitle: "Venir au cabinet de Houston",
        visitBody: "Idéalement situé sur Westheimer Road, près de la Galleria et d'Uptown Houston.",
        serving: "Nous accueillons les familles de Houston, Galleria, River Oaks, Bellaire et West University Place.",
        ctaTitle: "Prêt à prendre soin de vous à Houston ?",
        ctaBody: "Planifiez un premier échange confidentiel pour démarrer votre évaluation à Houston.",
      },
      es: {
        name: "Houston",
        city: "Houston",
        metaTitle: "Psicólogo en Houston, TX — Galleria / Westheimer",
        metaDescription:
          "ARIAD en Houston, 5718 Westheimer Rd, Suite 1000: evaluaciones psicológicas, de TDAH, autismo y neuropsicológicas cerca de la Galleria.",
        eyebrow: "Clínica de Houston",
        title: "ARIAD Houston",
        lead: "Evaluaciones psicológicas y neuropsicológicas expertas para el área metropolitana de Houston.",
        visitTitle: "Visite nuestra oficina en Houston",
        visitBody: "Ubicada en Westheimer Road, cerca de la Galleria y Uptown Houston.",
        serving: "Atendemos a Houston, Galleria, River Oaks, Bellaire y West University Place.",
        ctaTitle: "¿Listo para priorizar su bienestar en Houston?",
        ctaBody: "Agende una conversación inicial confidencial para comenzar su evaluación en Houston.",
      },
    },
  },
];

export const locationSlugs = locationsData.map((l) => l.slug);
export const getLocation = (slug: string) => locationsData.find((l) => l.slug === slug);
