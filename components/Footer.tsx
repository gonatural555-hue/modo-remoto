"use client";

import Link from "next/link";
import { FormEvent, useMemo, useState } from "react";
import { useLocale, useTranslations } from "@/components/i18n/LocaleProvider";

export default function Footer() {
  const locale = useLocale();
  const t = useTranslations();
  const currentYear = new Date().getFullYear();
  const contactEmail = "inzaid.contact.us@gmail.com";
  const socialLinks = [
    { href: "https://www.instagram.com/inzaid.oficial/?hl=es", label: "Instagram" },
  ];
  const interestOptions = useMemo(
    () => [
      { key: "web-development", label: t("footer.form.interests.webDevelopment") },
      { key: "ecommerce", label: t("footer.form.interests.ecommerce") },
      { key: "redesign", label: t("footer.form.interests.redesign") },
      { key: "branding", label: t("footer.form.interests.branding") },
      { key: "ux-ui", label: t("footer.form.interests.uxUi") },
      { key: "blog", label: t("footer.form.interests.blog") },
    ],
    [t]
  );
  const budgetOptions = useMemo(
    () => [
      { key: "<5k", label: "<5K" },
      { key: "10-20k", label: "10K-20K" },
      { key: "30-40k", label: "30K-40K" },
      { key: "50k+", label: "50K+" },
    ],
    []
  );
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [interests, setInterests] = useState<string[]>([]);
  const [budget, setBudget] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle"
  );
  const [feedback, setFeedback] = useState("");

  const toggleInterest = (value: string) => {
    setInterests((prev) =>
      prev.includes(value) ? prev.filter((item) => item !== value) : [...prev, value]
    );
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("loading");
    setFeedback("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          interests,
          budget,
          message,
        }),
      });
      const data = (await response.json()) as { success?: boolean; error?: string };

      if (!response.ok || !data.success) {
        setStatus("error");
        setFeedback(data.error || t("footer.form.error"));
        return;
      }

      setStatus("success");
      setFeedback(t("footer.form.success"));
      setName("");
      setEmail("");
      setInterests([]);
      setBudget("");
      setMessage("");
    } catch {
      setStatus("error");
      setFeedback(t("footer.form.error"));
    }
  };

  return (
    <footer id="site-footer" className="relative mt-auto bg-white text-black">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-16 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="space-y-8 [animation:fadeUp_0.8s_ease-out]">
            <h2 className="max-w-xl text-4xl font-semibold leading-tight tracking-tight text-black md:text-6xl">
              <span className="block">{t("footer.title.line1")}</span>
              <span className="mt-2 block">{t("footer.title.line2")}</span>
            </h2>

            <div className="space-y-6">
              <div className="flex items-center gap-2 text-sm text-neutral-600">
                <div className="flex items-center gap-1" aria-hidden>
                  {Array.from({ length: 5 }).map((_, index) => (
                    <svg
                      key={index}
                      className="h-4 w-4 fill-current text-black"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.176 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81H7.03a1 1 0 00.95-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <span>{t("footer.ratingText")}</span>
              </div>

              <div className="space-y-2">
                {socialLinks.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    className="block text-sm uppercase tracking-[0.12em] text-black transition-colors duration-300 hover:text-neutral-500"
                  >
                    {item.label}
                  </a>
                ))}
              </div>

              <div className="pt-1">
                <a
                  href={`mailto:${contactEmail}`}
                  className="inline-flex text-sm text-black/80 transition-opacity duration-300 hover:opacity-70 hover:underline"
                >
                  {contactEmail}
                </a>
              </div>

              <div className="pt-6">
                <Link
                  href="#top"
                  className="group inline-flex items-center gap-2 rounded-full border border-black/20 px-3.5 py-2 text-xs font-medium uppercase tracking-[0.12em] text-black/70 transition-all duration-300 hover:border-black hover:bg-black hover:text-white"
                >
                  <span
                    className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-black/20 transition-[transform,border-color,color,background-color] duration-300 group-hover:-translate-y-[1px] group-hover:border-white/40 group-hover:bg-white/10 group-hover:text-white"
                    aria-hidden
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-3.5 w-3.5"
                    >
                      <path d="M12 19V5" />
                      <path d="m6 11 6-6 6 6" />
                    </svg>
                  </span>
                  <span className="transition-colors duration-300 group-hover:text-white">
                    volver arriba
                  </span>
                </Link>
              </div>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="space-y-5 rounded-3xl border border-black/10 bg-black/[0.02] p-6 [animation:fadeUp_0.8s_ease-out] sm:p-7 md:p-8"
          >
            <div>
              <label htmlFor="footer-name" className="sr-only">
                {t("footer.form.name")}
              </label>
              <input
                id="footer-name"
                name="name"
                value={name}
                onChange={(event) => setName(event.target.value)}
                required
                placeholder={t("footer.form.name")}
                className="w-full border-b border-black/25 bg-transparent py-3 text-sm tracking-wide text-black placeholder:text-black/40 transition-all duration-300 focus:border-black focus:outline-none focus:ring-1 focus:ring-black/20"
              />
            </div>

            <div>
              <label htmlFor="footer-email" className="sr-only">
                {t("footer.form.email")}
              </label>
              <input
                id="footer-email"
                name="email"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
                placeholder={t("footer.form.email")}
                className="w-full border-b border-black/25 bg-transparent py-3 text-sm tracking-wide text-black placeholder:text-black/40 transition-all duration-300 focus:border-black focus:outline-none focus:ring-1 focus:ring-black/20"
              />
            </div>

            <div className="space-y-3">
              <p className="text-xs uppercase tracking-[0.16em] text-black/64">
                {t("footer.form.interest")}
              </p>
              <div className="flex flex-wrap gap-2">
                {interestOptions.map((item) => {
                  const active = interests.includes(item.key);
                  return (
                    <button
                      type="button"
                      key={item.key}
                      onClick={() => toggleInterest(item.key)}
                      className={[
                        "rounded-full px-4 py-2 text-xs uppercase tracking-[0.1em] transition-all duration-300",
                        active
                          ? "bg-white text-black scale-[1.02]"
                          : "border border-black/20 text-black/72 hover:border-black hover:text-black hover:scale-[1.02]",
                      ].join(" ")}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-3">
              <p className="text-xs uppercase tracking-[0.16em] text-black/64">
                {t("footer.form.budget")}
              </p>
              <div className="flex flex-wrap gap-2">
                {budgetOptions.map((item) => {
                  const active = budget === item.key;
                  return (
                    <button
                      type="button"
                      key={item.key}
                      onClick={() => setBudget(item.key)}
                      className={[
                        "rounded-full px-4 py-2 text-xs uppercase tracking-[0.1em] transition-all duration-300",
                        active
                          ? "bg-white text-black scale-[1.02]"
                          : "border border-black/20 text-black/72 hover:border-black hover:text-black hover:scale-[1.02]",
                      ].join(" ")}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label htmlFor="footer-message" className="sr-only">
                {t("footer.form.message")}
              </label>
              <textarea
                id="footer-message"
                name="message"
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                required
                rows={4}
                placeholder={t("footer.form.message")}
                className="w-full resize-none border-b border-black/25 bg-transparent py-3 text-sm tracking-wide text-black placeholder:text-black/40 transition-all duration-300 focus:border-black focus:outline-none focus:ring-1 focus:ring-black/20"
              />
            </div>

            <div className="space-y-3 pt-1">
              <button
                type="submit"
                disabled={status === "loading"}
                className="w-full rounded-full bg-black px-7 py-3.5 text-sm font-medium uppercase tracking-[0.16em] text-white transition-all duration-300 hover:scale-[1.05] hover:rotate-[1deg] disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
              >
                {status === "loading" ? t("footer.form.sending") : t("footer.form.submit")}
              </button>
              {feedback ? (
                <p
                  className={`text-sm ${
                    status === "success" ? "text-emerald-700" : "text-red-700"
                  }`}
                >
                  {feedback}
                </p>
              ) : null}
            </div>
          </form>
        </div>

        <div className="mt-12 border-t border-black/12 pt-8">
          <div className="flex flex-col items-center justify-between gap-4 text-sm text-black/55 sm:flex-row">
            <p>
              © {currentYear} INZAID. {t("footer.rights")}
            </p>
            <div className="flex items-center gap-5 text-xs uppercase tracking-[0.12em] text-black/60">
              <Link href={`/${locale}`}>{t("footer.links.home")}</Link>
              <Link href={`/${locale}/contact`}>{t("footer.links.contact")}</Link>
              <Link href={`/${locale}/about`}>{t("footer.links.about")}</Link>
            </div>
          </div>
        </div>
      </div>
      <style jsx global>{`
        @keyframes fadeUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </footer>
  );
}
