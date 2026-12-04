import Image from "next/image";
import Link from "next/link";
import { media } from "@/content/media";
import type { Dictionary } from "@/lib/i18n";
import { localizePath, type Locale } from "@/lib/i18n/config";
import { buttonClasses } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

const images = [
  "https://images.unsplash.com/photo-1618850494491-18418e2b8a07?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  "https://images.unsplash.com/photo-1611432579402-7037e3e2c1e4?q=80&w=930&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  media.phase3,
];
// Staggered card heights, as in the "Not your boring travel agent" reference.
const offsets = ["", "sm:mt-16 lg:mt-24", "sm:mt-8 lg:mt-10"];
const aspects = ["aspect-[4/5]", "aspect-[3/4]", "aspect-[4/5]"];

const TINY_BLUR_DATA_URL =
  "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mN8/+Z9PwAJhANw6p5QkwAAAABJRU5ErkJggg==";

export function Thread({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const t = dict.home.thread;
  return (
    <section
      aria-labelledby="thread-title"
      className="border-b border-black/10 bg-white py-24 text-[#111] transition-colors duration-300 dark:border-white/10 dark:bg-[#111] dark:text-white sm:py-32"
    >
      <Container className="grid gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4" data-reveal>
          <h2
            id="thread-title"
            className="text-h2 mt-6 text-[#111] dark:text-white"
          >
            {t.title}
          </h2>
          <p className="text-lead mt-6 text-[#111]/70 dark:text-white/70">
            {t.body}
          </p>
          <Link
            href={localizePath(locale, "/about")}
            className={`${buttonClasses("primary", "md")} mt-10`}
          >
            {t.cta}
          </Link>
        </div>

        <ol
          className="grid gap-5 sm:grid-cols-3 lg:col-span-8"
          data-reveal-group
        >
          {t.phases.map((phase, i) => {
            const src = images[i];
            const isStaticImport = typeof src !== "string";

            return (
              <li key={phase.title} className={offsets[i]}>
                <article className="flex h-full flex-col">
                  <div
                    className={`relative overflow-hidden rounded-3xl border border-black/10 bg-[#111]/5 dark:border-white/10 dark:bg-white/5 ${aspects[i]}`}
                  >
                    <Image
                      src={src}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 22vw, (min-width: 640px) 33vw, 100vw"
                      placeholder={isStaticImport ? "blur" : "blur"}
                      blurDataURL={
                        isStaticImport ? undefined : TINY_BLUR_DATA_URL
                      }
                      className="object-cover transition-transform duration-700 ease-out hover:scale-[1.04]"
                    />
                    <span className="absolute bottom-4 left-4 rounded-full border border-white/15 bg-black/60 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm">
                      {phase.tag}
                    </span>
                  </div>
                  <h3 className="text-h3 mt-5 text-[#111] dark:text-white">
                    {phase.title}
                  </h3>
                  <p className="mt-2 text-[0.9375rem] leading-relaxed text-[#111]/70 dark:text-white/70">
                    {phase.body}
                  </p>
                </article>
              </li>
            );
          })}
        </ol>
      </Container>
    </section>
  );
}
