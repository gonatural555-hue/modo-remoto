"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
  type RefObject,
} from "react";
import AnimatedWordsTitle from "@/components/inzaid/AnimatedWordsTitle";
import { useTranslations } from "@/components/i18n/LocaleProvider";

export type HeroVideoRevealConfig = {
  desktopVideoSrc: string;
  desktopPosterSrc: string;
  desktopAlt: string;
  desktopTitle: string;
  desktopSubtitle: string;
  mobileVideoSrc: string;
  mobilePosterSrc: string;
  mobileAlt: string;
  mobileTitle: string;
  mobileSubtitle: string;
};

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  return reduced;
}

function clamp01(value: number) {
  return Math.max(0, Math.min(1, value));
}

function easeOutCubic(t: number) {
  return 1 - Math.pow(1 - t, 3);
}

function easeInOutQuint(t: number) {
  return t < 0.5 ? 16 * t * t * t * t * t : 1 - Math.pow(-2 * t + 2, 5) / 2;
}

type HeroVideoRevealContextValue = {
  t: ReturnType<typeof useTranslations>;
  hasRevealed: boolean;
  triggerReveal: () => void;
  reducedMotion: boolean;
  revealSectionRef: RefObject<HTMLElement | null>;
  eyeRef: RefObject<HTMLSpanElement | null>;
  eyeOffset: { x: number; y: number };
  textPathId: string;
  revealT: number;
  revealTDelayed: number;
  desktopStyle: CSSProperties | undefined;
  mobileStyle: CSSProperties | undefined;
  marqueeLabel: string;
} & HeroVideoRevealConfig;

const HeroVideoRevealContext = createContext<HeroVideoRevealContextValue | null>(null);

function useHeroVideoRevealContext() {
  const ctx = useContext(HeroVideoRevealContext);
  if (!ctx) {
    throw new Error("Hero video components must be used within HeroVideoRevealProvider");
  }
  return ctx;
}

