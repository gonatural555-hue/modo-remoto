"use client";

import { useRef } from "react";
import { ScrollRevealText } from "@/components/modo-remoto/motion/ScrollRevealText";
import { MODE_REMOTE_SOLUTION } from "@/data/modeRemoteContent";
import { useElementScrollProgress } from "@/hooks/useElementScrollProgress";
import { usePrefersReducedMotion } from "@/components/modo-remoto/usePrefersReducedMotion";

export default function SolutionTransition() {
  const reduceMotion = usePrefersReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  useElementScrollProgress(sectionRef, { disabled: reduceMotion, runway: 0.6 });

  const fullTitle = `${MODE_REMOTE_SOLUTION.titleLine1} ${MODE_REMOTE_SOLUTION.titleLine2}`;

  return (
    <section
      ref={sectionRef}
      // Su encuadre es el final del runway de salida de la escena anterior.
      data-mr-snap="start"
      className="mr-scroll-scene relative overflow-hidden pt-20 pb-24 sm:pt-24 sm:pb-28 lg:py-32"
      aria-labelledby="solution-transition-heading"
      style={{
        background: reduceMotion
          ? "var(--color-mr-warm-white, #F7F4EE)"
          : `linear-gradient(
              to bottom,
              rgb(17 17 15 / calc(0.1 - var(--scroll-progress) * 0.1)) 0%,
              rgb(247 244 238 / calc(0.72 + var(--scroll-progress) * 0.28)) 55%,
              rgb(247 244 238) 100%
            )`,
      }}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-70"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(circle at 15% 20%, rgba(121,199,232,0.22), transparent 42%), radial-gradient(circle at 85% 70%, rgba(53,107,85,0.12), transparent 38%)",
          opacity: reduceMotion ? 1 : "calc(0.35 + var(--scroll-progress) * 0.65)",
        }}
      />

      <div
        className="pointer-events-none absolute left-1/2 top-1/2 -z-0 h-32 w-32 -translate-x-1/2 -translate-y-1/2 rounded-full bg-mr-tropical-green/20 blur-2xl lg:h-48 lg:w-48"
        aria-hidden="true"
        style={{
          transform: reduceMotion
            ? undefined
            : `translate(-50%, -50%) scale(calc(0.6 + var(--scroll-progress) * 2.5))`,
          opacity: reduceMotion ? 0.3 : "calc(var(--scroll-progress) * 0.35)",
        }}
      />

      <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <ScrollRevealText
          as="h2"
          id="solution-transition-heading"
          text={fullTitle}
          lines={[MODE_REMOTE_SOLUTION.titleLine1, MODE_REMOTE_SOLUTION.titleLine2]}
          className="font-mr-display text-[clamp(2rem,5.5vw,3.75rem)] font-semibold leading-[1.02] tracking-[-0.03em] text-mr-soft-black"
          lineClassName="block"
          staggerMs={90}
        />

        <ScrollRevealText
          text={MODE_REMOTE_SOLUTION.description}
          className="mx-auto mt-8 max-w-2xl text-base leading-relaxed text-mr-soft-black/72 sm:text-lg"
          staggerMs={40}
          mode="line"
        />

        <p className="mt-6 font-mr-accent text-[clamp(1.75rem,4vw,2.5rem)] text-mr-tropical-green">
          {MODE_REMOTE_SOLUTION.handwritten}
        </p>
      </div>
    </section>
  );
}
