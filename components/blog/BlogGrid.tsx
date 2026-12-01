"use client";

import { useMemo, useState } from "react";
import type { ArticleSummary } from "@/lib/data/articles";
import type { Locale } from "@/lib/i18n/config";
import { PostCard } from "./PostCard";

/** Category chips + grid. All posts are server-rendered; filtering is instant client-side. */
export function BlogGrid({
  posts,
  locale,
  labels,
}: {
  posts: ArticleSummary[];
  locale: Locale;
  labels: {
    all: string;
    filterLabel: string;
    readMore: string;
    minRead: string;
    empty: string;
  };
}) {
  const categories = useMemo(
    () => Array.from(new Set(posts.map((p) => p.category))).sort(),
    [posts],
  );
  const [active, setActive] = useState<string | null>(null);
  const visible = active
    ? posts.filter((p) => p.category === active)
    : posts;

  if (!posts.length) {
    return (
      <div className="rounded-3xl  bg-[#f6f7f8] p-12 text-center text-[#111] transition-colors duration-300  dark:bg-[#18181b] dark:text-white">
        <span className="inline-flex items-center gap-2 rounded-full bg-[#98d8aa]/30 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#23533a] dark:bg-[#7bc490]/20 dark:text-[#98d8aa]">
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 rounded-full bg-[#7bc490]"
          />
          {labels.all}
        </span>
        <p className="mt-4 text-sm font-medium text-[#111]/75 dark:text-white/75 sm:text-base">
          {labels.empty}
        </p>
      </div>
    );
  }

  const [lead, ...rest] = visible;

  return (
    <div className="bg-white text-[#111] transition-colors duration-300 dark:bg-[#111] dark:text-white">
      {categories.length > 1 && (
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4  pb-6 ">
          <div
            role="group"
            aria-label={labels.filterLabel}
            className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1"
          >
            {[null, ...categories].map((c) => {
              const isSelected = active === c;
              return (
                <button
                  key={c ?? "all"}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setActive(c)}
                  className={`inline-flex h-10 shrink-0 items-center gap-2 rounded-full px-4 text-xs font-semibold uppercase tracking-[0.08em] transition-all duration-200 ${
                    isSelected
                      ? "bg-[#98d8aa] text-[#111] shadow-sm dark:bg-[#7bc490] dark:text-[#111]"
                      : " bg-[#f6f7f8] text-[#111]/80 hover:border-[#7bc490] hover:bg-[#98d8aa]/20 hover:text-[#111]  dark:bg-[#18181b] dark:text-white/80 dark:hover:border-[#7bc490] dark:hover:bg-[#7bc490]/20 dark:hover:text-white"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`h-1.5 w-1.5 rounded-full ${
                      isSelected ? "bg-[#111]" : "bg-[#7bc490]"
                    }`}
                  />
                  <span>{c ?? labels.all}</span>
                </button>
              );
            })}
          </div>

          <span className="font-mono text-xs font-semibold text-[#23533a] dark:text-[#98d8aa]">
            {visible.length} {visible.length === 1 ? "Article" : "Articles"}
          </span>
        </div>
      )}

      <div aria-live="polite" className="space-y-10">
        {lead && (
          <div className="rounded-3xl  bg-[#f6f7f8] p-4 text-[#111] transition-colors duration-300  dark:bg-[#18181b] dark:text-white sm:p-6 lg:p-8 [&_a]:!text-[#111] dark:[&_a]:!text-white [&_h2]:!text-[#111] dark:[&_h2]:!text-white [&_p]:!text-[#111]/75 dark:[&_p]:!text-white/75">
            <PostCard
              post={lead}
              locale={locale}
              labels={labels}
              size="large"
              priority
            />
          </div>
        )}

        {rest.length > 0 && (
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((post) => (
              <li
                key={post.id}
                className="group flex h-full flex-col rounded-3xl  bg-[#f6f7f8] p-4 text-[#111] transition-all duration-300 hover:-translate-y-1 hover:border-[#7bc490] hover:bg-[#98d8aa]/15  dark:bg-[#18181b] dark:text-white dark:hover:border-[#7bc490] dark:hover:bg-[#7bc490]/15 sm:p-5 [&_a]:!text-[#111] dark:[&_a]:!text-white [&_h2]:!text-[#111] dark:[&_h2]:!text-white [&_h3]:!text-[#111] dark:[&_h3]:!text-white [&_p]:!text-[#111]/75 dark:[&_p]:!text-white/75"
              >
                <PostCard post={post} locale={locale} labels={labels} />
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}