import InzaidHero from "@/components/inzaid/InzaidHero";
import InzaidPortfolioGrid, {
  type InzaidPortfolioGridItem,
} from "@/components/inzaid/InzaidPortfolioGrid";
import { getMessages } from "@/lib/i18n/messages";
import type { Locale } from "@/lib/i18n/config";
import { buildMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  const messages = await getMessages(locale);
  const seo = messages.seo?.home;

  return buildMetadata({
    locale,
    title: seo?.title,
    description: seo?.description,
    pathByLocale: {
      en: "/en",
      es: "/es",
    },
  });
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  const messages = await getMessages(locale);
  const inzaidHero = messages.inzaidHero as {
    headline: string;
    subheadline: string;
    ctaPrimary: string;
    ctaSecondary: string;
    mockupDesktopAlt: string;
    mockupMobileAlt: string;
  };
  const inzaidHome = messages.inzaidHome as {
    portfolioGrid: {
      title: string;
      subtitle: string;
      ctaAriaLabel: string;
      items: InzaidPortfolioGridItem[];
    };
    videoExperience: {
      desktop: {
        title: string;
        subtitle: string;
      };
      mobile: {
        title: string;
        subtitle: string;
      };
    };
  };

  return (
    <main className="isolate flex w-full min-h-screen flex-col bg-[#FFFFFF]">
      <div data-home-section="hero">
        <InzaidHero
          locale={locale}
          headline={inzaidHero.headline}
          subheadline={inzaidHero.subheadline}
          ctaPrimary={inzaidHero.ctaPrimary}
          ctaSecondary={inzaidHero.ctaSecondary}
          mockupDesktopAlt={inzaidHero.mockupDesktopAlt}
          mockupMobileAlt={inzaidHero.mockupMobileAlt}
          videoDesktopTitle={inzaidHome.videoExperience.desktop.title}
          videoDesktopSubtitle={inzaidHome.videoExperience.desktop.subtitle}
          videoMobileTitle={inzaidHome.videoExperience.mobile.title}
          videoMobileSubtitle={inzaidHome.videoExperience.mobile.subtitle}
        />
      </div>

      <div
        aria-hidden
        className="h-12 bg-gradient-to-b from-white to-[#fafafa] sm:h-16 md:h-20"
      />

      <div data-home-section="selected-work">
        <InzaidPortfolioGrid
          locale={locale}
          title={inzaidHome.portfolioGrid.title}
          subtitle={inzaidHome.portfolioGrid.subtitle}
          ctaAriaLabel={inzaidHome.portfolioGrid.ctaAriaLabel}
          items={inzaidHome.portfolioGrid.items}
        />
      </div>
    </main>
  );
}
