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

type AboutWhyProps = {
  content: AboutTextSectionContent;
};

export default function AboutWhy({ content }: AboutWhyProps) {
  return (
    <AboutSectionShell className="bg-white py-24 sm:py-28 lg:py-36">
      <AboutContainer>
        <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:gap-14">
          <AboutReveal>
            <AboutEyebrow>{content.eyebrow}</AboutEyebrow>
            <AboutHeadline className="mt-5 max-w-xl">{content.title}</AboutHeadline>
          </AboutReveal>

          <AboutReveal delayMs={90}>
            <AboutGlassCard className="p-6 sm:p-8 lg:p-10">
              <div className="grid gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
                <AboutBody className="space-y-5 text-base sm:text-lg">
                  {content.body.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </AboutBody>
                <div className="flex flex-col justify-between gap-6 border-t border-black/8 pt-6 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.28em] text-black/38">
                      Operating Model
                    </p>
                    <p className="mt-5 text-4xl font-semibold tracking-[-0.06em] text-black">
                      Less friction.
                    </p>
                    <p className="mt-2 text-lg font-medium tracking-[-0.03em] text-black/72">
                      More intelligent momentum.
                    </p>
                  </div>
                  <div className="space-y-3 text-sm leading-7 text-neutral-600">
                    <p>Automation where repetition slows growth.</p>
                    <p>AI where speed and clarity amplify teams.</p>
                    <p>Design where trust needs to become obvious.</p>
                  </div>
                </div>
              </div>
            </AboutGlassCard>
          </AboutReveal>
        </div>
      </AboutContainer>
    </AboutSectionShell>
  );
}
