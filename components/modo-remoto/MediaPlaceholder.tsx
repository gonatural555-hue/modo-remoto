"use client";

import Image from "next/image";
import { useCallback, useEffect, useState, type CSSProperties } from "react";
import AbstractMediaFallback from "@/components/modo-remoto/media/AbstractMediaFallback";
import { useViewportVideo } from "@/components/modo-remoto/media/useViewportVideo";
import { MR_RADIUS } from "@/components/modo-remoto/designTokens";

type MediaPlaceholderProps = {
  imageSrc: string;
  videoSrc?: string;
  alt: string;
  tags?: readonly string[];
  className?: string;
  style?: CSSProperties;
  priority?: boolean;
  gradientSeed?: number;
  aspectClass?: string;
  lazyVideo?: boolean;
  videoPreload?: "none" | "metadata";
  playbackActive?: boolean;
};

export default function MediaPlaceholder({
  imageSrc,
  videoSrc,
  alt,
  tags = [],
  className = "",
  style,
  priority = false,
  gradientSeed = 0,
  aspectClass = "aspect-[16/10] sm:aspect-[16/9]",
  lazyVideo = true,
  videoPreload,
  playbackActive,
}: MediaPlaceholderProps) {
  const [videoReady, setVideoReady] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const [posterFailed, setPosterFailed] = useState(false);
  const { containerRef, videoRef, shouldLoad, reduceMotion } = useViewportVideo({
    lazyLoad: lazyVideo,
    pauseOffscreen: true,
  });

  const preload = videoPreload ?? (lazyVideo ? "none" : "metadata");
  const showAbstract = (videoFailed || !videoSrc) && posterFailed;
  const showPoster = !videoReady && !showAbstract;

  const handleVideoCanPlay = useCallback(() => setVideoReady(true), []);
  const handleVideoError = useCallback(() => {
    setVideoFailed(true);
    setVideoReady(false);
  }, []);

  useEffect(() => {
    if (playbackActive === undefined || !playbackActive) return;
    const video = videoRef.current;
    if (!video || reduceMotion) return;
    void video.play().catch(() => undefined);
  }, [playbackActive, reduceMotion, videoRef]);

  useEffect(() => {
    if (playbackActive === undefined || playbackActive) return;
    videoRef.current?.pause();
  }, [playbackActive, videoRef]);

  const effectiveShouldLoad = shouldLoad || playbackActive === true;

  return (
    <div
      ref={containerRef}
      className={[
        `group relative overflow-hidden shadow-[0_20px_60px_-24px_rgba(17,17,15,0.3)] ring-1 ring-mr-soft-black/8 ${MR_RADIUS.media}`,
        className,
      ].join(" ")}
      style={style}
    >
      <div className={`relative w-full ${aspectClass} bg-mr-soft-black/5`}>
        {showAbstract && (
          <AbstractMediaFallback seed={gradientSeed} animate={!reduceMotion} />
        )}

        {showPoster && !posterFailed && (
          <Image
            src={imageSrc}
            alt={alt}
            fill
            priority={priority}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 40vw"
            className={[
              "object-cover transition-opacity duration-700",
              videoReady ? "opacity-0" : "opacity-100",
            ].join(" ")}
            onError={() => setPosterFailed(true)}
          />
        )}

        {videoSrc && effectiveShouldLoad && !videoFailed && !reduceMotion && (
          <video
            ref={videoRef}
            className={[
              "absolute inset-0 h-full w-full object-cover transition-opacity duration-700",
              videoReady ? "opacity-100" : "opacity-0",
            ].join(" ")}
            autoPlay
            muted
            loop
            playsInline
            preload={preload}
            poster={posterFailed ? undefined : imageSrc}
            onCanPlay={handleVideoCanPlay}
            onError={handleVideoError}
            aria-hidden="true"
          >
            <source src={videoSrc} type="video/mp4" />
          </video>
        )}

        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-mr-soft-black/40 via-transparent to-mr-soft-black/5"
          aria-hidden="true"
        />

        {tags.map((tag, index) => (
          <span
            key={tag}
            className={[
              "absolute rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-medium tracking-wide text-mr-soft-black shadow-sm sm:px-3 sm:text-[11px]",
              index === 0 && "left-3 top-3 sm:left-4 sm:top-4",
              index === 1 && "right-3 top-8 sm:right-4 sm:top-10 motion-safe:animate-mr-float",
              index === 2 && "bottom-3 right-3 sm:bottom-4 sm:right-4",
            ]
              .filter(Boolean)
              .join(" ")}
            style={index === 1 ? { animationDelay: "1.2s" } : undefined}
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}
