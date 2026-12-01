export function Container({
  children,
  className = "",
  as: Tag = "div",
  accent = false,
}: {
  children: React.ReactNode;
  className?: string;
  as?: "div" | "section" | "header" | "footer" | "nav" | "article";
  accent?: boolean;
}) {
  const accentCls = accent
    ? "border-t-2 border-[#7bc490] dark:border-[#98d8aa]"
    : "";

  return (
    <Tag
      className={`mx-auto w-full max-w-[1320px] px-5 text-[#111] transition-colors duration-300 dark:text-white sm:px-8 lg:px-10 ${accentCls} ${className}`}
    >
      {children}
    </Tag>
  );
}