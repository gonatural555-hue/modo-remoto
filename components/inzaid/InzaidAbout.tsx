type InzaidAboutProps = {
  title: string;
  body: string;
};

export default function InzaidAbout({ title, body }: InzaidAboutProps) {
  return (
    <section
      id="about"
      className="scroll-mt-4 border-b border-black/10 bg-white py-20 md:py-28"
      aria-labelledby="inzaid-about-heading"
    >
      <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
        <h2
          id="inzaid-about-heading"
          className="text-[clamp(1.75rem,3.2vw,2.35rem)] font-semibold tracking-tight text-black"
        >
          {title}
        </h2>
        <p className="mt-8 text-lg leading-relaxed text-neutral-600 md:text-xl md:leading-relaxed">
          {body}
        </p>
      </div>
    </section>
  );
}
