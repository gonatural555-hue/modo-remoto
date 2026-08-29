"use client";

import { useEffect, useRef, useState } from "react";
import { usePrefersReducedMotion } from "@/components/modo-remoto/usePrefersReducedMotion";

type UseViewportVideoOptions = {
  lazyLoad?: boolean;
  pauseOffscreen?: boolean;
};

export function useViewportVideo({
  lazyLoad = true,
  pauseOffscreen = true,
}: UseViewportVideoOptions = {}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [shouldLoad, setShouldLoad] = useState(!lazyLoad);
  const reduceMotion = usePrefersReducedMotion();

  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        const video = videoRef.current;
        if (!entry) return;

        if (entry.isIntersecting) {
          if (lazyLoad) setShouldLoad(true);
          if (!reduceMotion && video && pauseOffscreen) {
            void video.play().catch(() => undefined);
          }
        } else if (video && pauseOffscreen) {
          video.pause();
        }
      },
      { rootMargin: "120px 0px", threshold: 0.2 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [lazyLoad, pauseOffscreen, reduceMotion]);

  return { containerRef, videoRef, shouldLoad, reduceMotion };
}
