"use client";

import { clamp01 } from "@/components/modo-remoto/motion/motionUtils";

export const DESKTOP_SCROLL_LOCK_MQ =
  "(min-width: 1024px) and (min-height: 650px) and (pointer: fine) and (hover: hover) and (prefers-reduced-motion: no-preference)";

export const SCROLL_LOCK_ENTRY_TOLERANCE_PX = 32;
export const SCROLL_LOCK_COOLDOWN_MS = 350;
export const SCROLL_LOCK_DELTA_CLAMP = 120;

/** Zona de captura del snap magnético, como fracción del viewport. */
export const SCROLL_LOCK_SNAP_CAPTURE_RATIO = 0.45;
/** Fuera de esta fracción del viewport el snap vuelve a quedar armado. */
export const SCROLL_LOCK_SNAP_REARM_RATIO = 0.62;
/** Desalineación tolerada mientras la escena está bloqueada. */
export const SCROLL_LOCK_SNAP_HOLD_TOLERANCE_PX = 24;
/**
 * Ventana en la que un scroll se considera provocado por el usuario. Fuera de
 * ella (navegación por anclas, scrollTo de terceros) el snap no interviene.
 */
export const SCROLL_LOCK_INTENT_WINDOW_MS = 400;
/** Teclas que cuentan como intención de scroll continuo. */
export const SCROLL_LOCK_INTENT_KEYS = new Set([
  "ArrowUp",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "PageUp",
  "PageDown",
  " ",
]);
export const SCROLL_LOCK_SNAP_SETTLED_PX = 2;
export const SCROLL_LOCK_SNAP_MIN_MS = 170;
export const SCROLL_LOCK_SNAP_MAX_MS = 420;

export function computeSnapDurationMs(distancePx: number): number {
  const distance = Math.abs(distancePx);
  return Math.min(
    SCROLL_LOCK_SNAP_MAX_MS,
    Math.max(SCROLL_LOCK_SNAP_MIN_MS, distance * 0.85)
  );
}

export function easeOutCubic(t: number): number {
  const clamped = Math.min(1, Math.max(0, t));
  return 1 - Math.pow(1 - clamped, 3);
}

/** Zona muerta al inicio del runway: la última slide se lee entera antes de salir. */
export const SCENE_EXIT_HOLD = 0.05;
/** La coreografía termina antes del final del runway, sin cola muerta perceptible. */
export const SCENE_EXIT_SPAN = 0.84;
/** La opacidad va detrás del movimiento: la escena se retira, no se disuelve. */
const SCENE_EXIT_FADE_DELAY = 0.12;
/** El fondo se abre algo más tarde: primero se retiran las capas, después el suelo. */
const SCENE_EXIT_BG_DELAY = 0.22;

/**
 * Respuesta inmediata al scroll con sensación de peso: mezcla un tramo lineal
 * con un smoothstep, monotónica y sin overshoot.
 */
export function easeSceneExit(t: number): number {
  const x = clamp01(t);
  return 0.32 * x + 0.68 * (x * x * (3 - 2 * x));
}

/**
 * Variables de salida de una escena con lock horizontal. `progress` es el
 * avance dentro del runway posterior al recorrido de slides.
 */
export function computeSceneExitVars(progress: number) {
  const base = clamp01(
    (progress - SCENE_EXIT_HOLD) / (SCENE_EXIT_SPAN - SCENE_EXIT_HOLD)
  );
  const fade = clamp01((base - SCENE_EXIT_FADE_DELAY) / (1 - SCENE_EXIT_FADE_DELAY));
  const bg = clamp01((base - SCENE_EXIT_BG_DELAY) / (1 - SCENE_EXIT_BG_DELAY));

  return {
    "--mr-lock-exit": base.toFixed(4),
    "--mr-lock-exit-move": easeSceneExit(base).toFixed(4),
    "--mr-lock-exit-fade": easeSceneExit(fade).toFixed(4),
    "--mr-lock-exit-bg": easeSceneExit(bg).toFixed(4),
  } as const;
}

export type ScrollLockState =
  | "idle"
  | "locked"
  | "releasing-forward"
  | "releasing-backward";