export function HeroVideoRevealProvider({
  children,
  ...config
}: HeroVideoRevealConfig & { children: ReactNode }) {
  const t = useTranslations();
  const [hasRevealed, setHasRevealed] = useState(false);
  const [scrollToken, setScrollToken] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const reducedMotion = usePrefersReducedMotion();
  const revealSectionRef = useRef<HTMLElement | null>(null);
  const eyeRef = useRef<HTMLSpanElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const scrollRafRef = useRef<number | null>(null);
  const observerRef = useRef<IntersectionObserver | null>(null);
  const textPathId = useId();
  const [eyeOffset, setEyeOffset] = useState({ x: 0, y: 0 });

  const marqueeLabel = useMemo(() => {
    const segment = t("heroVideo.marqueeSegment");
    return `${segment} • ${segment} • ${segment} • `;
  }, [t]);

  useEffect(() => {
    const section = revealSectionRef.current;
    if (!section || hasRevealed) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting || entry.intersectionRatio > 0.18) {
          setHasRevealed(true);
          observer.disconnect();
          observerRef.current = null;
        }
      },
      {
        threshold: [0, 0.12, 0.18, 0.28],
        rootMargin: "0px 0px -6% 0px",
      }
    );

    observer.observe(section);
    observerRef.current = observer;

    return () => observer.disconnect();
  }, [hasRevealed]);

  useEffect(() => {
    if (scrollToken === 0) return;

    const section = revealSectionRef.current;
    if (!section) return;

    if (reducedMotion) {
      const rect = section.getBoundingClientRect();
      window.scrollTo(0, Math.max(0, window.scrollY + rect.top - 24));
      return;
    }

    if (scrollRafRef.current != null) cancelAnimationFrame(scrollRafRef.current);

    const startY = window.scrollY;
    const rect = section.getBoundingClientRect();
    const sectionTop = window.scrollY + rect.top;
    const targetY = Math.max(
      0,
      sectionTop - (window.innerHeight - Math.min(rect.height, window.innerHeight * 0.9)) / 2
    );
    const distance = targetY - startY;
    const duration = 2600;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const tt = clamp01(elapsed / duration);
      const eased = easeInOutQuint(tt);
      window.scrollTo(0, startY + distance * eased);
      if (tt < 1) {
        scrollRafRef.current = requestAnimationFrame(tick);
      } else {
        scrollRafRef.current = null;
      }
    };

    scrollRafRef.current = requestAnimationFrame(tick);
  }, [scrollToken, reducedMotion]);

  useEffect(() => {
    if (!hasRevealed || reducedMotion) return;

    const update = () => {
      const section = revealSectionRef.current;
      if (!section) return;
      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const start = vh * 0.94;
      const end = vh * 0.18;
      const raw = (start - rect.top) / (start - end);
      setScrollProgress(clamp01(raw));
    };

    const onScroll = () => {
      if (rafRef.current != null) cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      if (rafRef.current != null) cancelAnimationFrame(rafRef.current);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [hasRevealed, reducedMotion]);

  useEffect(() => {
    return () => {
      if (rafRef.current != null) cancelAnimationFrame(rafRef.current);
      if (scrollRafRef.current != null) cancelAnimationFrame(scrollRafRef.current);
      observerRef.current?.disconnect();
    };
  }, []);

  const triggerReveal = useCallback(() => {
    setHasRevealed(true);
    setScrollToken((n) => n + 1);
  }, []);

  useEffect(() => {
    if (reducedMotion) {
      setEyeOffset({ x: 0, y: 0 });
      return;
    }

    const handleMouseMove = (event: MouseEvent) => {
      if (!eyeRef.current) return;
      const rect = eyeRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const dx = event.clientX - centerX;
      const dy = event.clientY - centerY;
      const maxRadius = 7;
      const distance = Math.hypot(dx, dy);
      const factor = distance > maxRadius ? maxRadius / distance : 1;

      setEyeOffset({
        x: dx * factor,
        y: dy * factor,
      });
    };

    const handleMouseLeaveWindow = () => {
      setEyeOffset({ x: 0, y: 0 });
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("mouseleave", handleMouseLeaveWindow);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseleave", handleMouseLeaveWindow);
    };
  }, [reducedMotion]);

  const revealT = reducedMotion ? 1 : easeOutCubic(scrollProgress);
  const revealTDelayed = reducedMotion ? 1 : easeOutCubic(clamp01(scrollProgress - 0.08));

  const desktopStyle = reducedMotion
    ? undefined
    : {
        opacity: 0.22 + revealT * 0.78,
        transform: `translate3d(0, ${16 - revealT * 16}px, 0) scale(${0.92 + revealT * 0.08})`,
        filter: `blur(${(1 - revealT) * 4.5}px)`,
      };

  const mobileStyle = reducedMotion
    ? undefined
    : {
        opacity: 0.24 + revealTDelayed * 0.76,
        transform: `translate3d(0, ${18 - revealTDelayed * 18}px, 0) scale(${0.88 + revealTDelayed * 0.12})`,
        filter: `blur(${(1 - revealTDelayed) * 5}px)`,
      };

  const value: HeroVideoRevealContextValue = {
    ...config,
    t,
    hasRevealed,
    triggerReveal,
    reducedMotion,
    revealSectionRef,
    eyeRef,
    eyeOffset,
    textPathId,
    revealT,
    revealTDelayed,
    desktopStyle,
    mobileStyle,
    marqueeLabel,
  };

  return (
    <HeroVideoRevealContext.Provider value={value}>{children}</HeroVideoRevealContext.Provider>
  );
}

export function HeroVideoSeeMoreButton() {
  const { t, triggerReveal, reducedMotion, eyeRef, eyeOffset, textPathId, marqueeLabel } =
    useHeroVideoRevealContext();

  return (
    <button
      type="button"
      aria-label={t("heroVideo.showPreviewButton")}
      onClick={triggerReveal}
      className="group relative inline-flex h-36 w-36 shrink-0 items-center justify-center rounded-full border border-black/25 bg-white text-black outline-none transition-[transform,background-color,color,border-color] duration-500 ease-out hover:scale-[1.035] hover:border-black hover:bg-black hover:text-white focus-visible:ring-2 focus-visible:ring-black/35 focus-visible:ring-offset-4 focus-visible:ring-offset-white sm:h-40 sm:w-40 md:h-44 md:w-44"
    >
      <svg
        viewBox="0 0 120 120"
        className={`absolute inset-0 h-full w-full ${reducedMotion ? "" : "inzaid-see-more-spin"}`}
        aria-hidden="true"
      >
        <defs>
          <path id={textPathId} d="M60,60 m-43,0 a43,43 0 1,1 86,0 a43,43 0 1,1 -86,0" />
        </defs>
        <text className="fill-current text-[8.6px] font-semibold tracking-[0.22em]">
          <textPath href={`#${textPathId}`} startOffset="0%">
            {marqueeLabel}
          </textPath>
        </text>
      </svg>
      <span
        ref={eyeRef}
        className="inline-flex h-14 w-14 items-center justify-center rounded-full border border-black/20 bg-white transition-[transform,background-color,border-color] duration-300 ease-out group-hover:scale-105 group-hover:border-white/45 group-hover:bg-black sm:h-16 sm:w-16"
      >
        <span className="relative h-6 w-9 rounded-full border border-black/65 bg-white transition-[border-color,background-color] duration-300 group-hover:border-white/75 group-hover:bg-black sm:h-7 sm:w-10">
          <span
            className="absolute left-1/2 top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-black transition-[transform,background-color] duration-150 ease-out group-hover:bg-white sm:h-3 sm:w-3"
            style={{
              transform: `translate(calc(-50% + ${eyeOffset.x}px), calc(-50% + ${eyeOffset.y}px))`,
            }}
          />
        </span>
      </span>
    </button>
  );
}

export function HeroVideoRevealSection() {
  const {
    t,
    revealSectionRef,
    hasRevealed,
    desktopVideoSrc,
    desktopPosterSrc,
    desktopAlt,
    desktopTitle,
    desktopSubtitle,
    mobileVideoSrc,
    mobilePosterSrc,
    mobileAlt,
    mobileTitle,
    mobileSubtitle,
    desktopStyle,
    mobileStyle,
  } = useHeroVideoRevealContext();

  return (
    <section
      ref={revealSectionRef}
      className="w-full pt-6 sm:pt-8"
      aria-label={t("heroVideo.previewSection")}
    >
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-10 sm:gap-14 lg:gap-16">
        <div className="grid items-center gap-6 lg:grid-cols-[minmax(260px,420px)_minmax(560px,860px)] lg:gap-10">
          <div style={desktopStyle}>
            <h2 className="text-[clamp(1.45rem,3.6vw,2.7rem)] font-semibold leading-[1.08] tracking-tight text-black">
              <AnimatedWordsTitle text={desktopTitle} direction="left" />
            </h2>
            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-black/62 sm:text-base">
              {desktopSubtitle}
            </p>
          </div>
          <figure className="group" style={desktopStyle}>
            <figcaption className="sr-only">{desktopAlt}</figcaption>
            <div className="mx-auto w-full max-w-[860px] overflow-hidden rounded-2xl border border-black/10 bg-neutral-100 transition-[transform,box-shadow,border-color] duration-500 ease-out group-hover:scale-[1.02] group-hover:border-black/28 group-hover:shadow-[0_0_0_1px_rgba(255,255,255,0.78),0_0_22px_rgba(255,255,255,0.26),0_10px_28px_rgba(0,0,0,0.16)]">
              <div className="relative aspect-video w-full max-h-[min(62vh,600px)]">
                {hasRevealed ? (
                  <video
                    className="pointer-events-none h-full w-full select-none object-cover"
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="metadata"
                    controls={false}
                    disablePictureInPicture
                    controlsList="nodownload nofullscreen noplaybackrate noremoteplayback"
                    poster={desktopPosterSrc}
                    aria-label={desktopAlt}
                  >
                    <source src={desktopVideoSrc} type="video/mp4" />
                  </video>
                ) : (
                  <div
                    className="h-full w-full bg-cover bg-center"
                    style={{ backgroundImage: `url(${desktopPosterSrc})` }}
                    aria-hidden="true"
                  />
                )}
              </div>
            </div>
          </figure>
        </div>

        <div className="grid items-center gap-6 lg:grid-cols-[minmax(240px,360px)_minmax(300px,560px)] lg:gap-10">
          <figure className="group order-2 lg:order-1" style={mobileStyle}>
            <figcaption className="sr-only">{mobileAlt}</figcaption>
            <div className="mx-auto w-full max-w-[340px] overflow-hidden rounded-2xl border border-black/10 bg-neutral-100 transition-[transform,box-shadow,border-color] duration-500 ease-out group-hover:scale-[1.018] group-hover:border-black/28 group-hover:shadow-[0_0_0_1px_rgba(255,255,255,0.78),0_0_20px_rgba(255,255,255,0.24),0_10px_26px_rgba(0,0,0,0.16)]">
              <div className="relative aspect-[9/16] w-full max-h-[min(72vh,560px)]">
                {hasRevealed ? (
                  <video
                    className="pointer-events-none h-full w-full select-none object-cover"
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="metadata"
                    controls={false}
                    disablePictureInPicture
                    controlsList="nodownload nofullscreen noplaybackrate noremoteplayback"
                    poster={mobilePosterSrc}
                    aria-label={mobileAlt}
                  >
                    <source src={mobileVideoSrc} />
                  </video>
                ) : (
                  <div
                    className="h-full w-full bg-cover bg-center"
                    style={{ backgroundImage: `url(${mobilePosterSrc})` }}
                    aria-hidden="true"
                  />
                )}
              </div>
            </div>
          </figure>

          <div className="order-1 lg:order-2" style={mobileStyle}>
            <div className="lg:translate-x-[30%]">
              <h3 className="text-[clamp(1.35rem,3vw,2.25rem)] font-semibold leading-[1.1] tracking-tight text-black">
                <AnimatedWordsTitle text={mobileTitle} direction="right" />
              </h3>
              <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-black/62 sm:text-base">
                {mobileSubtitle}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
