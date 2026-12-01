"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Compass, ShieldCheck, HeartHandshake } from "lucide-react";

const phases = [
  {
    step: "01",
    tag: "Phase 01 · Listening",
    title: "Deep Understanding",
    badge: "Thoughtful Exploration",
    description:
      "We take time to truly listen — exploring your story, experiences, daily life, and what matters most to you or your child.",
    image:
      "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=1400&q=80",
    alt: "Clinician listening attentively during a calm one-on-one consultation",
    surface: "bg-[#023B37] text-white border-[#0e4d48]",
    accentText: "text-[#e6f46a]",
    imageFirstOnDesktop: false,
  },
  {
    step: "02",
    tag: "Phase 02 · Clarity",
    title: "Thoughtful Guidance",
    badge: "Personalized Guidance",
    description:
      "We move at a careful, respectful pace — offering clear strategies and practical tools while always listening to your needs and preferences.",
    image:
      "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1400&q=80",
    alt: "Therapist and client reviewing clear strategies together in a bright room",
    surface: "bg-[#065852] text-white border-[#14736c]",
    accentText: "text-[#e6f46a]",
    imageFirstOnDesktop: true,
  },
  {
    step: "03",
    tag: "Phase 03 · Partnership",
    title: "Empathetic Partnership",
    badge: "Ongoing Support",
    description:
      "We walk alongside you as true partners — listening deeply, respecting your values, and working together to create a path that feels right for your family.",
    image:
      "https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=1400&q=80",
    alt: "Supportive family walking together outdoors in warm natural light",
    surface:
      "bg-gradient-to-br from-[#067F76] via-[#045751] to-[#023B37] text-white border-[#168c83]",
    accentText: "text-[#e6f46a]",
    imageFirstOnDesktop: false,
  },
] as const;

function PhaseIcon({ step }: { step: string }) {
  if (step === "01") return <Compass className="h-5 w-5 sm:h-6 sm:w-6" />;
  if (step === "02") return <ShieldCheck className="h-5 w-5 sm:h-6 sm:w-6" />;
  return <HeartHandshake className="h-5 w-5 sm:h-6 sm:w-6" />;
}

export default function PhilosophicalThread() {
  const viewportConfig = { once: true, amount: "some" as const };

  return (
    <section
      id="philosophy"
      aria-labelledby="philosophy-heading"
      className="relative overflow-x-clip bg-[#F8FAF9] py-20 sm:py-28 lg:py-32"
    >
      {/* Subtle decorative thread curve in deep teal */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden opacity-45"
      >
        <svg
          className="h-full w-full text-[#067F76]/15"
          viewBox="0 0 1440 900"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M-80 180C320 360 520 90 840 460C1120 780 1240 280 1560 540"
            stroke="currentColor"
            strokeWidth="2"
            strokeDasharray="8 8"
          />
        </svg>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportConfig}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto max-w-3xl text-center"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-[#023B37]/15 bg-white px-3.5 py-1.5 shadow-xs">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-[#b9c83c]"
            />
            <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#023B37]">
              Our Philosophical Thread
            </span>
          </div>

          <h2
            id="philosophy-heading"
            className="mt-5 text-3xl font-extrabold tracking-tight text-[#023B37] sm:text-4xl lg:text-5xl"
          >
            Ariad&apos;s Thread:{" "}
            <span className="block text-[#067F76] sm:inline">
              Navigating Life&apos;s Maze
            </span>
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base lg:text-lg">
            In classical mythology, the golden thread given to Theseus guided
            him safely out of the labyrinth. We believe understanding and
            support work the same way — a gentle, steady thread that helps
            families and individuals find clarity and move forward through
            life&apos;s challenges.
          </p>
        </motion.div>

        {/* Three Balanced Phase Rows */}
        <div className="mt-12 space-y-6 sm:mt-16 sm:space-y-8">
          {phases.map((phase, index) => (
            <motion.article
              key={phase.step}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewportConfig}
              transition={{
                duration: 0.65,
                delay: index * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className={`group grid overflow-hidden rounded-3xl border shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl lg:grid-cols-12 ${phase.surface}`}
            >
              {/* Text Column */}
              <div
                className={`flex flex-col justify-between p-6 sm:p-10 lg:col-span-7 lg:p-12 ${
                  phase.imageFirstOnDesktop ? "lg:order-2" : "lg:order-1"
                }`}
              >
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-white backdrop-blur-xs sm:h-12 sm:w-12">
                      <PhaseIcon step={phase.step} />
                    </div>
                    <span
                      className={`text-xs font-semibold uppercase tracking-[0.16em] ${phase.accentText}`}
                    >
                      {phase.tag}
                    </span>
                  </div>

                  <span className="font-mono text-xs tracking-widest text-white/45">
                    {phase.step} / 03
                  </span>
                </div>

                <div className="mt-8 max-w-xl space-y-3 sm:mt-10">
                  <h3 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                    {phase.step}. {phase.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-white/85 sm:text-base">
                    {phase.description}
                  </p>
                </div>
              </div>

              {/* Image Column */}
              <div
                className={`relative min-h-[240px] overflow-hidden sm:min-h-[300px] lg:col-span-5 lg:min-h-[340px] ${
                  phase.imageFirstOnDesktop ? "lg:order-1" : "lg:order-2"
                }`}
              >
                <Image
                  src={phase.image}
                  alt={phase.alt}
                  fill
                  unoptimized
                  className="object-cover object-[50%_25%] transition-transform duration-700 ease-out group-hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 42vw"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#022624]/75 via-[#022624]/20 to-transparent"
                />
                <div className="absolute right-4 bottom-4 left-4 flex items-center justify-between sm:right-6 sm:bottom-6 sm:left-6">
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#072629]/75 px-3.5 py-1.5 text-[11px] font-medium tracking-wide text-white backdrop-blur-md">
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-[#e6f46a]"
                    />
                    {phase.badge}
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
