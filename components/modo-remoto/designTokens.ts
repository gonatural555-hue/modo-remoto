/** Contenedor, espaciado y radios unificados para Modo Remoto */
export const MR_CONTAINER = "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8";

export const MR_SECTION_Y = "py-20 sm:py-24 lg:py-28";

/** Offset de anchors bajo el header fijo (~72px + respiro) */
export const MR_SECTION_ANCHOR =
  "scroll-mt-[5.25rem] sm:scroll-mt-[5.75rem] lg:scroll-mt-[6.5rem]";

export const MR_BODY_SECONDARY =
  "text-base leading-relaxed text-mr-soft-black/78 sm:text-[17px] sm:leading-relaxed";

export const MR_RADIUS = {
  pill: "rounded-full",
  card: "rounded-[1.5rem]",
  cardLg: "rounded-[1.75rem] sm:rounded-[2rem]",
  media: "rounded-[1.25rem] sm:rounded-[1.5rem]",
  mediaLg: "rounded-[1.25rem] sm:rounded-[1.75rem]",
} as const;

export const MR_BTN_PRIMARY =
  "inline-flex min-h-12 items-center justify-center rounded-full bg-mr-soft-black px-8 text-base font-semibold text-mr-warm-white transition-colors duration-300 hover:bg-mr-tropical-green focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mr-sky-blue focus-visible:ring-offset-2";

export const MR_BTN_SECONDARY =
  "inline-flex min-h-12 items-center justify-center rounded-full border border-mr-soft-black/15 px-6 text-base font-medium text-mr-soft-black transition-colors duration-300 hover:border-mr-tropical-green hover:text-mr-tropical-green focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mr-sky-blue focus-visible:ring-offset-2";

export const MR_EYEBROW =
  "text-[11px] font-semibold uppercase tracking-[0.24em] text-mr-tropical-green";

export const MR_BODY = "text-base leading-relaxed text-mr-soft-black/72 sm:text-lg";

export const MR_HEADING_LG =
  "font-mr-display text-[clamp(2rem,5vw,3.5rem)] font-semibold leading-[1.02] tracking-[-0.03em] text-mr-soft-black";
