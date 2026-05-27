import Image from "next/image";
export type InzaidPortfolioItem = {
  key: string;
  name: string;
  tagline: string;
  type: string;
  imageSrc: string;
  imageAlt: string;
};

type InzaidPortfolioProps = {
  title: string;
  intro: string;
  items: InzaidPortfolioItem[];
};

export default function InzaidPortfolio({
  title,
  intro,
  items,
}: InzaidPortfolioProps) {
  return (
    <section
      id="selected-work"
      className="scroll-mt-4 border-b border-black/10 bg-neutral-50 py-20 md:py-28"
      aria-labelledby="inzaid-portfolio-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2
            id="inzaid-portfolio-heading"
            className="text-[clamp(1.75rem,3.2vw,2.35rem)] font-semibold tracking-tight text-black transition-transform duration-300 ease-out hover:-translate-y-0.5 hover:scale-[1.01]"
          >
            {title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-neutral-600 transition-transform duration-300 ease-out hover:-translate-y-0.5 hover:scale-[1.005] md:text-lg">
            {intro}
          </p>
        </div>

        <div className="mt-16 space-y-20 md:space-y-24">
          {items.map((item) => (
            <article
              key={item.key}
              className="grid gap-10 md:grid-cols-2 md:items-center md:gap-14"
            >
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-black/10 bg-white shadow-[0_12px_32px_rgba(0,0,0,0.06)]">
                <Image
                  src={item.imageSrc}
                  alt={item.imageAlt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
              <div>
                <p className="text-[0.65rem] font-semibold uppercase tracking-[0.28em] text-neutral-500">
                  {item.type}
                </p>
                <h3 className="mt-3 text-2xl font-semibold tracking-tight text-black transition-transform duration-300 ease-out hover:-translate-y-0.5 md:text-3xl">
                  {item.name}
                </h3>
                <p className="mt-4 text-base leading-relaxed text-neutral-600 transition-transform duration-300 ease-out hover:-translate-y-0.5 md:text-lg">
                  {item.tagline}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
