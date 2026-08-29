"use client";

import AboutReveal from "@/components/modo-remoto/AboutReveal";
import MediaPlaceholder from "@/components/modo-remoto/MediaPlaceholder";
import CreatorSocialLinks from "@/components/modo-remoto/CreatorSocialLinks";
import ProvisionalDevBadge from "@/components/modo-remoto/ProvisionalDevBadge";
import { isModoRemotoDev } from "@/data/modeRemoteContent";
import type { CreatorProfile } from "@/data/modeRemoteContent";

type CreatorProfileProps = {
  profile: CreatorProfile;
  reversed?: boolean;
  index?: number;
};

export default function CreatorProfileCard({
  profile,
  reversed = false,
  index = 0,
}: CreatorProfileProps) {
  const showDevLabel = isModoRemotoDev() && profile.isConfirmed === false;

  return (
    <AboutReveal delayMs={index * 100}>
      <article
        className={[
          "grid items-center gap-8 lg:grid-cols-2 lg:gap-12 xl:gap-16",
          reversed ? "lg:[&>*:first-child]:order-2" : "",
        ].join(" ")}
      >
        <div className="relative">
          <MediaPlaceholder
            imageSrc={profile.media.image}
            videoSrc={profile.media.video}
            alt={profile.media.alt}
            gradientSeed={index + 3}
            lazyVideo
            aspectClass="aspect-[4/5] sm:aspect-[5/6]"
          />

          {profile.secondaryImage && (
            <div
              className={[
                "absolute -bottom-4 w-[38%] max-w-[160px] motion-safe:animate-mr-float sm:-bottom-6 sm:max-w-[180px]",
                reversed ? "-left-3 sm:-left-5" : "-right-3 sm:-right-5",
              ].join(" ")}
              style={{ animationDelay: `${index * 0.5 + 0.8}s` }}
            >
              <MediaPlaceholder
                imageSrc={profile.secondaryImage}
                alt=""
                gradientSeed={index + 5}
                aspectClass="aspect-square"
                lazyVideo={false}
              />
            </div>
          )}
        </div>

        <div>
          <ProvisionalDevBadge
            show={showDevLabel}
            label="Perfil provisional — validar rol y descripción de Aguasanta"
          />
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-mr-soft-black/45">
            {profile.role}
          </p>
          <h3 className="mt-3 font-mr-display text-[clamp(2.5rem,6vw,4rem)] font-semibold leading-none tracking-[-0.03em] text-mr-soft-black">
            {profile.name}
          </h3>
          <p className="mt-6 text-base leading-relaxed text-mr-soft-black/72 sm:text-lg">
            {profile.description}
          </p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {profile.tags.map((tag) => (
              <li key={tag}>
                <span className="inline-flex rounded-full border border-mr-soft-black/12 bg-white/60 px-3 py-1.5 text-[11px] font-medium tracking-wide text-mr-soft-black/75">
                  {tag}
                </span>
              </li>
            ))}
          </ul>
          <CreatorSocialLinks links={profile.socialLinks ?? []} className="mt-6" />
        </div>
      </article>
    </AboutReveal>
  );
}
