import AboutReveal from "@/components/modo-remoto/AboutReveal";
import CreatorsScrollStory from "@/components/modo-remoto/motion/CreatorsScrollStory";
import CredibilityMetrics from "@/components/modo-remoto/CredibilityMetrics";
import { MR_CONTAINER, MR_SECTION_ANCHOR, MR_SECTION_Y } from "@/components/modo-remoto/designTokens";
import {
  MODE_REMOTE_CREATOR_PROFILES,
  MODE_REMOTE_CREATORS,
  MODE_REMOTE_HOW_IT_WORKS,
} from "@/data/modeRemoteContent";

export default function CreatorsSection() {
  const { creatorsTransition } = MODE_REMOTE_HOW_IT_WORKS;

  return (
    <section
      id="nosotros"
      className={`relative overflow-hidden bg-mr-warm-white ${MR_SECTION_ANCHOR} ${MR_SECTION_Y}`}
      aria-label="Creadores de Modo Remoto"
    >
      <div className={MR_CONTAINER}>
        <AboutReveal>
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-mr-soft-black/45">
              Los creadores
            </p>
            <h2 className="mt-4 font-mr-display text-[clamp(1.75rem,4vw,2.75rem)] font-semibold leading-tight tracking-[-0.02em] text-mr-soft-black">
              {creatorsTransition.title}
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-mr-soft-black/72 sm:text-lg">
              {creatorsTransition.description}
            </p>
          </div>
        </AboutReveal>

        <CreatorsScrollStory profiles={MODE_REMOTE_CREATOR_PROFILES} />

        <CredibilityMetrics />

        <AboutReveal delayMs={160}>
          <div className="mt-16 text-center sm:mt-20">
            <p className="font-mr-display text-[clamp(1.5rem,3.5vw,2.25rem)] font-semibold leading-snug tracking-[-0.02em] text-mr-soft-black">
              {MODE_REMOTE_CREATORS.priceTransition.line1}
              <span className="mt-2 block text-mr-soft-black/75">
                {MODE_REMOTE_CREATORS.priceTransition.line2}
              </span>
            </p>
          </div>
        </AboutReveal>
      </div>
    </section>
  );
}
