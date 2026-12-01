import type { ComponentProps } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Dictionary } from "@/lib/i18n";
import { localizePath, type Locale } from "@/lib/i18n/config";
import { PostCard } from "@/components/blog/PostCard";
import { Accordion } from "@/components/ui/Accordion";
import { buttonClasses } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

type FaqItems = ComponentProps<typeof Accordion>["items"];
type Post = ComponentProps<typeof PostCard>["post"] & { id: string | number };

function Label({ children }: { children: React.ReactNode }) {
  return (
    <p className="inline-flex items-center gap-2 rounded-full  bg-[#111]/[0.03] px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#2e6f40]  dark:bg-white/[0.04] dark:text-[#98d8aa]">
      <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-[#7bc490]" />
      {children}
    </p>
  );
}

/**
 * FAQ + latest articles synced with light (#fff) / dark (#111) and sage green accents.
 */
export function FaqInsights({
  locale,
  dict,
  faqItems,
  posts,
}: {
  locale: Locale;
  dict: Dictionary;
  faqItems: FaqItems;
  posts: Post[];
}) {
  const href = (p: string) => localizePath(locale, p);

  return (
    <>
      {/* FAQ */}
      <section
        aria-labelledby="faq-title"
        className="overflow-x-clip  bg-white pb-8 pt-16 text-[#111] transition-colors duration-300  dark:bg-[#111] dark:text-white sm:pb-12 sm:pt-24"
      >
        <Container>
          <div className="grid gap-10 rounded-3xl  bg-[#111]/[0.02] p-6 transition-colors duration-300  dark:bg-white/[0.03] sm:p-10 lg:grid-cols-12 lg:gap-14 lg:p-12">
            <div className="flex flex-col items-start lg:col-span-5">
              <p className="inline-flex items-center gap-2 rounded-full  bg-white px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#2e6f40]  dark:bg-[#111] dark:text-[#98d8aa]">
                <span
                  aria-hidden
                  className="h-1.5 w-1.5 rounded-full bg-[#7bc490]"
                />
                {dict.home.faq.label}
              </p>
              <h2
                id="faq-title"
                className="mt-5 max-w-[14ch] text-[clamp(2rem,4.5vw,3.75rem)] font-medium leading-[1.05] tracking-[-0.035em] text-[#111] dark:text-white"
              >
                {dict.home.faq.title}
              </h2>
              <Link
                href={href("/faq")}
                className={`${buttonClasses("invert", "lg")} group mt-8 lg:mt-auto`}
              >
                {dict.home.faq.cta}
                <ArrowUpRight
                  aria-hidden
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>
            </div>

            <div className="lg:col-span-7 [&_button]:!text-[#111] dark:[&_button]:!text-white [&_div]:!text-[#111]/70 dark:[&_div]:!text-white/70">
              <Accordion items={faqItems} />
            </div>
          </div>
        </Container>
      </section>

      {/* Articles */}
      {posts.length > 0 && (
        <section
          aria-labelledby="insights-title"
          className="overflow-x-clip  bg-white pb-16 pt-12 text-[#111] transition-colors duration-300  dark:bg-[#111] dark:text-white sm:pb-24 sm:pt-16"
        >
          <Container>
            <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
              <h2
                id="insights-title"
                className="max-w-[20ch] text-[clamp(2rem,4.5vw,3.75rem)] font-medium leading-[1.05] tracking-[-0.035em] text-[#111] dark:text-white lg:col-span-9"
              >
                {dict.home.blog.title}
              </h2>
              <div className="lg:col-span-3 lg:justify-self-end lg:pt-3">
                <Label>{dict.home.blog.label}</Label>
              </div>
            </div>

            <ul
              className="mt-12 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 [&_a]:!text-[#111] dark:[&_a]:!text-white [&_p]:!text-[#111]/70 dark:[&_p]:!text-white/70"
              data-reveal-group
            >
              {posts.map((post) => (
                <li key={post.id}>
                  <PostCard
                    post={post}
                    locale={locale}
                    labels={{
                      readMore: dict.common.readMore,
                      minRead: dict.common.minRead,
                    }}
                  />
                </li>
              ))}
            </ul>

            <div className="mt-12">
              <Link
                href={href("/blog")}
                className={`${buttonClasses("outline-invert", "lg")} group`}
              >
                {dict.home.blog.cta}
                <ArrowUpRight
                  aria-hidden
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>
            </div>
          </Container>
        </section>
      )}
    </>
  );
}
