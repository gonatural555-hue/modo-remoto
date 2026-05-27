import type { ReactNode } from "react";

type ClassyProps = {
  children: ReactNode;
  className?: string;
};

export function AboutSectionShell({ children, className = "" }: ClassyProps) {
  return (
    <section
      className={[
        "relative overflow-hidden border-b border-black/8",
        className,
      ].join(" ")}
    >
      {children}
    </section>
  );
}

export function AboutContainer({ children, className = "" }: ClassyProps) {
  return (
    <div
      className={[
        "mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8",
        className,
      ].join(" ")}
    >
      {children}
    </div>
  );
}

export function AboutEyebrow({ children, className = "" }: ClassyProps) {
  return (
    <p
      className={[
        "text-[11px] font-medium uppercase tracking-[0.28em] text-black/42 sm:text-xs",
        className,
      ].join(" ")}
    >
      {children}
    </p>
  );
}

export function AboutHeadline({ children, className = "" }: ClassyProps) {
  return (
    <h2
      className={[
        "text-[clamp(2rem,5.2vw,4.8rem)] font-semibold leading-[0.96] tracking-[-0.045em] text-black",
        className,
      ].join(" ")}
    >
      {children}
    </h2>
  );
}

export function AboutBody({ children, className = "" }: ClassyProps) {
  return (
    <div
      className={[
        "text-[15px] leading-7 text-neutral-600 sm:text-base sm:leading-8",
        className,
      ].join(" ")}
    >
      {children}
    </div>
  );
}

export function AboutGlassCard({ children, className = "" }: ClassyProps) {
  return (
    <div
      className={[
        "relative overflow-hidden rounded-[1.75rem] border border-black/8 bg-white/78",
        "shadow-[0_28px_80px_-42px_rgba(15,23,42,0.28)] backdrop-blur-xl",
        className,
      ].join(" ")}
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(125,152,255,0.14),transparent_34%),linear-gradient(180deg,rgba(255,255,255,0.7),rgba(255,255,255,0.22))]" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-white/80" />
      <div className="relative">{children}</div>
    </div>
  );
}

export function AboutGridGlow() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 opacity-70"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(131,149,255,0.12),transparent_30%),radial-gradient(circle_at_80%_18%,rgba(148,163,184,0.08),transparent_22%),linear-gradient(180deg,rgba(255,255,255,0.92),rgba(255,255,255,0.98))]" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(15,23,42,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(15,23,42,0.03)_1px,transparent_1px)] bg-[size:42px_42px] [mask-image:linear-gradient(180deg,rgba(0,0,0,0.6),transparent_88%)]" />
    </div>
  );
}

export const aboutPrimaryButtonClass =
  "relative inline-flex min-h-12 items-center justify-center overflow-hidden border border-black bg-black px-6 text-center text-[11px] font-semibold uppercase tracking-[0.2em] text-white transition-colors duration-200 hover:bg-white hover:text-black before:pointer-events-none before:absolute before:inset-0 before:-translate-x-[120%] before:skew-x-[-20deg] before:bg-gradient-to-r before:from-transparent before:via-white/30 before:to-transparent before:transition-transform before:duration-500 hover:before:translate-x-[120%]";

export const aboutSecondaryButtonClass =
  "relative inline-flex min-h-12 items-center justify-center overflow-hidden border border-black/20 bg-white px-6 text-center text-[11px] font-semibold uppercase tracking-[0.18em] text-neutral-900 transition-all duration-200 ease-out hover:border-black hover:bg-black hover:text-white before:pointer-events-none before:absolute before:inset-0 before:-translate-x-[120%] before:skew-x-[-20deg] before:bg-gradient-to-r before:from-transparent before:via-black/[0.06] before:to-transparent before:transition-transform before:duration-500 hover:before:translate-x-[120%]";
