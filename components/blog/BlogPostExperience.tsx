"use client";

import Link from "next/link";
import { FormEvent, useEffect, useMemo, useState } from "react";
import PostCard from "@/components/blog/PostCard";

type BlogPostSection = {
  heading?: string;
  paragraphs: string[];
  image?: string;
};

type RelatedPostItem = {
  href: string;
  title: string;
  excerpt: string;
  image: string;
};

type BlogPostExperienceProps = {
  locale: string;
  title: string;
  subtitle?: string;
  image: string;
  category: string;
  readTime: string;
  intro?: string;
  sections?: BlogPostSection[];
  closing?: string;
  relatedPosts: RelatedPostItem[];
  backHref: string;
  labels: {
    tocTitle: string;
    relatedTitle: string;
    backToJournal: string;
    readArticle: string;
    ctaEyebrow: string;
    ctaTitle: string;
    ctaText: string;
    ctaButton: string;
    modalTitle: string;
    modalSubtitle: string;
    modalName: string;
    modalEmail: string;
    modalMessage: string;
    modalSubmit: string;
    modalSending: string;
    modalSuccess: string;
    modalError: string;
    close: string;
    imageAlt: string;
  };
};

type TocItem = {
  id: string;
  label: string;
};

function slugify(input: string) {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-");
}

