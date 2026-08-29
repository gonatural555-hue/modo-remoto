"use client";

import { useEffect, type RefObject } from "react";
import { clamp01 } from "@/components/modo-remoto/motion/motionUtils";
import { computeHeroExitVars, isHeroExiting } from "@/lib/heroScrollExit";

type HeroDesktopScrollExitOptions = {
  disabled?: boolean;
  stickyVh?: number;
};

/** Progreso sticky del Hero desktop + variables eased para salida cinematográfica. */
export function useHeroDesktopScrollExit(
  ref: RefObject<HTMLElement | null>,
  options: HeroDesktopScrollExitOptions = {},
) {
  const { disabled = false, stickyVh = 1 } = options;

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const applyVars = (progress: number) => {
      const vars = computeHeroExitVars(progress);
      for (const [key, value] of Object.entries(vars)) {
        node.style.setProperty(key, value);
      }
      if (isHeroExiting(progress)) {
        node.dataset.heroExiting = "true";
      } else {
        delete node.dataset.heroExiting;
      }

      const exitBg = Number(vars["--mr-hero-exit-bg"] ?? 0);
      const root = document.querySelector(".mode-remote-root");
      if (root instanceof HTMLElement) {
        if (exitBg >= 0.86) {
          root.dataset.mrHeroHandoffReady = "true";
        } else {
          delete root.dataset.mrHeroHandoffReady;
        }
      }
    };

    if (disabled) {
      applyVars(0);
      const root = document.querySelector(".mode-remote-root");
      if (root instanceof HTMLElement) {
        delete root.dataset.mrHeroHandoffReady;
      }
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
      applyVars(progress);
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
      { rootMargin: "10% 0px 10% 0px", threshold: 0 },
    );

    observer.observe(node);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    document.addEventListener("visibilitychange", schedule);
    applyVars(0);
    schedule();

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      document.removeEventListener("visibilitychange", schedule);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, [disabled, ref, stickyVh]);
}
