/** Lazy, keyless Google Maps embed in a fixed-ratio box (no CLS). */
export function LocationMap({ src, title }: { src: string; title: string }) {
  return (
    <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-line bg-surface-2 lg:aspect-auto lg:h-full lg:min-h-[420px]">
      <iframe
        src={src}
        title={title}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="absolute inset-0 h-full w-full border-0 grayscale-[30%] dark:opacity-90 dark:invert-[0.92] dark:hue-rotate-180"
        allowFullScreen
      />
    </div>
  );
}
