import AboutReveal from "@/components/inzaid/about/AboutReveal";
import {
  AboutBody,
  AboutContainer,
  AboutEyebrow,
  AboutGlassCard,
  AboutHeadline,
  AboutSectionShell,
} from "@/components/inzaid/about/primitives";
import type { AboutTextSectionContent } from "@/components/inzaid/about/types";

type AboutVisionProps = {
  content: AboutTextSectionContent;
};

export default function AboutVision({ content }: AboutVisionProps) {
  return (
    <AboutSectionShell
      className="bg-[linear-gradient(180deg,#f3f4f2_0%,#eef2ff_18%,#f6f6f3_100%)] py-24 sm:py-28 lg:py-40"
    >
      <AboutContainer>
        <div
          id="about-vision"
          className="grid items-center gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16"
        >
          <AboutReveal>
            <AboutEyebrow>{content.eyebrow}</AboutEyebrow>
            <AboutHeadline className="mt-5 max-w-2xl">{content.title}</AboutHeadline>
          </AboutReveal>

          <AboutReveal delayMs={100}>
            <AboutGlassCard className="p-6 sm:p-8 lg:p-10">
              <div className="space-y-8">
                <div className="grid gap-4 sm:grid-cols-3">
                  <div className="rounded-[1.35rem] border border-black/8 bg-white/78 p-4">
                    <p className="text-[11px] uppercase tracking-[0.22em] text-black/34">
                      Systems
                    </p>
                    <p className="mt-5 text-3xl font-semibold tracking-[-0.06em] text-black">
                      01
                    </p>
                  </div>
                  <div className="rounded-[1.35rem] border border-black/8 bg-white/78 p-4">
                    <p className="text-[11px] uppercase tracking-[0.22em] text-black/34">
                      Intelligence
                    </p>
                    <p className="mt-5 text-3xl font-semibold tracking-[-0.06em] text-black">
                      02
                    </p>
                  </div>
                  <div className="rounded-[1.35rem] border border-black/8 bg-black p-4 text-white">
                    <p className="text-[11px] uppercase tracking-[0.22em] text-white/40">
                      Scale
                    </p>
                    <p className="mt-5 text-3xl font-semibold tracking-[-0.06em]">
                      03
                    </p>
                  </div>
                </div>

                <AboutBody className="space-y-5 text-base sm:text-lg">
                  {content.body.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </AboutBody>
              </div>
            </AboutGlassCard>
          </AboutReveal>
        </div>
      </AboutContainer>
    </AboutSectionShell>
  );
}
