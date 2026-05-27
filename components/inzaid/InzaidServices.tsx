import Link from "next/link";
import type { Locale } from "@/lib/i18n/config";

export type InzaidServiceItem = {
  key: string;
  name: string;
  description: string;
};

type InzaidServicesProps = {
  locale: Locale;
  title: string;
  intro: string;
  ctaLabel: string;
  items: InzaidServiceItem[];
};

export default function InzaidServices({
  locale,
  title,
  intro,
  ctaLabel,
  items,
}: InzaidServicesProps) {
  const contactHref = `/${locale}/contact`;

  return (
    <section
      id="services"
      className="scroll-mt-4 border-b border-black/10 bg-neutral-100/70 py-12 md:py-14 lg:py-16"
      aria-labelledby="inzaid-services-heading"
      style={{
        backgroundImage:
          "radial-gradient(circle at 1px 1px, rgba(0,0,0,0.08) 1px, transparent 0)",
        backgroundSize: "20px 20px",
      }}
    >
      <div className="px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl px-0 sm:px-22 lg:px-26">
          <div className="rounded-[28px] border border-black/10 bg-white/92 p-6 shadow-[0_14px_34px_rgba(0,0,0,0.06)] sm:p-8 lg:px-8 lg:py-8 xl:px-12 xl:py-8">
            <div className="max-w-2xl">
              <h2
                id="inzaid-services-heading"
                className="text-[clamp(1.75rem,3.2vw,2.35rem)] font-semibold tracking-tight text-black transition-transform duration-300 ease-out hover:-translate-y-0.5 hover:scale-[1.01]"
              >
                {title}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-neutral-600 transition-transform duration-300 ease-out hover:-translate-y-0.5 hover:scale-[1.005] md:text-lg">
                {intro}
              </p>
            </div>

            <div className="mt-12 grid gap-px bg-black/10 sm:grid-cols-2 lg:grid-cols-2">
              {items.map((item) => (
                <article
                  key={item.key}
                  className="bg-white p-8 transition-colors duration-200 hover:bg-neutral-50 md:p-10"
                >
                  <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-black transition-transform duration-300 ease-out hover:-translate-y-0.5">
                    {item.name}
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-neutral-600 md:text-base">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>

            <div className="mt-10">
              <Link
                href={contactHref}
                className="text-xs font-semibold uppercase tracking-[0.2em] text-neutral-900 underline-offset-4 transition hover:underline"
              >
                {ctaLabel}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
