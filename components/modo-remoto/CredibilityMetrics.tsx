"use client";

import { useRef } from "react";
import AboutReveal from "@/components/modo-remoto/AboutReveal";
import ProvisionalDevBadge from "@/components/modo-remoto/ProvisionalDevBadge";
import { useViewportPresence } from "@/hooks/useViewportPresence";
import { usePrefersReducedMotion } from "@/components/modo-remoto/usePrefersReducedMotion";
import {
  MODE_REMOTE_CREATORS,
  MODE_REMOTE_METRICS,
  provisionalMetrics,
  shouldShowProvisionalMetrics,
} from "@/data/modeRemoteContent";

function MetricItem({
  value,
  label,
  index,
}: {
  value: string;
  label: string;
  index: number;
}) {
  const ref = useRef<HTMLLIElement>(null);
  const reduceMotion = usePrefersReducedMotion();
  const visible = useViewportPresence(ref, { disabled: reduceMotion });

  return (
    <li
      ref={ref}
      className="border-t border-mr-soft-black/10 pt-6 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-8 first:sm:border-l-0 first:sm:pl-0"
    >
      <p
        className={[
          "font-mr-display text-[clamp(2rem,4vw,2.75rem)] font-semibold leading-none tracking-[-0.03em] text-mr-soft-black transition-all duration-700",
          visible || reduceMotion ? "translate-x-0 opacity-100" : "translate-x-4 opacity-0",
        ].join(" ")}
        style={{ transitionDelay: reduceMotion ? "0ms" : `${index * 100}ms` }}
      >
        {value}
      </p>
      <p
        className={[
          "mt-2 text-base leading-relaxed text-mr-soft-black/65 transition-all duration-700",
          visible || reduceMotion ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0",
        ].join(" ")}
        style={{ transitionDelay: reduceMotion ? "0ms" : `${index * 100 + 80}ms` }}
      >
        {label}
      </p>
    </li>
  );
}

export default function CredibilityMetrics() {
  if (!shouldShowProvisionalMetrics()) {
    return null;
  }

  const showDevLabel =
    process.env.NODE_ENV === "development" && !provisionalMetrics.isConfirmed;

  return (
    <AboutReveal delayMs={80}>
      <div className="relative mt-16 rounded-[1.5rem] border border-mr-soft-black/8 bg-white/50 p-6 sm:mt-20 sm:p-8 lg:p-10">
        <ProvisionalDevBadge
          show={showDevLabel}
          label="Datos provisionales — validar antes de publicar"
        />

        <h3 className="font-mr-display text-xl font-semibold tracking-[-0.02em] text-mr-soft-black sm:text-2xl">
          {MODE_REMOTE_CREATORS.metricsTitle}
        </h3>

        <ul className="mt-8 grid gap-6 sm:grid-cols-3 sm:gap-8">
          {MODE_REMOTE_METRICS.map((metric, index) => (
            <MetricItem key={metric.label} value={metric.value} label={metric.label} index={index} />
          ))}
        </ul>
      </div>
    </AboutReveal>
  );
}
