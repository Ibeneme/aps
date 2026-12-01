import "server-only";
import { revalidatePath } from "next/cache";
import { locales } from "@/lib/i18n/config";

/** Purge every cached page that renders article data. */
export function revalidateArticles(slugs: string[] = []) {
  revalidatePath("/[lang]", "page");
  revalidatePath("/[lang]/blog", "page");
  revalidatePath("/[lang]/blog/[slug]", "page");
  for (const slug of slugs.filter(Boolean)) {
    for (const locale of locales) revalidatePath(`/${locale}/blog/${slug}`);
  }
  revalidatePath("/sitemap.xml");
}
