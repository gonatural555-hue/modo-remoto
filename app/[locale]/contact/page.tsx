"use client";

import Image from "next/image";
import { useState, FormEvent } from "react";
import { useTranslations } from "@/components/i18n/LocaleProvider";

export default function ContactPage() {
  const t = useTranslations();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log("Formulario enviado:", formData);
    // Reset form
    setFormData({ name: "", email: "", message: "" });
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <main className="bg-[#FFFFFF] pb-20 pt-8 sm:pb-24 sm:pt-10 lg:pb-28 lg:pt-12">
      <div className="px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl space-y-10 lg:space-y-12">
          <section className="overflow-hidden rounded-2xl border border-black/[0.07] bg-white shadow-[0_1px_2px_rgba(0,0,0,0.04),0_4px_12px_rgba(0,0,0,0.05),0_12px_40px_rgba(0,0,0,0.08)] ring-1 ring-black/[0.04] sm:rounded-[1.75rem]">
            <div className="relative min-h-[15rem] sm:min-h-[18rem] md:min-h-[21rem]">
              <Image
                src="/assets/images/hero/contact-banner.webp"
                alt={t("contactPage.heroImageAlt")}
                fill
                className="object-cover object-center"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/35 to-black/70" />
              <div className="relative z-10 p-6 sm:p-9 lg:p-12">
                <h1 className="text-[clamp(1.95rem,4vw,3.2rem)] font-semibold leading-[1.08] tracking-tight text-white">
                  {t("contactPage.title")}
                </h1>
                <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/85 md:text-lg">
                  {t("contactPage.intro")}
                </p>
              </div>
            </div>
          </section>

          <section className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
            <aside className="rounded-2xl border border-black/[0.07] bg-white p-6 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_4px_12px_rgba(0,0,0,0.05),0_12px_40px_rgba(0,0,0,0.08)] ring-1 ring-black/[0.04] sm:rounded-[1.75rem] sm:p-8 lg:sticky lg:top-28 lg:col-span-4">
              <div className="space-y-8 text-black/65">
                <div>
                  <h2 className="text-base font-semibold uppercase tracking-[0.16em] text-black/75">
                    {t("contactPage.emailTitle")}
                  </h2>
                  <a
                    href="mailto:inzaid.contact.us@gmail.com"
                    className="mt-3 inline-flex text-base underline underline-offset-4 transition-colors hover:text-black"
                  >
                    inzaid.contact.us@gmail.com
                  </a>
                </div>

                <div className="border-t border-black/10 pt-6">
                  <h2 className="text-base font-semibold uppercase tracking-[0.16em] text-black/75">
                    {t("contactPage.hoursTitle")}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed">
                    {t("contactPage.hoursLine1")}
                    <br />
                    {t("contactPage.hoursLine2")}
                    <br />
                    {t("contactPage.hoursLine3")}
                  </p>
                </div>

                <div className="rounded-xl border border-black/10 bg-black/[0.02] p-4 text-sm leading-relaxed">
                  <strong className="font-semibold text-black">
                    {t("contactPage.quickTitle")}
                  </strong>{" "}
                  {t("contactPage.quickText")}
                </div>
              </div>
            </aside>

            <div className="rounded-2xl border border-black/[0.07] bg-white p-6 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_4px_12px_rgba(0,0,0,0.05),0_12px_40px_rgba(0,0,0,0.08)] ring-1 ring-black/[0.04] sm:rounded-[1.75rem] sm:p-8 lg:col-span-8 lg:p-10">
              <div className="mb-8 border-b border-black/10 pb-6">
                <h2 className="text-[clamp(1.35rem,2.3vw,1.9rem)] font-semibold tracking-tight text-black">
                  {t("contactPage.form.submit")}
                </h2>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-black/58">
                  {t("contactPage.intro")}
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6 sm:space-y-7">
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className="mb-2 block text-sm font-medium text-black/80">
                      {t("contactPage.form.nameLabel")}
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="min-h-12 w-full border border-black/15 bg-white px-4 py-3 text-sm text-black placeholder:text-black/35 outline-none transition focus:border-black/35"
                      placeholder={t("contactPage.form.namePlaceholder")}
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="mb-2 block text-sm font-medium text-black/80">
                      {t("contactPage.form.emailLabel")}
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="min-h-12 w-full border border-black/15 bg-white px-4 py-3 text-sm text-black placeholder:text-black/35 outline-none transition focus:border-black/35"
                      placeholder={t("contactPage.form.emailPlaceholder")}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="mb-2 block text-sm font-medium text-black/80">
                    {t("contactPage.form.messageLabel")}
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={8}
                    className="w-full resize-none border border-black/15 bg-white px-4 py-3 text-sm leading-relaxed text-black placeholder:text-black/35 outline-none transition focus:border-black/35"
                    placeholder={t("contactPage.form.messagePlaceholder")}
                  />
                </div>

                <button
                  type="submit"
                  className="relative inline-flex min-h-12 w-full items-center justify-center overflow-hidden border border-black bg-black px-6 text-center text-[11px] font-semibold uppercase tracking-[0.2em] text-white transition-colors duration-200 hover:bg-neutral-900 sm:w-auto sm:min-w-[16rem] before:pointer-events-none before:absolute before:inset-0 before:-translate-x-[120%] before:skew-x-[-20deg] before:bg-gradient-to-r before:from-transparent before:via-white/30 before:to-transparent before:transition-transform before:duration-500 hover:before:translate-x-[120%]"
                >
                  {t("contactPage.form.submit")}
                </button>
              </form>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}

