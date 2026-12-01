import { Pill } from "./Pill";

/** Label pill + heading + optional lead with full light/dark and sage accent theme support. */
export function SectionHeading({
  label,
  title,
  lead,
  id,
  align = "split",
  tone = "default",
  as: Tag = "h2",
}: {
  label?: string;
  title: React.ReactNode;
  lead?: React.ReactNode;
  id?: string;
  align?: "split" | "center" | "left";
  tone?: "default" | "inverse";
  as?: "h2" | "h3";
}) {
  const isInverse = tone === "inverse";

  const titleCls = isInverse
    ? "text-h2 text-white"
    : "text-h2 text-[#111] transition-colors duration-300 dark:text-white";

  const leadCls = isInverse
    ? "text-lead text-white/75"
    : "text-lead text-[#111]/75 transition-colors duration-300 dark:text-white/75";

  const labelBadge = label ? (
    <span
      className={
        isInverse
          ? "inline-flex items-center gap-2 rounded-full bg-[#7bc490]/20 px-3.5 py-1 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#98d8aa]"
          : "inline-flex items-center gap-2 rounded-full bg-[#98d8aa]/30 px-3.5 py-1 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#23533a] dark:bg-[#7bc490]/20 dark:text-[#98d8aa]"
      }
    >
      <span
        aria-hidden="true"
        className={
          isInverse
            ? "h-1.5 w-1.5 rounded-full bg-[#98d8aa]"
            : "h-1.5 w-1.5 rounded-full bg-[#7bc490] dark:bg-[#98d8aa]"
        }
      />
      <span>{label}</span>
    </span>
  ) : null;

  if (align === "center") {
    return (
      <div className="mx-auto max-w-3xl text-center" data-reveal>
        {labelBadge ?? (label && <Pill tone={isInverse ? "inverse" : "default"}>{label}</Pill>)}
        <Tag id={id} className={`${titleCls} mt-5`}>
          {title}
        </Tag>
        {lead && <p className={`${leadCls} mx-auto mt-5 max-w-2xl`}>{lead}</p>}
      </div>
    );
  }

  return (
    <div
      className={`grid gap-6 ${align === "split" ? "lg:grid-cols-12 lg:items-end" : ""}`}
      data-reveal
    >
      <div className={align === "split" ? "lg:col-span-7" : "max-w-3xl"}>
        {labelBadge}
        <Tag id={id} className={`${titleCls} mt-5`}>
          {title}
        </Tag>
      </div>
      {lead && (
        <p
          className={`${leadCls} ${
            align === "split"
              ? "border-l-2 border-[#7bc490] pl-4 dark:border-[#98d8aa] lg:col-span-4 lg:col-start-9 lg:mb-1"
              : "border-l-2 border-[#7bc490] pl-4 dark:border-[#98d8aa] max-w-2xl"
          }`}
        >
          {lead}
        </p>
      )}
    </div>
  );
}