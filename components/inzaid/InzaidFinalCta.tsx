import Link from "next/link";
import type { Locale } from "@/lib/i18n/config";

type InzaidFinalCtaProps = {
  locale: Locale;
  title: string;
  body: string;
  ctaLabel: string;
};

export default function InzaidFinalCta({
  locale,
  title,
  body,
  ctaLabel,
}: InzaidFinalCtaProps) {
  const href = `/${locale}/contact`;

  return (
    <section
      className="border-b border-black/10 bg-neutral-100 py-20 md:py-28"
      aria-labelledby="inzaid-final-cta-heading"
    >
      <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
        <h2
          id="inzaid-final-cta-heading"
          className="text-[clamp(1.75rem,3.2vw,2.35rem)] font-semibold tracking-tight text-black"
        >
          {title}
        </h2>
        <p className="mt-6 text-base leading-relaxed text-neutral-600 md:text-lg">
          {body}
        </p>
        <div className="mt-10">
          <Link
            href={href}
            className="inline-flex min-h-12 items-center justify-center border border-black bg-black px-10 text-xs font-semibold uppercase tracking-[0.2em] text-white transition-colors hover:bg-neutral-900"
          >
            {ctaLabel}
          </Link>
        </div>
      </div>
    </section>
  );
}
