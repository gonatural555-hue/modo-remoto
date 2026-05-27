"use client";

import Image from "next/image";
import { useCallback, useRef, useState } from "react";

type DeviceVideoMockupProps = {
  src: string;
  poster?: string;
  alt: string;
  className?: string;
  videoClassName?: string;
  /** Override MIME for <source type="…"> (inferred from extension if omitted). */
  mimeType?: string;
  preload?: "auto" | "metadata" | "none";
};

type DesktopVideoMockupProps = DeviceVideoMockupProps & {
  frameClassName?: string;
  /**
   * @deprecated Prefer default aspect layout; kept for API compatibility.
   */
  fillContainer?: boolean;
};

type PhoneVideoMockupProps = DeviceVideoMockupProps & {
  frameClassName?: string;
};

function mimeFromSrc(src: string): string | undefined {
  const path = src.split("?")[0]?.toLowerCase() ?? "";
  if (path.endsWith(".mp4")) return "video/mp4";
  if (path.endsWith(".mov")) return "video/quicktime";
  if (path.endsWith(".webm")) return "video/webm";
  return undefined;
}

function VideoSurface({
  src,
  poster,
  alt,
  className = "",
  videoClassName = "",
  mimeType,
  preload = "metadata",
}: DeviceVideoMockupProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const type = mimeType ?? mimeFromSrc(src);

  const playPreview = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    video.play().then(() => setIsPlaying(true)).catch(() => {});
  }, []);

  const stopPreview = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    video.pause();
    try {
      video.currentTime = 0;
    } catch {
      // Algunos navegadores bloquean reset temprano; ignoramos.
    }
    setIsPlaying(false);
  }, []);

  return (
    <div
      className={`relative ${className}`}
      onMouseEnter={playPreview}
      onMouseLeave={stopPreview}
      onPointerEnter={playPreview}
      onPointerLeave={stopPreview}
      onFocus={playPreview}
      onBlur={stopPreview}
    >
      {!isPlaying && (
        <div className="pointer-events-none absolute inset-0 z-[1]" aria-hidden="true" />
      )}
      {poster && (
        <Image
          src={poster}
          alt=""
          aria-hidden="true"
          fill
          sizes="(max-width: 640px) 60vw, (max-width: 1024px) 40vw, 28vw"
          className={`pointer-events-none absolute inset-0 z-[2] object-cover object-center transition-opacity duration-200 ${
            isPlaying ? "opacity-0" : "opacity-100"
          }`}
        />
      )}
      <video
        ref={videoRef}
        className={`pointer-events-none relative z-[0] h-full w-full select-none ${videoClassName}`}
        loop
        muted
        playsInline
        preload={preload}
        controls={false}
        disablePictureInPicture
        controlsList="nodownload nofullscreen noplaybackrate noremoteplayback"
        poster={poster}
        aria-label={alt}
        tabIndex={-1}
        onPause={() => setIsPlaying(false)}
      >
        {type ? <source src={src} type={type} /> : <source src={src} />}
      </video>
    </div>
  );
}

/**
 * Laptop-style mockup: minimal browser chrome + viewport 1600×731 (misma ratio
 * que el MP4 de hero) para mostrar el vídeo completo sin recorte.
 */
export function DesktopVideoMockup({
  src,
  poster,
  alt,
  className = "",
  frameClassName = "",
  videoClassName = "object-contain object-center",
  mimeType,
  preload = "metadata",
  fillContainer: _fillContainer = false,
}: DesktopVideoMockupProps) {
  return (
    <figure className={`w-full overflow-visible ${frameClassName}`}>
      <figcaption className="sr-only">{alt}</figcaption>
      <div
        className={`overflow-hidden rounded-[12px] border border-black/[0.08] bg-white shadow-[0_1px_0_rgba(0,0,0,0.04),0_14px_36px_rgba(0,0,0,0.07)] sm:rounded-[14px] ${className}`}
      >
        <div className="flex h-8 shrink-0 items-center gap-2 border-b border-black/[0.06] bg-neutral-50 px-3 sm:h-9 sm:px-3.5">
          <div className="flex gap-1.5" aria-hidden="true">
            <span className="h-2 w-2 rounded-full bg-black/[0.12]" />
            <span className="h-2 w-2 rounded-full bg-black/[0.12]" />
            <span className="h-2 w-2 rounded-full bg-black/[0.12]" />
          </div>
          <div
            className="mx-1 flex min-w-0 flex-1 items-center rounded bg-black/[0.04] px-2 py-1"
            aria-hidden="true"
          >
            <span className="block truncate text-[10px] font-medium tracking-wide text-neutral-400 sm:text-[11px]">
              inzaid.studio
            </span>
          </div>
        </div>
        <div className="relative aspect-[1600/731] w-full bg-neutral-100">
          <VideoSurface
            src={src}
            poster={poster}
            alt={alt}
            mimeType={mimeType}
            preload={preload}
            className="absolute inset-0"
            videoClassName={videoClassName}
          />
        </div>
      </div>
    </figure>
  );
}

/**
 * Smartphone mockup: subtle bezel + dynamic island; video fills screen (object-cover).
 */
export function PhoneVideoMockup({
  src,
  poster,
  alt,
  className = "",
  frameClassName = "",
  videoClassName = "object-cover",
  mimeType,
  preload = "metadata",
}: PhoneVideoMockupProps) {
  return (
    <figure className={`w-full ${frameClassName}`}>
      <figcaption className="sr-only">{alt}</figcaption>
      <div
        className={`rounded-[18px] border border-black/[0.08] bg-gradient-to-b from-neutral-100 to-neutral-200/90 p-[3px] shadow-[0_2px_14px_rgba(0,0,0,0.08)] sm:rounded-[20px] sm:p-[3.5px] ${className}`}
      >
        <div className="relative aspect-[9/19.2] w-full overflow-hidden rounded-[15px] border border-black/[0.06] bg-neutral-900 sm:rounded-[17px]">
          <VideoSurface
            src={src}
            poster={poster}
            alt={alt}
            mimeType={mimeType}
            preload={preload}
            className="absolute inset-0"
            videoClassName={videoClassName}
          />
          <div
            className="pointer-events-none absolute left-1/2 top-2 z-10 h-3 w-[2.65rem] -translate-x-1/2 rounded-full bg-black/90 sm:top-2.5 sm:h-3.5 sm:w-12"
            aria-hidden="true"
          />
        </div>
      </div>
    </figure>
  );
}
