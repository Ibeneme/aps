import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BlogGrid } from "@/components/blog/BlogGrid";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageHero } from "@/components/site/PageHero";
import { Container } from "@/components/ui/Container";
import { listPublishedArticles } from "@/lib/data/articles";
import { getDictionary } from "@/lib/i18n";
import { localizePath, type Locale } from "@/lib/i18n/config";
import { breadcrumbNode, graph, itemListNode, webPageNode } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";

export const revalidate = 300;

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  const t = getDictionary(lang).blog;
  return buildMetadata({
    locale: lang as Locale,
    path: "/blog",
    title: t.metaTitle,
    description: t.metaDescription,
  });
}

export default async function BlogPage({ params }: Props) {
  const { lang } = await params;
  const locale = lang as Locale;
  const dict = getDictionary(locale);
  const t = dict.blog;
  const posts = await listPublishedArticles();
  const crumbs = [
    { name: dict.common.breadcrumbHome, path: "/" },
    { name: dict.nav.blog, path: "/blog" },
  ];

  return (
    <>
      <PageHero
        locale={locale}
        crumbs={crumbs}
        breadcrumbLabel={dict.nav.primary}
        eyebrow={t.eyebrow}
        title={t.title}
        lead={t.lead}
      />

      <section
        aria-label={t.eyebrow}
        className="overflow-x-clip  bg-white py-16 text-[#111] transition-colors duration-300  dark:bg-[#111] dark:text-white sm:py-24"
      >
        <Container className="space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl  bg-[#f6f7f8] px-5 py-4  dark:bg-[#18181b]">
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="h-2.5 w-2.5 rounded-full bg-[#7bc490]"
              />
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#23533a] dark:text-[#98d8aa]">
                {t.eyebrow} · {posts.length}{" "}
                {posts.length === 1 ? "Entry" : "Entries"}
              </span>
            </div>

            <Link
              href={localizePath(locale, "/services")}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#111] transition-colors hover:text-[#2e6f40] dark:text-white dark:hover:text-[#98d8aa] sm:text-sm"
            >
              <span>{dict.nav.services}</span>
              <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>

          <BlogGrid
            posts={posts}
            locale={locale}
            labels={{
              all: t.all,
              filterLabel: t.filterLabel,
              readMore: dict.common.readMore,
              minRead: dict.common.minRead,
              empty: t.empty,
            }}
          />
        </Container>
      </section>

      <JsonLd
        data={graph(
          webPageNode({
            locale,
            path: "/blog",
            name: t.metaTitle,
            description: t.metaDescription,
            type: "CollectionPage",
            extra: {
              mainEntity: {
                "@id": `${absoluteUrl(localizePath(locale, "/blog"))}#posts`,
              },
            },
          }),
          breadcrumbNode(locale, "/blog", crumbs),
          itemListNode(
            `${absoluteUrl(localizePath(locale, "/blog"))}#posts`,
            posts.map((p) => ({
              name: p.title,
              url: absoluteUrl(localizePath(p.language, `/blog/${p.slug}`)),
            })),
          ),
        )}
      />
    </>
  );
}
