"use client";

import { useEffect } from "react";
import {
  DESKTOP_SCROLL_LOCK_MQ,
  easeOutCubic,
  SCROLL_LOCK_INTENT_KEYS,
} from "@/components/modo-remoto/motion/scrollLockUtils";
import { getActiveScrollLockId } from "@/lib/sectionScrollLock";

const TARGET_SELECTOR = "main#contenido-principal > section";

/** Solo actuamos con el gesto terminado: nunca interrumpimos el scroll activo. */
const IDLE_MS = 150;
/**
 * Radio de captura magnética, como fracción del viewport. Lo bastante amplio
 * para que dos escenas consecutivas no dejen una banda sin encuadre entre sí.
 */
const CAPTURE_RATIO = 0.48;
/**
 * Distancia a la que una escena deja de retener al usuario. Hasta acá se
 * considera que la está abandonando y el imán no la trae de vuelta.
 */
const ESCAPE_RATIO = 0.55;
/** Por debajo de esta desalineación la escena ya se considera encuadrada. */
const SETTLED_PX = 8;
/**
 * Margen para detectar que un gesto arranca desde una escena ya encuadrada:
 * en ese caso el usuario la está dejando y el imán no la retiene.
 */
const LEAVING_PX = 48;
/** Aire mínimo para considerar que una escena entra completa en el viewport. */
const FRAME_PADDING_PX = 24;
/**
 * Ventana en la que un scroll se atribuye al usuario. Tiene que cubrir el
 * momentum del trackpad; fuera de ella (anclas, scrollIntoView de terceros) el
 * imán no interviene.
 */
const INTENT_WINDOW_MS = 2000;
const MIN_DURATION_MS = 300;
const MAX_DURATION_MS = 680;

function snapDurationMs(distance: number): number {
  return Math.min(
    MAX_DURATION_MS,
    Math.max(MIN_DURATION_MS, Math.abs(distance) * 0.7)
  );
}

/**
 * Encuadre ideal de una sección: si entra completa en el viewport se centra, y
 * si su contenido es legítimamente más alto se alinea al inicio y se recorre
 * con scroll normal. `data-mr-snap="start|center"` fuerza el criterio.
 */
function sectionIdeal(el: HTMLElement, viewport: number): number {
  const rect = el.getBoundingClientRect();
  const top = rect.top + window.scrollY;
  const mode = el.dataset.mrSnap;
  const fits =
    mode === "center"
      ? true
      : mode === "start"
        ? false
        : rect.height <= viewport - FRAME_PADDING_PX;

  return fits ? top - (viewport - rect.height) / 2 : top;
}

/**
 * Encuadre más cercano a `scrollY`. Cada sección aporta su propio encuadre y,
 * si contiene una escena con recorrido propio (`data-mr-snap-anchor`), también
 * el de esa escena: así no quedan bandas intermedias sin encuadre.
 */
function nearestIdeal(
  scrollY: number,
  viewport: number,
  maxScroll: number
): number | null {
  let best: number | null = null;
  let bestDistance = Infinity;

  const consider = (value: number) => {
    const ideal = Math.min(Math.max(value, 0), maxScroll);
    const distance = Math.abs(ideal - scrollY);
    if (distance < bestDistance) {
      bestDistance = distance;
      best = ideal;
    }
  };

  document.querySelectorAll<HTMLElement>(TARGET_SELECTOR).forEach((el) => {
    // El Giro y las escenas con lock propio gobiernan su propio encuadre.
    if (el.hasAttribute("data-mr-hero")) return;
    if (el.dataset.mrSnap === "off") return;

    const rect = el.getBoundingClientRect();
    if (rect.bottom < -viewport || rect.top > viewport * 2) return;

    consider(sectionIdeal(el, viewport));

    const anchorRect = el
      .querySelector<HTMLElement>("[data-mr-snap-anchor]")
      ?.getBoundingClientRect();
    // Ignoramos el ancla si no está en layout (breakpoints sin esa escena).
    if (anchorRect && anchorRect.height > 0) {
      consider(anchorRect.top + window.scrollY);
    }
  });

  return best;
}

