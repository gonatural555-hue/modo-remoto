import { clamp01 } from "@/components/modo-remoto/motion/motionUtils";

/** Zona muerta mínima: la escena reacciona casi con el primer píxel de scroll. */
export const HERO_EXIT_HOLD = 0.015;

/** Arranque inmediato con cola larga: da peso sin retrasar la reacción. */
export function easeOutCinematic(value: number) {
  const t = clamp01(value);
  return 1 - (1 - t) ** 3;
}

function staggeredExit(base: number, delay: number) {
  const delayed = clamp01((base - delay) / (1 - delay));
  return easeOutCinematic(delayed);
}

export function computeHeroExitVars(progress: number) {
  const base = clamp01((progress - HERO_EXIT_HOLD) / (1 - HERO_EXIT_HOLD));

  return {
    "--mr-hero-progress": progress.toFixed(4),
    "--mr-hero-exit": base.toFixed(4),
    "--mr-hero-exit-title": staggeredExit(base, 0).toFixed(4),
    "--mr-hero-exit-copy": staggeredExit(base, 0.07).toFixed(4),
    "--mr-hero-exit-media": staggeredExit(base, 0.1).toFixed(4),
    "--mr-hero-exit-bg": staggeredExit(base, 0.3).toFixed(4),
  } as const;
}

export function isHeroExiting(progress: number) {
  return progress > HERO_EXIT_HOLD + 0.06;
}
