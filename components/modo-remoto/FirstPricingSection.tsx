"use client";

import { useRef } from "react";
import AboutReveal from "@/components/modo-remoto/AboutReveal";
import ModeRemoteCheckoutLink from "@/components/modo-remoto/ModeRemoteCheckoutLink";
import ModeRemoteWhatsAppLink from "@/components/modo-remoto/ModeRemoteWhatsAppLink";
import { MR_CONTAINER, MR_SECTION_ANCHOR } from "@/components/modo-remoto/designTokens";
import { modeRemoteConfig, MODE_REMOTE_PRICING } from "@/data/modeRemoteContent";
import { useElementScrollProgress } from "@/hooks/useElementScrollProgress";
import { useMotionCapabilities } from "@/hooks/useMotionCapabilities";

function formatPrice(value: number) {
  return value.toFixed(2);
}

/**
 * CTA de precio en un solo viewport: sin FAQ ni sticky que se recorte
 * contra el header.
 */
export default function FirstPricingSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { reduceMotion, enableStickyScenes, isMobile } = useMotionCapabilities();

  useElementScrollProgress(sectionRef, {
    disabled: reduceMotion || isMobile,
    runway: enableStickyScenes ? 0.55 : 0.4,
  });

  return (
    <section
      id="precio"
      ref={sectionRef}
      data-mr-snap="start"
      className={`mr-scroll-scene relative flex h-[100svh] h-[100dvh] max-h-[100dvh] flex-col justify-center overflow-hidden bg-mr-soft-black ${MR_SECTION_ANCHOR} py-[clamp(0.75rem,2vh,1.5rem)]`}
      aria-labelledby="pricing-heading"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-80"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(circle at 15% 20%, rgba(53,107,85,0.35), transparent 45%), radial-gradient(circle at 85% 75%, rgba(121,199,232,0.2), transparent 42%)",
          transform:
            reduceMotion || isMobile
              ? undefined
              : "translate3d(0, calc(var(--scroll-progress) * -16px), 0)",
        }}
      />

      <div className={`relative flex min-h-0 flex-1 items-center ${MR_CONTAINER}`}>
        <AboutReveal className="w-full">
          <div
            className={[
              "mr-pricing-card relative mx-auto w-full max-w-xl overflow-hidden rounded-[1.5rem] border border-white/10 bg-mr-warm-white p-[clamp(1rem,2.4vh,1.75rem)] shadow-[0_32px_80px_-24px_rgba(0,0,0,0.55)] sm:max-w-xl",
              !reduceMotion ? "transition-transform duration-500 hover:scale-[1.005]" : "",
            ].join(" ")}
          >
            <span className="absolute right-4 top-4 rounded-full bg-mr-tropical-green px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-mr-warm-white sm:right-5 sm:top-5 sm:text-[11px]">
              {MODE_REMOTE_PRICING.floatingTags[0]}
            </span>

            <h2
              id="pricing-heading"
              className="max-w-md pr-24 font-mr-display text-[clamp(1.375rem,min(3.2vw,3.6vh),2rem)] font-semibold leading-tight tracking-[-0.02em] text-mr-soft-black"
            >
              {MODE_REMOTE_PRICING.title}
            </h2>
            <p className="mt-[clamp(0.4rem,1.1vh,0.65rem)] max-w-md text-[clamp(0.8125rem,min(1vw,1.55vh),0.9375rem)] leading-snug text-mr-soft-black/72">
              {MODE_REMOTE_PRICING.description}
            </p>

            <div className="mt-[clamp(0.65rem,1.8vh,1.1rem)] border-t border-mr-soft-black/10 pt-[clamp(0.65rem,1.8vh,1.1rem)]">
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-mr-tropical-green sm:text-[11px]">
                {MODE_REMOTE_PRICING.priceLabel}
              </p>
              <div className="mt-1.5 flex flex-wrap items-end gap-2.5">
                <p className="text-sm text-mr-soft-black/45 line-through sm:text-base">
                  {modeRemoteConfig.currency} {modeRemoteConfig.regularPrice}
                </p>
                <p className="font-mr-display text-[clamp(1.875rem,min(4.5vw,5vh),2.75rem)] font-semibold leading-none tracking-[-0.03em] text-mr-soft-black">
                  {modeRemoteConfig.currency} {formatPrice(modeRemoteConfig.currentPrice)}
                </p>
              </div>
              <p className="mt-1 text-xs text-mr-soft-black/60 sm:text-sm">{MODE_REMOTE_PRICING.paymentNote}</p>
            </div>

            <ul className="mt-[clamp(0.65rem,1.8vh,1.1rem)] columns-1 gap-x-8 space-y-[clamp(0.25rem,0.75vh,0.4rem)] sm:columns-2">
              {MODE_REMOTE_PRICING.includes.map((item) => (
                <li
                  key={item}
                  className="flex break-inside-avoid items-start gap-2 text-[clamp(0.75rem,min(0.95vw,1.45vh),0.875rem)] leading-snug text-mr-soft-black/78"
                >
                  <span
                    className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-mr-tropical-green"
                    aria-hidden="true"
                  />
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-[clamp(0.75rem,2vh,1.25rem)] flex flex-col gap-2">
              <ModeRemoteCheckoutLink
                location="first_pricing"
                className="inline-flex min-h-10 w-full items-center justify-center rounded-full bg-mr-soft-black px-8 text-sm font-semibold text-mr-warm-white transition-colors duration-300 hover:bg-mr-tropical-green focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mr-sky-blue focus-visible:ring-offset-2 focus-visible:ring-offset-mr-warm-white sm:min-h-11 sm:text-[0.9375rem]"
                ariaLabel="Acceder a Modo Remoto — abre el checkout de Hotmart en una nueva pestaña"
              >
                {MODE_REMOTE_PRICING.ctaPrimary}
              </ModeRemoteCheckoutLink>
              <p className="text-center text-[11px] text-mr-soft-black/50">
                {MODE_REMOTE_PRICING.hotmartNote}
              </p>
              <ModeRemoteWhatsAppLink
                location="first_pricing"
                className="mx-auto text-center text-sm font-medium text-mr-soft-black/70 underline-offset-4 transition-colors hover:text-mr-tropical-green hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mr-sky-blue"
              >
                {MODE_REMOTE_PRICING.ctaWhatsApp}
              </ModeRemoteWhatsAppLink>
            </div>
          </div>
        </AboutReveal>
      </div>
    </section>
  );
}
