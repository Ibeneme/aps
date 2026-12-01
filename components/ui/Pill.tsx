/** Small bordered label with a sage status dot and full light/dark theme support. */
export function Pill({
  children,
  tone = "default",
  className = "",
}: {
  children: React.ReactNode;
  tone?: "default" | "overlay" | "inverse";
  className?: string;
}) {
  const tones = {
    default:
      "border-[#7bc490]/40 bg-[#98d8aa]/25 text-[#23533a] transition-colors duration-300 dark:border-[#98d8aa]/30 dark:bg-[#7bc490]/15 dark:text-[#98d8aa]",
    overlay:
      "border-[#98d8aa]/40 bg-[#111]/65 text-white backdrop-blur-sm dark:border-[#98d8aa]/35 dark:bg-[#141416]/75 dark:text-white",
    inverse:
      "border-[#98d8aa]/35 bg-[#7bc490]/15 text-[#98d8aa] dark:border-[#98d8aa]/30 dark:bg-[#7bc490]/15 dark:text-[#98d8aa]",
  } as const;

  const dotTones = {
    default: "bg-[#7bc490] dark:bg-[#98d8aa]",
    overlay: "bg-[#98d8aa]",
    inverse: "bg-[#98d8aa]",
  } as const;

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-eyebrow ${tones[tone]} ${className}`}
    >
      <span aria-hidden className={`h-1.5 w-1.5 rounded-full ${dotTones[tone]}`} />
      <span>{children}</span>
    </span>
  );
}