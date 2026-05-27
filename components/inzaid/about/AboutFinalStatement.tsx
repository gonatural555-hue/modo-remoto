import Link from "next/link";
import AnimatedWordsTitle from "@/components/inzaid/AnimatedWordsTitle";
import AboutReveal from "@/components/inzaid/about/AboutReveal";
import {
  AboutBody,
  AboutContainer,
  AboutEyebrow,
  aboutPrimaryButtonClass,
  AboutSectionShell,
} from "@/components/inzaid/about/primitives";
import type { AboutFinalStatementContent } from "@/components/inzaid/about/types";
import type { Locale } from "@/lib/i18n/config";

type AboutFinalStatementProps = {
  locale: Locale;
  content: AboutFinalStatementContent;
};

export default function AboutFinalStatement({
  locale,
  content,
}: AboutFinalStatementProps) {
  return (
    <AboutSectionShell className="border-b-0 bg-[#f5f5f2] py-28 sm:py-32 lg:py-44">
      <AboutContainer>
        <AboutReveal className="mx-auto max-w-4xl text-center">
          <AboutEyebrow>{content.eyebrow}</AboutEyebrow>
          <h2 className="mt-5 text-[clamp(2.4rem,6vw,5.6rem)] font-semibold leading-[0.93] tracking-[-0.06em] text-black">
            <AnimatedWordsTitle
              text={content.title}
              direction="right"
              className="inline"
            />
          </h2>
          <AboutBody className="mx-auto mt-7 max-w-2xl text-base sm:text-lg">
            <p>{content.body}</p>
          </AboutBody>
          <Link
            href={`/${locale}/contact`}
            className={`mt-10 ${aboutPrimaryButtonClass}`}
          >
            {content.cta}
          </Link>
        </AboutReveal>
      </AboutContainer>
    </AboutSectionShell>
  );
}
