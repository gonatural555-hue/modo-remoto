"use client";

import Image from "next/image";
import { useRef } from "react";
import HeroFloatingMedia from "@/components/modo-remoto/hero/HeroFloatingMedia";
import HeroTitleWords from "@/components/modo-remoto/hero/HeroTitleWords";
import { usePrefersReducedMotion } from "@/components/modo-remoto/usePrefersReducedMotion";
import { MODE_REMOTE_HERO, MODE_REMOTE_MEDIA } from "@/data/modeRemoteContent";
import { useHeroDesktopScrollExit } from "@/hooks/useHeroDesktopScrollExit";

const COPY_BASE_DELAY = 560;

function HeroCopyReveal({
  children,
  delayMs,
  className = "",
}: {
  children: React.ReactNode;
  delayMs: number;
  className?: string;
}) {
  const reduceMotion = usePrefersReducedMotion();

  return (
    <div
      className={[
        className,
        reduceMotion ? "opacity-100" : "mr-hero-v3__copy-reveal opacity-0",
      ].join(" ")}
      style={
        reduceMotion
          ? undefined
          : { animationDelay: `${delayMs}ms`, animationFillMode: "forwards" }
      }
    >
      {children}
    </div>
  );
}

function HeroCopyBlock({ variant = "overlay" }: { variant?: "overlay" | "mobile" }) {
  const isMobile = variant === "mobile";
  const isOverlay = variant === "overlay" || isMobile;
  const textTone = isOverlay ? "text-mr-warm-white" : "text-mr-soft-black";

  if (isMobile) {
    return (
      <div className="mr-hero-mobile-copy flex w-full flex-col items-center text-center">
        <HeroTitleWords
          lines={[MODE_REMOTE_HERO.titleLine1, MODE_REMOTE_HERO.titleLine2]}
          baseDelayMs={640}
          className={`mr-hero-mobile-copy__title text-balance ${textTone} drop-shadow-[0_2px_20px_rgba(17,17,15,0.45)]`}
        />

        <HeroCopyReveal delayMs={COPY_BASE_DELAY + 520}>
          <p className="mr-hero-mobile-copy__handwritten mt-4 font-mr-accent text-[1.35rem] leading-snug text-[#FFC4A8] drop-shadow-[0_1px_12px_rgba(17,17,15,0.45)] sm:mt-5 sm:text-[1.5rem]">
            {MODE_REMOTE_HERO.handwritten}
          </p>
        </HeroCopyReveal>

        <HeroCopyReveal delayMs={COPY_BASE_DELAY + 720} className="mt-7 w-full sm:mt-8">
          <div className="flex flex-col items-center gap-3">
            <a
              href={MODE_REMOTE_HERO.ctaPrimary.href}
              className="inline-flex min-h-12 w-full max-w-xs items-center justify-center rounded-full bg-mr-warm-white px-7 text-sm font-semibold text-mr-soft-black transition-colors duration-300 hover:bg-mr-sky-blue focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mr-sky-blue focus-visible:ring-offset-2 focus-visible:ring-offset-mr-soft-black/40"
            >
              {MODE_REMOTE_HERO.ctaPrimary.label}
            </a>
            <a
              href={MODE_REMOTE_HERO.ctaSecondary.href}
              className="inline-flex items-center gap-1.5 pb-1 text-[11px] font-medium tracking-[0.14em] text-mr-warm-white/70 uppercase transition-opacity hover:opacity-100"
            >
              {MODE_REMOTE_HERO.scrollHint}
              <span aria-hidden="true">↓</span>
            </a>
          </div>
        </HeroCopyReveal>
      </div>
    );
  }

  return (
    <>
      <div className="mr-hero-v4__exit-title">
        <div className="mr-hero-layout__title">
          <HeroTitleWords
            lines={[MODE_REMOTE_HERO.titleLine1, MODE_REMOTE_HERO.titleLine2]}
            baseDelayMs={640}
            className={`mr-hero-layout__title-text text-balance ${textTone} drop-shadow-[0_2px_24px_rgba(17,17,15,0.35)]`}
          />
        </div>
      </div>

      <div className="mr-hero-v4__exit-copy">
        <div className="mr-hero-layout__subtitle">
          <HeroCopyReveal delayMs={COPY_BASE_DELAY + 520}>
            <p className="mt-5 font-mr-accent text-xl text-[#FFC4A8] drop-shadow-[0_1px_14px_rgba(17,17,15,0.5)] sm:text-2xl">
              {MODE_REMOTE_HERO.handwritten}
            </p>
          </HeroCopyReveal>
        </div>

        <div className="mr-hero-layout__cta">
          <HeroCopyReveal delayMs={COPY_BASE_DELAY + 720}>
            <div className="mt-6 flex flex-col items-center gap-3 md:mt-7">
              <a
                href={MODE_REMOTE_HERO.ctaPrimary.href}
                className={[
                  "inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-7 text-sm font-semibold transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mr-sky-blue focus-visible:ring-offset-2",
                  isOverlay
                    ? "bg-mr-warm-white text-mr-soft-black hover:bg-mr-sky-blue hover:text-mr-soft-black focus-visible:ring-offset-mr-soft-black/40"
                    : "bg-mr-soft-black text-mr-warm-white hover:bg-mr-tropical-green focus-visible:ring-offset-2",
                ].join(" ")}
              >
                {MODE_REMOTE_HERO.ctaPrimary.label}
              </a>
              <a
                href={MODE_REMOTE_HERO.ctaSecondary.href}
                className={[
                  "inline-flex items-center gap-1.5 text-xs font-medium tracking-wide transition-opacity hover:opacity-100",
                  isOverlay ? "text-mr-warm-white/65 opacity-80" : "text-mr-soft-black/50",
                ].join(" ")}
              >
                {MODE_REMOTE_HERO.scrollHint}
                <span aria-hidden="true">↓</span>
              </a>
            </div>
          </HeroCopyReveal>
        </div>
      </div>
    </>
  );
}

