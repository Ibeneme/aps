import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { localizePath, type Locale } from "@/lib/i18n/config";
import type { Crumb } from "@/lib/schema";

export function Breadcrumbs({
  locale,
  items,
  label = "Breadcrumb",
  tone = "default",
}: {
  locale: Locale;
  items: Crumb[];
  label?: string;
  tone?: "default" | "overlay";
}) {
  const muted = tone === "overlay" ? "text-white/70 hover:text-white" : "text-subtle hover:text-fg";
  const current = tone === "overlay" ? "text-white" : "text-fg";
  return (
    <nav aria-label={label} className="text-sm">
      <ol className="flex flex-wrap items-center gap-1.5">
        {items.map((item, i) => {
          const last = i === items.length - 1;
          return (
            <li key={item.path} className="flex items-center gap-1.5">
              {last ? (
                <span aria-current="page" className={`${current} line-clamp-1`}>
                  {item.name}
                </span>
              ) : (
                <>
                  <Link href={localizePath(locale, item.path)} className={`${muted} transition-colors`}>
                    {item.name}
                  </Link>
                  <ChevronRight aria-hidden className={`h-3.5 w-3.5 ${tone === "overlay" ? "text-white/50" : "text-subtle"}`} />
                </>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
