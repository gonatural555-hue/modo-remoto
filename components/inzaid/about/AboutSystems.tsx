import AboutReveal from "@/components/inzaid/about/AboutReveal";
import {
  AboutBody,
  AboutContainer,
  AboutEyebrow,
  AboutGlassCard,
  AboutHeadline,
  AboutSectionShell,
} from "@/components/inzaid/about/primitives";
import type { AboutSystemsItem } from "@/components/inzaid/about/types";

type AboutSystemsProps = {
  eyebrow: string;
  title: string;
  subtitle: string;
  items: AboutSystemsItem[];
};

export default function AboutSystems({
  eyebrow,
  title,
  subtitle,
  items,
}: AboutSystemsProps) {
  return (
    <AboutSectionShell className="bg-white py-24 sm:py-28 lg:py-36">
      <AboutContainer>
        <AboutReveal className="max-w-4xl">
          <AboutEyebrow>{eyebrow}</AboutEyebrow>
          <AboutHeadline className="mt-5 max-w-4xl">{title}</AboutHeadline>
          <AboutBody className="mt-6 max-w-3xl text-base sm:text-lg">
            <p>{subtitle}</p>
          </AboutBody>
        </AboutReveal>

        <div className="mt-12 space-y-5 xl:mt-16">
          {items.map((item, index) => (
            <AboutReveal key={item.title} delayMs={index * 80}>
              <AboutGlassCard className="p-5 sm:p-6 lg:p-7">
                <div className="grid items-center gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)_auto]">
                  <div className="rounded-[1.45rem] border border-black/8 bg-[linear-gradient(180deg,rgba(255,255,255,0.98),rgba(226,232,240,0.75))] p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.95)]">
                    <div className="flex items-center gap-2">
                      <span className="h-2.5 w-2.5 rounded-full bg-black/65" />
                      <span className="h-2.5 w-2.5 rounded-full bg-black/16" />
                      <span className="h-2.5 w-2.5 rounded-full bg-black/16" />
                    </div>
                    <div className="mt-5 grid grid-cols-2 gap-3">
                      <div className="rounded-2xl bg-black/[0.03] p-3">
                        <div className="h-8 rounded-xl bg-black/8" />
                        <div className="mt-3 h-2 rounded-full bg-black/10" />
                      </div>
                      <div className="rounded-2xl bg-black/[0.03] p-3">
                        <div className="h-8 rounded-xl bg-[linear-gradient(180deg,rgba(224,231,255,0.92),rgba(203,213,225,0.58))]" />
                        <div className="mt-3 h-2 rounded-full bg-black/10" />
                      </div>
                    </div>
                  </div>

                  <div>
                    <p className="text-[11px] uppercase tracking-[0.28em] text-black/38">
                      {item.metric}
                    </p>
                    <h3 className="mt-3 text-[clamp(1.55rem,2.4vw,2.15rem)] font-semibold tracking-[-0.045em] text-black">
                      {item.title}
                    </h3>
                    <AboutBody className="mt-4 max-w-2xl">
                      <p>{item.body}</p>
                    </AboutBody>
                  </div>

                  <div className="hidden h-14 w-14 rounded-full border border-black/10 bg-black/[0.03] lg:block" />
                </div>
              </AboutGlassCard>
            </AboutReveal>
          ))}
        </div>
      </AboutContainer>
    </AboutSectionShell>
  );
}
