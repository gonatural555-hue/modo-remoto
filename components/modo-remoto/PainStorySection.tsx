"use client";

import Image from "next/image";
import {
  Fragment,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import AboutReveal from "@/components/modo-remoto/AboutReveal";
import AbstractMediaFallback from "@/components/modo-remoto/media/AbstractMediaFallback";
import DesktopScrollLockStory from "@/components/modo-remoto/motion/DesktopScrollLockStory";
import { MR_SECTION_ANCHOR } from "@/components/modo-remoto/designTokens";
import { MODE_REMOTE_PAIN } from "@/data/modeRemoteContent";
import { useMotionCapabilities } from "@/hooks/useMotionCapabilities";
import { trackEvent } from "@/lib/analytics";

const WORD_STAGGER_MS = 68;

type PainSituation = (typeof MODE_REMOTE_PAIN.situations)[number];

/** Dispara el reveal una sola vez cuando el bloque entra en viewport. */
function useOnceInView(
  ref: React.RefObject<Element | null>,
  disabled = false
) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (disabled) return;

    const node = ref.current;
    if (!node) return;

    let cancelled = false;
    const reveal = () => {
      if (!cancelled) setVisible(true);
    };

    const rect = node.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.92 && rect.bottom > 0) {
      const raf = window.requestAnimationFrame(reveal);
      return () => {
        cancelled = true;
        window.cancelAnimationFrame(raf);
      };
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          reveal();
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );

    observer.observe(node);
    return () => {
      cancelled = true;
      observer.disconnect();
    };
  }, [disabled, ref]);

  return disabled || visible;
}

/** Título en dos líneas revelado palabra por palabra. */
function PainTitle({ id, className }: { id?: string; className?: string }) {
  const lines = useMemo(
    () =>
      [MODE_REMOTE_PAIN.titleLine1, MODE_REMOTE_PAIN.titleLine2].map((line) =>
        line.split(" ")
      ),
    []
  );

  let wordIndex = 0;

  return (
    <h2
      id={id}
      className={[
        "mr-pain-copy__title font-mr-display font-semibold leading-[0.98] tracking-[-0.035em] [text-wrap:balance]",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {lines.map((words, lineIdx) => (
        <span
          key={lineIdx}
          className={[
            "block",
            lineIdx === 0 ? "" : "mt-1 mr-pain-copy__title-secondary",
          ]
            .filter(Boolean)
            .join(" ")}
        >
          {words.map((word, idx) => {
            const delay = wordIndex++ * WORD_STAGGER_MS;
            return (
              <Fragment key={`${lineIdx}-${word}-${delay}`}>
                <span
                  className="mr-pain-word"
                  style={{ ["--mr-word-delay" as string]: `${delay}ms` }}
                >
                  {word}
                </span>
                {idx < words.length - 1 ? " " : null}
              </Fragment>
            );
          })}
        </span>
      ))}
    </h2>
  );
}

function PainAccent({ className }: { className?: string }) {
  const totalWords =
    `${MODE_REMOTE_PAIN.titleLine1} ${MODE_REMOTE_PAIN.titleLine2}`.split(" ").length;

  return (
    <p
      className={["mr-pain-accent font-mr-accent text-mr-sky-blue", className]
        .filter(Boolean)
        .join(" ")}
      style={{
        ["--mr-accent-delay" as string]: `${totalWords * WORD_STAGGER_MS + 140}ms`,
      }}
    >
      {MODE_REMOTE_PAIN.handwritten}
    </p>
  );
}

function PainCardMedia({
  situation,
  index,
  reduceMotion,
}: {
  situation: PainSituation;
  index: number;
  reduceMotion: boolean;
}) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <div className="mr-pain-card__media mt-5">
      {imageFailed ? (
        <AbstractMediaFallback seed={index} animate={!reduceMotion} />
      ) : (
        <Image
          src={situation.image}
          alt={situation.imageAlt}
          fill
          sizes="(max-width: 767px) 86vw, 30vw"
          className="object-cover"
          onError={() => setImageFailed(true)}
        />
      )}
    </div>
  );
}

