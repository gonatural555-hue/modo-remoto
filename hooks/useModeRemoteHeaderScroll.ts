"use client";

import { useEffect, useState, type RefObject } from "react";

export type HeaderTheme = "hero" | "solid";

type HeaderScrollState = {
  retracted: boolean;
  theme: HeaderTheme;
};

/**
 * Header fijo sobre el Hero. Al entrar en la segunda sección (#problema)
 * desaparece por completo y no vuelve mid-funnel.
 */
const HIDE_START = 0.55;

function clamp01(value: number): number {
  if (value < 0) return 0;
  if (value > 1) return 1;
  return value;
}

function easeOut(t: number): number {
  return 1 - (1 - t) * (1 - t);
}

function readHeroExitProgress(): number {
  const hero = document.querySelector<HTMLElement>("[data-mr-hero]");
  if (!hero) return 1;

  const rect = hero.getBoundingClientRect();
  const viewport = window.innerHeight || 1;
  const runway = Math.max(rect.height - viewport, viewport * 0.5);

  return clamp01(-rect.top / runway);
}

function isSecondSectionActive(): boolean {
  const pain = document.querySelector<HTMLElement>("#problema");
  if (pain) {
    return pain.getBoundingClientRect().top <= 12;
  }

  const hero = document.querySelector<HTMLElement>("[data-mr-hero]");
  if (!hero) return true;
  return hero.getBoundingClientRect().bottom <= 8;
}

export function useModeRemoteHeaderScroll(
  headerRef?: RefObject<HTMLElement | null>
): HeaderScrollState {
  const [retracted, setRetracted] = useState(false);
  const [theme, setTheme] = useState<HeaderTheme>("hero");

  useEffect(() => {
    let raf = 0;
    let lastRetracted: boolean | null = null;
    let lastTheme: HeaderTheme | null = null;

    const update = () => {
      raf = 0;

      const node =
        headerRef?.current ??
        document.querySelector<HTMLElement>("[data-mr-header]");
      if (!node) return;

      const exit = readHeroExitProgress();
      const secondSection = isSecondSectionActive();
      const shouldHide = secondSection || exit >= HIDE_START;

      // Solo se oculta hacia arriba; nunca “baja” de nuevo mid-funnel.
      const retreat = shouldHide
        ? 1
        : exit <= 0.35
          ? 0
          : easeOut(clamp01((exit - 0.35) / (HIDE_START - 0.35)));

      node.style.setProperty("--mr-header-retreat", retreat.toFixed(4));

      const nextRetracted = shouldHide;
      const nextTheme: HeaderTheme = "hero";

      const root = document.querySelector<HTMLElement>(".mode-remote-root");
      if (root) {
        if (nextRetracted) {
          root.style.setProperty("--modo-remoto-header-offset", "0px");
        } else {
          root.style.removeProperty("--modo-remoto-header-offset");
        }
      }

      if (lastRetracted !== nextRetracted) {
        lastRetracted = nextRetracted;
        setRetracted(nextRetracted);
      }
      if (lastTheme !== nextTheme) {
        lastTheme = nextTheme;
        setTheme(nextTheme);
      }
    };

    const schedule = () => {
      if (raf) return;
      raf = window.requestAnimationFrame(update);
    };

    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });

    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (raf) window.cancelAnimationFrame(raf);
      const root = document.querySelector<HTMLElement>(".mode-remote-root");
      root?.style.removeProperty("--modo-remoto-header-offset");
    };
  }, [headerRef]);

  return { retracted, theme };
}
