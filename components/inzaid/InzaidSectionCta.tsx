import Link from "next/link";

/** CTA de sección monocromo — reemplazo de CommunityCTA en blog u otras rutas. */
type InzaidSectionCtaProps = {
  title: string;
  body: string;
  ctaLabel: string;
  href: string;
};

export default function InzaidSectionCta({
  title,
  body,
  ctaLabel,
  href,
}: InzaidSectionCtaProps) {
  return (
    <section className="border-t border-black/10 bg-neutral-50 py-16 md:py-24">
      <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
        <h2 className="text-2xl font-semibold tracking-tight text-black md:text-3xl">
          {title}
        </h2>
        <p className="mt-4 text-base leading-relaxed text-neutral-600 md:text-lg">
          {body}
        </p>
        <div className="mt-8">
          <Link
            href={href}
            className="inline-flex min-h-11 items-center justify-center border border-black bg-black px-8 text-xs font-semibold uppercase tracking-[0.18em] text-white transition-colors hover:bg-neutral-900"
          >
            {ctaLabel}
          </Link>
        </div>
      </div>
    </section>
  );
}
