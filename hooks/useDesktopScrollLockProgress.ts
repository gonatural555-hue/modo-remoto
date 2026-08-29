"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type RefObject,
} from "react";
import {
  applyCreatorsProgressVars,
  clampDelta,
  CREATORS_PROGRESS_TRAVEL_PX,
  normalizeWheelDelta,
  readHeaderOffsetPx,
  SCROLL_LOCK_COOLDOWN_MS,
  SCROLL_LOCK_DELTA_CLAMP,
  SCROLL_LOCK_ENTRY_TOLERANCE_PX,
  type ScrollLockState,
} from "@/components/modo-remoto/motion/scrollLockUtils";
import {
  isScrollLockAvailable,
  releaseScrollLock,
  requestScrollLock,
} from "@/lib/sectionScrollLock";

const KEYBOARD_STEP_PX = 48;
const PROGRESS_MAX = 1;
const PROGRESS_EPSILON = 0.001;

export type UseDesktopScrollLockProgressOptions = {
  lockId: string;
  enabled?: boolean;
  sensitivity?: number;
  exitThreshold?: number;
  travelPx?: number;
  onComplete?: () => void;
  onProgressChange?: (progress: number) => void;
};

export type UseDesktopScrollLockProgressResult = {
  sectionRef: RefObject<HTMLDivElement | null>;
  sceneRef: RefObject<HTMLDivElement | null>;
  viewportRef: RefObject<HTMLDivElement | null>;
  progress: number;
  isLocked: boolean;
};