function PainCard({
  situation,
  index,
  isActive,
  stacked = false,
  reduceMotion,
}: {
  situation: PainSituation;
  index: number;
  isActive: boolean;
  stacked?: boolean;
  reduceMotion: boolean;
}) {
  return (
    <article
      className={`mr-pain-card ${stacked ? "mr-pain-card--stacked" : ""}`.trim()}
      data-active={isActive ? "true" : "false"}
    >
      <div className="flex items-baseline justify-between gap-4 px-1">
        <span className="font-mr-display text-sm font-semibold tracking-[0.16em] text-mr-sky-blue">
          {situation.number}
        </span>
        <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-mr-warm-white/55">
          {situation.tag}
        </span>
      </div>

      <p className="mt-4 px-1 font-mr-display text-[clamp(1.05rem,1.35vw,1.4rem)] font-medium leading-[1.28] tracking-[-0.015em] text-mr-warm-white">
        {situation.text}
      </p>

      <PainCardMedia situation={situation} index={index} reduceMotion={reduceMotion} />
    </article>
  );
}

export default function PainStorySection() {
  const { reduceMotion, enableScrollLock } = useMotionCapabilities();
  const scrollLockEnabled = enableScrollLock && !reduceMotion;
  const [activeIndex, setActiveIndex] = useState(0);
  const storyTrackedRef = useRef(false);

  const desktopCopyRef = useRef<HTMLDivElement>(null);
  const mobileCopyRef = useRef<HTMLDivElement>(null);
  const desktopCopyVisible = useOnceInView(desktopCopyRef, reduceMotion);
  const mobileCopyVisible = useOnceInView(mobileCopyRef, reduceMotion);

  const handleStoryComplete = useCallback(() => {
    if (storyTrackedRef.current) return;
    storyTrackedRef.current = true;
    trackEvent("mode_remote_problem_story_complete", {
      page_path: "/",
      section_id: "problema",
    });
  }, []);

  const painCopy = (
    <div
      ref={desktopCopyRef}
      className={`mr-pain-reveal mr-pain-copy ${desktopCopyVisible ? "is-visible" : ""}`.trim()}
    >
      <PainTitle
        id="pain-story-heading"
        className="text-[clamp(2rem,3.4vw,3.6rem)]"
      />
      <PainAccent className="mt-6 text-[clamp(1.3rem,1.7vw,1.85rem)]" />
    </div>
  );

  return (
    <section
      id="problema"
      data-pain-panel={activeIndex}
      data-mr-scene-exit={scrollLockEnabled ? "on" : undefined}
      data-mr-snap="off"
      className={[
        MR_SECTION_ANCHOR,
        "mr-pain relative bg-[#FCFAF6] text-mr-soft-black",
      ].join(" ")}
      aria-labelledby="pain-story-heading pain-story-heading-mobile"
    >
      <div className="md:hidden">
        <div
          ref={mobileCopyRef}
          className={`mr-pain-mobile-copy mr-pain-reveal relative px-5 pb-16 pt-20 sm:px-6 ${
            mobileCopyVisible ? "is-visible" : ""
          }`.trim()}
        >
          <div className="mx-auto max-w-xl">
            <PainTitle
              id="pain-story-heading-mobile"
              className="text-[clamp(2rem,8vw,3rem)]"
            />
            <PainAccent className="mt-5 text-2xl" />
          </div>
        </div>

        <div className="mx-auto flex max-w-sm flex-col gap-6 px-5 py-14 sm:px-6">
          {MODE_REMOTE_PAIN.situations.map((situation, index) => (
            <AboutReveal key={situation.number} delayMs={index * 80}>
              <PainCard
                situation={situation}
                index={index}
                isActive
                stacked
                reduceMotion={reduceMotion}
              />
            </AboutReveal>
          ))}
        </div>
      </div>

      <div className="relative hidden md:block">
        <DesktopScrollLockStory
          lockId="problem-story"
          enabled={scrollLockEnabled}
          itemCount={MODE_REMOTE_PAIN.situations.length}
          panelWidth="var(--mr-pain-card-w)"
          panelHeight="var(--mr-pain-card-h)"
          panelGap="var(--mr-pain-gap)"
          trackPaddingStart="var(--mr-pain-track-pad-start)"
          trackPaddingEnd="var(--mr-pain-track-pad-end)"
          sensitivity={1}
          exitThreshold={90}
          snapToViewport
          sceneExit
          ariaLabel="Situaciones que frenan el viaje"
          aside={painCopy}
          progressTone="light"
          onActiveIndexChange={setActiveIndex}
          onComplete={handleStoryComplete}
          verticalFallbackClassName="mx-auto flex w-full max-w-lg flex-col gap-10 px-6 py-20"
        >
          {MODE_REMOTE_PAIN.situations.map((situation, index) => (
            <PainCard
              key={situation.number}
              situation={situation}
              index={index}
              isActive={index === activeIndex}
              stacked={!scrollLockEnabled}
              reduceMotion={reduceMotion}
            />
          ))}
        </DesktopScrollLockStory>
      </div>
    </section>
  );
}
