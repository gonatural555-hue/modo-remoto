"use client";

import { useEffect, type RefObject } from "react";
import { clamp01 } from "@/components/modo-remoto/motion/motionUtils";

type SceneScrollOptions = {
  disabled?: boolean;
  /** Altura sticky en unidades de viewport (default 1 = 100vh) */
  stickyVh?: number;
  propertyName?: string;
  onProgress?: (progress: number) => void;
};

/** Progreso 0→1 a través de un contenedor escena con interior sticky. */
export function useSceneScrollProgress(
  ref: RefObject<HTMLElement | null>,
  options: SceneScrollOptions = {}
) {
  const {
    disabled = false,
    stickyVh = 1,
    propertyName = "--section-progress",
    onProgress,
  } = options;

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (disabled) {
      node.style.setProperty(propertyName, "1");
      return;
    }

    let raf = 0;
    let active = false;

    const update = () => {
      raf = 0;
      const el = ref.current;
      if (!el || !active || document.visibilityState === "hidden") return;

      const rect = el.getBoundingClientRect();
      const stickyPx = (window.innerHeight || 1) * stickyVh;
      const scrollable = Math.max(el.offsetHeight - stickyPx, 1);
      const progress = clamp01(-rect.top / scrollable);
      el.style.setProperty(propertyName, progress.toFixed(4));
      onProgress?.(progress);
    };

    const schedule = () => {
      if (raf) return;
      raf = window.requestAnimationFrame(update);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        active = entry?.isIntersecting ?? false;
        if (active) schedule();
      },
      { rootMargin: "10% 0px 10% 0px", threshold: 0 }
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
  }, [disabled, onProgress, propertyName, ref, stickyVh]);
}
