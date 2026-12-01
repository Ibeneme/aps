import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ArticleSummary } from "@/lib/data/articles";
import { fmt, formatDate } from "@/lib/i18n/format";
import { localizePath, type Locale } from "@/lib/i18n/config";
import { PostImage } from "./PostImage";

export function PostCard({
  post,
  locale,
  labels,
  priority,
  size = "default",
}: {
  post: ArticleSummary;
  locale: Locale;
  labels: { readMore: string; minRead: string };
  priority?: boolean;
  size?: "default" | "large";
}) {
  const href = localizePath(locale, `/blog/${post.slug}`);
  const isLarge = size === "large";

  return (
    <article
      className={`group flex h-full text-[#111] transition-colors duration-300 dark:text-white ${
        isLarge
          ? "grid gap-6 lg:grid-cols-12 lg:items-center lg:gap-10"
          : "flex-col"
      }`}
    >
      <Link
        href={href}
        className={`block ${isLarge ? "lg:col-span-6" : ""}`}
        tabIndex={-1}
        aria-hidden
      >
        <div
          className={`relative overflow-hidden rounded-2xl bg-[#111]/5 dark:bg-white/5 ${
            isLarge ? "aspect-[16/10]" : "aspect-[4/3]"
          }`}
        >
          {post.image_url ? (
            <PostImage
              src={post.image_url}
              alt={post.image_alt || post.title}
              sizes={
                isLarge
                  ? "(min-width: 1024px) 50vw, 100vw"
                  : "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              }
              priority={priority}
              className="transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            />
          ) : (
            <div className="absolute inset-0 grid place-items-center bg-gradient-to-br from-[#98d8aa]/45 via-[#98d8aa]/20 to-transparent text-4xl font-semibold tracking-[-0.05em] text-[#23533a] dark:from-[#7bc490]/25 dark:via-[#7bc490]/10 dark:text-[#98d8aa]">
              ARIAD
            </div>
          )}

          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#98d8aa] px-3 py-1 text-xs font-semibold text-[#111] shadow-sm dark:bg-[#7bc490] dark:text-[#111] absolute left-3.5 top-3.5">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-[#111]"
            />
            {post.category}
          </span>
        </div>
      </Link>

      <div
        className={`flex flex-1 flex-col ${
          isLarge ? "pt-2 lg:col-span-6 lg:pt-0" : "pt-5"
        }`}
      >
        <p className="tabular font-mono text-xs font-medium text-[#2e6f40] dark:text-[#98d8aa]">
          <time dateTime={post.created_at}>
            {formatDate(post.created_at, locale)}
          </time>
          <span aria-hidden="true"> · </span>
          {fmt(labels.minRead, { n: post.reading_minutes })}
        </p>

        <h3
          className={`mt-2.5 font-medium tracking-[-0.025em] text-[#111] dark:text-white ${
            isLarge
              ? "text-2xl sm:text-3xl lg:text-4xl"
              : "text-xl sm:text-2xl"
          }`}
        >
          <Link
            href={href}
            className="underline-offset-4 transition-colors group-hover:text-[#2e6f40] group-hover:underline dark:group-hover:text-[#98d8aa]"
            lang={post.language}
          >
            {post.title}
          </Link>
        </h3>

        <p
          className={`mt-2.5 text-sm leading-relaxed text-[#111]/70 dark:text-white/70 ${
            isLarge ? "line-clamp-4 sm:text-base" : "line-clamp-3"
          }`}
          lang={post.language}
        >
          {post.excerpt}
        </p>

        <Link
          href={href}
          className="mt-auto inline-flex w-fit items-center gap-2 pt-5 text-sm font-semibold text-[#111] transition-colors group-hover:text-[#2e6f40] dark:text-white dark:group-hover:text-[#98d8aa]"
        >
          <span>{labels.readMore}</span>
          <span className="grid h-8 w-8 place-items-center rounded-full bg-[#111]/[0.06] text-[#111] transition-all duration-300 group-hover:rotate-45 group-hover:bg-[#98d8aa] dark:bg-white/[0.08] dark:text-white dark:group-hover:bg-[#7bc490] dark:group-hover:text-[#111]">
            <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
          </span>
        </Link>
      </div>
    </article>
  );
}