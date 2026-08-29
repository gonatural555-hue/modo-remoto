"use client";

import { useEffect, useRef } from "react";
import { trackEvent } from "@/lib/analytics";

const SECTION_IDS = [
  "problema",
  "como-funciona",
  "nosotros",
  "precio",
  "faq",
] as const;

export default function ModeRemoteAnalytics() {
  const trackedSections = useRef(new Set<string>());
  const storyComplete = useRef(false);

  useEffect(() => {
    trackEvent("mode_remote_view", { page_path: "/" });

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const id = entry.target.id;
          if (!id || trackedSections.current.has(id)) continue;
          trackedSections.current.add(id);
          trackEvent("mode_remote_section_view", {
            section_id: id,
            page_path: "/",
          });

          if (id === "precio" && !storyComplete.current) {
            storyComplete.current = true;
            trackEvent("mode_remote_scroll_story_complete", {
              page_path: "/",
            });
          }
        }
      },
      { threshold: 0.35, rootMargin: "-10% 0px -10% 0px" }
    );

    for (const id of SECTION_IDS) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  return null;
}
