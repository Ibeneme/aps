import Image from "next/image";

const OPTIMIZABLE = [
  /\.supabase\.co$/i,
  /\.supabase\.in$/i,
  /^images\.unsplash\.com$/i,
];

function canOptimize(src: string) {
  if (src.startsWith("/")) return true;
  try {
    const { hostname, protocol } = new URL(src);
    return protocol === "https:" && OPTIMIZABLE.some((re) => re.test(hostname));
  } catch {
    return false;
  }
}

/** next/image for known hosts; graceful <img> fallback for legacy external URLs. */
export function PostImage({
  src,
  alt,
  sizes,
  priority,
  className = "",
}: {
  src: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  className?: string;
}) {
  const mediaCls = `object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] ${className}`;

  return (
    <div className="relative h-full w-full overflow-hidden rounded-2xl border border-black/10 bg-[#f6f7f8] text-[#111] transition-all duration-300 group-hover:border-[#7bc490] dark:border-white/10 dark:bg-[#18181b] dark:text-white dark:group-hover:border-[#7bc490]">
      {canOptimize(src) ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          fetchPriority={priority ? "high" : undefined}
          className={mediaCls}
        />
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt={alt}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          className={`absolute inset-0 h-full w-full ${mediaCls}`}
        />
      )}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-[#98d8aa]/0 via-[#98d8aa]/70 to-[#7bc490]/0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 dark:via-[#7bc490]/60"
      />
    </div>
  );
}