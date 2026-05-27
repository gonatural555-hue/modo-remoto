import AboutReveal from "@/components/inzaid/about/AboutReveal";
import {
  AboutBody,
  AboutContainer,
  AboutEyebrow,
  AboutHeadline,
  AboutSectionShell,
} from "@/components/inzaid/about/primitives";
import type { AboutTextSectionContent } from "@/components/inzaid/about/types";

type AboutShiftProps = {
  content: AboutTextSectionContent;
};

export default function AboutShift({ content }: AboutShiftProps) {
  return (
    <AboutSectionShell className="bg-[#f7f7f4] py-24 sm:py-28 lg:py-36">
      <AboutContainer>
        <AboutReveal className="mx-auto max-w-4xl text-center">
          <AboutEyebrow>{content.eyebrow}</AboutEyebrow>
          <AboutHeadline className="mt-5">{content.title}</AboutHeadline>
          <AboutBody className="mx-auto mt-8 max-w-3xl text-base sm:text-lg">
            <div className="space-y-5">
              {content.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </AboutBody>
        </AboutReveal>
      </AboutContainer>
    </AboutSectionShell>
  );
}
