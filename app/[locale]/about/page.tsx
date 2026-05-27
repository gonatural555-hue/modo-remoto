import type { Metadata } from "next";
import AboutFinalStatement from "@/components/inzaid/about/AboutFinalStatement";
import AboutHero from "@/components/inzaid/about/AboutHero";
import AboutPrinciples from "@/components/inzaid/about/AboutPrinciples";
import AboutShift from "@/components/inzaid/about/AboutShift";
import AboutSystems from "@/components/inzaid/about/AboutSystems";
import AboutVision from "@/components/inzaid/about/AboutVision";
import AboutWhy from "@/components/inzaid/about/AboutWhy";
import type {
  AboutFinalStatementContent,
  AboutHeroContent,
  AboutPrincipleItem,
  AboutSystemsItem,
  AboutTextSectionContent,
} from "@/components/inzaid/about/types";
import type { Locale } from "@/lib/i18n/config";
import { getMessages } from "@/lib/i18n/messages";

type AboutPageContent = {
  metaTitle: string;
  metaDescription: string;
  hero: AboutHeroContent;
  shift: AboutTextSectionContent;
  why: AboutTextSectionContent;
  principles: {
    eyebrow: string;
    title: string;
    items: AboutPrincipleItem[];
  };
  systems: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: AboutSystemsItem[];
  };
  vision: AboutTextSectionContent;
  finalStatement: AboutFinalStatementContent;
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const messages = await getMessages(locale);
  const about = messages.aboutPage as AboutPageContent;

  return {
    title: about.metaTitle,
    description: about.metaDescription,
  };
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  const messages = await getMessages(locale);
  const about = messages.aboutPage as AboutPageContent;

  return (
    <main className="bg-[#f5f5f2] text-black">
      <AboutHero locale={locale} content={about.hero} />
      <AboutShift content={about.shift} />
      <AboutWhy content={about.why} />
      <AboutPrinciples
        eyebrow={about.principles.eyebrow}
        title={about.principles.title}
        items={about.principles.items}
      />
      <AboutSystems
        eyebrow={about.systems.eyebrow}
        title={about.systems.title}
        subtitle={about.systems.subtitle}
        items={about.systems.items}
      />
      <AboutVision content={about.vision} />
      <AboutFinalStatement locale={locale} content={about.finalStatement} />
    </main>
  );
}

