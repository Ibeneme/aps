import { Plus } from "lucide-react";

/**
 * Native <details>/<summary> accordion styled as separated rounded cards
 * with full light/dark and sage accent theme support.
 */
export function Accordion({
  items,
  defaultOpen = 0,
  headingLevel: H = "h3",
}: {
  items: { q: string; a: React.ReactNode }[];
  defaultOpen?: number | null;
  headingLevel?: "h3" | "h4";
}) {
  return (
    <div className="space-y-3">
      {items.map((item, i) => (
        <details
          key={item.q}
          className="group rounded-2xl border border-black/10 bg-white transition-all duration-300 open:border-[#7bc490] open:bg-[#f6f7f8] dark:border-white/10 dark:bg-[#141416] dark:open:border-[#98d8aa] dark:open:bg-[#18181b]"
          open={i === defaultOpen}
        >
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 sm:px-6 sm:py-5 [&::-webkit-details-marker]:hidden">
            <div className="flex items-center gap-3.5 text-left">
              <span className="tabular grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#98d8aa]/30 font-mono text-xs font-semibold text-[#23533a] transition-colors group-open:bg-[#98d8aa] group-open:text-[#111] dark:bg-[#7bc490]/20 dark:text-[#98d8aa] dark:group-open:bg-[#7bc490] dark:group-open:text-[#111]">
                {String(i + 1).padStart(2, "0")}
              </span>
              <H className="text-base font-semibold tracking-[-0.015em] text-[#111] transition-colors group-open:text-[#23533a] dark:text-white dark:group-open:text-[#98d8aa] sm:text-lg">
                {item.q}
              </H>
            </div>
            <span
              aria-hidden
              className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-black/10 bg-[#f6f7f8] text-[#111]/75 transition-all duration-300 group-hover:border-[#7bc490] group-hover:bg-[#98d8aa]/25 group-open:rotate-45 group-open:border-[#7bc490] group-open:bg-[#98d8aa] group-open:text-[#111] dark:border-white/10 dark:bg-[#18181b] dark:text-white/75 dark:group-hover:border-[#98d8aa] dark:group-hover:bg-[#7bc490]/20 dark:group-open:border-[#98d8aa] dark:group-open:bg-[#7bc490] dark:group-open:text-[#111]"
            >
              <Plus className="h-4 w-4" />
            </span>
          </summary>

          <div className="border-t border-black/10 px-5 pb-5 pt-4 dark:border-white/10 sm:px-6 sm:pb-6">
            <div className="max-w-3xl border-l-2 border-[#7bc490] pl-4 text-[1rem] leading-relaxed text-[#111]/75 dark:border-[#98d8aa] dark:text-white/75 sm:ml-10">
              {item.a}
            </div>
          </div>
        </details>
      ))}
    </div>
  );
}
