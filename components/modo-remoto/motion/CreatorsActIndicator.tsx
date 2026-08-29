"use client";

const ACT_LABELS = ["Samuel", "Aguasanta", "Juntos"] as const;

type CreatorsActIndicatorProps = {
  activeAct: number;
  progress: number;
  className?: string;
};

export default function CreatorsActIndicator({
  activeAct,
  progress,
  className = "",
}: CreatorsActIndicatorProps) {
  const safeAct = Math.min(2, Math.max(0, activeAct));

  return (
    <div
      className={`mr-creators-act-indicator flex flex-col gap-2 ${className}`.trim()}
      aria-hidden="true"
    >
      <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-mr-soft-black/55">
        {ACT_LABELS.map((label, index) => (
          <span
            key={label}
            className={[
              "transition-colors duration-200",
              index === safeAct ? "text-mr-tropical-green" : "text-mr-soft-black/40",
            ].join(" ")}
          >
            {String(index + 1).padStart(2, "0")} — {label}
          </span>
        ))}
      </div>
      <div className="flex h-0.5 w-full gap-1">
        {[0, 1, 2].map((segment) => {
          const segmentStart = segment / 3;
          const segmentEnd = (segment + 1) / 3;
          const fill = Math.min(
            1,
            Math.max(0, (progress - segmentStart) / (segmentEnd - segmentStart))
          );

          return (
            <div
              key={segment}
              className="h-full flex-1 overflow-hidden rounded-full bg-mr-soft-black/10"
            >
              <div
                className="h-full origin-left rounded-full bg-mr-tropical-green transition-transform duration-75 ease-out"
                style={{ transform: `scaleX(${fill})` }}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}
