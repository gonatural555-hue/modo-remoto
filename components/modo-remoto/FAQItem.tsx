"use client";

import { useId } from "react";
import { EASE_CINEMATIC, usePrefersReducedMotion } from "@/components/modo-remoto/usePrefersReducedMotion";

type FAQItemProps = {
  id: string;
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
  compact?: boolean;
};

export default function FAQItem({
  id,
  question,
  answer,
  isOpen,
  onToggle,
  compact = false,
}: FAQItemProps) {
  const panelId = useId();
  const reduceMotion = usePrefersReducedMotion();

  return (
    <div className="border-b border-mr-soft-black/10 last:border-b-0">
      <h3>
        <button
          type="button"
          id={`${id}-trigger`}
          className={[
            "flex w-full items-start justify-between gap-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mr-sky-blue focus-visible:ring-offset-2",
            compact ? "py-3.5" : "py-5",
          ].join(" ")}
          aria-expanded={isOpen}
          aria-controls={panelId}
          onClick={onToggle}
        >
          <span
            className={[
              "font-semibold leading-snug text-mr-soft-black",
              compact ? "text-[15px] sm:text-base" : "text-base sm:text-lg",
            ].join(" ")}
          >
            {question}
          </span>
          <span
            className={[
              "mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-mr-soft-black/15 text-sm transition-transform duration-300",
              isOpen ? "rotate-45 bg-mr-soft-black text-mr-warm-white" : "bg-transparent text-mr-soft-black",
            ].join(" ")}
            aria-hidden="true"
          >
            +
          </span>
        </button>
      </h3>
      <div
        id={panelId}
        role="region"
        aria-labelledby={`${id}-trigger`}
        aria-hidden={!isOpen}
        className={[
          "overflow-hidden",
          reduceMotion ? "" : "transition-all duration-500",
          isOpen ? "max-h-[40rem] opacity-100" : "max-h-0 opacity-0",
        ].join(" ")}
        style={reduceMotion ? undefined : { transitionTimingFunction: EASE_CINEMATIC }}
      >
        <p
          className={[
            "leading-relaxed text-mr-soft-black/72",
            compact ? "pb-3.5 text-sm sm:text-[15px]" : "pb-5 text-base",
          ].join(" ")}
        >{answer}</p>
      </div>
    </div>
  );
}
