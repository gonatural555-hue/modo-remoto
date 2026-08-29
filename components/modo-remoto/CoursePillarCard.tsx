"use client";

import type { CoursePillar } from "@/data/modeRemoteContent";
import { PILLAR_THEME_STYLES } from "@/data/modeRemoteContent";
import MediaPlaceholder from "@/components/modo-remoto/MediaPlaceholder";

type ThemeStyle = (typeof PILLAR_THEME_STYLES)[keyof typeof PILLAR_THEME_STYLES];

type CoursePillarCardProps = {
  pillar: CoursePillar;
  layout?: "desktop" | "mobile" | "horizontal";
  gradientSeed?: number;
  themeStyle?: ThemeStyle;
};

export default function CoursePillarCard({
  pillar,
  layout = "mobile",
  gradientSeed = 0,
  themeStyle,
}: CoursePillarCardProps) {
  const theme = themeStyle ?? PILLAR_THEME_STYLES[pillar.theme];
  const isHorizontal = layout === "horizontal";

  return (
    <article
      className={[
        "flex h-full min-h-0 flex-col overflow-hidden rounded-[1.75rem] border",
        isHorizontal
          ? "p-[clamp(1.25rem,2.6vh,2rem)]"
          : "p-5 sm:p-7 lg:p-8",
        theme.bg,
        theme.border,
      ].join(" ")}
    >
      <div
        className={[
          "flex items-center justify-between gap-3",
          isHorizontal ? "mb-[clamp(0.5rem,1.4vh,1rem)]" : "mb-4",
        ].join(" ")}
      >
        <span className={`text-[11px] font-semibold uppercase tracking-[0.22em] ${theme.accent}`}>
          {pillar.label}
        </span>
        <span className="rounded-full bg-mr-soft-black/8 px-3 py-1 text-[11px] font-semibold text-mr-soft-black/75">
          {pillar.progress}
        </span>
      </div>

      <div
        className={
          isHorizontal
            ? "grid min-h-0 flex-1 gap-[clamp(1rem,2.2vw,2.25rem)] lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-stretch"
            : layout === "desktop"
              ? "grid gap-8 lg:grid-cols-2 lg:items-center"
              : "flex flex-col gap-6"
        }
      >
        <div className="flex min-h-0 flex-col justify-center">
          <h3
            className={[
              "font-mr-display font-semibold leading-snug tracking-[-0.02em] text-mr-soft-black",
              isHorizontal
                ? "text-[clamp(1.375rem,min(2.1vw,3.3vh),2.125rem)]"
                : "text-[clamp(1.5rem,2.2vw,2.125rem)]",
            ].join(" ")}
          >
            {pillar.title}
          </h3>
          <p
            className={[
              "leading-relaxed text-mr-soft-black/78",
              isHorizontal
                ? "mt-[clamp(0.625rem,1.7vh,1rem)] text-[clamp(0.9375rem,min(1.15vw,1.95vh),1.0625rem)]"
                : "mt-4 text-base sm:text-[17px] sm:leading-relaxed",
            ].join(" ")}
          >
            {pillar.text}
          </p>

          <ul
            className={
              isHorizontal
                ? "mt-[clamp(0.75rem,2vh,1.25rem)] space-y-[clamp(0.375rem,1.1vh,0.75rem)]"
                : "mt-5 space-y-3"
            }
          >
            {pillar.points.map((point) => (
              <li
                key={point}
                className={[
                  "flex items-start gap-2.5 leading-relaxed text-mr-soft-black/80",
                  isHorizontal
                    ? "text-[clamp(0.9375rem,min(1.1vw,1.9vh),1.0625rem)]"
                    : "text-base sm:text-[17px]",
                ].join(" ")}
              >
                <span
                  className={`mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full ${theme.dot}`}
                  aria-hidden="true"
                />
                {point}
              </li>
            ))}
          </ul>
        </div>

        <div className={isHorizontal ? "min-h-0" : undefined}>
          <MediaPlaceholder
            imageSrc={pillar.media.image}
            videoSrc={pillar.media.video}
            alt={pillar.media.alt}
            tags={pillar.media.tags}
            gradientSeed={gradientSeed}
            lazyVideo
            aspectClass={isHorizontal ? "h-full min-h-[14rem] w-full" : undefined}
            className={isHorizontal ? "h-full w-full" : undefined}
          />
        </div>
      </div>
    </article>
  );
}
