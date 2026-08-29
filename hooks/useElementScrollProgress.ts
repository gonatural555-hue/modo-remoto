"use client";

import { useEffect, type RefObject } from "react";
import { clamp01, computeScrollProgress } from "@/components/modo-remoto/motion/motionUtils";

type ScrollProgressOptions = {
  disabled?: boolean;
  /** Multiplicador de altura del elemento como runway de scroll */
  runway?: number;
  /** Nombre de la CSS custom property (default: --scroll-progress) */
  propertyName?: string;
};

export function useElementScrollProgress(
  ref: RefObject<HTMLElement | null>,
  options: ScrollProgressOptions = {}
) {
  const { disabled = false, runway = 1, propertyName = "--scroll-progress" } = options;

  useEffect(() => {
    if (disabled) {
      ref.current?.style.setProperty(propertyName, "1");
      return;
    }

    const node = ref.current;
    if (!node) return;

    let raf = 0;
    let active = false;

    const update = () => {
      raf = 0;
      const el = ref.current;
      if (!el) return;
      if (!active || document.visibilityState === "hidden") return;

      const rect = el.getBoundingClientRect();
      const runwayPx = rect.height * runway;
      const progress = computeScrollProgress(rect, runwayPx);
      el.style.setProperty(propertyName, clamp01(progress).toFixed(4));
    };

    const schedule = () => {
      if (raf) return;
      raf = window.requestAnimationFrame(update);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        active = entry?.isIntersecting ?? false;
        if (active) {
          schedule();
        } else {
          const el = ref.current;
          if (!el) return;
          const rect = el.getBoundingClientRect();
          const progress = rect.bottom < 0 ? 1 : 0;
          el.style.setProperty(propertyName, progress.toFixed(4));
        }
      },
      { rootMargin: "15% 0px 15% 0px", threshold: 0 }
    );

    observer.observe(node);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    document.addEventListener("visibilitychange", schedule);
    schedule();

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      document.removeEventListener("visibilitychange", schedule);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, [disabled, propertyName, runway, ref]);
}
