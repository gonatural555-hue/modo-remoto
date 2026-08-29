"use client";

type ScrollProgressIndicatorProps = {
  current: number;
  total: number;
  progress?: number;
  className?: string;
  /** `light` para superficies oscuras (panel burdeos, escenas en negro). */
  tone?: "dark" | "light";
};

export function ScrollProgressIndicator({
  current,
  total,
  progress = 0,
  className = "",
  tone = "dark",
}: ScrollProgressIndicatorProps) {
  const safeTotal = Math.max(total, 1);
  const barProgress = progress > 0 ? progress : current / safeTotal;
  const isLight = tone === "light";

  return (
    <div className={`flex flex-col gap-2 ${className}`.trim()} aria-hidden="true">
      <div
        className={[
          "flex items-center justify-between text-xs font-medium uppercase tracking-wider",
          isLight ? "text-mr-warm-white/60" : "text-mr-soft-black/60",
        ].join(" ")}
      >
        <span>
          {current}/{total}
        </span>
      </div>
      <div
        className={[
          "h-0.5 w-full overflow-hidden rounded-full",
          isLight ? "bg-mr-warm-white/20" : "bg-mr-soft-black/10",
        ].join(" ")}
      >
        <div
          className={[
            "h-full rounded-full transition-transform duration-75 ease-out origin-left",
            isLight ? "bg-mr-sky-blue" : "bg-mr-tropical-green",
          ].join(" ")}
          style={{ transform: `scaleX(${Math.min(1, Math.max(0, barProgress))})` }}
        />
      </div>
    </div>
  );
}
