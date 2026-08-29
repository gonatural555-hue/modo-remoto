export function clamp01(value: number) {
  if (Number.isNaN(value)) return 0;
  return Math.min(1, Math.max(0, value));
}

export function lerp(start: number, end: number, t: number) {
  return start + (end - start) * clamp01(t);
}

/** Progreso 0→1 mientras el elemento atraviesa el viewport con runway extra. */
export function computeScrollProgress(rect: DOMRect, runwayPx: number) {
  const viewport = window.innerHeight || 1;
  const traveled = viewport - rect.top;
  const total = viewport + runwayPx;
  return clamp01(traveled / total);
}

/** Progreso dentro de un contenedor escena (sticky runway). */
export function computeSceneProgress(
  containerRect: DOMRect,
  containerHeight: number,
  sceneRunwayVh = 1
) {
  const runwayPx = (window.innerHeight || 1) * sceneRunwayVh;
  const scrollable = Math.max(containerHeight - runwayPx, 1);
  const offset = -containerRect.top;
  return clamp01(offset / scrollable);
}

export const MR_MOTION_EASE = "cubic-bezier(0.16, 1, 0.3, 1)";
