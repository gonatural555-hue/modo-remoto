"use client";

import { useState } from "react";
import AboutReveal from "@/components/modo-remoto/AboutReveal";
import FAQItem from "@/components/modo-remoto/FAQItem";
import { MR_CONTAINER, MR_SECTION_ANCHOR, MR_SECTION_Y } from "@/components/modo-remoto/designTokens";
import { MODE_REMOTE_FAQ } from "@/data/modeRemoteContent";
import { trackEvent } from "@/lib/analytics";

export default function FAQSection() {
  const [openFaqId, setOpenFaqId] = useState<string | null>(null);

  const handleFaqToggle = (id: string) => {
    setOpenFaqId((prev) => {
      const next = prev === id ? null : id;
      if (next === id) {
        trackEvent("mode_remote_faq_open", {
          faq_id: id,
          page_path: "/",
        });
      }
      return next;
    });
  };

  return (
    <section
      id="faq"
      data-mr-snap="start"
      className={`relative overflow-hidden bg-mr-warm-white ${MR_SECTION_ANCHOR} ${MR_SECTION_Y}`}
      aria-labelledby="faq-heading"
    >
      <div className={MR_CONTAINER}>
        <AboutReveal>
          <div className="mx-auto max-w-3xl text-center">
            <h2
              id="faq-heading"
              className="font-mr-display text-[clamp(1.75rem,4vw,2.75rem)] font-semibold leading-tight tracking-[-0.03em] text-mr-soft-black"
            >
              Preguntas frecuentes
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-mr-soft-black/70 sm:text-lg">
              Respuestas claras sobre trabajo remoto, freelancing y qué incluye Modo Remoto para
              empezar a vivir viajando.
            </p>
          </div>
        </AboutReveal>

        <AboutReveal delayMs={80}>
          <div className="mx-auto mt-10 max-w-3xl rounded-[1.5rem] border border-mr-soft-black/10 bg-white/70 px-4 shadow-[0_20px_50px_-28px_rgba(17,17,15,0.25)] sm:mt-12 sm:px-6 lg:px-8">
            {MODE_REMOTE_FAQ.map((item) => (
              <FAQItem
                key={item.id}
                id={item.id}
                question={item.question}
                answer={item.answer}
                isOpen={openFaqId === item.id}
                onToggle={() => handleFaqToggle(item.id)}
              />
            ))}
          </div>
        </AboutReveal>
      </div>
    </section>
  );
}