function HeroDesktopTabletContent() {
  const reduceMotion = usePrefersReducedMotion();

  return (
    <>
      <div className="mr-hero-v4__bg-exit absolute inset-0 z-0">
        <div
          className={[
            "relative h-full w-full",
            reduceMotion ? "" : "mr-hero-v3__enter mr-hero-v3__enter--main",
          ].join(" ")}
        >
          <Image
            src={MODE_REMOTE_MEDIA.main.poster}
            alt=""
            fill
            priority
            sizes="100vw"
            className="mr-hero-v4__bg mr-hero-v3__media-image object-cover"
          />
        </div>
        <div className="mr-hero-v4__scrim pointer-events-none absolute inset-0" aria-hidden="true" />
      </div>

      <div className="mr-hero-v3__sticky-backdrop pointer-events-none absolute inset-0 z-[1]" aria-hidden="true" />

      <HeroFloatingMedia />

      <div className="pointer-events-none relative z-[3] flex h-full min-h-[inherit] items-center justify-center px-4 py-24 sm:px-6 md:py-28 lg:px-8">
        <div className="mr-hero-v3__copy mr-hero-v4__copy pointer-events-auto relative w-full max-w-2xl text-center">
          <div className="mr-hero-v4__copy-glow pointer-events-none absolute inset-x-[-12%] inset-y-[-18%] -z-[1]" aria-hidden="true" />
          <HeroCopyBlock variant="overlay" />
        </div>
      </div>
    </>
  );
}

export default function ModeRemoteHero() {
  const reduceMotion = usePrefersReducedMotion();
  const desktopSceneRef = useRef<HTMLDivElement>(null);

  useHeroDesktopScrollExit(desktopSceneRef, {
    disabled: reduceMotion,
    stickyVh: 1,
  });

  return (
    <section
      data-mr-hero
      className="mr-hero-v3 mr-hero-v4 relative overflow-x-clip bg-mr-soft-black"
      aria-labelledby="mode-remote-hero-heading"
    >
      {/* Mobile */}
      <div className="relative min-h-[100svh] min-h-[100dvh] md:hidden">
        <Image
          src={MODE_REMOTE_HERO.mobileBackground}
          alt=""
          fill
          priority
          sizes="100vw"
          className="mr-hero-v3__mobile-bg object-cover"
        />
        <div className="mr-hero-v3__mobile-overlay absolute inset-0" aria-hidden="true" />
        <div className="relative z-[2] flex min-h-[100svh] min-h-[100dvh] flex-col justify-end px-5 pb-[max(1.75rem,env(safe-area-inset-bottom))] pt-[5.75rem] sm:px-6 sm:pb-8">
          <HeroCopyBlock variant="mobile" />
        </div>
      </div>

      {/* Tablet + desktop */}
      {reduceMotion ? (
        <div className="relative hidden min-h-[100svh] min-h-[100dvh] md:block">
          <HeroDesktopTabletContent />
        </div>
      ) : (
        <div
          ref={desktopSceneRef}
          className="mr-hero-v3__scroll-scene mr-hero-v4__scroll-scene mr-scroll-scene relative hidden md:block"
        >
          <div className="mr-hero-v4__sticky-viewport mr-hero-v3__sticky-viewport relative">
            <HeroDesktopTabletContent />
          </div>
        </div>
      )}
    </section>
  );
}
