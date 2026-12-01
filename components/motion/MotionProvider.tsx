"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

let lenisInstance: Lenis | null = null;

/** Pause/resume smooth scrolling (used by the mobile menu / dialogs). */
export function setScrollLocked(locked: boolean) {
  if (lenisInstance) {
    if (locked) lenisInstance.stop();
    else lenisInstance.start();
  }
  document.documentElement.style.overflow = locked ? "hidden" : "";
}

/**
 * Global motion layer.
 *
 * - Lenis smooth scrolling, driven by GSAP's ticker and synced with ScrollTrigger.
 * - Declarative, SEO-safe reveals: markup is fully visible in the server HTML;
 *   GSAP only animates *below-the-fold* elements that opt in via data attributes:
 *     [data-reveal]            single element fade/rise
 *     [data-reveal-group]      staggers its direct children
 *     [data-scrub-text]        words ([data-word]) brighten as you scroll
 *     [data-parallax="12"]     desktop-only parallax (yPercent range)
 * - Everything is scoped in gsap.context() + gsap.matchMedia() and reverted on
 *   route change; nothing runs when the user prefers reduced motion.
 */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const first = useRef(true);

  // Smooth scroll (once per app lifetime).
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduce.matches) return;

    const lenis = new Lenis({ duration: 1.05, smoothWheel: true, wheelMultiplier: 1 });
    lenisInstance = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisInstance = null;
    };
  }, []);

  // Reset scroll position on client-side navigation (keeps #hash links intact).
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (!window.location.hash) lenisInstance?.scrollTo(0, { immediate: true, force: true });
  }, [pathname]);

  // Per-route animations.
  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add(
        {
          motion: "(prefers-reduced-motion: no-preference)",
          desktop: "(min-width: 1024px)",
        },
        (context) => {
          const { motion, desktop } = context.conditions as { motion: boolean; desktop: boolean };
          if (!motion) return;

          gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
            gsap.from(el, {
              y: 36,
              autoAlpha: 0,
              duration: 0.9,
              ease: "power3.out",
              scrollTrigger: { trigger: el, start: "top 88%", once: true },
            });
          });

          gsap.utils.toArray<HTMLElement>("[data-reveal-group]").forEach((group) => {
            const items = Array.from(group.children);
            if (!items.length) return;
            gsap.from(items, {
              y: 44,
              autoAlpha: 0,
              duration: 0.85,
              ease: "power3.out",
              stagger: 0.09,
              scrollTrigger: { trigger: group, start: "top 86%", once: true },
            });
          });

          gsap.utils.toArray<HTMLElement>("[data-scrub-text]").forEach((el) => {
            const words = el.querySelectorAll("[data-word]");
            if (!words.length) return;
            gsap.fromTo(
              words,
              { opacity: 0.16 },
              {
                opacity: 1,
                ease: "none",
                stagger: 0.06,
                scrollTrigger: { trigger: el, start: "top 82%", end: "bottom 50%", scrub: 0.6 },
              },
            );
          });

          gsap.utils.toArray<HTMLElement>("[data-line-grow]").forEach((el) => {
            gsap.fromTo(
              el,
              { scaleX: 0, transformOrigin: "left center" },
              { scaleX: 1, duration: 1.2, ease: "power2.out", scrollTrigger: { trigger: el, start: "top 90%", once: true } },
            );
          });

          if (desktop) {
            gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
              const amount = Number(el.dataset.parallax) || 10;
              gsap.fromTo(
                el,
                { yPercent: -amount / 2 },
                {
                  yPercent: amount / 2,
                  ease: "none",
                  scrollTrigger: { trigger: el.parentElement ?? el, start: "top bottom", end: "bottom top", scrub: true },
                },
              );
            });
          }
        },
      );
    });

    // Images/fonts can shift trigger positions after hydration.
    const raf = requestAnimationFrame(() => ScrollTrigger.refresh());
    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener("load", onLoad);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("load", onLoad);
      ctx.revert();
    };
  }, [pathname]);

  return <>{children}</>;
}
