"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

type AboutRevealProps = {
  children: ReactNode;
  className?: string;
  delayMs?: number;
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

export default function AboutReveal({
  children,
  className,
  delayMs = 0,
}: AboutRevealProps) {
  const reducedMotion = usePrefersReducedMotion();
  const [visible, setVisible] = useState(false);
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (reducedMotion) {
      setVisible(true);
      return;
    }

    const node = rootRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting || entry.intersectionRatio > 0.12) {
          setVisible(true);
          observer.disconnect();
        }
      },
      {
        threshold: [0, 0.08, 0.12, 0.2],
        rootMargin: "0px 0px -8% 0px",
      }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [reducedMotion]);

  return (
    <div
      ref={rootRef}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translate3d(0,0,0)" : "translate3d(0,26px,0)",
        transitionProperty: "opacity, transform",
        transitionDuration: reducedMotion ? "0ms" : "1100ms",
        transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)",
        transitionDelay: reducedMotion ? "0ms" : `${delayMs}ms`,
      }}
    >
      {children}
    </div>
  );
}
