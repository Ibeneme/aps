import { localeMeta, type Locale } from "./config";

/** Replace `{key}` placeholders. */
export function fmt(template: string, vars: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (_, key: string) => String(vars[key] ?? `{${key}}`));
}

export function formatDate(iso: string, locale: Locale): string {
  try {
    return new Intl.DateTimeFormat(localeMeta[locale].dateLocale, {
      year: "numeric",
      month: "long",
      day: "numeric",
      timeZone: "America/Chicago",
    }).format(new Date(iso));
  } catch {
    return iso.slice(0, 10);
  }
}
