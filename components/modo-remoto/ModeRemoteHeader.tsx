"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  MODE_REMOTE_CTA,
  MODE_REMOTE_NAV_DESKTOP,
  MODE_REMOTE_NAV_MOBILE,
} from "@/data/modeRemoteContent";
import { EASE_CINEMATIC, usePrefersReducedMotion } from "@/components/modo-remoto/usePrefersReducedMotion";
import { useModeRemoteHeaderScroll } from "@/hooks/useModeRemoteHeaderScroll";
import { trackEvent } from "@/lib/analytics";

const LOGO_SRC = "/mode-remoto/images/logo-modo-remoto.png";

export default function ModeRemoteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const reduceMotion = usePrefersReducedMotion();
  const headerRef = useRef<HTMLElement>(null);
  const { retracted, theme } = useModeRemoteHeaderScroll(headerRef);

  const isHeroTheme = !menuOpen && theme === "hero";
  const showSolidBar = menuOpen || theme === "solid";

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const scrollY = window.scrollY;
    const { style } = document.body;
    style.overflow = "hidden";
    style.position = "fixed";
    style.top = `-${scrollY}px`;
    style.left = "0";
    style.right = "0";
    style.width = "100%";

    return () => {
      style.overflow = "";
      style.position = "";
      style.top = "";
      style.left = "";
      style.right = "";
      style.width = "";
      window.scrollTo(0, scrollY);
    };
  }, [menuOpen]);

  const handleNavClick = () => setMenuOpen(false);

  const handleHeaderCtaClick = () => {
    trackEvent("mode_remote_header_cta_click", {
      cta_location: "header",
      page_path: "/",
    });
    setMenuOpen(false);
  };

  const headerRetracted = retracted && !menuOpen;

  return (
    <>
      <header
        ref={headerRef}
        data-mr-header
        data-mr-header-theme={isHeroTheme ? "hero" : "solid"}
        data-mr-header-retracted={headerRetracted ? "true" : undefined}
        data-mr-header-menu={menuOpen ? "open" : undefined}
        className="mr-header fixed inset-x-0 top-0 z-50"
      >
        <div
          className={[
            "relative mx-auto flex min-h-[3.75rem] max-w-[90rem] items-center gap-3 px-4 py-3 sm:min-h-[4.25rem] sm:px-6 lg:px-8",
            reduceMotion
              ? ""
              : "motion-safe:animate-mr-fade-up opacity-0 motion-safe:[animation-fill-mode:forwards]",
            showSolidBar
              ? "bg-mr-warm-white/88 shadow-[0_8px_32px_-12px_rgba(17,17,15,0.14)] backdrop-blur-xl"
              : "bg-transparent",
            reduceMotion ? "" : "transition-colors duration-300",
          ].join(" ")}
          style={{ transitionTimingFunction: EASE_CINEMATIC }}
        >
          <nav
            className="hidden max-w-[42%] flex-wrap items-center gap-x-5 gap-y-1 lg:flex"
            aria-label="Navegación principal"
          >
            {MODE_REMOTE_NAV_DESKTOP.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={[
                  "group relative text-[13px] font-semibold tracking-wide transition-[color,filter] duration-300 after:absolute after:-bottom-1 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:transition-transform after:duration-300 hover:after:scale-x-100 focus-visible:after:scale-x-100",
                  isHeroTheme
                    ? "text-[#FFC4A8] hover:text-mr-warm-white after:bg-mr-warm-white hover:drop-shadow-[0_0_10px_rgba(247,243,236,0.55)]"
                    : "text-mr-soft-black/70 hover:text-mr-soft-black after:bg-mr-soft-black/70",
                ].join(" ")}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <Link
            href="/"
            className={[
              "group absolute left-1/2 top-1/2 inline-flex max-w-[min(11.5rem,calc(100%-7.75rem))] shrink-0 -translate-x-[62%] -translate-y-1/2 rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-mr-sky-blue focus-visible:ring-offset-2 sm:max-w-none sm:-translate-x-1/2 lg:max-w-none",
              isHeroTheme ? "focus-visible:ring-offset-mr-soft-black/40" : "focus-visible:ring-offset-mr-warm-white",
            ].join(" ")}
            aria-label="Modo Remoto — inicio"
          >
            <Image
              src={LOGO_SRC}
              alt="Modo Remoto"
              width={186}
              height={22}
              className={[
                "h-6 w-auto max-w-full transition-transform duration-300 group-hover:scale-[1.03] sm:h-7 lg:h-8",
                isHeroTheme ? "brightness-0 invert" : "",
              ].join(" ")}
              priority
            />
          </Link>

          <a
            href={MODE_REMOTE_CTA.href}
            onClick={handleHeaderCtaClick}
            className={[
              "ml-auto hidden min-h-11 items-center rounded-full px-5 text-[13px] font-semibold transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mr-sky-blue focus-visible:ring-offset-2 lg:inline-flex",
              isHeroTheme
                ? "bg-mr-warm-white text-mr-soft-black hover:bg-mr-sky-blue"
                : "bg-mr-soft-black text-mr-warm-white hover:bg-mr-tropical-green",
            ].join(" ")}
          >
            {MODE_REMOTE_CTA.label}
          </a>

          <button
            type="button"
            className={[
              "ml-auto inline-flex min-h-11 min-w-11 items-center gap-2 rounded-full border px-3.5 text-[13px] font-medium transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mr-sky-blue focus-visible:ring-offset-2 lg:hidden",
              menuOpen
                ? "border-mr-soft-black bg-mr-soft-black text-mr-warm-white"
                : isHeroTheme
                  ? "border-mr-warm-white/35 bg-mr-soft-black/15 text-mr-warm-white hover:border-mr-warm-white/55"
                  : "border-mr-soft-black/15 bg-white/80 text-mr-soft-black hover:border-mr-soft-black/30",
            ].join(" ")}
            aria-expanded={menuOpen}
            aria-controls="mode-remote-mobile-menu"
            aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span>{menuOpen ? "Cerrar" : "Menú"}</span>
            <span className="relative block h-3.5 w-3.5" aria-hidden>
              <span
                className={[
                  "absolute left-0 top-1/2 block h-px w-full transition-transform duration-300",
                  menuOpen ? "translate-y-0 rotate-45 bg-mr-warm-white" : isHeroTheme ? "-translate-y-[4px] bg-mr-warm-white" : "-translate-y-[4px] bg-mr-soft-black",
                ].join(" ")}
              />
              <span
                className={[
                  "absolute left-0 top-1/2 block h-px w-full transition-transform duration-300",
                  menuOpen ? "translate-y-0 -rotate-45 bg-mr-warm-white" : isHeroTheme ? "translate-y-[4px] bg-mr-warm-white" : "translate-y-[4px] bg-mr-soft-black",
                ].join(" ")}
              />
            </span>
          </button>
        </div>
      </header>

      <div
        id="mode-remote-mobile-menu"
        className={[
          "fixed inset-0 z-40 lg:hidden",
          menuOpen ? "pointer-events-auto" : "pointer-events-none",
        ].join(" ")}
        aria-hidden={!menuOpen}
      >
        <button
          type="button"
          className={[
            "absolute inset-0 bg-mr-soft-black/40 backdrop-blur-sm transition-opacity duration-500",
            menuOpen ? "opacity-100" : "opacity-0",
          ].join(" ")}
          aria-label="Cerrar menú"
          tabIndex={menuOpen ? 0 : -1}
          onClick={() => setMenuOpen(false)}
        />

        <nav
          className={[
            "absolute inset-x-3 top-[4.75rem] max-h-[calc(100dvh-5.5rem)] overflow-y-auto overscroll-contain rounded-[1.25rem] border border-mr-soft-black/10 bg-mr-warm-white/95 p-5 shadow-2xl backdrop-blur-xl transition-all duration-500 sm:inset-x-4",
            menuOpen ? "translate-y-0 opacity-100" : "-translate-y-4 opacity-0",
          ].join(" ")}
          style={{ transitionTimingFunction: EASE_CINEMATIC }}
          aria-label="Menú móvil"
        >
          <ul className="flex flex-col gap-1">
            {MODE_REMOTE_NAV_MOBILE.map((item, index) => (
              <li
                key={item.href}
                className={reduceMotion ? "" : "motion-safe:animate-mr-fade-up"}
                style={reduceMotion ? undefined : { animationDelay: `${index * 60 + 80}ms`, opacity: menuOpen ? undefined : 0 }}
              >
                <a
                  href={item.href}
                  className="block rounded-xl px-3 py-3 text-base font-medium text-mr-soft-black/85 transition-colors hover:bg-mr-soft-black/5 hover:text-mr-soft-black focus-visible:bg-mr-soft-black/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mr-sky-blue"
                  tabIndex={menuOpen ? 0 : -1}
                  onClick={handleNavClick}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={MODE_REMOTE_CTA.href}
            className="mt-4 inline-flex min-h-12 w-full items-center justify-center rounded-full bg-mr-soft-black text-sm font-semibold text-mr-warm-white transition-colors hover:bg-mr-tropical-green focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mr-sky-blue"
            tabIndex={menuOpen ? 0 : -1}
            onClick={handleHeaderCtaClick}
          >
            {MODE_REMOTE_CTA.label}
          </a>
        </nav>
      </div>
    </>
  );
}
