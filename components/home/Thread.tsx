import Image from "next/image";
import Link from "next/link";
import { media } from "@/content/media";
import type { Dictionary } from "@/lib/i18n";
import { localizePath, type Locale } from "@/lib/i18n/config";
import { buttonClasses } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

const images = [media.phase1, media.phase2, media.phase3];
// Staggered card heights, as in the "Not your boring travel agent" reference.
const offsets = ["", "sm:mt-16 lg:mt-24", "sm:mt-8 lg:mt-10"];
const aspects = ["aspect-[4/5]", "aspect-[3/4]", "aspect-[4/5]"];

export function Thread({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const t = dict.home.thread;
  return (
    <section
      aria-labelledby="thread-title"
      className="border-b border-black/10 bg-white py-24 text-[#111] transition-colors duration-300 dark:border-white/10 dark:bg-[#111] dark:text-white sm:py-32"
    >
      <Container className="grid gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4" data-reveal>
         
          <h2 id="thread-title" className="text-h2 mt-6 text-[#111] dark:text-white">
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
          {t.phases.map((phase, i) => (
            <li key={phase.title} className={offsets[i]}>
              <article className="flex h-full flex-col">
                <div
                  className={`relative overflow-hidden rounded-3xl border border-black/10 bg-[#111]/5 dark:border-white/10 dark:bg-white/5 ${aspects[i]}`}
                >
                  <Image
                    src={images[i]}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 22vw, (min-width: 640px) 33vw, 100vw"
                    placeholder="blur"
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
          ))}
        </ol>
      </Container>
    </section>
  );
}