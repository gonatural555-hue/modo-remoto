"use client";

import Image from "next/image";
import Link from "next/link";
import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
} from "react";
import { createPortal } from "react-dom";
import type { Locale } from "@/lib/i18n/config";
import { useTranslations } from "@/components/i18n/LocaleProvider";
import type { InzaidServiceItem } from "@/components/inzaid/InzaidServices";
import { SITIO_WEB_ECOMMERCE_SRC } from "@/lib/inzaid-assets";

/** Rutas reales en repo; orden = ecommerce, corporativo, rediseño, blog. */
const SERVICE_SLIDE_IMAGES = [
  SITIO_WEB_ECOMMERCE_SRC,
  "/assets/images/categories/sitio-web-corporativo.webp",
  // Placeholder visual hasta asset dedicado “antes/después” o case de rediseño:
  "/assets/images/categories/ecommerce-image-02.webp",
  "/assets/images/hero/hero-image-mobile.webp",
] as const;

export type InzaidServiceSlideCopy = {
  category: string;
  title: string;
  description: string;
  imageAlt: string;
};

type InzaidServicesShowcaseProps = {
  locale: Locale;
  title: string;
  subtitle: string;
  ctaLabel: string;
  carouselPrev: string;
  carouselNext: string;
  items: InzaidServiceItem[];
  slides: InzaidServiceSlideCopy[];
};

const SLIDE_COUNT = 4;
const AUTOPLAY_MS = 5600;

function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return reduced;
}