export function useDesktopScrollLockProgress({
  lockId,
  enabled = true,
  sensitivity = 0.75,
  exitThreshold = 150,
  travelPx = CREATORS_PROGRESS_TRAVEL_PX,
  onComplete,
  onProgressChange,
}: UseDesktopScrollLockProgressOptions): UseDesktopScrollLockProgressResult {
  const sectionRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);

  const progressRef = useRef(0);
  const lockStateRef = useRef<ScrollLockState>("idle");
  const exitAccumulatorRef = useRef(0);
  const lastWheelDirectionRef = useRef(0);
  const cooldownUntilRef = useRef(0);
  const completedRef = useRef(false);
  const rafRef = useRef(0);
  const intersectingRef = useRef(false);
  const enabledRef = useRef(enabled);

  const [progress, setProgress] = useState(0);
  const [isLocked, setIsLocked] = useState(false);

  const onCompleteRef = useRef(onComplete);
  const onProgressChangeRef = useRef(onProgressChange);

  useEffect(() => {
    onCompleteRef.current = onComplete;
    onProgressChangeRef.current = onProgressChange;
  });

  useEffect(() => {
    enabledRef.current = enabled;
  }, [enabled]);

  const applyProgress = useCallback(() => {
    const scene = sceneRef.current;
    if (scene) {
      applyCreatorsProgressVars(scene, progressRef.current);
    }
  }, []);

  const scheduleProgress = useCallback(() => {
    if (rafRef.current) return;
    rafRef.current = window.requestAnimationFrame(() => {
      rafRef.current = 0;
      applyProgress();
      const p = progressRef.current;
      setProgress(p);
      onProgressChangeRef.current?.(p);
    });
  }, [applyProgress]);

  const releaseLock = useCallback(
    (next: "releasing-forward" | "releasing-backward") => {
      const section = sectionRef.current;

      lockStateRef.current = next;
      setIsLocked(false);
      section?.removeAttribute("data-scroll-locked");
      sceneRef.current?.removeAttribute("data-active");
      sceneRef.current?.style.removeProperty("will-change");
      releaseScrollLock(lockId);
      exitAccumulatorRef.current = 0;
      lastWheelDirectionRef.current = 0;
      cooldownUntilRef.current = Date.now() + SCROLL_LOCK_COOLDOWN_MS;

      if (
        next === "releasing-forward" &&
        !completedRef.current &&
        progressRef.current >= PROGRESS_MAX - PROGRESS_EPSILON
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
    [lockId]
  );

  const cleanupDom = useCallback(() => {
    const section = sectionRef.current;

    lockStateRef.current = "idle";
    section?.removeAttribute("data-scroll-locked");
    sceneRef.current?.removeAttribute("data-active");
    sceneRef.current?.style.removeProperty("will-change");
    releaseScrollLock(lockId);
    exitAccumulatorRef.current = 0;
    lastWheelDirectionRef.current = 0;

    if (rafRef.current) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    }
  }, [lockId]);

  const cleanupLock = useCallback(() => {
    cleanupDom();
    setIsLocked(false);
  }, [cleanupDom]);

  const progressStep = useCallback(
    (deltaPx: number) => (deltaPx * sensitivity) / travelPx,
    [sensitivity, travelPx]
  );

  const tryActivateLock = useCallback(
    (delta: number): boolean => {
      if (!enabledRef.current) return false;
      if (Date.now() < cooldownUntilRef.current) return false;
      if (lockStateRef.current !== "idle") return false;
      if (!intersectingRef.current) return false;
      if (!isScrollLockAvailable(lockId)) return false;

      const section = sectionRef.current;
      if (!section) return false;

      const rect = section.getBoundingClientRect();
      const headerOffset = readHeaderOffsetPx();
      const inZone =
        rect.top <= headerOffset + SCROLL_LOCK_ENTRY_TOLERANCE_PX &&
        rect.bottom > headerOffset + 120;

      if (!inZone) return false;

      const scrollingDown = delta > 0;

      if (scrollingDown) {
        if (progressRef.current >= PROGRESS_MAX - PROGRESS_EPSILON) return false;
      } else {
        const enteringFromBelow =
          rect.bottom <= window.innerHeight + SCROLL_LOCK_ENTRY_TOLERANCE_PX;
        if (progressRef.current <= PROGRESS_EPSILON) {
          if (enteringFromBelow) {
            progressRef.current = PROGRESS_MAX;
            applyProgress();
            setProgress(PROGRESS_MAX);
          } else {
            return false;
          }
        }
      }

      if (!requestScrollLock(lockId)) return false;

      lockStateRef.current = "locked";
      setIsLocked(true);
      section.setAttribute("data-scroll-locked", "true");
      sceneRef.current?.setAttribute("data-active", "true");
      sceneRef.current?.style.setProperty("will-change", "transform, opacity");
      return true;
    },
    [applyProgress, lockId]
  );

  const handleWheelDelta = useCallback(
    (delta: number) => {
      const limitedDelta = clampDelta(delta, SCROLL_LOCK_DELTA_CLAMP);
      if (limitedDelta === 0) return;

      const direction = Math.sign(limitedDelta);
      if (direction !== 0 && direction !== lastWheelDirectionRef.current) {
        exitAccumulatorRef.current = 0;
        lastWheelDirectionRef.current = direction;
      }

      let progress = progressRef.current;

      if (lockStateRef.current === "locked") {
        if (progress >= PROGRESS_MAX - PROGRESS_EPSILON && limitedDelta > 0) {
          exitAccumulatorRef.current += limitedDelta;
          if (exitAccumulatorRef.current >= exitThreshold) {
            releaseLock("releasing-forward");
          }
          return;
        }

        if (progress <= PROGRESS_EPSILON && limitedDelta < 0) {
          exitAccumulatorRef.current += Math.abs(limitedDelta);
          if (exitAccumulatorRef.current >= exitThreshold) {
            releaseLock("releasing-backward");
          }
          return;
        }

        exitAccumulatorRef.current = 0;
        progress = Math.min(
          PROGRESS_MAX,
          Math.max(0, progress + progressStep(limitedDelta))
        );
        progressRef.current = progress;
        scheduleProgress();
        return;
      }

      if (tryActivateLock(limitedDelta)) {
        exitAccumulatorRef.current = 0;
        progress = Math.min(
          PROGRESS_MAX,
          Math.max(0, progressRef.current + progressStep(limitedDelta))
        );
        progressRef.current = progress;
        scheduleProgress();
      }
    },
    [exitThreshold, progressStep, releaseLock, scheduleProgress, tryActivateLock]
  );

  useEffect(() => {
    if (!enabled) {
      cleanupDom();
      progressRef.current = 0;
      applyProgress();
      return;
    }

    const section = sectionRef.current;
    const scene = sceneRef.current;
    if (!section) return;

    const handleWheel = (event: WheelEvent) => {
      if (!enabledRef.current || !intersectingRef.current) return;

      const delta = normalizeWheelDelta(event);

      if (lockStateRef.current === "locked") {
        event.preventDefault();
        handleWheelDelta(delta);
        return;
      }

      if (lockStateRef.current !== "idle") return;
      if (Date.now() < cooldownUntilRef.current) return;

      const rect = section.getBoundingClientRect();
      const headerOffset = readHeaderOffsetPx();
      const inZone =
        rect.top <= headerOffset + SCROLL_LOCK_ENTRY_TOLERANCE_PX &&
        rect.bottom > headerOffset + 120;

      if (!inZone) return;

      const enteringFromBelow =
        rect.bottom <= window.innerHeight + SCROLL_LOCK_ENTRY_TOLERANCE_PX;
      const willLockDown = delta > 0 && progressRef.current < PROGRESS_MAX - PROGRESS_EPSILON;
      const willLockUp =
        delta < 0 &&
        (progressRef.current > PROGRESS_EPSILON ||
          (progressRef.current <= PROGRESS_EPSILON && enteringFromBelow));

      if (!willLockDown && !willLockUp) return;

      event.preventDefault();
      handleWheelDelta(delta);
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (lockStateRef.current !== "locked") return;
      if (!intersectingRef.current) return;

      const target = event.target as HTMLElement | null;
      if (target?.closest("input, textarea, select, [contenteditable=true]")) return;

      if (event.key === "Escape") {
        event.preventDefault();
        releaseLock(
          progressRef.current >= PROGRESS_MAX / 2
            ? "releasing-forward"
            : "releasing-backward"
        );
        return;
      }

      let delta = 0;
      if (event.key === "ArrowDown" || event.key === "ArrowRight" || event.key === "PageDown") {
        delta = KEYBOARD_STEP_PX;
      } else if (event.key === "ArrowUp" || event.key === "ArrowLeft" || event.key === "PageUp") {
        delta = -KEYBOARD_STEP_PX;
      } else if (event.key === " " && !event.shiftKey) {
        delta = KEYBOARD_STEP_PX;
      } else if (event.key === " " && event.shiftKey) {
        delta = -KEYBOARD_STEP_PX;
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

    window.addEventListener("wheel", handleWheel, { passive: false });
    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("visibilitychange", handleVisibility);

    applyProgress();

    return () => {
      observer.disconnect();
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("visibilitychange", handleVisibility);
      cleanupLock();
      progressRef.current = 0;
      if (scene) {
        applyCreatorsProgressVars(scene, 0);
      }
    };
  }, [applyProgress, cleanupDom, cleanupLock, enabled, handleWheelDelta, releaseLock]);

  return {
    sectionRef,
    sceneRef,
    viewportRef,
    progress,
    isLocked,
  };
}
