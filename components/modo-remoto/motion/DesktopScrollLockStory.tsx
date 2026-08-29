"use client";

import {
  Children,
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { ScrollProgressIndicator } from "@/components/modo-remoto/motion/ScrollProgressIndicator";
import { clamp01 } from "@/components/modo-remoto/motion/motionUtils";
import {
  clampDelta,
  computeSceneExitVars,
  computeSnapDurationMs,
  easeOutCubic,
  normalizeWheelDelta,
  progressToRatio,
  readHeaderOffsetPx,
  SCROLL_LOCK_COOLDOWN_MS,
  SCROLL_LOCK_DELTA_CLAMP,
  SCROLL_LOCK_ENTRY_TOLERANCE_PX,
  SCROLL_LOCK_INTENT_KEYS,
  SCROLL_LOCK_INTENT_WINDOW_MS,
  SCROLL_LOCK_SNAP_CAPTURE_RATIO,
  SCROLL_LOCK_SNAP_HOLD_TOLERANCE_PX,
  SCROLL_LOCK_SNAP_REARM_RATIO,
  SCROLL_LOCK_SNAP_SETTLED_PX,
  type ScrollLockState,
} from "@/components/modo-remoto/motion/scrollLockUtils";
import {
  isScrollLockAvailable,
  releaseScrollLock,
  requestScrollLock,
} from "@/lib/sectionScrollLock";

export type DesktopScrollLockStoryProps = {
  lockId: string;
  children: ReactNode;
  itemCount: number;
  enabled?: boolean;
  ariaLabel?: string;
  panelWidth?: string;
  panelHeight?: string;
  panelGap?: string;
  trackPaddingStart?: number | string;
  trackPaddingEnd?: number | string;
  sensitivity?: number;
  exitThreshold?: number;
  className?: string;
  trackClassName?: string;
  header?: ReactNode;
  footer?: ReactNode;
  /**
   * Columna fija a la izquierda del track. Cuando se define, la escena pasa a
   * composición en dos columnas en lugar de encabezado + track.
   */
  aside?: ReactNode;
  showProgress?: boolean;
  /** Tono del indicador de progreso según la superficie que lo contiene. */
  progressTone?: "dark" | "light";
  /**
   * Alinea la escena al viewport (snap magnético) antes de habilitar el
   * recorrido horizontal, en ambas direcciones de entrada.
   */
  snapToViewport?: boolean;
  /**
   * Al detenerse el input, remata el recorrido en la posición de la slide más
   * cercana para que cada panel quede encuadrado como escena individual.
   */
  panelSnap?: boolean;
  /**
   * Publica `--mr-lock-exit*` a partir del runway posterior al recorrido, para
   * que la escena se desarme con el scroll y revele la sección siguiente.
   */
  sceneExit?: boolean;
  onActiveIndexChange?: (index: number) => void;
  onComplete?: () => void;
  verticalFallbackClassName?: string;
};

const KEYBOARD_STEP = 48;

/**
 * Tramo (px) durante el cual una card se desvanece justo antes de quedar
 * completamente tapada por la columna fija. Solo aplica en layout partido.
 */
const COVER_FADE_PX = 260;

/** Con la salida más avanzada que esto, el snap no recaptura la escena. */
const SCENE_EXIT_SNAP_GUARD = 0.22;

/** Silencio de input (ms) tras el cual el track remata en la slide más cercana. */
const PANEL_SETTLE_IDLE_MS = 150;

export default function DesktopScrollLockStory({
  lockId,
  children,
  itemCount,
  enabled = true,
  ariaLabel,
  panelWidth = "clamp(720px, 78vw, 1160px)",
  panelHeight = "clamp(400px, 60vh, 650px)",
  panelGap = "clamp(24px, 3vw, 52px)",
  trackPaddingStart = 40,
  trackPaddingEnd = 64,
  sensitivity = 1,
  exitThreshold = 140,
  className = "",
  trackClassName = "",
  header,
  footer,
  aside,
  showProgress = true,
  progressTone = "dark",
  snapToViewport = false,
  panelSnap = false,
  sceneExit = false,
  onActiveIndexChange,
  onComplete,
  verticalFallbackClassName = "flex flex-col gap-6",
}: DesktopScrollLockStoryProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackAreaRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const asideRef = useRef<HTMLDivElement>(null);
  const panelsRef = useRef<(HTMLDivElement | null)[]>([]);

  const progressPxRef = useRef(0);
  const maxDistanceRef = useRef(0);
  const panelCentersRef = useRef<number[]>([]);
  const panelRightsRef = useRef<number[]>([]);
  /** Borde derecho de la columna fija: a partir de ahí la card queda tapada. */
  const coverEdgeRef = useRef(0);
  const lockStateRef = useRef<ScrollLockState>("idle");
  const exitAccumulatorRef = useRef(0);
  const lastWheelDirectionRef = useRef(0);
  const cooldownUntilRef = useRef(0);
  const completedRef = useRef(false);
  const rafRef = useRef(0);
  const intersectingRef = useRef(false);
  const enabledRef = useRef(enabled);

  const sceneExitRef = useRef(sceneExit);
  const exitProgressRef = useRef(0);

  const panelSnapRef = useRef(panelSnap);
  /** Progreso (px) en el que cada panel queda encuadrado. */
  const panelSnapTargetsRef = useRef<number[]>([]);
  const settleTimerRef = useRef(0);
  const settleRafRef = useRef(0);

  const snapEnabledRef = useRef(snapToViewport);
  const snapRafRef = useRef(0);
  const isSnappingRef = useRef(false);
  const snapArmedRef = useRef(true);
  const lastScrollYRef = useRef(0);
  const lastIntentAtRef = useRef(0);

  const [activeIndex, setActiveIndex] = useState(0);
  const [displayProgress, setDisplayProgress] = useState(0);
  const [isLocked, setIsLocked] = useState(false);

  const onCompleteRef = useRef(onComplete);
  const onActiveRef = useRef(onActiveIndexChange);

  useEffect(() => {
    onCompleteRef.current = onComplete;
    onActiveRef.current = onActiveIndexChange;
  });

  useEffect(() => {
    enabledRef.current = enabled;
  }, [enabled]);

  useEffect(() => {
    snapEnabledRef.current = snapToViewport;
  }, [snapToViewport]);

  useEffect(() => {
    sceneExitRef.current = sceneExit;
  }, [sceneExit]);

  useEffect(() => {
    panelSnapRef.current = panelSnap;
  }, [panelSnap]);

  /**
   * Salida de escena ligada al scroll: el runway posterior al recorrido
   * horizontal alimenta las variables que retiran el panel y las slides.
   * Es reversible por construcción (deriva de la geometría, no de eventos).
   */
  const applySceneExit = useCallback(() => {
    const section = sectionRef.current;
    if (!section) return;

    if (!sceneExitRef.current) {
      exitProgressRef.current = 0;
      return;
    }

    const runway = Math.max(
      section.offsetHeight - (window.innerHeight || 1),
      1
    );
    const progress = clamp01(-section.getBoundingClientRect().top / runway);
    exitProgressRef.current = progress;

    const vars = computeSceneExitVars(progress);
    for (const [key, value] of Object.entries(vars)) {
      section.style.setProperty(key, value);
    }

    if (progress > 0.55) {
      section.dataset.sceneExiting = "true";
    } else {
      delete section.dataset.sceneExiting;
    }
  }, []);

  const applyTransform = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;

    const progress = progressPxRef.current;
    track.style.setProperty("--locked-horizontal-x", `${-progress}px`);

    // Cobertura por la columna fija: la card se apaga en el último tramo
    // antes de quedar físicamente oculta detrás del panel.
    const coverEdge = coverEdgeRef.current;
    if (coverEdge <= 0) return;

    const rights = panelRightsRef.current;
    panelsRef.current.forEach((panel, index) => {
      const right = rights[index];
      if (!panel || right === undefined) return;

      const onScreenRight = right - progress;
      // Empieza a apagarse solo cuando el borde derecho ya entró bajo el panel.
      const cover = clamp01((coverEdge - onScreenRight) / COVER_FADE_PX);
      panel.style.setProperty("--mr-panel-cover", cover.toFixed(3));
    });
  }, []);

  const scheduleTransform = useCallback(() => {
    if (rafRef.current) return;
    rafRef.current = window.requestAnimationFrame(() => {
      rafRef.current = 0;
      applyTransform();
      const max = maxDistanceRef.current;
      setDisplayProgress(progressToRatio(progressPxRef.current, max));
    });
  }, [applyTransform]);

  const updateActiveIndex = useCallback(() => {
    const centers = panelCentersRef.current;
    const trackArea = trackAreaRef.current;
    if (!centers.length || !trackArea) return;

    // El centro útil es el de la zona no tapada por la columna fija.
    const coverEdge = coverEdgeRef.current;
    const viewportCenter =
      progressPxRef.current + coverEdge + (trackArea.clientWidth - coverEdge) / 2;
    let closest = 0;
    let closestDist = Infinity;

    centers.forEach((center, index) => {
      const dist = Math.abs(center - viewportCenter);
      if (dist < closestDist) {
        closestDist = dist;
        closest = index;
      }
    });

    setActiveIndex((prev) => {
      if (prev !== closest) {
        onActiveRef.current?.(closest);
        return closest;
      }
      return prev;
    });
  }, []);

  const measure = useCallback(() => {
    const trackArea = trackAreaRef.current;
    const track = trackRef.current;
    if (!trackArea || !track) return;

    const visibleWidth = trackArea.clientWidth;
    const trackWidth = track.scrollWidth;
    maxDistanceRef.current = Math.max(0, trackWidth - visibleWidth);

    // En layout partido el track ocupa todo el ancho y la columna fija lo
    // cubre: su ancho es el borde a partir del cual la card queda oculta.
    coverEdgeRef.current = asideRef.current?.offsetWidth ?? 0;

    const centers: number[] = [];
    const rights: number[] = [];
    panelsRef.current.forEach((panel, index) => {
      if (!panel) return;
      centers[index] = panel.offsetLeft + panel.offsetWidth / 2;
      rights[index] = panel.offsetLeft + panel.offsetWidth;
    });
    panelCentersRef.current = centers;
    panelRightsRef.current = rights;

    // Cada panel queda en el mismo hueco que el primero: el recorrido se
    // remata donde su borde izquierdo coincide con el del panel inicial.
    const firstLeft = panelsRef.current[0]?.offsetLeft ?? 0;
    panelSnapTargetsRef.current = panelsRef.current.map((panel) =>
      Math.min(
        maxDistanceRef.current,
        Math.max(0, (panel?.offsetLeft ?? 0) - firstLeft)
      )
    );

    progressPxRef.current = Math.min(progressPxRef.current, maxDistanceRef.current);
    applyTransform();
    updateActiveIndex();
    applySceneExit();
  }, [applySceneExit, applyTransform, updateActiveIndex]);

  const cancelSnap = useCallback(() => {
    if (snapRafRef.current) {
      window.cancelAnimationFrame(snapRafRef.current);
      snapRafRef.current = 0;
    }
    isSnappingRef.current = false;
  }, []);

  const cancelSettle = useCallback(() => {
    if (settleTimerRef.current) {
      window.clearTimeout(settleTimerRef.current);
      settleTimerRef.current = 0;
    }
    if (settleRafRef.current) {
      window.cancelAnimationFrame(settleRafRef.current);
      settleRafRef.current = 0;
    }
  }, []);

  /** Interpola el track hasta encuadrar la slide más cercana. */
  const runSettle = useCallback(() => {
    const targets = panelSnapTargetsRef.current;
    if (!targets.length || lockStateRef.current !== "locked") return;

    const from = progressPxRef.current;
    let target = targets[0];
    let bestDist = Infinity;
    targets.forEach((candidate) => {
      const dist = Math.abs(candidate - from);
      if (dist < bestDist) {
        bestDist = dist;
        target = candidate;
      }
    });

    const distance = target - from;
    if (Math.abs(distance) < 2) return;

    const duration = Math.min(560, Math.max(260, Math.abs(distance) * 0.55));
    const startedAt = performance.now();

    const step = (now: number) => {
      const t = clamp01((now - startedAt) / duration);
      progressPxRef.current = from + distance * easeOutCubic(t);
      applyTransform();
      updateActiveIndex();
      setDisplayProgress(
        progressToRatio(progressPxRef.current, maxDistanceRef.current)
      );

      if (t < 1) {
        settleRafRef.current = window.requestAnimationFrame(step);
        return;
      }
      settleRafRef.current = 0;
    };

    settleRafRef.current = window.requestAnimationFrame(step);
  }, [applyTransform, updateActiveIndex]);

  const scheduleSettle = useCallback(() => {
    if (!panelSnapRef.current) return;
    cancelSettle();
    settleTimerRef.current = window.setTimeout(runSettle, PANEL_SETTLE_IDLE_MS);
  }, [cancelSettle, runSettle]);

  /** Interpola el scroll hasta que el top de la escena coincida con el viewport. */
  const alignToViewport = useCallback(() => {
    const section = sectionRef.current;
    if (!section) return;

    if (snapRafRef.current) {
      window.cancelAnimationFrame(snapRafRef.current);
      snapRafRef.current = 0;
    }

    const startY = window.scrollY;
    const targetY = Math.max(0, startY + section.getBoundingClientRect().top);
    const distance = targetY - startY;

    if (Math.abs(distance) <= SCROLL_LOCK_SNAP_SETTLED_PX) {
      isSnappingRef.current = false;
      return;
    }

    const duration = computeSnapDurationMs(distance);
    const startedAt = performance.now();
    isSnappingRef.current = true;

    const step = (now: number) => {
      const elapsed = (now - startedAt) / duration;
      const nextY = startY + distance * easeOutCubic(elapsed);
      // `behavior: instant` evita pelear con el `scroll-behavior: smooth` global.
      window.scrollTo({ top: nextY, behavior: "instant" });

      if (elapsed < 1) {
        snapRafRef.current = window.requestAnimationFrame(step);
        return;
      }

      snapRafRef.current = 0;
      isSnappingRef.current = false;
      lastScrollYRef.current = window.scrollY;
    };

    snapRafRef.current = window.requestAnimationFrame(step);
  }, []);

  const releaseLock = useCallback(
    (next: "releasing-forward" | "releasing-backward") => {
      const section = sectionRef.current;
      const track = trackRef.current;

      lockStateRef.current = next;
      cancelSnap();
      cancelSettle();
      setIsLocked(false);
      section?.removeAttribute("data-scroll-locked");
      track?.removeAttribute("data-active");
      track?.style.removeProperty("will-change");
      releaseScrollLock(lockId);
      exitAccumulatorRef.current = 0;
      lastWheelDirectionRef.current = 0;
      cooldownUntilRef.current = Date.now() + SCROLL_LOCK_COOLDOWN_MS;

      if (
        next === "releasing-forward" &&
        !completedRef.current &&
        progressPxRef.current >= maxDistanceRef.current - 1
      ) {
        completedRef.current = true;
        onCompleteRef.current?.();
      }

      window.setTimeout(() => {
        if (lockStateRef.current === next) {
          lockStateRef.current = "idle";
        }
      }, SCROLL_LOCK_COOLDOWN_MS);
    },
    [cancelSettle, cancelSnap, lockId]
  );

  const cleanupDom = useCallback(() => {
    const section = sectionRef.current;
    const track = trackRef.current;

    lockStateRef.current = "idle";
    cancelSnap();
    cancelSettle();
    section?.removeAttribute("data-scroll-locked");
    track?.removeAttribute("data-active");
    track?.style.removeProperty("will-change");
    releaseScrollLock(lockId);
    exitAccumulatorRef.current = 0;
    lastWheelDirectionRef.current = 0;

    if (rafRef.current) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    }
  }, [cancelSettle, cancelSnap, lockId]);

  const cleanupLock = useCallback(() => {
    cleanupDom();
    setIsLocked(false);
  }, [cleanupDom]);

  const tryActivateLock = useCallback(
    (delta: number): boolean => {
      if (!enabledRef.current) return false;
      if (Date.now() < cooldownUntilRef.current) return false;
      if (lockStateRef.current !== "idle") return false;
      if (!intersectingRef.current) return false;
      if (!isScrollLockAvailable(lockId)) return false;
      // Mientras la escena está saliendo, el scroll manda: no la recapturamos.
      if (exitProgressRef.current > SCENE_EXIT_SNAP_GUARD) return false;

      const section = sectionRef.current;
      if (!section) return false;

      const rect = section.getBoundingClientRect();
      const headerOffset = readHeaderOffsetPx();
      const inZone =
        rect.top <= headerOffset + SCROLL_LOCK_ENTRY_TOLERANCE_PX &&
        rect.bottom > headerOffset + 120;

      if (!inZone) return false;

      const max = maxDistanceRef.current;
      const scrollingDown = delta > 0;

      if (scrollingDown) {
        if (progressPxRef.current >= max - 1) return false;
      } else {
        const enteringFromBelow =
          rect.bottom <= window.innerHeight + SCROLL_LOCK_ENTRY_TOLERANCE_PX;
        if (progressPxRef.current <= 1) {
          if (enteringFromBelow) {
            progressPxRef.current = max;
            applyTransform();
            updateActiveIndex();
          } else {
            return false;
          }
        }
      }

      if (!requestScrollLock(lockId)) return false;

      lockStateRef.current = "locked";
      setIsLocked(true);
      section.setAttribute("data-scroll-locked", "true");
      trackRef.current?.setAttribute("data-active", "true");
      trackRef.current?.style.setProperty("will-change", "transform");

      // Cualquier activación del lock termina con la escena encajada.
      if (snapEnabledRef.current) {
        snapArmedRef.current = false;
        alignToViewport();
      }
      return true;
    },
    [alignToViewport, applyTransform, lockId, updateActiveIndex]
  );

  /**
   * Captura la escena cuando está lo bastante cerca de ocupar el viewport:
   * toma el lock (frena el momentum) y la alinea antes de mover el track.
   */
  const engageWithSnap = useCallback(
    (direction: number): boolean => {
      if (!snapEnabledRef.current) return false;
      if (!enabledRef.current) return false;
      if (!snapArmedRef.current) return false;
      if (direction === 0) return false;
      if (lockStateRef.current !== "idle") return false;
      if (Date.now() < cooldownUntilRef.current) return false;
      if (!intersectingRef.current) return false;
      if (!isScrollLockAvailable(lockId)) return false;

      const section = sectionRef.current;
      if (!section) return false;

      // Con la escena a medio salir el retorno lo gobierna el scroll progress:
      // el snap solo remata la alineación cuando ya está casi rearmada.
      if (exitProgressRef.current > SCENE_EXIT_SNAP_GUARD) return false;

      const rect = section.getBoundingClientRect();
      const capture = (window.innerHeight || 1) * SCROLL_LOCK_SNAP_CAPTURE_RATIO;
      if (Math.abs(rect.top) > capture) return false;

      const max = maxDistanceRef.current;
      const scrollingDown = direction > 0;

      // Salida hacia abajo ya completada: no volvemos a capturar.
      if (scrollingDown && progressPxRef.current >= max - 1) return false;

      if (!requestScrollLock(lockId)) return false;

      // Entrando desde abajo arrancamos por el final del recorrido.
      if (!scrollingDown && progressPxRef.current <= 1) {
        progressPxRef.current = max;
        applyTransform();
        updateActiveIndex();
      }

      snapArmedRef.current = false;
      lockStateRef.current = "locked";
      setIsLocked(true);
      section.setAttribute("data-scroll-locked", "true");
      trackRef.current?.setAttribute("data-active", "true");
      trackRef.current?.style.setProperty("will-change", "transform");
      alignToViewport();
      return true;
    },
    [alignToViewport, applyTransform, lockId, updateActiveIndex]
  );

  const handleWheelDelta = useCallback(
    (delta: number) => {
      // Durante la alineación absorbemos el input: ni scroll vertical ni track.
      if (isSnappingRef.current) return;

      const limitedDelta = clampDelta(delta, SCROLL_LOCK_DELTA_CLAMP);
      if (limitedDelta === 0) return;

      // El input del usuario siempre gana sobre un remate en curso.
      cancelSettle();

      const direction = Math.sign(limitedDelta);
      if (direction !== 0 && direction !== lastWheelDirectionRef.current) {
        exitAccumulatorRef.current = 0;
        lastWheelDirectionRef.current = direction;
      }

      const max = maxDistanceRef.current;
      let progress = progressPxRef.current;

      if (lockStateRef.current === "locked") {
        if (progress >= max - 1 && limitedDelta > 0) {
          exitAccumulatorRef.current += limitedDelta;
          applyTransform();
          if (exitAccumulatorRef.current >= exitThreshold) {
            releaseLock("releasing-forward");
          }
          return;
        }

        if (progress <= 1 && limitedDelta < 0) {
          exitAccumulatorRef.current += Math.abs(limitedDelta);
          applyTransform();
          if (exitAccumulatorRef.current >= exitThreshold) {
            releaseLock("releasing-backward");
          }
          return;
        }

        exitAccumulatorRef.current = 0;
        progress = Math.min(max, Math.max(0, progress + limitedDelta * sensitivity));
        progressPxRef.current = progress;
        scheduleTransform();
        updateActiveIndex();
        scheduleSettle();
        return;
      }

      if (tryActivateLock(limitedDelta)) {
        exitAccumulatorRef.current = 0;
        progress = Math.min(
          maxDistanceRef.current,
          Math.max(0, progressPxRef.current + limitedDelta * sensitivity)
        );
        progressPxRef.current = progress;
        scheduleTransform();
        updateActiveIndex();
        scheduleSettle();
      }
    },
    [
      applyTransform,
      cancelSettle,
      exitThreshold,
      releaseLock,
      scheduleSettle,
      scheduleTransform,
      sensitivity,
      tryActivateLock,
      updateActiveIndex,
    ]
  );

  useEffect(() => {
    if (!enabled) {
      cleanupDom();
      progressPxRef.current = 0;
      applyTransform();
      return;
    }

    const section = sectionRef.current;
    if (!section) return;

    const track = trackRef.current;

    const handleWheel = (event: WheelEvent) => {
      lastIntentAtRef.current = Date.now();
      if (!enabledRef.current || !intersectingRef.current) return;

      const delta = normalizeWheelDelta(event);

      if (lockStateRef.current === "locked") {
        event.preventDefault();
        handleWheelDelta(delta);
        return;
      }

      if (lockStateRef.current !== "idle") return;
      if (Date.now() < cooldownUntilRef.current) return;

      if (engageWithSnap(delta)) {
        event.preventDefault();
        // Si no hacía falta alinear, este mismo delta ya recorre el track.
        handleWheelDelta(delta);
        return;
      }

      // Dentro del runway de salida el scroll es del usuario: ni lo tomamos
      // ni lo absorbemos, así la coreografía avanza y retrocede con él.
      if (exitProgressRef.current > SCENE_EXIT_SNAP_GUARD) return;

      const rect = section.getBoundingClientRect();
      const headerOffset = readHeaderOffsetPx();
      const inZone =
        rect.top <= headerOffset + SCROLL_LOCK_ENTRY_TOLERANCE_PX &&
        rect.bottom > headerOffset + 120;

      if (!inZone) return;

      const max = maxDistanceRef.current;
      const enteringFromBelow =
        rect.bottom <= window.innerHeight + SCROLL_LOCK_ENTRY_TOLERANCE_PX;
      const willLockDown = delta > 0 && progressPxRef.current < max - 1;
      const willLockUp =
        delta < 0 &&
        (progressPxRef.current > 1 ||
          (progressPxRef.current <= 1 && enteringFromBelow));

      if (!willLockDown && !willLockUp) return;

      event.preventDefault();
      handleWheelDelta(delta);
    };

    const handleScroll = () => {
      applySceneExit();
      if (!snapEnabledRef.current) return;

      const currentY = window.scrollY;
      const direction = Math.sign(currentY - lastScrollYRef.current);
      lastScrollYRef.current = currentY;

      if (isSnappingRef.current) return;
      if (!enabledRef.current || !intersectingRef.current) return;

      const rect = section.getBoundingClientRect();
      const viewportHeight = window.innerHeight || 1;
      const drift = Math.abs(rect.top);
      const userDriven =
        Date.now() - lastIntentAtRef.current <= SCROLL_LOCK_INTENT_WINDOW_MS;

      if (lockStateRef.current === "locked") {
        // Algo externo (navegación por anclas) movió la página: soltamos limpio.
        if (drift > viewportHeight * 0.5) {
          cleanupLock();
          cooldownUntilRef.current = Date.now() + SCROLL_LOCK_COOLDOWN_MS;
          snapArmedRef.current = false;
          return;
        }

        // La escena tiene que permanecer encajada durante todo el recorrido.
        if (userDriven && drift > SCROLL_LOCK_SNAP_HOLD_TOLERANCE_PX) {
          alignToViewport();
        }
        return;
      }

      if (drift > viewportHeight * SCROLL_LOCK_SNAP_REARM_RATIO) {
        snapArmedRef.current = true;
        return;
      }

      if (!userDriven) return;
      if (lockStateRef.current !== "idle") return;
      engageWithSnap(direction);
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (SCROLL_LOCK_INTENT_KEYS.has(event.key)) {
        lastIntentAtRef.current = Date.now();
      }

      if (lockStateRef.current !== "locked") return;
      if (!intersectingRef.current) return;

      const target = event.target as HTMLElement | null;
      if (target?.closest("input, textarea, select, [contenteditable=true]")) return;

      if (event.key === "Escape") {
        event.preventDefault();
        releaseLock(
          progressPxRef.current >= maxDistanceRef.current / 2
            ? "releasing-forward"
            : "releasing-backward"
        );
        return;
      }

      let delta = 0;
      if (event.key === "ArrowDown" || event.key === "ArrowRight" || event.key === "PageDown") {
        delta = KEYBOARD_STEP;
      } else if (event.key === "ArrowUp" || event.key === "ArrowLeft" || event.key === "PageUp") {
        delta = -KEYBOARD_STEP;
      } else if (event.key === " " && !event.shiftKey) {
        delta = KEYBOARD_STEP;
      } else if (event.key === " " && event.shiftKey) {
        delta = -KEYBOARD_STEP;
      }

      if (delta !== 0) {
        event.preventDefault();
        handleWheelDelta(delta);
      }
    };

    const handleVisibility = () => {
      if (document.visibilityState === "hidden" && lockStateRef.current === "locked") {
        cleanupLock();
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        intersectingRef.current = entry?.isIntersecting ?? false;
        if (!intersectingRef.current && lockStateRef.current === "locked") {
          cleanupLock();
        }
      },
      { rootMargin: "100% 0px 100% 0px", threshold: 0 }
    );

    observer.observe(section);

    let resizeObserver: ResizeObserver | null = null;
    const trackArea = trackAreaRef.current;
    if (trackArea && track) {
      resizeObserver = new ResizeObserver(() => measure());
      resizeObserver.observe(trackArea);
      resizeObserver.observe(track);
    }

    lastScrollYRef.current = window.scrollY;

    window.addEventListener("wheel", handleWheel, { passive: false });
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("visibilitychange", handleVisibility);

    measure();
    const t1 = window.setTimeout(measure, 120);
    const t2 = window.setTimeout(measure, 500);

    return () => {
      observer.disconnect();
      resizeObserver?.disconnect();
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("visibilitychange", handleVisibility);
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      cleanupLock();
      progressPxRef.current = 0;
      track?.style.setProperty("--locked-horizontal-x", "0px");
    };
  }, [
    alignToViewport,
    applySceneExit,
    applyTransform,
    cleanupDom,
    cleanupLock,
    enabled,
    engageWithSnap,
    handleWheelDelta,
    measure,
    releaseLock,
  ]);

  const childArray = Children.toArray(children);

  if (!enabled) {
    return (
      <div className={verticalFallbackClassName} aria-label={ariaLabel}>
        {aside ?? header}
        {childArray}
        {footer}
      </div>
    );
  }

  const progressIndicator = showProgress ? (
    <ScrollProgressIndicator
      current={activeIndex + 1}
      total={itemCount}
      progress={displayProgress}
      tone={progressTone}
      className="max-w-xs"
    />
  ) : null;

  const trackArea = (
    <div
      className="mr-scroll-lock-track-area min-h-0 flex-1 overflow-hidden"
      ref={trackAreaRef}
    >
      <div
        ref={trackRef}
        className={`mr-scroll-lock-track flex h-full items-center ${trackClassName}`.trim()}
        style={{
          gap: panelGap,
          paddingLeft:
            typeof trackPaddingStart === "number"
              ? `${trackPaddingStart}px`
              : trackPaddingStart,
          paddingRight:
            typeof trackPaddingEnd === "number"
              ? `${trackPaddingEnd}px`
              : trackPaddingEnd,
        }}
      >
        {childArray.map((child, index) => (
          <div
            key={index}
            ref={(node) => {
              panelsRef.current[index] = node;
            }}
            className="mr-scroll-lock-panel shrink-0 transition-opacity duration-200"
            style={{
              width: panelWidth,
              height: panelHeight,
              opacity: index === activeIndex ? 1 : 0.82,
            }}
            data-panel-index={index}
          >
            {child}
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div
      ref={sectionRef as React.RefObject<HTMLDivElement>}
      className={`mr-scroll-lock-section ${
        snapToViewport ? "mr-scroll-lock-section--snap" : ""
      } ${className}`.trim()}
      aria-label={ariaLabel}
      data-scroll-locked={isLocked ? "true" : undefined}
    >
      {aside ? (
        <div className="mr-scroll-lock-viewport mr-scroll-lock-viewport--split">
          {trackArea}
          <div className="mr-scroll-lock-aside" ref={asideRef}>
            {aside}
            {progressIndicator ? (
              <div className="mr-scroll-lock-aside__progress">{progressIndicator}</div>
            ) : null}
          </div>
        </div>
      ) : (
        <div className="mr-scroll-lock-viewport">
          {header ? <div className="mr-scroll-lock-header shrink-0">{header}</div> : null}

          {trackArea}

          {footer ??
            (progressIndicator ? (
              <div className="mr-scroll-lock-footer shrink-0 px-8 pb-3 pt-2">
                {progressIndicator}
              </div>
            ) : null)}
        </div>
      )}
    </div>
  );
}