export function normalizeWheelDelta(event: WheelEvent): number {
  let delta =
    Math.abs(event.deltaY) >= Math.abs(event.deltaX) ? event.deltaY : event.deltaX;

  if (event.deltaMode === WheelEvent.DOM_DELTA_LINE) {
    delta *= 16;
  } else if (event.deltaMode === WheelEvent.DOM_DELTA_PAGE) {
    delta *= window.innerHeight || 1;
  }

  return delta;
}

export function clampDelta(delta: number, limit = SCROLL_LOCK_DELTA_CLAMP): number {
  return Math.min(limit, Math.max(-limit, delta));
}

export function readHeaderOffsetPx(fallback = 88): number {
  if (typeof document === "undefined") return fallback;

  const header = document.querySelector<HTMLElement>("[data-mr-header]");
  if (header?.dataset.mrHeaderRetracted === "true") {
    return 0;
  }
  if (header) {
    return Math.round(header.getBoundingClientRect().height + 8);
  }

  const root = document.querySelector(".mode-remote-root");
  if (!root) return fallback;

  const styles = getComputedStyle(root);
  const raw = styles.getPropertyValue("--modo-remoto-header-offset").trim();
  if (!raw) return fallback;

  if (raw.endsWith("px")) return parseFloat(raw) || fallback;
  if (raw.endsWith("rem")) {
    const rootFont = parseFloat(styles.fontSize) || 16;
    return parseFloat(raw) * rootFont;
  }

  return parseFloat(raw) || fallback;
}

export function progressToRatio(progressPx: number, maxDistance: number): number {
  if (maxDistance <= 0) return 1;
  return clamp01(progressPx / maxDistance);
}

/** Mapea progreso global [0,1] a progreso local de un segmento. */
export function mapProgress(progress: number, start: number, end: number): number {
  if (end <= start) return 0;
  const t = (progress - start) / (end - start);
  if (!Number.isFinite(t)) return 0;
  return Math.min(1, Math.max(0, t));
}

export const CREATORS_PROGRESS_TRAVEL_PX = 1080;

// Los tramos de transición son más anchos que los de permanencia para que el
// cambio de foco entre capas se perciba progresivo y no como un corte.
export const CREATORS_ACT_SEGMENTS = {
  samuel: { start: 0, end: 0.3 },
  transition: { start: 0.3, end: 0.46 },
  aguasanta: { start: 0.46, end: 0.74 },
  aguasantaExit: { start: 0.74, end: 0.88 },
  together: { start: 0.74, end: 1 },
} as const;

export function creatorsProgressToActIndex(progress: number): number {
  if (progress < CREATORS_ACT_SEGMENTS.transition.end) return 0;
  if (progress < CREATORS_ACT_SEGMENTS.together.start) return 1;
  return 2;
}

export function applyCreatorsProgressVars(el: HTMLElement, progress: number): void {
  const p = Math.min(1, Math.max(0, progress));
  el.style.setProperty("--creators-progress", String(p));
  el.style.setProperty(
    "--samuel-progress",
    String(mapProgress(p, CREATORS_ACT_SEGMENTS.samuel.start, CREATORS_ACT_SEGMENTS.samuel.end))
  );
  el.style.setProperty(
    "--transition-progress",
    String(mapProgress(p, CREATORS_ACT_SEGMENTS.transition.start, CREATORS_ACT_SEGMENTS.transition.end))
  );
  el.style.setProperty(
    "--aguasanta-progress",
    String(mapProgress(p, CREATORS_ACT_SEGMENTS.aguasanta.start, CREATORS_ACT_SEGMENTS.aguasanta.end))
  );
  el.style.setProperty(
    "--together-progress",
    String(mapProgress(p, CREATORS_ACT_SEGMENTS.together.start, CREATORS_ACT_SEGMENTS.together.end))
  );
  el.style.setProperty(
    "--aguasanta-exit-progress",
    String(mapProgress(p, CREATORS_ACT_SEGMENTS.aguasantaExit.start, CREATORS_ACT_SEGMENTS.aguasantaExit.end))
  );
}
