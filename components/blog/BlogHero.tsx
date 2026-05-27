import AnimatedWordsTitle from "@/components/inzaid/AnimatedWordsTitle";

type BlogHeroProps = {
  title: string;
  subtitle: string;
  image: string;
  eyebrow: string;
};

export default function BlogHero({ title, subtitle, image, eyebrow }: BlogHeroProps) {
  return (
    <section className="border-b border-black/[0.06] bg-[#FFFFFF] pb-10 pt-6 sm:pb-12 sm:pt-8 lg:pb-14 lg:pt-10">
      <div className="px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="group overflow-hidden rounded-2xl border border-black/[0.07] bg-white shadow-[0_1px_2px_rgba(0,0,0,0.04),0_4px_12px_rgba(0,0,0,0.05),0_12px_40px_rgba(0,0,0,0.08)] ring-1 ring-black/[0.04] transition-[transform,box-shadow,border-color] duration-500 ease-out hover:-translate-y-0.8 hover:border-black/18 hover:shadow-[0_2px_6px_rgba(0,0,0,0.06),0_10px_24px_rgba(0,0,0,0.1),0_20px_54px_rgba(0,0,0,0.14)] sm:rounded-[1.75rem]">
            <div className="relative min-h-[15rem] sm:min-h-[18rem] md:min-h-[22rem]">
              <img
                src={image}
                alt={title}
                className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/35 to-black/65 transition-opacity duration-500 group-hover:opacity-90" />
              <div className="relative z-10 flex h-full items-end p-6 sm:p-8 lg:p-10">
                <div className="max-w-3xl">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/75">
                    {eyebrow}
                  </p>
                  <h1 className="mt-3 text-[clamp(1.9rem,4vw,3.1rem)] font-semibold leading-[1.08] tracking-tight text-white">
                    <AnimatedWordsTitle
                      text={title}
                      direction="left"
                      className="inline"
                    />
                  </h1>
                  <p className="mt-3 max-w-2xl text-base text-white/80 md:text-lg">
                    <AnimatedWordsTitle
                      text={subtitle}
                      direction="right"
                      className="inline"
                    />
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

