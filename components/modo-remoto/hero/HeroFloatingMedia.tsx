"use client";

import Image from "next/image";
import { useState } from "react";
import AbstractMediaFallback from "@/components/modo-remoto/media/AbstractMediaFallback";
import { MODE_REMOTE_MEDIA } from "@/data/modeRemoteContent";
import { usePrefersReducedMotion } from "@/components/modo-remoto/usePrefersReducedMotion";

export default function HeroFloatingMedia() {
  const reduceMotion = usePrefersReducedMotion();
  const [leftFailed, setLeftFailed] = useState(false);
  const [rightFailed, setRightFailed] = useState(false);

  const motionClass = reduceMotion ? "" : "mr-hero-v3__enter";

  return (
    <div className="pointer-events-none absolute inset-0 z-[2]" aria-hidden="true">
      <div className="mr-hero-v3__media-exit mr-hero-v4__float mr-hero-v4__float--left pointer-events-auto absolute">
        <div
          className={[
            "mr-hero-v3__media-card mr-hero-v4__float-card overflow-hidden",
            motionClass,
            reduceMotion ? "" : "mr-hero-v3__enter--secondary-a",
          ].join(" ")}
        >
          <div className="mr-hero-v4__float-inner mr-hero-v4__float-inner--left relative w-full bg-mr-soft-black/40">
            {leftFailed ? (
              <AbstractMediaFallback seed={1} animate={!reduceMotion} />
            ) : (
              <Image
                src={MODE_REMOTE_MEDIA.secondary01.poster}
                alt=""
                fill
                priority
                sizes="(max-width: 1280px) 25vw, 400px"
                className="mr-hero-v3__media-image mr-hero-v3__media-image--vertical mr-hero-v4__float-media object-cover"
                onError={() => setLeftFailed(true)}
              />
            )}
          </div>
        </div>
      </div>

      <div className="mr-hero-v3__media-exit mr-hero-v4__float mr-hero-v4__float--right pointer-events-auto absolute">
        <div
          className={[
            "mr-hero-v3__media-card mr-hero-v4__float-card overflow-hidden",
            motionClass,
            reduceMotion ? "" : "mr-hero-v3__enter--secondary-b",
          ].join(" ")}
        >
          <div className="mr-hero-v4__float-inner mr-hero-v4__float-inner--right relative w-full bg-mr-soft-black/40">
            {rightFailed ? (
              <AbstractMediaFallback seed={2} animate={!reduceMotion} />
            ) : (
              <Image
                src={MODE_REMOTE_MEDIA.secondary02.poster}
                alt=""
                fill
                priority
                sizes="(max-width: 1280px) 25vw, 400px"
                className="mr-hero-v3__media-image mr-hero-v3__media-image--small mr-hero-v4__float-media object-cover"
                onError={() => setRightFailed(true)}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
