"use client";

import Link from "next/link";
import AnimatedWordsTitle from "@/components/inzaid/AnimatedWordsTitle";
import type { Locale } from "@/lib/i18n/config";
import {
  HeroVideoRevealProvider,
  HeroVideoRevealSection,
  HeroVideoSeeMoreButton,
} from "@/components/inzaid/HeroVideoReveal";

type InzaidHeroProps = {
  locale: Locale;
  headline: string;
  subheadline: string;
  ctaPrimary: string;
  ctaSecondary: string;
  mockupDesktopAlt: string;
  mockupMobileAlt: string;
  videoDesktopTitle: string;
  videoDesktopSubtitle: string;
  videoMobileTitle: string;
  videoMobileSubtitle: string;
};

const DESKTOP_VIDEO = "/assets/images/hero/hero-video-mockup-desktop.mp4";
const DESKTOP_POSTER = "/assets/images/hero/hero-image-desktop.webp";
const MOBILE_VIDEO = "/assets/images/hero/hero-video-mockup.MOV";
const MOBILE_POSTER = "/assets/images/hero/hero-image-mobile.webp";

/**
 * Hero INZAID — un solo contenedor: titular, subtítulo, CTAs y botón See more.
 */
export default function InzaidHero({
  locale,
  headline,
  subheadline,
  ctaPrimary,
  ctaSecondary,
  mockupDesktopAlt,
  mockupMobileAlt,
  videoDesktopTitle,
  videoDesktopSubtitle,
  videoMobileTitle,
  videoMobileSubtitle,
}: InzaidHeroProps) {
  const contactHref = `/${locale}#site-footer`;
  const workAnchorHref = `/${locale}#selected-work`;

  return (
    <section
      id="inzaid-hero"
      className="border-b border-black/[0.06] bg-[#FFFFFF] pb-16 pt-6 sm:pb-20 sm:pt-8 md:pb-22 md:pt-10 lg:pb-24 lg:pt-12"
      aria-labelledby="inzaid-hero-heading"
    >
      <div className="px-4 sm:px-6 lg:px-8">
        <div className="mx-auto w-full max-w-[69rem]">
          <HeroVideoRevealProvider
            desktopVideoSrc={DESKTOP_VIDEO}
            desktopPosterSrc={DESKTOP_POSTER}
            desktopAlt={mockupDesktopAlt}
            desktopTitle={videoDesktopTitle}
            desktopSubtitle={videoDesktopSubtitle}
            mobileVideoSrc={MOBILE_VIDEO}
            mobilePosterSrc={MOBILE_POSTER}
            mobileAlt={mockupMobileAlt}
            mobileTitle={videoMobileTitle}
            mobileSubtitle={videoMobileSubtitle}
          >
            <div className="group relative flex w-full flex-col overflow-hidden rounded-2xl border border-black/[0.07] bg-white shadow-[0_1px_2px_rgba(0,0,0,0.04),0_4px_12px_rgba(0,0,0,0.05),0_12px_40px_rgba(0,0,0,0.08),0_0_28px_rgba(255,255,255,0.34)] ring-1 ring-black/[0.04] transition-[box-shadow,transform] duration-500 ease-out hover:-translate-y-0.5 hover:shadow-[0_2px_6px_rgba(0,0,0,0.06),0_10px_24px_rgba(0,0,0,0.1),0_20px_54px_rgba(0,0,0,0.14),0_0_46px_rgba(255,255,255,0.55)] sm:rounded-[1.75rem]">
              <div
                className="pointer-events-none absolute inset-0 opacity-70 transition-opacity duration-500 ease-out group-hover:opacity-100"
                aria-hidden="true"
              >
                <div className="absolute -inset-x-8 -top-12 h-36 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.75),transparent_68%)]" />
              </div>

              <div className="relative z-10 p-6 sm:p-8 lg:p-10 xl:p-12">
                <div className="flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-between lg:gap-12 xl:gap-14">
                  <div className="inzaid-hero-reveal inzaid-hero-reveal-delay-1 flex min-w-0 flex-1 flex-col items-start text-left">
                    <h1
                      id="inzaid-hero-heading"
                      className="text-[clamp(2.8rem,7vw,6.4rem)] font-semibold leading-[0.92] tracking-[-0.06em] text-black transition-transform duration-300 ease-out hover:-translate-y-0.5"
                    >
                      <AnimatedWordsTitle
                        text={headline}
                        direction="left"
                        className="inline"
                      />
                    </h1>
                    <p className="mt-5 max-w-2xl text-base leading-relaxed text-neutral-600 md:text-lg md:leading-relaxed">
                      {subheadline}
                    </p>
                    <div className="mt-10 flex w-full flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                      <Link
                        href={contactHref}
                        className="relative inline-flex min-h-12 w-full items-center justify-center overflow-hidden border border-black bg-black px-6 text-center text-[11px] font-semibold uppercase tracking-[0.2em] text-white transition-colors duration-200 hover:bg-white hover:text-black sm:w-auto sm:min-w-[12rem] before:pointer-events-none before:absolute before:inset-0 before:-translate-x-[120%] before:skew-x-[-20deg] before:bg-gradient-to-r before:from-transparent before:via-white/30 before:to-transparent before:transition-transform before:duration-500 hover:before:translate-x-[120%]"
                      >
                        {ctaPrimary}
                      </Link>
                      <Link
                        href={workAnchorHref}
                        className="relative inline-flex min-h-12 w-full items-center justify-center overflow-hidden border border-black/20 bg-white px-6 text-center text-[11px] font-semibold uppercase tracking-[0.18em] text-neutral-900 transition-all duration-200 ease-out hover:border-black hover:bg-black hover:text-white sm:w-auto sm:min-w-[12rem] before:pointer-events-none before:absolute before:inset-0 before:-translate-x-[120%] before:skew-x-[-20deg] before:bg-gradient-to-r before:from-transparent before:via-black/[0.06] before:to-transparent before:transition-transform before:duration-500 hover:before:translate-x-[120%]"
                      >
                        {ctaSecondary}
                      </Link>
                    </div>
                  </div>

                  <div className="inzaid-hero-reveal inzaid-hero-reveal-delay-2 flex shrink-0 justify-center lg:justify-end lg:pl-4">
                    <HeroVideoSeeMoreButton />
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-10 sm:mt-12 lg:mt-14">
              <HeroVideoRevealSection />
            </div>
          </HeroVideoRevealProvider>
        </div>
      </div>
    </section>
  );
}
