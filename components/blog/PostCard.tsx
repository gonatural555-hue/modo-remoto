import Link from "next/link";

type PostCardProps = {
  href: string;
  title: string;
  excerpt: string;
  image: string;
  ctaLabel: string;
};

export default function PostCard({
  href,
  title,
  excerpt,
  image,
  ctaLabel,
}: PostCardProps) {
  return (
    <Link href={href} className="group block">
      <article className="overflow-hidden rounded-2xl border border-black/[0.07] bg-white shadow-[0_1px_2px_rgba(0,0,0,0.04),0_4px_12px_rgba(0,0,0,0.05),0_12px_40px_rgba(0,0,0,0.08)] ring-1 ring-black/[0.04] transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_4px_14px_rgba(0,0,0,0.06),0_10px_28px_rgba(0,0,0,0.1),0_16px_42px_rgba(0,0,0,0.12)]">
        <div className="relative aspect-[4/3] overflow-hidden">
          <img
            src={image}
            alt={title}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-300 ease-out group-hover:scale-[1.03]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/5 to-transparent" />
        </div>
        <div className="space-y-2 p-6 md:p-7">
          <h2 className="line-clamp-2 text-lg font-semibold tracking-tight text-black">
            {title}
          </h2>
          <p className="line-clamp-2 text-sm leading-relaxed text-black/58">
            {excerpt}
          </p>
          <span className="relative inline-flex min-h-10 items-center justify-center overflow-hidden border border-black bg-black px-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-white transition-colors duration-200 hover:bg-neutral-900 before:pointer-events-none before:absolute before:inset-0 before:-translate-x-[120%] before:skew-x-[-20deg] before:bg-gradient-to-r before:from-transparent before:via-white/30 before:to-transparent before:transition-transform before:duration-500 group-hover:before:translate-x-[120%]">
            {ctaLabel}
          </span>
        </div>
      </article>
    </Link>
  );
}

