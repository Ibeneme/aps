import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

type Variant =
  | "primary"
  | "accent"
  | "outline"
  | "ghost"
  | "light"
  | "outline-light"
  | "dark"
  | "outline-dark"
  | "invert"
  | "outline-invert";
type Size = "sm" | "md" | "lg";

const variants: Record<Variant, string> = {
  primary:
    "bg-fg text-bg border border-fg hover:bg-accent hover:border-accent hover:text-accent-fg",
  accent:
    "bg-accent text-accent-fg border border-accent hover:bg-accent-hover hover:border-accent-hover",
  outline:
    "border border-line-strong text-fg hover:border-fg hover:bg-fg hover:text-bg",
  ghost: "text-fg hover:bg-surface-2 border border-transparent",
  // For dark backgrounds (header, footer): white pill / white outline.
  light:
    "bg-white text-[#111] border border-white hover:bg-[#e6b384] hover:border-[#e6b384]",
  "outline-light":
    "border border-white/40 text-white hover:border-white hover:bg-white hover:text-[#111]",
  // For light backgrounds: black pill / black outline.
  dark: "bg-[#111] text-white border border-[#111] hover:bg-[#b87b45] hover:border-[#b87b45]",
  "outline-dark":
    "border border-[#111]/30 text-[#111] hover:border-[#111] hover:bg-[#111] hover:text-white",
  // Theme-aware (white page = black pill, black page = white pill): used on the hero.
  invert:
    "bg-[#111] text-white border border-[#111] hover:bg-[#111]/85 dark:bg-white dark:text-[#111] dark:border-white dark:hover:bg-white/85",
  "outline-invert":
    "border border-[#111]/30 text-[#111] hover:border-[#111] hover:bg-[#111] hover:text-white dark:border-white/30 dark:text-white dark:hover:border-white dark:hover:bg-white dark:hover:text-[#111]",
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-4 text-sm gap-1.5",
  md: "h-11 px-5 text-[0.9375rem] gap-2",
  lg: "h-14 px-7 text-base gap-2.5",
};

export function buttonClasses(
  variant: Variant = "primary",
  size: Size = "md",
  className = "",
) {
  return `group/btn inline-flex shrink-0 items-center justify-center rounded-full font-medium tracking-[-0.01em] transition-colors duration-200 disabled:pointer-events-none disabled:opacity-50 ${variants[variant]} ${sizes[size]} ${className}`;
}

function Arrow() {
  return (
    <ArrowUpRight
      aria-hidden
      className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
    />
  );
}

export function ButtonLink({
  href,
  children,
  variant,
  size,
  className,
  arrow,
  external,
  ...rest
}: {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
  arrow?: boolean;
  external?: boolean;
} & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href">) {
  const cls = buttonClasses(variant, size, className);
  if (external) {
    return (
      <a
        href={href}
        className={cls}
        target="_blank"
        rel="noopener noreferrer"
        {...rest}
      >
        {children}
        {arrow && <Arrow />}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} {...rest}>
      {children}
      {arrow && <Arrow />}
    </Link>
  );
}

export function Button({
  children,
  variant,
  size,
  className,
  arrow,
  ...rest
}: {
  children: React.ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
  arrow?: boolean;
} & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button className={buttonClasses(variant, size, className)} {...rest}>
      {children}
      {arrow && <Arrow />}
    </button>
  );
}
