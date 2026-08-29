import type { Metadata } from "next";
import ModeRemoteHeader from "@/components/modo-remoto/ModeRemoteHeader";
import ModeRemoteHero from "@/components/modo-remoto/ModeRemoteHero";
import PainStorySection from "@/components/modo-remoto/PainStorySection";
import SolutionTransition from "@/components/modo-remoto/SolutionTransition";
import HowItWorksSection from "@/components/modo-remoto/HowItWorksSection";
import CreatorsSection from "@/components/modo-remoto/CreatorsSection";
import FirstPricingSection from "@/components/modo-remoto/FirstPricingSection";
import FAQSection from "@/components/modo-remoto/FAQSection";
import ModeRemoteFooter from "@/components/modo-remoto/ModeRemoteFooter";
import ModeRemoteAnalytics from "@/components/modo-remoto/ModeRemoteAnalytics";
import { ModoRemotoMotionStyles } from "@/components/modo-remoto/motion/ModoRemotoMotionStyles";
import SectionSnapController from "@/components/modo-remoto/motion/SectionSnapController";
import {
  getCourseJsonLd,
  getModoRemotoCanonicalUrl,
  getModoRemotoSiteOrigin,
  MODE_REMOTE_SEO,
} from "@/data/modeRemoteContent";

const canonicalUrl = getModoRemotoCanonicalUrl();
const siteOrigin = getModoRemotoSiteOrigin();

export const metadata: Metadata = {
  metadataBase: siteOrigin ? new URL(siteOrigin) : undefined,
  title: MODE_REMOTE_SEO.title,
  description: MODE_REMOTE_SEO.description,
  alternates: canonicalUrl ? { canonical: canonicalUrl } : undefined,
  robots: { index: true, follow: true },
  openGraph: {
    title: MODE_REMOTE_SEO.title,
    description: MODE_REMOTE_SEO.description,
    type: "website",
    locale: "es_AR",
    url: canonicalUrl,
  },
  twitter: {
    card: "summary_large_image",
    title: MODE_REMOTE_SEO.title,
    description: MODE_REMOTE_SEO.description,
  },
};

export default function HomePage() {
  const jsonLd = getCourseJsonLd();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ModoRemotoMotionStyles />
      <ModeRemoteAnalytics />
      <SectionSnapController />
      <ModeRemoteHeader />
      <main id="contenido-principal">
        <ModeRemoteHero />
        <PainStorySection />
        <SolutionTransition />
        <HowItWorksSection />
        <CreatorsSection />
        <FirstPricingSection />
        <FAQSection />
      </main>
      <ModeRemoteFooter />
    </>
  );
}
