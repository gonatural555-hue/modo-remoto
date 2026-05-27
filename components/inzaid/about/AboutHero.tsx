import Link from "next/link";
import AnimatedWordsTitle from "@/components/inzaid/AnimatedWordsTitle";
import AboutReveal from "@/components/inzaid/about/AboutReveal";
import {
  AboutBody,
  AboutContainer,
  AboutEyebrow,
  AboutGlassCard,
  aboutPrimaryButtonClass,
  aboutSecondaryButtonClass,
  AboutSectionShell,
  AboutGridGlow,
} from "@/components/inzaid/about/primitives";
import type { AboutHeroContent } from "@/components/inzaid/about/types";
import type { Locale } from "@/lib/i18n/config";

type AboutHeroProps = {
  locale: Locale;
  content: AboutHeroContent;
};

function HeroVisual() {
  return (
    <div className="relative mx-auto w-full max-w-[38rem] lg:max-w-none">
      <div className="absolute inset-x-[12%] top-[10%] h-24 rounded-full bg-[radial-gradient(circle,rgba(129,153,255,0.28),transparent_72%)] blur-3xl" />
      <AboutGlassCard className="min-h-[26rem] p-5 sm:min-h-[31rem] sm:p-6">
        <div className="flex h-full flex-col justify-between">
          <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.26em] text-black/38">
            <span>Infrastructure</span>
            <span>AI Systems</span>
          </div>

          <div className="grid gap-4 sm:grid-cols-[1.3fr_0.9fr]">
            <div className="rounded-[1.4rem] border border-black/8 bg-black/[0.02] p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] sm:p-5">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-black/75" />
                <span className="h-2.5 w-2.5 rounded-full bg-black/18" />
                <span className="h-2.5 w-2.5 rounded-full bg-black/18" />
              </div>
              <div className="mt-6 space-y-3">
                <div className="h-3 rounded-full bg-black/8" />
                <div className="h-3 w-4/5 rounded-full bg-black/8" />
                <div className="h-px bg-black/10" />
                <div className="grid grid-cols-3 gap-3">
                  <div className="rounded-2xl border border-black/8 bg-white/90 p-3">
                    <div className="h-12 rounded-xl bg-[linear-gradient(180deg,rgba(255,255,255,1),rgba(226,232,240,0.72))]" />
                    <div className="mt-3 h-2 rounded-full bg-black/10" />
                  </div>
                  <div className="rounded-2xl border border-black/8 bg-white/90 p-3">
                    <div className="h-12 rounded-xl bg-[linear-gradient(180deg,rgba(224,231,255,0.95),rgba(226,232,240,0.65))]" />
                    <div className="mt-3 h-2 rounded-full bg-black/10" />
                  </div>
                  <div className="rounded-2xl border border-black/8 bg-white/90 p-3">
                    <div className="h-12 rounded-xl bg-[linear-gradient(180deg,rgba(255,255,255,1),rgba(212,212,216,0.72))]" />
                    <div className="mt-3 h-2 rounded-full bg-black/10" />
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="rounded-[1.4rem] border border-black/8 bg-white/88 p-4">
                <div className="text-[10px] uppercase tracking-[0.24em] text-black/35">
                  Signal
                </div>
                <div className="mt-5 h-24 rounded-[1.2rem] bg-[linear-gradient(180deg,rgba(248,250,252,0.96),rgba(226,232,240,0.75))] p-3">
                  <div className="flex h-full items-end gap-2">
                    <span className="h-[32%] w-full rounded-full bg-black/10" />
                    <span className="h-[48%] w-full rounded-full bg-black/15" />
                    <span className="h-[66%] w-full rounded-full bg-black/25" />
                    <span className="h-[82%] w-full rounded-full bg-black/70" />
                  </div>
                </div>
              </div>

              <div className="rounded-[1.4rem] border border-black/8 bg-black px-4 py-5 text-white shadow-[0_20px_48px_-26px_rgba(0,0,0,0.45)]">
                <p className="text-[10px] uppercase tracking-[0.24em] text-white/45">
                  System Layer
                </p>
                <div className="mt-6 flex items-end justify-between gap-4">
                  <div>
                    <p className="text-3xl font-semibold tracking-[-0.05em]">24/7</p>
                    <p className="mt-2 text-sm leading-6 text-white/64">
                      Structured, adaptive, always-on digital operations.
                    </p>
                  </div>
                  <div className="h-12 w-12 rounded-full border border-white/12 bg-white/6" />
                </div>
              </div>
            </div>
          </div>

          <div className="mt-5 flex items-center justify-between border-t border-black/8 pt-4 text-[11px] uppercase tracking-[0.22em] text-black/34">
            <span>Premium presence</span>
            <span>Automation first</span>
            <span>Scalable clarity</span>
          </div>
        </div>
      </AboutGlassCard>
    </div>
  );
}

export default function AboutHero({ locale, content }: AboutHeroProps) {
  return (
    <AboutSectionShell className="min-h-screen bg-[#FFFFFF] pt-0 sm:pt-1 md:pt-2 lg:pt-3">
      <AboutGridGlow />
      <AboutContainer className="relative pt-3 pb-10 sm:pt-4 sm:pb-14 lg:pt-5 lg:pb-20">
        <div className="mx-auto w-full max-w-[69rem]">
          <div className="grid items-center gap-14 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-16">
          <AboutReveal className="max-w-3xl">
            <AboutEyebrow>{content.eyebrow}</AboutEyebrow>
            <h1 className="mt-5 max-w-5xl text-[clamp(2.8rem,7vw,6.4rem)] font-semibold leading-[0.92] tracking-[-0.06em] text-black">
              <AnimatedWordsTitle
                text={content.title}
                direction="left"
                className="inline"
              />
            </h1>
            <AboutBody className="mt-8 max-w-2xl text-base sm:text-lg sm:leading-8">
              <p>{content.body}</p>
            </AboutBody>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href="#about-vision"
                className={`${aboutPrimaryButtonClass} sm:min-w-[12rem]`}
              >
                {content.primaryCta}
              </Link>
              <Link
                href={`/${locale}/contact`}
                className={`${aboutSecondaryButtonClass} sm:min-w-[12rem]`}
              >
                {content.secondaryCta}
              </Link>
            </div>
          </AboutReveal>

          <AboutReveal delayMs={120}>
            <HeroVisual />
          </AboutReveal>
          </div>
        </div>
      </AboutContainer>
    </AboutSectionShell>
  );
}
