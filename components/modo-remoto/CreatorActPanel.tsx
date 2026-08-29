"use client";

import MediaPlaceholder from "@/components/modo-remoto/MediaPlaceholder";
import CreatorSocialLinks from "@/components/modo-remoto/CreatorSocialLinks";
import ProvisionalDevBadge from "@/components/modo-remoto/ProvisionalDevBadge";
import { isModoRemotoDev } from "@/data/modeRemoteContent";
import type { CreatorProfile } from "@/data/modeRemoteContent";

type CreatorActPanelProps = {
  profile: CreatorProfile;
  reversed?: boolean;
  index?: number;
  playbackActive?: boolean;
  layerClassName?: string;
};

export default function CreatorActPanel({
  profile,
  reversed = false,
  index = 0,
  playbackActive = false,
  layerClassName = "",
}: CreatorActPanelProps) {
  const showDevLabel = isModoRemotoDev() && profile.isConfirmed === false;

  return (
    <article
      className={[
        "mr-creators-act grid h-full w-full items-center gap-6 lg:grid-cols-2 lg:gap-10 xl:gap-14",
        reversed ? "lg:[&>*:first-child]:order-2" : "",
        layerClassName,
      ].join(" ")}
    >
      <div className="mr-creators-act__media relative">
        <div className="mr-creators-act__media-main">
          <MediaPlaceholder
            imageSrc={profile.media.image}
            videoSrc={profile.media.video}
            alt={profile.media.alt}
            gradientSeed={index + 3}
            lazyVideo
            aspectClass="aspect-[4/5] sm:aspect-[5/6]"
            playbackActive={playbackActive}
            tags={profile.tags.slice(0, 3)}
          />
        </div>

        {profile.secondaryImage && (
          <div
            className={[
              "mr-creators-act__media-secondary absolute -bottom-3 w-[34%] max-w-[150px] sm:-bottom-5 sm:max-w-[170px]",
              reversed ? "-left-2 sm:-left-4" : "-right-2 sm:-right-4",
            ].join(" ")}
          >
            <MediaPlaceholder
              imageSrc={profile.secondaryImage}
              alt=""
              gradientSeed={index + 5}
              aspectClass="aspect-square"
              lazyVideo={false}
              playbackActive={false}
            />
          </div>
        )}
      </div>

      <div className="mr-creators-act__copy relative z-[2]">
        <p
          className="mr-creators-act__name-bg pointer-events-none absolute -left-2 top-1/2 -z-[1] hidden -translate-y-1/2 select-none font-mr-display text-[clamp(4rem,14vw,9rem)] font-semibold leading-none tracking-[-0.05em] text-mr-soft-black/[0.06] lg:block"
          aria-hidden="true"
        >
          {profile.name}
        </p>

        <ProvisionalDevBadge
          show={showDevLabel}
          label="Perfil provisional — validar rol y descripción de Aguasanta"
        />
        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-mr-soft-black/45">
          {profile.role}
        </p>
        <h3 className="mt-2 font-mr-display text-[clamp(1.75rem,min(4.5vw,6.4vh),3.25rem)] font-semibold leading-none tracking-[-0.03em] text-mr-soft-black">
          {profile.name}
        </h3>
        <p className="mt-[clamp(0.75rem,2vh,1.25rem)] max-w-[34rem] text-[clamp(0.9375rem,min(1.2vw,2vh),1.125rem)] leading-relaxed text-mr-soft-black/72">
          {profile.description}
        </p>
        <ul className="mt-[clamp(0.875rem,2.2vh,1.25rem)] flex flex-wrap gap-2">
          {profile.tags.map((tag) => (
            <li key={tag}>
              <span className="mr-creators-act__tag inline-flex rounded-full border border-mr-soft-black/12 bg-white/60 px-3 py-1.5 text-[11px] font-medium tracking-wide text-mr-soft-black/75">
                {tag}
              </span>
            </li>
          ))}
        </ul>
        <CreatorSocialLinks
          links={profile.socialLinks ?? []}
          className="mt-[clamp(0.75rem,2vh,1.1rem)]"
        />
      </div>
    </article>
  );
}