export default function BlogPostExperience({
  locale,
  title,
  subtitle,
  image,
  category,
  readTime,
  intro = "",
  sections = [],
  closing = "",
  relatedPosts,
  backHref,
  labels,
}: BlogPostExperienceProps) {
  const [activeToc, setActiveToc] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  const tocItems = useMemo<TocItem[]>(() => {
    const taken = new Map<string, number>();
    return sections
      .filter((section) => section.heading)
      .map((section) => {
        const base = slugify(section.heading || "section");
        const count = taken.get(base) ?? 0;
        taken.set(base, count + 1);
        return {
          id: count === 0 ? base : `${base}-${count + 1}`,
          label: section.heading || "",
        };
      });
  }, [sections]);

  const resolveLocale = (text: string) => text.replaceAll("{{locale}}", locale);

  const renderParagraph = (paragraph: string) => {
    const content = resolveLocale(paragraph);
    if (content.includes("<a ")) {
      return <span dangerouslySetInnerHTML={{ __html: content }} />;
    }
    return content;
  };

  useEffect(() => {
    if (!tocItems.length) return;
    const nodes = tocItems
      .map((item) => document.getElementById(item.id))
      .filter(Boolean) as HTMLElement[];
    if (!nodes.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveToc(visible[0].target.id);
        }
      },
      {
        threshold: [0.25, 0.45, 0.65],
        rootMargin: "-20% 0px -55% 0px",
      }
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [tocItems]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("loading");
    setFeedback("");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          message,
          interests: ["blog"],
          budget: "",
        }),
      });
      const data = (await response.json()) as { success?: boolean; error?: string };
      if (!response.ok || !data.success) {
        setStatus("error");
        setFeedback(data.error || labels.modalError);
        return;
      }
      setStatus("success");
      setFeedback(labels.modalSuccess);
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      setStatus("error");
      setFeedback(labels.modalError);
    }
  };

  return (
    <>
      <header className="border-b border-black/[0.06] bg-[#fafaf9] pb-10 pt-6 sm:pb-12 sm:pt-8 lg:pb-14 lg:pt-10">
        <div className="px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div
              className="group relative rounded-2xl border border-black/[0.08] bg-neutral-950 shadow-[0_1px_2px_rgba(0,0,0,0.06),0_8px_28px_rgba(0,0,0,0.12),0_24px_64px_rgba(0,0,0,0.14)] ring-1 ring-black/[0.05] transition-[transform,box-shadow,border-color] duration-500 ease-out hover:-translate-y-0.5 hover:border-black/20 hover:shadow-[0_4px_14px_rgba(0,0,0,0.08),0_16px_40px_rgba(0,0,0,0.14),0_32px_80px_rgba(0,0,0,0.18)] outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent-gold)]/80 focus-visible:ring-offset-2 focus-visible:ring-offset-[#fafaf9] sm:rounded-[1.75rem] lg:cursor-default"
              tabIndex={0}
              role="region"
              aria-label={title}
            >
              <div className="relative min-h-[20rem] sm:min-h-[24rem] md:min-h-[28rem]">
                {/* Solo la imagen va en capa recortada; el panel de texto queda fuera para poder entrar desde arriba sin clip */}
                <div className="absolute inset-0 overflow-hidden rounded-2xl sm:rounded-[1.75rem]">
                  <img
                    src={image}
                    alt={title}
                    className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-[1.1s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-br from-black/55 via-black/25 to-black/80"
                    aria-hidden
                  />
                  <div
                    className="absolute inset-0 bg-[radial-gradient(ellipse_95%_65%_at_50%_100%,rgba(0,0,0,0.88),transparent_72%)]"
                    aria-hidden
                  />
                  <div
                    className="absolute inset-0 bg-[radial-gradient(ellipse_100%_90%_at_0%_100%,rgba(0,0,0,0.72),transparent_58%)]"
                    aria-hidden
                  />
                  <div
                    className="absolute inset-0 bg-[linear-gradient(125deg,rgba(255,255,255,0.12)_0%,transparent_45%,transparent_100%)] opacity-[0.35] mix-blend-overlay"
                    aria-hidden
                  />
                </div>

                <div className="relative z-10 flex min-h-[inherit] flex-col justify-end p-5 sm:p-8 lg:p-10">
                  <div
                    className={[
                      "max-w-4xl rounded-2xl border border-white/[0.14] bg-black/45 p-6 shadow-[0_12px_48px_rgba(0,0,0,0.42)] backdrop-blur-[12px] ring-1 ring-inset ring-white/[0.08] sm:p-8 md:rounded-[1.35rem] md:p-9",
                      "transform-gpu transition-[transform,opacity] duration-[1300ms] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform",
                      /* Móvil / tablet: siempre visible (sin depender del hover) */
                      "max-lg:translate-y-0 max-lg:opacity-100",
                      /* Escritorio: oculto arriba hasta hover del grupo */
                      "lg:-translate-y-[115%] lg:opacity-0 lg:pointer-events-none",
                      "lg:group-hover:translate-y-0 lg:group-hover:opacity-100 lg:group-hover:pointer-events-auto",
                      /* Teclado: mismo estado que hover si el foco entra en la portada */
                      "lg:group-focus-within:translate-y-0 lg:group-focus-within:opacity-100 lg:group-focus-within:pointer-events-auto",
                      /* Accesibilidad: sin animación forzada */
                      "motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:pointer-events-auto",
                    ].join(" ")}
                  >
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                      <span
                        className="inline-flex h-[3px] w-9 shrink-0 rounded-full bg-[var(--color-accent-gold)] shadow-[0_0_18px_rgba(200,155,60,0.4)] sm:h-1 sm:w-10"
                        aria-hidden
                      />
                      <p className="text-[11px] font-semibold uppercase tracking-[0.22em]">
                        <span className="text-[var(--color-accent-gold)]">{category}</span>
                        <span className="mx-2 text-neutral-400" aria-hidden>
                          ·
                        </span>
                        <span className="text-neutral-300">{readTime}</span>
                      </p>
                    </div>
                    <h1 className="mt-5 text-[clamp(2rem,4.1vw,3.45rem)] font-semibold leading-[1.05] tracking-tight text-white [text-shadow:0_2px_28px_rgba(0,0,0,0.55),0_1px_0_rgba(0,0,0,0.2)]">
                      {title}
                    </h1>
                    {subtitle ? (
                      <p className="mt-4 max-w-3xl border-l-2 border-[var(--color-accent-gold)] pl-4 text-base leading-relaxed text-neutral-200 md:text-lg md:leading-relaxed">
                        {subtitle}
                      </p>
                    ) : null}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <section className="bg-[#121214] py-12 md:py-16">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-[minmax(0,1fr)_17rem] lg:gap-14 lg:px-8">
          <article className="min-w-0">
            <div className="mx-auto max-w-3xl space-y-10">
              {intro ? (
                <p className="text-[1.04rem] leading-relaxed text-neutral-400 md:text-[1.12rem] md:leading-[1.75]">
                  {resolveLocale(intro)}
                </p>
              ) : null}

              <div className="rounded-2xl border border-white/[0.1] bg-white/[0.04] p-5 shadow-[0_8px_40px_rgba(0,0,0,0.35)] backdrop-blur-sm sm:p-6">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <span
                    className="inline-flex h-[3px] w-8 shrink-0 rounded-full bg-[var(--color-accent-gold)] shadow-[0_0_14px_rgba(200,155,60,0.35)] sm:h-1 sm:w-9"
                    aria-hidden
                  />
                  <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--color-accent-gold)]">
                    {labels.ctaEyebrow}
                  </p>
                </div>
                <h2 className="mt-4 text-[clamp(1.3rem,2.6vw,1.9rem)] font-semibold leading-tight tracking-tight text-white">
                  {labels.ctaTitle}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-neutral-400 sm:text-base sm:leading-relaxed">
                  {labels.ctaText}
                </p>
                <button
                  type="button"
                  onClick={() => setIsModalOpen(true)}
                  className="mt-6 inline-flex min-h-11 items-center justify-center border border-[var(--color-accent-gold)] bg-transparent px-6 text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--color-accent-gold)] transition-colors duration-200 hover:bg-[var(--color-accent-gold)] hover:text-neutral-950"
                >
                  {labels.ctaButton}
                </button>
              </div>

              {sections.map((block, index) => (
                <section
                  key={`${block.heading || "section"}-${index}`}
                  id={tocItems[index]?.id}
                  className="scroll-mt-28 space-y-5"
                >
                  {block.heading ? (
                    <h2 className="flex flex-wrap items-start gap-x-3 gap-y-2 text-[clamp(1.35rem,2.8vw,2rem)] font-semibold leading-tight tracking-tight text-white">
                      <span
                        className="mt-[0.65em] inline-flex h-[3px] w-8 shrink-0 rounded-full bg-[var(--color-accent-gold)] sm:mt-[0.7em] sm:h-1 sm:w-9"
                        aria-hidden
                      />
                      <span className="min-w-0 flex-1">{block.heading}</span>
                    </h2>
                  ) : null}
                  <div className="space-y-4">
                    {block.paragraphs.map((paragraph, paragraphIndex) => (
                      <p
                        key={paragraphIndex}
                        className="text-base leading-relaxed text-neutral-400 md:text-[1.03rem] md:leading-[1.75]"
                      >
                        {renderParagraph(paragraph)}
                      </p>
                    ))}
                  </div>
                  {block.image ? (
                    <figure className="overflow-hidden rounded-2xl border border-white/[0.1] bg-white/[0.03] p-2 sm:p-3">
                      <div className="relative aspect-[16/9] overflow-hidden rounded-xl">
                        <img
                          src={block.image}
                          alt={block.heading || labels.imageAlt}
                          loading="lazy"
                          decoding="async"
                          className="absolute inset-0 h-full w-full object-cover object-center"
                        />
                        <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-black/5 to-black/25" />
                      </div>
                    </figure>
                  ) : null}
                </section>
              ))}

              {closing ? (
                <p className="border-l-2 border-[var(--color-accent-gold)]/70 pl-4 text-base leading-relaxed text-neutral-300 md:text-[1.03rem] md:leading-[1.75]">
                  {resolveLocale(closing)}
                </p>
              ) : null}
            </div>
          </article>

          {tocItems.length ? (
            <aside className="space-y-4 lg:sticky lg:top-24 lg:h-fit">
              <details className="rounded-xl border border-white/[0.1] bg-white/[0.04] p-4 shadow-[0_8px_32px_rgba(0,0,0,0.3)] backdrop-blur-sm lg:hidden">
                <summary className="cursor-pointer text-sm font-semibold uppercase tracking-[0.18em] text-neutral-300">
                  {labels.tocTitle}
                </summary>
                <nav className="mt-4" aria-label={labels.tocTitle}>
                  <ul className="space-y-2">
                    {tocItems.map((item) => (
                      <li key={item.id}>
                        <a
                          href={`#${item.id}`}
                          className="text-sm leading-relaxed text-neutral-500 transition-colors hover:text-[var(--color-accent-gold)]"
                        >
                          {item.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
              </details>

              <nav
                className="hidden rounded-2xl border border-white/[0.1] bg-white/[0.04] p-5 shadow-[0_8px_32px_rgba(0,0,0,0.3)] backdrop-blur-sm lg:block"
                aria-label={labels.tocTitle}
              >
                <div className="flex items-center gap-3">
                  <span
                    className="inline-flex h-[3px] w-7 shrink-0 rounded-full bg-[var(--color-accent-gold)]"
                    aria-hidden
                  />
                  <h2 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--color-accent-gold)]">
                    {labels.tocTitle}
                  </h2>
                </div>
                <ul className="mt-4 space-y-2">
                  {tocItems.map((item) => {
                    const isActive = activeToc === item.id;
                    return (
                      <li key={item.id}>
                        <a
                          href={`#${item.id}`}
                          className={`block border-l-2 pl-3 text-sm leading-relaxed transition-colors ${
                            isActive
                              ? "border-[var(--color-accent-gold)] text-neutral-200"
                              : "border-white/10 text-neutral-500 hover:border-[var(--color-accent-gold)]/50 hover:text-[var(--color-accent-gold)]"
                          }`}
                        >
                          {item.label}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </nav>
            </aside>
          ) : null}
        </div>
      </section>

      <section className="border-y border-white/[0.08] bg-[#161618] py-12 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
              <span
                className="inline-flex h-[3px] w-8 shrink-0 rounded-full bg-[var(--color-accent-gold)] shadow-[0_0_14px_rgba(200,155,60,0.35)] sm:h-1 sm:w-9"
                aria-hidden
              />
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--color-accent-gold)]">
                {labels.ctaEyebrow}
              </p>
            </div>
            <h2 className="mt-4 text-[clamp(1.4rem,3.2vw,2.2rem)] font-semibold leading-tight tracking-tight text-white">
              {labels.ctaTitle}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-neutral-400 sm:text-base sm:leading-relaxed">
              {labels.ctaText}
            </p>
            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              className="mt-7 inline-flex min-h-11 items-center justify-center border border-[var(--color-accent-gold)] bg-transparent px-7 text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--color-accent-gold)] transition-colors duration-200 hover:bg-[var(--color-accent-gold)] hover:text-neutral-950"
            >
              {labels.ctaButton}
            </button>
          </div>
        </div>
      </section>

      <section className="bg-[#0e0e10] py-14 md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
            <span
              className="inline-flex h-[3px] w-8 shrink-0 rounded-full bg-[var(--color-accent-gold)] sm:h-1 sm:w-9"
              aria-hidden
            />
            <h2 className="text-[clamp(1.35rem,2.8vw,2.05rem)] font-semibold tracking-tight text-white">
              {labels.relatedTitle}
            </h2>
          </div>
          <div className="mt-7 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {relatedPosts.map((post) => (
              <PostCard
                key={post.href}
                href={post.href}
                title={post.title}
                excerpt={post.excerpt}
                image={post.image}
                ctaLabel={labels.readArticle}
              />
            ))}
          </div>
          <div className="mt-10">
            <Link
              href={backHref}
              className="inline-flex items-center text-sm font-medium uppercase tracking-[0.12em] text-neutral-500 transition-colors duration-200 hover:text-[var(--color-accent-gold)]"
            >
              {labels.backToJournal}
            </Link>
          </div>
        </div>
      </section>

      {isModalOpen ? (
        <div
          className="fixed inset-0 z-[130] flex items-center justify-center bg-black/55 px-4 py-8 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-label={labels.modalTitle}
        >
          <div className="w-full max-w-xl rounded-2xl border border-black/10 bg-white p-6 shadow-[0_18px_54px_rgba(0,0,0,0.26)] sm:p-7">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-[1.25rem] font-semibold tracking-tight text-black sm:text-[1.45rem]">
                  {labels.modalTitle}
                </h2>
                <p className="mt-2 text-sm text-black/62">{labels.modalSubtitle}</p>
              </div>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-black/15 text-black/65 transition-colors hover:border-black hover:text-black"
                aria-label={labels.close}
              >
                ×
              </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <input
                value={name}
                onChange={(event) => setName(event.target.value)}
                required
                placeholder={labels.modalName}
                className="h-11 w-full border border-black/12 bg-white px-3 text-sm text-black outline-none transition-colors focus:border-black/45"
              />
              <input
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
                placeholder={labels.modalEmail}
                className="h-11 w-full border border-black/12 bg-white px-3 text-sm text-black outline-none transition-colors focus:border-black/45"
              />
              <textarea
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                required
                placeholder={labels.modalMessage}
                rows={5}
                className="w-full border border-black/12 bg-white px-3 py-2.5 text-sm text-black outline-none transition-colors focus:border-black/45"
              />
              <button
                type="submit"
                disabled={status === "loading"}
                className="inline-flex min-h-11 items-center justify-center border border-black bg-black px-6 text-[11px] font-semibold uppercase tracking-[0.2em] text-white transition-colors duration-200 hover:bg-white hover:text-black disabled:cursor-not-allowed disabled:opacity-60"
              >
                {status === "loading" ? labels.modalSending : labels.modalSubmit}
              </button>
              {feedback ? (
                <p
                  className={`text-sm ${
                    status === "success" ? "text-emerald-700" : "text-rose-700"
                  }`}
                >
                  {feedback}
                </p>
              ) : null}
            </form>
          </div>
        </div>
      ) : null}
    </>
  );
}
