"use client";

import { useEffect, useMemo, useRef, useState } from "react";

type AnimatedWordsTitleProps = {
  text: string;
  direction: "left" | "right";
  className?: string;
};

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  return reduced;
}

export default function AnimatedWordsTitle({
  text,
  direction,
  className,
}: AnimatedWordsTitleProps) {
  const reduceMotion = usePrefersReducedMotion();
  const [revealed, setRevealed] = useState(false);
  const rootRef = useRef<HTMLSpanElement | null>(null);

  const words = useMemo(() => text.trim().split(/\s+/), [text]);
  const fromX = direction === "left" ? -20 : 20;
  const isVisible = reduceMotion || revealed;

  useEffect(() => {
    if (reduceMotion || revealed) return;
    const node = rootRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting || entry.intersectionRatio > 0.2) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      {
        threshold: [0, 0.1, 0.2, 0.35],
        rootMargin: "0px 0px -6% 0px",
      }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [reduceMotion, revealed]);

  return (
    <span
      ref={rootRef}
      className={className}
      aria-label={text}
      role="text"
    >
      {words.map((word, i) => (
        <span
          key={`${word}-${i}`}
          aria-hidden="true"
          className="inline-block whitespace-pre will-change-transform"
          style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? "translate3d(0,0,0)" : `translate3d(${fromX}px,0,0)`,
            transitionProperty: "opacity, transform",
            transitionDuration: reduceMotion ? "0ms" : "1240ms",
            transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)",
            transitionDelay: reduceMotion ? "0ms" : `${i * 220}ms`,
          }}
        >
          {word}
          {i < words.length - 1 ? "\u00A0" : ""}
        </span>
      ))}
    </span>
  );
}

