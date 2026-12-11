import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { PostCard } from "@/components/blog/PostCard";
import { PostImage } from "@/components/blog/PostImage";
import { ShareButton } from "@/components/blog/ShareButton";
import { CtaBand } from "@/components/home/CtaBand";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Container } from "@/components/ui/Container";
import {
  getPublishedArticleBySlug,
  listPublishedArticles,
  listRelatedArticles,
} from "@/lib/data/articles";
import { getDictionary } from "@/lib/i18n";
import { fmt, formatDate } from "@/lib/i18n/format";
import { localizePath, type Locale } from "@/lib/i18n/config";
import { sanitizeRichText, wrapTables } from "@/lib/sanitize";
import { breadcrumbNode, graph, ids, webPageNode } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";
import { OG_IMAGE, absoluteUrl } from "@/lib/site";

export const revalidate = 300;
export const dynamicParams = true;

type Props = { params: Promise<{ lang: string; slug: string }> };

/** Pre-render published posts at build time; newer posts render on first request (ISR). */
export async function generateStaticParams({
  params,
}: {
  params: { lang: string };
}) {
  const posts = await listPublishedArticles();
  return posts
    .filter((p) => p.slug)
    .map((p) => ({ lang: params.lang, slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, slug } = await params;
  const locale = lang as Locale;
  const post = await getPublishedArticleBySlug(slug);
  if (!post) {
    return {
      title: getDictionary(locale).notFound.title,
      robots: { index: false, follow: false },
    };
  }

  const image = post.og_image_url || post.image_url;
  return buildMetadata({
    locale,
    path: `/blog/${post.slug}`,
    title: post.meta_title || post.title,
    description: post.meta_description || post.excerpt,
    type: "article",
    availableLocales: [post.language],
    // Articles live in one language: other locale URLs point their canonical at the original.
    canonical:
      post.canonical_url ||
      absoluteUrl(localizePath(post.language, `/blog/${post.slug}`)),
    noindex: locale !== post.language,
    image: image
      ? { url: image, alt: post.image_alt || post.title }
      : undefined,
    article: {
      publishedTime: post.created_at,
      modifiedTime: post.updated_at,
      authors: [post.author],
      section: post.category,
    },
  });
}

export default async function ArticlePage({ params }: Props) {
  const { lang, slug } = await params;
  const locale = lang as Locale;
  const post = await getPublishedArticleBySlug(slug);
  if (!post) notFound();

  const dict = getDictionary(locale);
  const t = dict.blog;
  const related = await listRelatedArticles(post, 3);
  const html = wrapTables(sanitizeRichText(post.content));
  const path = `/blog/${post.slug}`;
  const url = absoluteUrl(localizePath(locale, path));
  const crumbs = [
    { name: dict.common.breadcrumbHome, path: "/" },
    { name: dict.nav.blog, path: "/blog" },
    { name: post.title, path },
  ];

  return (
    <>
      <article
        lang={post.language}
        className="overflow-x-clip bg-white pb-16 pt-28 text-[#111] transition-colors duration-300 dark:bg-[#111] dark:text-white sm:pb-24 sm:pt-36"
      >
        <Container>
          <div className="mx-auto max-w-4xl">
            <div
              lang={locale}
              className="[&_a]:!text-[#111]/65 [&_a:hover]:!text-[#111] [&_li]:!text-[#111]/50 [&_span[aria-current]]:!text-[#111] dark:[&_a]:!text-white/65 dark:[&_a:hover]:!text-white dark:[&_li]:!text-white/50 dark:[&_span[aria-current]]:!text-white"
            >
              <Breadcrumbs
                locale={locale}
                items={crumbs}
                label={dict.nav.primary}
              />
            </div>

            <header className="mt-8">
              <p className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-[#f6f7f8] px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#23533a] dark:border-white/10 dark:bg-[#18181b] dark:text-[#98d8aa]">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-[#7bc490]"
                />
                {post.category}
              </p>

              <h1 className="hero-rise mt-5 text-[clamp(2.25rem,5vw,4.25rem)] font-medium leading-[1.04] tracking-[-0.035em] text-[#111] dark:text-white">
                {post.title}
              </h1>

              {post.excerpt && (
                <p className="mt-5 max-w-3xl text-base leading-relaxed text-[#111]/75 dark:text-white/75 sm:text-lg">
                  {post.excerpt}
                </p>
              )}

              <div
                lang={locale}
                className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-black/10 bg-[#f6f7f8] px-5 py-4 dark:border-white/10 dark:bg-[#18181b]"
              >
                <dl className="flex flex-wrap gap-x-8 gap-y-2 text-sm">
                  <div className="flex gap-2">
                    <dt className="font-mono text-xs uppercase tracking-[0.08em] text-[#23533a] dark:text-[#98d8aa]">
                      {dict.common.by}
                    </dt>
                    <dd className="font-medium text-[#111] dark:text-white">
                      {post.author}
                    </dd>
                  </div>
                  <div className="flex gap-2">
                    <dt className="font-mono text-xs uppercase tracking-[0.08em] text-[#23533a] dark:text-[#98d8aa]">
                      {dict.common.published}
                    </dt>
                    <dd className="tabular text-[#111]/85 dark:text-white/85">
                      <time dateTime={post.created_at}>
                        {formatDate(post.created_at, locale)}
                      </time>
                    </dd>
                  </div>
                  <div className="flex gap-2">
                    <dt className="sr-only">{dict.common.minRead}</dt>
                    <dd className="tabular font-mono text-xs font-semibold text-[#23533a] dark:text-[#98d8aa]">
                      {fmt(dict.common.minRead, { n: post.reading_minutes })}
                    </dd>
                  </div>
                </dl>

                <ShareButton
                  title={post.title}
                  text={post.excerpt}
                  labels={{ share: t.share, copied: t.copied }}
                />
              </div>

              {locale !== post.language && (
                <p
                  lang={locale}
                  className="mt-4 rounded-xl border border-[#7bc490]/40 bg-[#98d8aa]/20 px-4 py-2.5 text-sm text-[#111] dark:bg-[#7bc490]/15 dark:text-white"
                >
                  {t.languageNote}
                </p>
              )}
            </header>
          </div>

          {post.image_url && (
            <div className="relative mx-auto mt-10 aspect-[16/9] max-w-5xl overflow-hidden rounded-3xl border border-black/10 bg-[#f6f7f8] dark:border-white/10 dark:bg-[#18181b]">
              <PostImage
                src={post.image_url}
                alt={post.image_alt || post.title}
                sizes="(min-width: 1280px) 1024px, 100vw"
                priority
              />
            </div>
          )}

          <div
            className="article-body mx-auto mt-12 max-w-[68ch] text-[#111]/90 dark:text-white/90 [&_a]:text-[#23533a] [&_a]:underline [&_a]:decoration-[#7bc490] [&_a]:underline-offset-4 dark:[&_a]:text-[#98d8aa] [&_blockquote]:border-l-2 [&_blockquote]:border-[#7bc490] [&_blockquote]:bg-[#f6f7f8] [&_blockquote]:px-5 [&_blockquote]:py-3 [&_blockquote]:text-[#111]/80 dark:[&_blockquote]:bg-[#18181b] dark:[&_blockquote]:text-white/80 [&_h2]:text-[#111] dark:[&_h2]:text-white [&_h3]:text-[#111] dark:[&_h3]:text-white"
            dangerouslySetInnerHTML={{ __html: html }}
          />

          <div
            lang={locale}
            className="mx-auto mt-14 max-w-[68ch] border-t border-black/10 pt-8 dark:border-white/10"
          >
            <Link
              href={localizePath(locale, "/blog")}
              className="group inline-flex items-center gap-2.5 rounded-full border border-black/15 bg-[#f6f7f8] px-4 py-2.5 text-sm font-semibold text-[#111] transition-colors hover:border-[#7bc490] hover:bg-[#98d8aa]/20 dark:border-white/15 dark:bg-[#18181b] dark:text-white dark:hover:border-[#7bc490] dark:hover:bg-[#7bc490]/15"
            >
              <ArrowLeft
                aria-hidden="true"
                className="h-4 w-4 text-[#23533a] transition-transform group-hover:-translate-x-0.5 dark:text-[#98d8aa]"
              />
              <span>{t.back}</span>
            </Link>
          </div>
        </Container>
      </article>

      {related.length > 0 && (
        <section
          lang={locale}
          aria-labelledby="related-heading"
          className="border-t border-black/10 bg-[#f6f7f8] py-16 text-[#111] dark:border-white/10 dark:bg-[#141416] dark:text-white sm:py-20"
        >
          <Container>
            <h2
              id="related-heading"
              className="text-2xl font-medium tracking-[-0.025em] sm:text-3xl"
            >
              {t.related}
            </h2>
            <div className="mt-8 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => (
                <PostCard
                  key={p.id}
                  post={p}
                  locale={locale}
                  labels={{
                    readMore: dict.common.readMore,
                    minRead: dict.common.minRead,
                  }}
                />
              ))}
            </div>
          </Container>
        </section>
      )}

      <CtaBand {...dict.home.cta} href={localizePath(locale, "/contact")} />

      <JsonLd
        data={graph(
          webPageNode({
            locale,
            path,
            name: post.title,
            description: post.excerpt,
            image: post.image_url || undefined,
          }),
          breadcrumbNode(locale, path, crumbs),
          {
            "@type": "BlogPosting",
            "@id": `${url}#article`,
            url,
            headline: post.title,
            description: post.meta_description || post.excerpt,
            inLanguage: post.language,
            mainEntityOfPage: { "@id": `${url}#webpage` },
            datePublished: post.created_at,
            dateModified: post.updated_at,
            articleSection: post.category,
            keywords: post.category,
            wordCount: post.word_count,
            timeRequired: `PT${post.reading_minutes}M`,
            image: [absoluteUrl(post.og_image_url || post.image_url || OG_IMAGE.path)],
            author:
              post.author === "ARIAD Team"
                ? { "@id": ids.organization }
                : {
                    "@type": "Person",
                    name: post.author,
                    worksFor: { "@id": ids.organization },
                  },
            publisher: { "@id": ids.organization },
            isPartOf: { "@id": ids.website(locale) },
          },
        )}
      />
      {post.structured_data && Object.keys(post.structured_data).length > 0 && (
        <JsonLd data={post.structured_data} />
      )}
    </>
  );
}
