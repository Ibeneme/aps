import type { Metadata } from "next";
import { flatFaq } from "@/content/faq";
import { serviceImages } from "@/content/media";
import { services } from "@/content/services";
import { FaqInsights } from "@/components/home/FaqInsights";
import { Hero } from "@/components/home/Hero";
import { Mission } from "@/components/home/Mission";
import { ProcessSteps } from "@/components/home/ProcessSteps";
import { ServicesShowcase } from "@/components/home/ServiceShowcase";
import { Thread } from "@/components/home/Thread";
import { WhyGrid } from "@/components/home/WhyGrid";
import { JsonLd } from "@/components/seo/JsonLd";
import { listPublishedArticles } from "@/lib/data/articles";
import { getDictionary } from "@/lib/i18n";
import { localizePath, type Locale } from "@/lib/i18n/config";
import { graph, itemListNode, webPageNode } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";

export const revalidate = 300;

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  const dict = getDictionary(lang);
  return buildMetadata({
    locale: lang as Locale,
    path: "/",
    title: dict.home.metaTitle,
    description: dict.home.metaDescription,
    imageAlt: dict.meta.ogAlt,
  });
}

export default async function HomePage({ params }: Props) {
  const { lang } = await params;
  const locale = lang as Locale;
  const dict = getDictionary(locale);
  const href = (p: string) => localizePath(locale, p);
  const posts = await listPublishedArticles(3);

  const rows = services.map((s) => ({
    href: href(`/services/${s.slug}`),
    name: s.copy[locale].name,
    short: s.copy[locale].short,
    image: serviceImages[s.slug],
  }));

  return (
    <>
      <Hero
        locale={locale}
        dict={dict}
        services={services.map((s) => ({
          slug: s.slug,
          name: s.copy[locale].name,
        }))}
      />
      <Mission dict={dict} />
      <Thread locale={locale} dict={dict} />

      <ServicesShowcase
        label={dict.home.services.label}
        title={dict.home.services.title}
        lead={dict.home.services.lead}
        rows={rows}
        allLabel={dict.home.services.cta}
        allHref={href("/services")}
      />

      <WhyGrid dict={dict} />

      <ProcessSteps
        label={dict.home.process.label}
        title={dict.home.process.title}
        steps={dict.home.process.steps}
        stepLabel={dict.service.stepLabel}
      />

      <FaqInsights
        locale={locale}
        dict={dict}
        faqItems={flatFaq(locale).slice(0, 5)}
        posts={posts}
      />

      <JsonLd
        data={graph(
          webPageNode({
            locale,
            path: "/",
            name: dict.home.metaTitle,
            description: dict.home.metaDescription,
            hasBreadcrumb: false,
            about: { "@id": absoluteUrl("/#organization") },
          }),
          itemListNode(
            absoluteUrl(`${href("/")}#services`),
            services.map((s) => ({
              name: s.copy[locale].name,
              url: absoluteUrl(href(`/services/${s.slug}`)),
            })),
          ),
        )}
      />
    </>
  );
}
