"use client";

import { useCallback, useRef } from "react";
import AboutReveal from "@/components/modo-remoto/AboutReveal";
import CoursePillarCard from "@/components/modo-remoto/CoursePillarCard";
import DesktopScrollLockStory from "@/components/modo-remoto/motion/DesktopScrollLockStory";
import {
  MODE_REMOTE_PILLARS,
  PILLAR_THEME_STYLES,
} from "@/data/modeRemoteContent";
import { useMotionCapabilities } from "@/hooks/useMotionCapabilities";
import { trackEvent } from "@/lib/analytics";

export default function CoursePillars() {
  const { reduceMotion, enableScrollLock } = useMotionCapabilities();
  const scrollLockEnabled = enableScrollLock && !reduceMotion;
  const storyTrackedRef = useRef(false);

  const handleStoryComplete = useCallback(() => {
    if (storyTrackedRef.current) return;
    storyTrackedRef.current = true;
    trackEvent("mode_remote_pillars_story_complete", {
      page_path: "/",
      section_id: "como-funciona",
    });
  }, []);

  // Kicker alineado al borde izquierdo de la card (trackPaddingStart).
  const pillarsHeader = (
    <div className="w-full pl-12 pr-8 pb-0 pt-0">
      <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-mr-soft-black/50">
        Los tres pilares
      </p>
    </div>
  );

  return (
    <>
      <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-mr-soft-black/50 lg:hidden">
        Los tres pilares
      </p>

      <div className="mt-6 flex flex-col gap-8 lg:hidden">
        {MODE_REMOTE_PILLARS.map((pillar, index) => (
          <AboutReveal key={pillar.id} delayMs={index * 80}>
            <CoursePillarCard pillar={pillar} layout="mobile" gradientSeed={index} />
            <p className="mt-3 text-[11px] font-medium uppercase tracking-wider text-mr-soft-black/50">
              {pillar.progress}
            </p>
          </AboutReveal>
        ))}
      </div>

      {/* La escena con lock define el encuadre de la sección que la contiene. */}
      <div data-mr-snap-anchor className="relative mt-4 hidden lg:block">
        <DesktopScrollLockStory
          lockId="pillars-story"
          enabled={scrollLockEnabled}
          itemCount={MODE_REMOTE_PILLARS.length}
          // Techo = ancho útil del contenedor (1216) menos el padding inicial y
          // el asomo de la card siguiente: así el borde derecho no se recorta.
          panelWidth="clamp(720px, 82vw, 1120px)"
          // La card se deriva del alto útil de la escena, con techo para no
          // volverse desproporcionada en monitores altos.
          panelHeight="min(100%, 54rem)"
          panelGap="clamp(24px, 3vw, 52px)"
          trackClassName="py-[clamp(0.5rem,1.8vh,1.25rem)]"
          trackPaddingStart={48}
          // Igual al inicial: el final del recorrido coincide con la posición
          // encuadrada de la última slide.
          trackPaddingEnd={48}
          sensitivity={1}
          exitThreshold={160}
          snapToViewport
          panelSnap
          ariaLabel="Los tres pilares de Modo Remoto"
          header={pillarsHeader}
          onComplete={handleStoryComplete}
          verticalFallbackClassName="mx-auto flex max-w-3xl flex-col gap-8 px-8 py-6"
        >
          {MODE_REMOTE_PILLARS.map((pillar, index) => (
            <CoursePillarCard
              key={pillar.id}
              pillar={pillar}
              layout="horizontal"
              gradientSeed={index}
              themeStyle={PILLAR_THEME_STYLES[pillar.theme]}
            />
          ))}
        </DesktopScrollLockStory>
      </div>
    </>
  );
}
