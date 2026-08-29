"use client";

import { useMemo } from "react";
import AboutReveal from "@/components/modo-remoto/AboutReveal";
import CreatorActPanel from "@/components/modo-remoto/CreatorActPanel";
import CreatorProfileCard from "@/components/modo-remoto/CreatorProfile";
import CreatorsTogetherAct from "@/components/modo-remoto/CreatorsTogetherAct";
import CreatorsActIndicator from "@/components/modo-remoto/motion/CreatorsActIndicator";
import { creatorsProgressToActIndex } from "@/components/modo-remoto/motion/scrollLockUtils";
import { useDesktopScrollLockProgress } from "@/hooks/useDesktopScrollLockProgress";
import { useMotionCapabilities } from "@/hooks/useMotionCapabilities";
import type { CreatorProfile } from "@/data/modeRemoteContent";

type CreatorsScrollStoryProps = {
  profiles: readonly CreatorProfile[];
};

export default function CreatorsScrollStory({ profiles }: CreatorsScrollStoryProps) {
  const { enableScrollLock, reduceMotion, isMobile } = useMotionCapabilities();
  const scrollLockEnabled = enableScrollLock && !reduceMotion && !isMobile;

  const samuel = profiles[0];
  const aguasanta = profiles[1];

  const { sectionRef, sceneRef, viewportRef, progress, isLocked } =
    useDesktopScrollLockProgress({
      lockId: "creators-story",
      enabled: scrollLockEnabled,
      sensitivity: 0.75,
      exitThreshold: 150,
    });

  const activeAct = useMemo(() => creatorsProgressToActIndex(progress), [progress]);

  const samuelPlayback = scrollLockEnabled && activeAct === 0;
  const aguasantaPlayback = scrollLockEnabled && activeAct === 1;
  const togetherPlayback = scrollLockEnabled && activeAct === 2;

  if (!scrollLockEnabled || !samuel || !aguasanta) {
    return (
      <div className="mt-16 flex flex-col gap-16 sm:mt-20 sm:gap-20 lg:gap-24">
        {profiles.map((profile, index) => (
          <AboutReveal key={profile.id} delayMs={index * 80}>
            <CreatorProfileCard
              profile={profile}
              reversed={index % 2 === 1}
              index={index}
            />
          </AboutReveal>
        ))}
        <AboutReveal delayMs={160}>
          <CreatorsTogetherAct
            samuelName={samuel?.name ?? "Samuel"}
            aguasantaName={aguasanta?.name ?? "Aguasanta"}
          />
        </AboutReveal>
      </div>
    );
  }

  return (
    <div
      ref={sectionRef}
      // La escena con lock define el encuadre de la sección que la contiene.
      data-mr-snap-anchor
      className="mr-creators-scroll-lock-section mt-12 sm:mt-14"
      aria-label="Presentación de los creadores de Modo Remoto"
      data-scroll-locked={isLocked ? "true" : undefined}
    >
      <div ref={viewportRef} className="mr-creators-scroll-lock-viewport">
        <div ref={sceneRef} className="mr-creators-scene relative h-full w-full">
          <div className="mr-creators-scene__layer mr-creators-scene__layer--samuel absolute inset-0 px-1 sm:px-2">
            <CreatorActPanel
              profile={samuel}
              reversed={false}
              index={0}
              playbackActive={samuelPlayback}
            />
          </div>

          <div className="mr-creators-scene__layer mr-creators-scene__layer--aguasanta absolute inset-0 px-1 sm:px-2">
            <CreatorActPanel
              profile={aguasanta}
              reversed
              index={1}
              playbackActive={aguasantaPlayback}
            />
          </div>

          <div className="mr-creators-scene__layer mr-creators-scene__layer--together absolute inset-0 px-1 sm:px-2">
            <CreatorsTogetherAct
              samuelName={samuel.name}
              aguasantaName={aguasanta.name}
              playbackActive={togetherPlayback}
            />
          </div>
        </div>

        <CreatorsActIndicator
          activeAct={activeAct}
          progress={progress}
          className="absolute bottom-6 left-4 right-4 z-20 sm:left-6 sm:right-6 lg:bottom-7 lg:max-w-md"
        />
      </div>
    </div>
  );
}
