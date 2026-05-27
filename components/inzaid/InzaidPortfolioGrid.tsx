"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState, type RefObject } from "react";
import type { Locale } from "@/lib/i18n/config";
import { SITIO_WEB_ECOMMERCE_SRC } from "@/lib/inzaid-assets";
import AnimatedWordsTitle from "@/components/inzaid/AnimatedWordsTitle";

/** Keys must match `inzaidHome.portfolioGrid.items[].key` in messages JSON. */
export type InzaidPortfolioGridItemKey =
  | "ecommerceWebsite"
  | "businessWebsite"
  | "blogPlatform"
  | "websiteRedesign"
  | "premiumLanding"
  | "mobileExperience";

export type InzaidPortfolioGridItem = {
  key: InzaidPortfolioGridItemKey;
  title: string;
  imageAlt: string;
};

export type InzaidPortfolioGridProps = {
  locale: Locale;
  title: string;
  subtitle: string;
  ctaAriaLabel: string;
  items: InzaidPortfolioGridItem[];
};

/**
 * Imagen por item — solo rutas existentes bajo `public/assets/images`.
 * sitio-web-ecommerce: categories
 * sitio-web-corporativo: categories
 * hero-image-mobile: hero (blog + mobile frame cards reutilizan)
 * ecommerce-image-02: categories
 * hero-image-desktop: hero
 * web-corporativas: categories
 */
type PortfolioMedia = {
  kind: "image" | "video";
  src: string;
};

const MEDIA_BY_KEY: Record<InzaidPortfolioGridItemKey, PortfolioMedia> = {
  ecommerceWebsite: {
    kind: "image",
    src: SITIO_WEB_ECOMMERCE_SRC,
  },
  businessWebsite: {
    kind: "image",
    src: "/assets/images/categories/sitio-web-corporativo.webp",
  },
  blogPlatform: {
    kind: "image",
    src: "/assets/images/categories/plataforma-blog.webp",
  },
  websiteRedesign: {
    kind: "video",
    src: "/assets/images/categories/rediseño-web.mp4",
  },
  premiumLanding: {
    kind: "image",
    src: "/assets/images/categories/landing-premium.webp",
  },
  mobileExperience: {
    kind: "image",
    src: "/assets/images/categories/mobile.webp",
  },
};

const GRID_CELL: string[] = [
  "md:row-span-2 md:min-h-[min(148vh,1529px)]",
  "md:min-h-[min(70vh,666px)]",
  "md:min-h-[min(70vh,666px)]",
  /** Rediseño web: vuelve a la celda original (sin el doble +40% global) */
  "md:col-span-2 md:min-h-[min(72vh,820px)] lg:min-h-[min(78vh,900px)]",
  "md:min-h-[min(78vh,745px)]",
  "md:min-h-[min(94vh,980px)]",
];

/** Cards con recorte tipo “dispositivo móvil” (mock vertical). */
const MOBILE_FRAME_KEYS = new Set<InzaidPortfolioGridItemKey>([
  
]);

function useReducedMotion() {
  const [r, setR] = useState(false);
  useEffect(() => {
    const m = window.matchMedia("(prefers-reduced-motion: reduce)");
    const u = () => setR(m.matches);
    u();
    m.addEventListener("change", u);
    return () => m.removeEventListener("change", u);
  }, []);
  return r;
}

