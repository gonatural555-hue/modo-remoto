"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { Locale } from "@/lib/i18n/config";
import { useTranslations } from "@/components/i18n/LocaleProvider";

type FullscreenMenuLink = {
  label: string;
  href: string;
};

type FullscreenMenuContact = {
  label: string;
  email: string;
  note: string;
};

type FullscreenMenuProps = {
  open: boolean;
  locale: Locale;
  links: FullscreenMenuLink[];
  socialLinks: FullscreenMenuLink[];
  contact: FullscreenMenuContact;
  ctaLabel: string;
  onClose: () => void;
};

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);
  return reduced;
}

export default function FullscreenMenu({
  open,
  locale,
  links,
  socialLinks,
  contact,
  ctaLabel,
  onClose,
}: FullscreenMenuProps) {
  const t = useTranslations();
  const reduceMotion = usePrefersReducedMotion();
  const [cursor, setCursor] = useState({ x: 0, y: 0, visible: false });

  useEffect(() => {
    if (!open || reduceMotion) return;
    const onPointerMove = (e: PointerEvent) => {
      setCursor({ x: e.clientX, y: e.clientY, visible: true });
    };
    const onPointerLeave = () => {
      setCursor((c) => ({ ...c, visible: false }));
    };
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerleave", onPointerLeave);
    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerleave", onPointerLeave);
    };
  }, [open, reduceMotion]);

  return (
    <div
      id="inzaid-fullscreen-menu"
      className={[
        "fixed inset-0 z-[100] h-[100dvh] w-full overflow-hidden",
        "lg:h-auto lg:min-h-0 lg:overflow-y-auto",
        "transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
        open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0",
        reduceMotion ? "transition-none" : "",
      ].join(" ")}
      aria-hidden={!open}
    >
      <div
        className={[
          "absolute inset-0",
          "bg-white",
          "transition-opacity duration-500",
          open ? "opacity-100" : "opacity-0",
          reduceMotion ? "transition-none" : "",
        ].join(" ")}
      />

      <div
        className={[
          "pointer-events-none absolute inset-0 opacity-90",
          "[background-image:linear-gradient(to_right,rgba(0,0,0,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,0,0,0.035)_1px,transparent_1px)]",
          "[background-size:70px_70px]",
        ].join(" ")}
        aria-hidden
      />

      {!reduceMotion && cursor.visible ? (
        <div
          className="pointer-events-none fixed z-[95] hidden h-10 w-10 -translate-x-1/2 -translate-y-1/2 rounded-full border border-black/25 bg-white/20 backdrop-blur-sm md:block"
          style={{ left: cursor.x, top: cursor.y }}
          aria-hidden
        />
      ) : null}

      <div
        className={[
          "relative mx-auto flex h-full min-h-0 w-full max-w-7xl flex-col overflow-y-auto overscroll-contain",
          "px-5 pb-[max(2.5rem,env(safe-area-inset-bottom))] pt-[calc(4.75rem+env(safe-area-inset-top))]",
          "sm:px-6 md:px-8",
          "lg:min-h-screen lg:overflow-visible lg:pb-10 lg:pt-32",
          "transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]",
          open ? "translate-y-0 opacity-100" : "-translate-y-8 opacity-0",
          reduceMotion ? "transition-none translate-y-0" : "",
        ].join(" ")}
      >
        <div className="grid gap-10 lg:grid-cols-[1.6fr_0.8fr] lg:gap-14">
          <nav aria-label={t("header.fullscreen.navAriaLabel")}>
            <ul className="space-y-3 md:space-y-4">
              {links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={onClose}
                    className="group inline-flex items-end gap-3 text-[clamp(1.9rem,5vw,4.35rem)] font-semibold leading-[0.95] tracking-tight text-black outline-none"
                  >
                    <span className="origin-left transition-transform duration-300 ease-out group-hover:scale-[1.02]">
                      {link.label}
                    </span>
                    <span
                      className="mb-[0.1em] block h-px w-0 bg-black/55 transition-[width] duration-300 ease-out group-hover:w-12"
                      aria-hidden
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="space-y-9">
            <section aria-label={t("header.fullscreen.socialSectionTitle")}>
              <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-black/45">
                {t("header.fullscreen.socialSectionTitle")}
              </h3>
              <ul className="mt-4 space-y-2">
                {socialLinks.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      onClick={onClose}
                      target="_blank"
                      rel="noreferrer"
                      className="group inline-flex items-center gap-2 text-base text-black/72 outline-none transition-colors hover:text-black"
                    >
                      <span>{item.label}</span>
                      <span className="h-px w-0 bg-black/55 transition-[width] duration-300 group-hover:w-5" />
                    </Link>
                  </li>
                ))}
              </ul>
            </section>

            <section aria-label={t("header.fullscreen.contactSectionAriaLabel")}>
              <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-black/45">
                {contact.label}
              </h3>
              <a
                href={`mailto:${contact.email}`}
                className="mt-4 block text-lg font-medium text-black"
              >
                {contact.email}
              </a>
              <p className="mt-2 max-w-xs text-sm leading-relaxed text-black/60">
                {contact.note}
              </p>
            </section>

            <Link
              href={`/${locale}/contact`}
              onClick={onClose}
              className="relative inline-flex min-h-12 min-w-[12rem] items-center justify-center self-start overflow-hidden border border-black bg-black px-6 text-center text-[11px] font-semibold uppercase tracking-[0.2em] text-white transition-colors duration-200 hover:bg-white hover:text-black before:pointer-events-none before:absolute before:inset-0 before:-translate-x-[120%] before:skew-x-[-20deg] before:bg-gradient-to-r before:from-transparent before:via-white/30 before:to-transparent before:transition-transform before:duration-500 hover:before:translate-x-[120%]"
            >
              {ctaLabel}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

