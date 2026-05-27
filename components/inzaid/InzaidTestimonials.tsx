type Quote = { quote: string; author: string; role: string };

type InzaidTestimonialsProps = {
  title: string;
  intro: string;
  items: Quote[];
};

export default function InzaidTestimonials({
  title,
  intro,
  items,
}: InzaidTestimonialsProps) {
  return (
    <section
      className="border-b border-black/10 bg-white py-20 md:py-28"
      aria-labelledby="inzaid-testimonials-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2
            id="inzaid-testimonials-heading"
            className="text-[clamp(1.75rem,3.2vw,2.35rem)] font-semibold tracking-tight text-black"
          >
            {title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-neutral-600 md:text-lg">
            {intro}
          </p>
        </div>

        <ul className="mt-16 grid gap-10 md:grid-cols-3 md:gap-8">
          {items.map((item, i) => (
            <li
              key={i}
              className="flex flex-col border border-black/10 bg-neutral-50/80 p-8 text-left"
            >
              <blockquote className="flex-1 text-sm leading-relaxed text-neutral-800 md:text-base">
                “{item.quote}”
              </blockquote>
              <footer className="mt-8 border-t border-black/10 pt-6">
                <p className="text-sm font-semibold text-black">{item.author}</p>
                <p className="mt-1 text-xs uppercase tracking-wider text-neutral-500">
                  {item.role}
                </p>
              </footer>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