/**
 * Alineación magnética entre secciones: cuando el usuario deja de hacer scroll
 * lo bastante cerca de una escena, la página termina de encuadrarla. No es
 * scroll-snap rígido: fuera del radio de captura el scroll es libre, la escena
 * que se está abandonando no vuelve a atraer, y las secciones con recorrido
 * propio (lock horizontal) quedan excluidas.
 */
export function useSectionSnap(): void {
  useEffect(() => {
    const media = window.matchMedia(DESKTOP_SCROLL_LOCK_MQ);
    let enabled = media.matches;

    let idleTimer = 0;
    let raf = 0;
    let snapping = false;
    let lastIntentAt = 0;
    /** Encuadre que el usuario está abandonando: no lo traemos de vuelta. */
    let escaping: number | null = null;

    const viewportPx = () => window.innerHeight || 1;
    const maxScrollPx = () =>
      Math.max(0, document.documentElement.scrollHeight - viewportPx());

    const cancelSnap = () => {
      if (raf) {
        window.cancelAnimationFrame(raf);
        raf = 0;
      }
      snapping = false;
    };

    const animateTo = (targetY: number) => {
      const startY = window.scrollY;
      const distance = targetY - startY;
      const duration = snapDurationMs(distance);
      const startedAt = performance.now();
      snapping = true;
      escaping = targetY;

      const step = (now: number) => {
        const elapsed = (now - startedAt) / duration;
        // `instant` evita pelear con el `scroll-behavior: smooth` global.
        window.scrollTo({
          top: startY + distance * easeOutCubic(elapsed),
          behavior: "instant",
        });

        if (elapsed < 1) {
          raf = window.requestAnimationFrame(step);
          return;
        }
        raf = 0;
        snapping = false;
      };

      raf = window.requestAnimationFrame(step);
    };

    const trySnap = () => {
      idleTimer = 0;
      if (!enabled || snapping) return;
      // Una escena con recorrido propio gobierna su propio progreso.
      if (getActiveScrollLockId() !== null) return;
      if (Date.now() - lastIntentAt > INTENT_WINDOW_MS) return;

      const viewport = viewportPx();
      const maxScroll = maxScrollPx();
      const scrollY = window.scrollY;
      if (scrollY <= 2 || scrollY >= maxScroll - 2) return;

      const ideal = nearestIdeal(scrollY, viewport, maxScroll);
      if (ideal === null) return;

      const distance = ideal - scrollY;
      if (Math.abs(distance) <= SETTLED_PX) return;
      if (Math.abs(distance) > viewport * CAPTURE_RATIO) return;
      // La escena de la que se está yendo no vuelve a tirar.
      if (escaping !== null && Math.abs(ideal - escaping) < 4) return;

      animateTo(ideal);
    };

    const handleScroll = () => {
      if (snapping) return;

      const viewport = viewportPx();
      if (
        escaping !== null &&
        Math.abs(window.scrollY - escaping) > viewport * ESCAPE_RATIO
      ) {
        escaping = null;
      }

      if (!idleTimer && escaping === null) {
        // Arranque de gesto: si salimos de un encuadre exacto, lo respetamos.
        const ideal = nearestIdeal(window.scrollY, viewport, maxScrollPx());
        if (ideal !== null && Math.abs(ideal - window.scrollY) <= LEAVING_PX) {
          escaping = ideal;
        }
      }

      if (idleTimer) window.clearTimeout(idleTimer);
      idleTimer = window.setTimeout(trySnap, IDLE_MS);
    };

    const registerIntent = () => {
      lastIntentAt = Date.now();
      // Cualquier gesto durante el imán devuelve el control al usuario.
      if (snapping) cancelSnap();
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (SCROLL_LOCK_INTENT_KEYS.has(event.key)) registerIntent();
    };

    const syncMedia = () => {
      enabled = media.matches;
      if (!enabled) cancelSnap();
    };

    media.addEventListener("change", syncMedia);
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("wheel", registerIntent, { passive: true });
    window.addEventListener("touchstart", registerIntent, { passive: true });
    window.addEventListener("touchmove", registerIntent, { passive: true });
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      media.removeEventListener("change", syncMedia);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("wheel", registerIntent);
      window.removeEventListener("touchstart", registerIntent);
      window.removeEventListener("touchmove", registerIntent);
      window.removeEventListener("keydown", handleKeyDown);
      if (idleTimer) window.clearTimeout(idleTimer);
      cancelSnap();
    };
  }, []);
}
