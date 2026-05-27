import AboutReveal from "@/components/inzaid/about/AboutReveal";
import {
  AboutBody,
  AboutContainer,
  AboutEyebrow,
  AboutGlassCard,
  AboutHeadline,
  AboutSectionShell,
} from "@/components/inzaid/about/primitives";
import type { AboutPrincipleItem } from "@/components/inzaid/about/types";

type AboutPrinciplesProps = {
  eyebrow: string;
  title: string;
  items: AboutPrincipleItem[];
};

export default function AboutPrinciples({
  eyebrow,
  title,
  items,
}: AboutPrinciplesProps) {
  return (
    <AboutSectionShell className="bg-[#f5f5f2] py-24 sm:py-28 lg:py-36">
      <AboutContainer>
        <AboutReveal className="max-w-3xl">
          <AboutEyebrow>{eyebrow}</AboutEyebrow>
          <AboutHeadline className="mt-5">{title}</AboutHeadline>
        </AboutReveal>

        <div className="mt-12 grid gap-5 md:grid-cols-2 xl:mt-16">
          {items.map((item, index) => (
            <AboutReveal key={item.title} delayMs={index * 70}>
              <AboutGlassCard className="h-full p-6 sm:p-7">
                <div className="flex h-full flex-col">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] uppercase tracking-[0.24em] text-black/36">
                      0{index + 1}
                    </span>
                    <span className="h-9 w-9 rounded-full border border-black/8 bg-white/70" />
                  </div>
                  <h3 className="mt-10 max-w-sm text-[clamp(1.45rem,2.4vw,2rem)] font-semibold leading-[1.04] tracking-[-0.045em] text-black">
                    {item.title}
                  </h3>
                  <AboutBody className="mt-5 max-w-md">
                    <p>{item.body}</p>
                  </AboutBody>
                </div>
              </AboutGlassCard>
            </AboutReveal>
          ))}
        </div>
      </AboutContainer>
    </AboutSectionShell>
  );
}
