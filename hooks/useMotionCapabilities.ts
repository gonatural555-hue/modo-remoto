"use client";

import { useEffect, useState } from "react";
import { DESKTOP_SCROLL_LOCK_MQ } from "@/components/modo-remoto/motion/scrollLockUtils";
import { usePrefersReducedMotion } from "@/components/modo-remoto/usePrefersReducedMotion";

export function useMotionCapabilities() {
  const reduceMotion = usePrefersReducedMotion();
  const [state, setState] = useState({
    isMobile: true,
    enableStickyScenes: false,
    enableHorizontalTrack: false,
    enableScrollLock: false,
  });

  useEffect(() => {
    const mqDesktop = window.matchMedia(DESKTOP_SCROLL_LOCK_MQ);
    const mqMobile = window.matchMedia("(max-width: 767px)");

    const sync = () => {
      const desktop = mqDesktop.matches && !reduceMotion;
      setState({
        isMobile: mqMobile.matches,
        enableStickyScenes: desktop,
        enableHorizontalTrack: desktop,
        enableScrollLock: desktop,
      });
    };

    sync();
    mqDesktop.addEventListener("change", sync);
    mqMobile.addEventListener("change", sync);
    return () => {
      mqDesktop.removeEventListener("change", sync);
      mqMobile.removeEventListener("change", sync);
    };
  }, [reduceMotion]);

  return { reduceMotion, ...state };
}