function useInViewOnce(ref: RefObject<Element | null>) {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e?.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { root: null, threshold: 0.06, rootMargin: "0px 0px -5% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref]);
  return inView;
}

function useParallaxY(
  ref: RefObject<HTMLElement | null>,
  enabled: boolean
) {
  const [y, setY] = useState(0);

  useEffect(() => {
    if (!enabled) {
      const id = requestAnimationFrame(() => setY(0));
      return () => cancelAnimationFrame(id);
    }

    let raf = 0;
    const tick = () => {
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const center = r.top + r.height / 2;
      const t = (center / vh - 0.5) * 2;
      const clamped = Math.max(-1, Math.min(1, t));
      setY(clamped * 10);
    };

    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [enabled, ref]);

  return y;
}

function DiagonalArrowIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <path
        d="M7 17L17 7M17 7H9M17 7V15"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

type PortfolioCardProps = {
  item: InzaidPortfolioGridItem;
  media: PortfolioMedia;
  cellClass: string;
  mobileFrame: boolean;
  index: number;
  sectionVisible: boolean;
  reduceMotion: boolean;
  ctaAriaLabel: string;
};

function PortfolioCard({
  item,
  media,
  cellClass,
  mobileFrame,
  index,
  sectionVisible,
  reduceMotion,
  ctaAriaLabel,
}: PortfolioCardProps) {
  const mediaRef = useRef<HTMLDivElement>(null);
  const isVideo = media.kind === "video";
  const isLandingStyle =
    item.key === "premiumLanding" ||
    item.key === "mobileExperience" ||
    item.key === "blogPlatform";
  const parallaxY = useParallaxY(mediaRef, !reduceMotion && !isVideo);

  const delayMs = reduceMotion ? 0 : index * 72;

  return (
    <article
      className={[
        "group relative flex flex-col overflow-hidden rounded-[1.35rem] border border-black/[0.08] bg-white shadow-[0_22px_55px_-28px_rgba(0,0,0,0.14)] transition-[transform,box-shadow,border-color] duration-500 ease-out will-change-transform",
        isVideo
          ? "min-h-[min(96vw,560px)] sm:min-h-[min(90vw,520px)]"
          : "min-h-[min(100vw,823px)]",
        "md:hover:-translate-y-1.5 md:hover:border-black/[0.12] md:hover:shadow-[0_28px_70px_-26px_rgba(0,0,0,0.18)]",
        cellClass,
        sectionVisible
          ? "translate-y-0 opacity-100"
          : "translate-y-8 opacity-0",
        reduceMotion && "translate-y-0 opacity-100",
      ].join(" ")}
      style={{
        transitionProperty: "opacity, transform, box-shadow, border-color",
        transitionDuration: reduceMotion ? "0ms" : "680ms",
        transitionDelay: reduceMotion ? "0ms" : `${delayMs}ms`,
        transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
      }}
      aria-labelledby={`portfolio-card-title-${item.key}`}
    >
      <div
        className={[
          "relative min-h-0 flex-1",
          isVideo ? "bg-black" : "bg-neutral-100",
        ].join(" ")}
      >
        {mobileFrame ? (
          <div className="flex h-full min-h-[470px] items-center justify-center px-6 pb-2 pt-8 sm:min-h-[510px] md:min-h-[549px]">
            <div
              ref={mediaRef}
              className="relative aspect-[9/16] w-[min(42%,220px)] overflow-hidden rounded-[1.05rem] border border-black/10 shadow-[0_12px_40px_-16px_rgba(0,0,0,0.2)] sm:w-[min(48%,240px)]"
            >
              <div
                className="absolute inset-0 will-change-transform"
                style={
                  reduceMotion
                    ? undefined
                    : {
                        transform: `translate3d(0,${parallaxY}px,0) scale(1.04)`,
                        transition: "transform 0.2s ease-out",
                      }
                }
              >
                <Image
                  key={media.src}
                  src={media.src}
                  alt={item.imageAlt}
                  fill
                  sizes="(max-width: 768px) 45vw, 240px"
                  className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                />
              </div>
            </div>
          </div>
        ) : (
          <div
            ref={mediaRef}
            className={[
              "relative h-full flex-1 overflow-hidden",
              isVideo
                ? "min-h-[300px] sm:min-h-[340px] md:min-h-[min(62vh,640px)]"
                : "min-h-[470px] sm:min-h-[510px] md:min-h-0",
            ].join(" ")}
          >
            <div
              className="absolute inset-0 will-change-transform"
              style={
                reduceMotion || isVideo
                  ? undefined
                  : {
                      transform: isLandingStyle
                        ? `translate3d(0,${parallaxY}px,0)`
                        : `translate3d(0,${parallaxY}px,0) scale(1.035)`,
                      transition: "transform 0.2s ease-out",
                    }
              }
            >
              {media.kind === "video" ? (
                <video
                  src={media.src}
                  className="h-full w-full object-contain object-center"
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  aria-label={item.imageAlt}
                />
              ) : (
                <Image
                  key={media.src}
                  src={media.src}
                  alt={item.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 640px"
                  className={[
                    "object-cover object-center transition-transform duration-700 ease-out",
                    isLandingStyle
                      ? "origin-center scale-[1.00] group-hover:scale-[1.07]"
                      : "group-hover:scale-[1.05]",
                  ].join(" ")}
                  priority={index === 0}
                  unoptimized={item.key === "ecommerceWebsite"}
                />
              )}
            </div>
          </div>
        )}
      </div>

      <div className="relative z-[1] flex shrink-0 items-center justify-between gap-4 border-t border-black/[0.06] bg-white px-5 py-4 sm:px-6 sm:py-5">
        <h3
          id={`portfolio-card-title-${item.key}`}
          className="min-w-0 flex-1 text-left text-[0.9375rem] font-semibold leading-snug tracking-tight text-black sm:text-base md:text-[1.05rem]"
        >
          {item.title}
        </h3>
        <button
          type="button"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-black/[0.08] bg-neutral-100 text-black/80 shadow-sm transition-[transform,background-color,border-color,box-shadow,color] duration-500 ease-out hover:border-black hover:bg-black hover:text-white group-hover:rotate-[-32deg] group-hover:shadow-md md:h-12 md:w-12"
          aria-label={`${ctaAriaLabel}: ${item.title}`}
        >
          <DiagonalArrowIcon className="transition-transform duration-500 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </button>
      </div>
    </article>
  );
}

export default function InzaidPortfolioGrid({
  locale: _locale,
  title,
  subtitle,
  ctaAriaLabel,
  items,
}: InzaidPortfolioGridProps) {
  void _locale;
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const sectionVisible = useInViewOnce(sectionRef) || reduceMotion;

  const ordered = useMemo(() => {
    const list = items.filter((x) => x.title && MEDIA_BY_KEY[x.key]);
    return list.slice(0, 6);
  }, [items]);

  return (
    <section
      id="selected-work"
      ref={sectionRef}
      className="relative border-b border-black/[0.06] bg-[#fafafa] text-black"
      aria-labelledby="inzaid-portfolio-heading"
    >
      <div className="mx-auto max-w-7xl px-4 pb-20 pt-14 sm:px-6 sm:pb-24 sm:pt-16 md:pb-28 md:pt-20 lg:px-8">
        <header className="mx-auto max-w-3xl text-center">
          <h2
            id="inzaid-portfolio-heading"
            className="text-[clamp(1.65rem,4vw,2.65rem)] font-semibold leading-[1.08] tracking-tight text-black"
          >
            <AnimatedWordsTitle text={title} direction="left" />
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-black/55 sm:text-base md:mt-5">
            {subtitle}
          </p>
        </header>

        <div className="mx-auto mt-14 grid max-w-[1400px] grid-cols-1 gap-6 sm:mt-16 sm:gap-8 md:mt-20 md:grid-cols-2 md:gap-9 lg:gap-10">
          {ordered.map((item, index) => (
            <PortfolioCard
              key={item.key}
              item={item}
              media={MEDIA_BY_KEY[item.key]}
              cellClass={GRID_CELL[index] ?? ""}
              mobileFrame={MOBILE_FRAME_KEYS.has(item.key)}
              index={index}
              sectionVisible={sectionVisible}
              reduceMotion={reduceMotion}
              ctaAriaLabel={ctaAriaLabel}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
