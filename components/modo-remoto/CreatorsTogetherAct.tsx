"use client";

import MediaPlaceholder from "@/components/modo-remoto/MediaPlaceholder";
import { MODE_REMOTE_CREATORS } from "@/data/modeRemoteContent";

const TOGETHER_IMAGE = "/mode-remoto/images/aguasanta-samuel.png";
const TOGETHER_VIDEO = "";

type CreatorsTogetherActProps = {
  samuelName: string;
  aguasantaName: string;
  playbackActive?: boolean;
  layerClassName?: string;
};

export default function CreatorsTogetherAct({
  samuelName,
  aguasantaName,
  playbackActive = false,
  layerClassName = "",
}: CreatorsTogetherActProps) {
  return (
    <article
      className={[
        "mr-creators-together flex h-full w-full flex-col items-center justify-center gap-6 px-2 text-center lg:gap-8",
        layerClassName,
      ].join(" ")}
    >
      <div className="mr-creators-together__media relative w-full max-w-3xl">
        <MediaPlaceholder
          imageSrc={TOGETHER_IMAGE}
          videoSrc={TOGETHER_VIDEO}
          alt={`${samuelName} y ${aguasantaName}, creadores de Modo Remoto`}
          gradientSeed={8}
          lazyVideo
          aspectClass="aspect-[16/10] sm:aspect-[16/9]"
          playbackActive={playbackActive}
        />
      </div>

      <div className="mr-creators-together__copy max-w-2xl">
        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-mr-soft-black/45">
          Modo Remoto
        </p>
        <h3 className="mt-3 font-mr-display text-[clamp(1.75rem,3.5vw,2.75rem)] font-semibold leading-tight tracking-[-0.03em] text-mr-soft-black">
          {samuelName}
          <span className="mx-2 font-normal text-mr-soft-black/35" aria-hidden="true">
            ·
          </span>
          {aguasantaName}
        </h3>
        <p className="mt-4 text-base leading-relaxed text-mr-soft-black/72 sm:text-lg">
          {MODE_REMOTE_CREATORS.intro}
        </p>
      </div>
    </article>
  );
}
