"use client";

import { useMemo } from "react";
import { usePrefersReducedMotion } from "@/components/modo-remoto/usePrefersReducedMotion";

type HeroTitleWordsProps = {
  lines: readonly [string, string];
  baseDelayMs?: number;
  className?: string;
};

export default function HeroTitleWords({
  lines,
  baseDelayMs = 680,
  className = "",
}: HeroTitleWordsProps) {
  const reduceMotion = usePrefersReducedMotion();

  const words = useMemo(() => {
    let index = 0;
    return lines.map((line, lineIndex) =>
      line.split(" ").map((word) => ({
        word,
        lineIndex,
        delayMs: baseDelayMs + index++ * 100,
      }))
    );
  }, [baseDelayMs, lines]);

  return (
    <h1
      id="mode-remote-hero-heading"
      className={[
        "font-mr-display text-[clamp(2.35rem,5.8vw,4.35rem)] font-semibold leading-[0.98] tracking-[-0.04em] [text-wrap:balance] lg:text-[clamp(2.5rem,4.2vw,4.1rem)]",
        className,
      ].join(" ")}
    >
      {words.map((lineWords, lineIndex) => (
        <span key={lineIndex} className={lineIndex === 0 ? "block" : "mt-1 block"}>
          {lineWords.map(({ word, delayMs }, wordIndex) => (
            <span
              key={`${lineIndex}-${wordIndex}-${word}`}
              className={[
                "mr-hero-v3__word mr-1 inline-block sm:mr-1.5",
                reduceMotion ? "opacity-100" : "",
              ].join(" ")}
              style={
                reduceMotion
                  ? undefined
                  : { animationDelay: `${delayMs}ms`, animationFillMode: "forwards" }
              }
            >
              {word}
            </span>
          ))}
        </span>
      ))}
    </h1>
  );
}
