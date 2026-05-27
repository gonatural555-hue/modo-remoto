"use client";

import { useEffect, useRef } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

/** Aprox. exponential ease-out, pausada y con buen freno al final. */
const EASE_EXPO_OUT = (t: number) =>
  t >= 1 ? 1 : 1 - Math.pow(2, -8 * t);

/**
 * Scroll global con Lenis (rAF, cleanup, sin instancia si prefers-reduced-motion).
 * Sustituye a la lógica anterior: un solo smooth scroll.
 */
export default function SmoothScrollProvider() {
  const rafId = useRef<number | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const lenis = new Lenis({
      duration: 1.4,
      easing: EASE_EXPO_OUT,
      smoothWheel: true,
      syncTouch: false,
      wheelMultiplier: 0.9,
      touchMultiplier: 0.92,
      stopInertiaOnNavigate: true,
    });

    const raf = (time: number) => {
      lenis.raf(time);
      rafId.current = requestAnimationFrame(raf);
    };

    rafId.current = requestAnimationFrame(raf);

    return () => {
      if (rafId.current) {
        cancelAnimationFrame(rafId.current);
        rafId.current = null;
      }
      lenis.destroy();
    };
  }, []);

  return null;
}
