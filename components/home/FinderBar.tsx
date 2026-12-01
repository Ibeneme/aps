import { ChevronDown } from "lucide-react";
import { localizePath, type Locale } from "@/lib/i18n/config";

/**
 * "Find the right evaluation" bar (reference: Visa Travels search strip).
 * A plain GET form → /{lang}/contact?service=…&location=…; the contact form
 * pre-fills from these params. Works without JavaScript.
 */
export function FinderBar({
  locale,
  labels,
  services,
  locationLabels,
}: {
  locale: Locale;
  labels: {
    heading: string;
    concern: string;
    concernPlaceholder: string;
    location: string;
    who: string;
    whoOptions: string[];
    format: string;
    formatOptions: string[];
    submit: string;
  };
  services: { slug: string; name: string }[];
  locationLabels: { Dallas: string; Houston: string; Telehealth: string };
}) {
  const fieldCls =
    "w-full appearance-none bg-transparent pr-6 text-[0.9375rem] text-white outline-none [&>option]:text-[#0d1a1b]";
  const cell = "relative flex flex-col gap-1 px-5 py-4 sm:px-6";

  return (
    <form
      action={localizePath(locale, "/contact")}
      method="get"
      aria-label={labels.heading}
      className="relative z-10 grid border-t border-white/20 bg-black/35 backdrop-blur-md sm:grid-cols-2 lg:grid-cols-[repeat(4,minmax(0,1fr))_auto]"
    >
      <h2 className="sr-only">{labels.heading}</h2>
      <label className={`${cell} border-b border-white/15 sm:border-r lg:border-b-0`}>
        <span className="text-eyebrow text-white/70">{labels.concern}</span>
        <select name="service" defaultValue="" className={fieldCls}>
          <option value="">{labels.concernPlaceholder}</option>
          {services.map((s) => (
            <option key={s.slug} value={s.slug}>
              {s.name}
            </option>
          ))}
        </select>
        <ChevronDown aria-hidden className="pointer-events-none absolute bottom-4 right-5 h-4 w-4 text-white/60" />
      </label>
      <label className={`${cell} border-b border-white/15 lg:border-b-0 lg:border-r`}>
        <span className="text-eyebrow text-white/70">{labels.location}</span>
        <select name="location" defaultValue="Dallas" className={fieldCls}>
          {(["Dallas", "Houston", "Telehealth"] as const).map((l) => (
            <option key={l} value={l}>
              {locationLabels[l]}
            </option>
          ))}
        </select>
        <ChevronDown aria-hidden className="pointer-events-none absolute bottom-4 right-5 h-4 w-4 text-white/60" />
      </label>
      <label className={`${cell} border-b border-white/15 sm:border-r lg:border-b-0`}>
        <span className="text-eyebrow text-white/70">{labels.who}</span>
        <select name="who" defaultValue="" className={fieldCls}>
          <option value="">—</option>
          {labels.whoOptions.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
        <ChevronDown aria-hidden className="pointer-events-none absolute bottom-4 right-5 h-4 w-4 text-white/60" />
      </label>
      <label className={`${cell} border-b border-white/15 sm:border-b-0 lg:border-r`}>
        <span className="text-eyebrow text-white/70">{labels.format}</span>
        <select name="format" defaultValue="" className={fieldCls}>
          <option value="">—</option>
          {labels.formatOptions.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
        <ChevronDown aria-hidden className="pointer-events-none absolute bottom-4 right-5 h-4 w-4 text-white/60" />
      </label>
      <button
        type="submit"
        className="min-h-16 bg-white px-10 text-base font-medium tracking-[-0.01em] text-[#0d1a1b] transition-colors hover:bg-signal sm:col-span-2 lg:col-span-1 lg:min-w-[200px]"
      >
        {labels.submit}
      </button>
    </form>
  );
}