export default function InzaidServicesShowcase({
  locale,
  title,
  subtitle,
  ctaLabel,
  carouselPrev,
  carouselNext,
  items,
  slides,
}: InzaidServicesShowcaseProps) {
  const t = useTranslations();
  const contactHref = `/${locale}/contact`;
  const regionId = useId();
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [hoverPause, setHoverPause] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [isClient, setIsClient] = useState(false);
  const reducedMotion = usePrefersReducedMotion();

  const safeSlides = slides.slice(0, SLIDE_COUNT);
  const safeItems = items.slice(0, SLIDE_COUNT);

  const go = useCallback((next: number) => {
    const len = Math.min(safeItems.length, SLIDE_COUNT);
    if (len === 0) return;
    setActiveIndex(((next % len) + len) % len);
  }, [safeItems.length]);

  const goPrev = useCallback(() => go(activeIndex - 1), [activeIndex, go]);
  const goNext = useCallback(() => go(activeIndex + 1), [activeIndex, go]);
  const openLightboxAt = useCallback((index: number) => {
    setActiveIndex(index);
    setLightboxOpen(true);
  }, []);

  useEffect(() => {
    if (reducedMotion) {
      setRevealed(true);
      return;
    }
    const el = sectionRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e?.isIntersecting) setRevealed(true);
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [reducedMotion]);

  useEffect(() => {
    if (reducedMotion || hoverPause) return;
    const id = window.setInterval(() => {
      setActiveIndex((i) => {
        const len = Math.min(safeItems.length, SLIDE_COUNT);
        return len ? (i + 1) % len : 0;
      });
    }, AUTOPLAY_MS);
    return () => window.clearInterval(id);
  }, [hoverPause, reducedMotion, safeItems.length]);

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (!lightboxOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (ev: KeyboardEvent) => {
      if (ev.key === "Escape") setLightboxOpen(false);
      if (ev.key === "ArrowLeft") goPrev();
      if (ev.key === "ArrowRight") goNext();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [goNext, goPrev, lightboxOpen]);

  const contentVisible = reducedMotion || revealed;
  const popEase =
    "ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:ease-linear";

  return (
    <section
      ref={sectionRef}
      id="services"
      className="relative scroll-mt-4 border-b border-black/10 bg-white text-black"
      aria-labelledby={regionId}
      onMouseEnter={() => setHoverPause(true)}
      onMouseLeave={() => setHoverPause(false)}
    >
      {/* Trama muy suave entre bloques (hero → servicios) */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-black/[0.04] to-transparent"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-20 lg:px-8 lg:py-24">
        <header className="mx-auto max-w-3xl text-center">
          <h2
            id={regionId}
            className={`text-[clamp(1.85rem,4vw,3rem)] font-semibold leading-[1.1] tracking-tight text-black will-change-transform motion-reduce:will-change-auto ${popEase} transition-[opacity,transform] duration-[680ms] motion-reduce:transition-none ${
              contentVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-2 opacity-0 motion-reduce:translate-y-0 motion-reduce:opacity-100"
            }`}
          >
            <span
              className={`inline-block origin-center transition-transform duration-300 ease-out will-change-transform motion-reduce:will-change-auto motion-reduce:transition-none ${
                contentVisible
                  ? "scale-100"
                  : "scale-[0.96] motion-reduce:scale-100"
              } hover:scale-[1.02] motion-reduce:hover:scale-100`}
            >
              {title}
            </span>
          </h2>
          <p
            className={`mt-5 text-base leading-relaxed text-black/55 md:text-lg motion-reduce:delay-0 ${popEase} transition-[opacity,transform] delay-100 duration-[680ms] motion-reduce:transition-none ${
              contentVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-2 opacity-0 motion-reduce:translate-y-0 motion-reduce:opacity-100"
            }`}
          >
            <span
              className={`inline-block origin-center transition-transform delay-100 duration-300 ease-out will-change-transform motion-reduce:will-change-auto motion-reduce:transition-none motion-reduce:delay-0 ${
                contentVisible
                  ? "scale-100"
                  : "scale-[0.96] motion-reduce:scale-100"
              } hover:scale-[1.02] motion-reduce:hover:scale-100`}
            >
              {subtitle}
            </span>
          </p>
        </header>

        <div
          className={`mt-12 flex flex-col gap-8 transition-opacity duration-[900ms] ease-in-out motion-reduce:transition-none lg:mt-16 lg:grid lg:grid-cols-2 lg:items-start lg:gap-12 xl:gap-14 ${
            contentVisible
              ? "opacity-100 delay-150"
              : "opacity-0 motion-reduce:opacity-100 motion-reduce:delay-0"
          }`}
        >
          {/* Mobile: carrusel primero; desktop: servicios izquierda */}
          <div className="order-2 lg:order-1">
            <div className="rounded-2xl border border-black/[0.07] bg-white p-4 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_4px_12px_rgba(0,0,0,0.05),0_12px_40px_rgba(0,0,0,0.08)] ring-1 ring-black/[0.04] sm:rounded-[1.75rem] sm:p-5">
              <ul className="flex flex-col gap-2.5" role="list">
                {safeItems.map((item, i) => {
                  const active = i === activeIndex;
                  return (
                    <li key={item.key}>
                      <button
                        type="button"
                        className={`group w-full rounded-xl border px-4 py-4 text-left transition-[border-color,background-color,transform,box-shadow] duration-300 ease-out motion-reduce:transition-none md:px-5 md:py-5 ${
                          active
                            ? "border-black/[0.25] bg-black/[0.04] shadow-[0_1px_0_rgba(0,0,0,0.04)]"
                            : "border-black/10 bg-transparent hover:-translate-y-0.5 hover:border-black/25 hover:bg-black/[0.02]"
                        } `}
                        aria-current={active ? "true" : undefined}
                        onMouseEnter={() => setActiveIndex(i)}
                        onFocus={() => setActiveIndex(i)}
                      onClick={() => openLightboxAt(i)}
                      >
                        <span
                          className={`text-[11px] font-semibold uppercase tracking-[0.2em] transition-colors duration-200 ${
                            active ? "text-black" : "text-black/65 group-hover:text-black"
                          }`}
                        >
                          {item.name}
                        </span>
                        <p
                          className={`mt-2 text-sm leading-relaxed transition-colors duration-200 md:text-[15px] ${
                            active ? "text-black/70" : "text-black/50 group-hover:text-black/60"
                          }`}
                        >
                          {item.description}
                        </p>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          <div className="order-1 min-w-0 lg:order-2 lg:sticky lg:top-28">
            <div
              className="relative overflow-hidden rounded-2xl border border-black/[0.07] bg-white shadow-[0_1px_2px_rgba(0,0,0,0.04),0_4px_12px_rgba(0,0,0,0.05),0_12px_40px_rgba(0,0,0,0.08)] ring-1 ring-black/[0.04] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black/15 focus-visible:ring-offset-2 focus-visible:ring-offset-white sm:rounded-[1.75rem]"
              role="region"
              aria-roledescription={t("common.a11y.carousel")}
              aria-label={title}
              tabIndex={0}
              onKeyDown={(ev) => {
                if (ev.key === "ArrowLeft") {
                  ev.preventDefault();
                  goPrev();
                }
                if (ev.key === "ArrowRight") {
                  ev.preventDefault();
                  goNext();
                }
              }}
            >
              <div className="flex h-9 shrink-0 items-center gap-2 border-b border-black/[0.08] bg-neutral-50 px-3">
                <div className="flex gap-1.5" aria-hidden="true">
                  <span className="h-2 w-2 rounded-full bg-black/12" />
                  <span className="h-2 w-2 rounded-full bg-black/12" />
                  <span className="h-2 w-2 rounded-full bg-black/12" />
                </div>
                <div className="mx-1 min-h-[1.25rem] flex-1 rounded border border-black/[0.08] bg-white px-2 py-0.5">
                  <span className="block truncate text-[10px] text-black/40">
                    preview.inzaid.studio
                  </span>
                </div>
              </div>

              {/* Viewport alineado con capturas 1600×731: imagen completa, sin recorte */}
              <button
                type="button"
                className="relative block aspect-[1600/731] w-full cursor-zoom-in bg-neutral-100 text-left"
                onClick={() => setLightboxOpen(true)}
                aria-label={t("common.a11y.expandImageTitle").replace(
                  "{{title}}",
                  safeSlides[activeIndex]?.title ?? title
                )}
              >
                {safeSlides.map((slide, i) => {
                  const visible = i === activeIndex;
                  return (
                    <div
                      key={safeItems[i]?.key ?? String(i)}
                      className={`absolute inset-0 transition-opacity duration-[720ms] ease-in-out motion-reduce:transition-none ${
                        visible
                          ? "z-10 opacity-100"
                          : "z-0 opacity-0 pointer-events-none"
                      }`}
                      aria-hidden={!visible}
                    >
                      <Image
                        src={SERVICE_SLIDE_IMAGES[i] ?? SERVICE_SLIDE_IMAGES[0]}
                        alt={slide.imageAlt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-contain object-center"
                        priority={i === 0}
                        unoptimized={i === 0}
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-white via-white/40 to-transparent" />
                      <div className="absolute inset-x-0 bottom-0 p-4 md:p-5">
                        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-black/45">
                          {slide.category}
                        </p>
                        <h3 className="mt-1 text-lg font-semibold tracking-tight text-black md:text-xl">
                          {slide.title}
                        </h3>
                        <p className="mt-1.5 max-w-prose text-sm leading-relaxed text-black/65">
                          {slide.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </button>

              <div className="flex items-center justify-between gap-3 border-t border-black/[0.08] bg-white px-3 py-3 md:px-4">
                <div className="flex gap-1.5" aria-label={t("common.a11y.slides")}>
                  {safeSlides.map((dotSlide, i) => (
                    <button
                      key={String(i)}
                      type="button"
                      aria-current={i === activeIndex ? "true" : undefined}
                      className={`h-1.5 rounded-full transition-[width,background-color] duration-300 motion-reduce:transition-none ${
                        i === activeIndex
                          ? "w-7 bg-black"
                          : "w-1.5 bg-black/20 hover:bg-black/35"
                      }`}
                      onClick={() => setActiveIndex(i)}
                      aria-label={t("common.a11y.slideDotLabel")
                        .replace("{{category}}", dotSlide.category)
                        .replace("{{index}}", String(i + 1))}
                    />
                  ))}
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={goPrev}
                    className="flex h-11 w-11 items-center justify-center border border-black/15 text-black/70 transition hover:border-black/30 hover:bg-black/[0.04] hover:text-black motion-reduce:transition-none"
                    aria-label={carouselPrev}
                  >
                    <ChevronIcon dir="left" />
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    className="flex h-11 w-11 items-center justify-center border border-black/15 text-black/70 transition hover:border-black/30 hover:bg-black/[0.04] hover:text-black motion-reduce:transition-none"
                    aria-label={carouselNext}
                  >
                    <ChevronIcon dir="right" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div
          className={`mt-10 flex justify-center sm:mt-12 ${popEase} transition-[opacity,transform] delay-200 duration-[680ms] motion-reduce:transition-none ${
            contentVisible
              ? "translate-y-0 opacity-100"
              : "translate-y-2 opacity-0 motion-reduce:translate-y-0 motion-reduce:opacity-100"
          }`}
        >
          <Link
            href={contactHref}
            className="relative inline-flex w-auto min-h-[3.5rem] max-w-full items-center justify-center overflow-hidden border border-black bg-black px-5 text-center text-xs font-semibold uppercase tracking-[0.2em] text-white transition-colors duration-200 hover:bg-neutral-900 sm:min-h-14 sm:px-6 sm:text-sm before:pointer-events-none before:absolute before:inset-0 before:-translate-x-[120%] before:skew-x-[-20deg] before:bg-gradient-to-r before:from-transparent before:via-white/30 before:to-transparent before:transition-transform before:duration-500 hover:before:translate-x-[120%] motion-reduce:before:hidden"
          >
            {ctaLabel}
          </Link>
        </div>
      </div>

      {isClient && lightboxOpen
        ? createPortal(
            <div
              className="fixed inset-0 z-[140] flex items-center justify-center bg-black/70 px-4 py-6 backdrop-blur-sm sm:px-6 lg:px-8"
              role="dialog"
              aria-modal="true"
              aria-label={safeSlides[activeIndex]?.title ?? title}
              onClick={() => setLightboxOpen(false)}
            >
              <div
                className="relative w-full max-w-6xl overflow-hidden rounded-2xl border border-white/20 bg-black shadow-[0_16px_56px_rgba(0,0,0,0.4)] sm:rounded-[1.75rem]"
                onClick={(ev) => ev.stopPropagation()}
              >
                <div className="relative flex h-10 items-center justify-center border-b border-white/15 bg-white/[0.04] px-3 sm:h-11 sm:px-4">
                  <p className="truncate text-center text-[11px] font-semibold uppercase tracking-[0.16em] text-white/75 sm:text-xs">
                    {safeSlides[activeIndex]?.category}
                  </p>
                  <button
                    type="button"
                    onClick={() => setLightboxOpen(false)}
                    className="absolute right-3 inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/20 text-white/80 transition hover:bg-white/[0.08] hover:text-white sm:right-4"
                    aria-label={t("common.a11y.closeLightbox")}
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth={1.5}
                      stroke="currentColor"
                      className="h-4 w-4"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>

                <div className="relative aspect-[1600/731] w-full bg-black">
                  <Image
                    src={SERVICE_SLIDE_IMAGES[activeIndex] ?? SERVICE_SLIDE_IMAGES[0]}
                    alt={safeSlides[activeIndex]?.imageAlt ?? title}
                    fill
                    sizes="100vw"
                    className="object-contain object-center"
                    priority
                    unoptimized={activeIndex === 0}
                  />

                  <div className="pointer-events-none absolute inset-x-0 bottom-3 z-20 flex justify-center sm:bottom-4">
                    <div className="pointer-events-auto flex items-center gap-2 rounded-2xl border border-white/20 bg-black/55 p-2 backdrop-blur-sm">
                      <button
                        type="button"
                        onClick={goPrev}
                        className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/25 text-white/80 transition hover:border-white/45 hover:bg-white/[0.1] hover:text-white"
                        aria-label={carouselPrev}
                      >
                        <ChevronIcon dir="left" />
                      </button>
                      <button
                        type="button"
                        onClick={goNext}
                        className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/25 text-white/80 transition hover:border-white/45 hover:bg-white/[0.1] hover:text-white"
                        aria-label={carouselNext}
                      >
                        <ChevronIcon dir="right" />
                      </button>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-center border-t border-white/15 bg-white/[0.03] px-3 py-3 sm:px-4">
                  <div className="min-w-0 flex-1 text-center">
                    <h3 className="truncate text-base font-semibold tracking-tight text-white sm:text-lg">
                      {safeSlides[activeIndex]?.title}
                    </h3>
                    <p className="mx-auto mt-1 line-clamp-2 max-w-2xl text-sm text-white/70">
                      {safeSlides[activeIndex]?.description}
                    </p>
                  </div>
                </div>
              </div>
            </div>,
            document.body
          )
        : null}
    </section>
  );
}

function ChevronIcon({ dir }: { dir: "left" | "right" }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      {dir === "left" ? (
        <path d="M15 6l-6 6 6 6" />
      ) : (
        <path d="M9 6l6 6-6 6" />
      )}
    </svg>
  );
}
