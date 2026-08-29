"use client";

import { useEffect, useState, type RefObject } from "react";

type ViewportPresenceOptions = {
  rootMargin?: string;
  threshold?: number | number[];
  disabled?: boolean;
};

export function useViewportPresence(
  ref: RefObject<Element | null>,
  options: ViewportPresenceOptions = {}
) {
  const {
    disabled = false,
    rootMargin = "10% 0px 10% 0px",
    threshold = 0.12,
  } = options;
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (disabled) return;

    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry?.isIntersecting ?? false),
      { rootMargin, threshold }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [disabled, ref, rootMargin, threshold]);

  return disabled ? true : isVisible;
}
