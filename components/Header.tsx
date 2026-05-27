"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { headerLanguageLocales, locales, type Locale } from "@/lib/i18n/config";
import { useLocale, useTranslations } from "@/components/i18n/LocaleProvider";
import { usePathname, useSearchParams } from "next/navigation";
import FullscreenMenu from "@/components/inzaid/FullscreenMenu";

const LOGO_SRC = "/assets/images/logo/logo.svg";

const navHrefs = (locale: string) =>
  [
    { href: `/${locale}`, key: "home" as const },
    { href: `/${locale}/blog`, key: "blog" as const },
    { href: `/${locale}/about`, key: "about" as const },
    { href: `/${locale}/contact`, key: "contact" as const },
  ];

const EASE_CINEMATIC = "cubic-bezier(0.16, 1, 0.3, 1)";

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const m = window.matchMedia("(prefers-reduced-motion: reduce)");
    const u = () => setReduced(m.matches);
    u();
    m.addEventListener("change", u);
    return () => m.removeEventListener("change", u);
  }, []);
  return reduced;
}

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [headerSnapActive, setHeaderSnapActive] = useState(false);
  const reduceMotion = usePrefersReducedMotion();
  const locale = useLocale();
  const t = useTranslations();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const isHome =
    pathname === `/${locale}` || pathname === `/${locale}/`;

  useEffect(() => {
    if (!isHome) return;
    const sections = Array.from(document.querySelectorAll<HTMLElement>("[data-home-section]"));
    if (!sections.length) return;

    let activeSection = "";
    let snapTimer: number | undefined;

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const nextSection = (entry.target as HTMLElement).dataset.homeSection || "";
          if (!nextSection || nextSection === activeSection) continue;
          activeSection = nextSection;
          if (reduceMotion) continue;
          if (snapTimer) window.clearTimeout(snapTimer);
          setHeaderSnapActive(true);
          snapTimer = window.setTimeout(() => {
            setHeaderSnapActive(false);
          }, 260);
        }
      },
      {
        threshold: 0.55,
        rootMargin: "-35% 0px -35% 0px",
      }
    );

    sections.forEach((section) => io.observe(section));
    return () => {
      io.disconnect();
      if (snapTimer) window.clearTimeout(snapTimer);
    };
  }, [isHome, reduceMotion]);

  /** Header siempre visible: efecto de enganche entre secciones del home. */
  const headerBarCollapsed = false;

  const buildLocaleHref = (nextLocale: Locale) => {
    const segments = pathname.split("/").filter(Boolean);
    if (segments.length === 0) return `/${nextLocale}`;
    if (locales.includes(segments[0] as Locale)) {
      segments[0] = nextLocale;
    } else {
      segments.unshift(nextLocale);
    }
    const query = searchParams.toString();
    return `/${segments.join("/")}${query ? `?${query}` : ""}`;
  };

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (!menuOpen) {
      return;
    }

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

  const mainLinks = [
    { href: `/${locale}`, label: t("header.fullscreen.links.home") },
    { href: `/${locale}/about`, label: t("header.fullscreen.links.aboutUs") },
    { href: `/${locale}/blog`, label: t("header.nav.blog") },
    { href: `/${locale}#selected-work`, label: t("header.fullscreen.links.ourWorks") },
    { href: `/${locale}/contact`, label: t("header.fullscreen.links.contactUs") },
  ];

  const socialLinks = [
    { href: "https://www.instagram.com/inzaid.oficial/?hl=es", label: t("header.fullscreen.social.instagram") },
  ];

  return (
    <>
      <header
        className={[
          "pointer-events-none w-full max-w-full bg-transparent",
          menuOpen
            ? "fixed inset-x-0 top-0 z-[120] border-b border-black/[0.06] bg-white lg:relative lg:inset-auto lg:z-[110] lg:border-b-0 lg:bg-transparent"
            : "relative z-50",
        ].join(" ")}
        style={
          {
            "--ease-hero-h": EASE_CINEMATIC,
            paddingTop: menuOpen ? "env(safe-area-inset-top)" : undefined,
          } as React.CSSProperties
        }
      >
        <div
          inert={headerBarCollapsed}
          className={[
            "origin-top overflow-x-clip overflow-y-hidden",
            "px-4 pt-3 pb-1 sm:px-6 sm:pt-4 sm:pb-1.5 lg:px-8 lg:pt-5",
            "pointer-events-auto [backface-visibility:hidden] transition-transform duration-300 ease-out",
            headerSnapActive && !menuOpen ? "-translate-y-[2px] scale-[0.992]" : "translate-y-0 scale-100",
            !headerBarCollapsed
              ? [
                  "max-h-[48rem] transform-gpu opacity-100 [filter:blur(0px)]",
                  reduceMotion
                    ? ""
                    : "transition-all duration-[880ms] [transition-timing-function:var(--ease-hero-h)]",
                ]
                  .filter(Boolean)
                  .join(" ")
              : reduceMotion
                ? "max-h-0 !py-0 !pt-0 !pb-0 scale-100 translate-y-0 transform-gpu opacity-0 [filter:blur(0px)] transition-[max-height,opacity] duration-200 [transition-timing-function:var(--ease-hero-h)]"
                : "max-h-0 -translate-y-4 scale-[0.98] !py-0 !pt-0 !pb-0 transform-gpu opacity-0 [filter:blur(10px)] transition-all duration-1100 [transition-timing-function:var(--ease-hero-h)]",
          ].join(" ")}
        >
          <div className="mx-auto max-w-7xl">
            <div className="relative flex min-h-[3.6rem] items-center gap-3 px-1 py-1.5 sm:min-h-[3.8rem] sm:px-2 md:min-h-16 md:px-2">
              <nav
                className={[
                  "hidden items-center gap-5 transition-[opacity,visibility,transform] duration-300 ease-out lg:flex lg:shrink-0",
                  menuOpen
                    ? "pointer-events-none invisible -translate-y-1 opacity-0"
                    : "visible translate-y-0 opacity-100",
                ].join(" ")}
                aria-label={t("common.a11y.primaryNavigation")}
              >
                {navHrefs(locale).map((item) => (
                  <Link
                    key={item.key}
                    href={item.href}
                    className="group relative inline-flex -translate-y-0.5 text-[14px] font-medium uppercase tracking-[0.12em] text-black/62 transition-[color,transform] duration-300 ease-out hover:-translate-y-[1.5px] hover:text-black focus-visible:-translate-y-[1.5px] focus-visible:text-black sm:text-[15px] after:absolute after:-bottom-1 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-black/65 after:transition-transform after:duration-300 after:ease-out hover:after:scale-x-100 focus-visible:after:scale-x-100"
                  >
                    {item.key === "home" ? t("header.nav.home") : t(`header.nav.${item.key}`)}
                  </Link>
                ))}
              </nav>

              <Link
                href={`/${locale}`}
                className="group relative z-10 inline-flex shrink-0 outline-none lg:absolute lg:left-1/2 lg:-translate-x-1/2"
                aria-label={t("common.a11y.brandLogo")}
              >
                <Image
                  src={LOGO_SRC}
                  alt={t("common.a11y.brandLogo")}
                  width={120}
                  height={40}
                  className="h-9 w-auto transition-transform duration-300 ease-out group-hover:scale-[1.04] sm:h-10"
                  priority
                />
              </Link>

              <div className="ml-auto flex items-center gap-2 sm:gap-3">
                <div
                  className={[
                    "flex items-center gap-2 transition-[opacity,visibility,transform] duration-300 ease-out sm:gap-3",
                    menuOpen
                      ? "pointer-events-none invisible -translate-y-1 opacity-0"
                      : "visible translate-y-0 opacity-100",
                  ].join(" ")}
                >
                  {headerLanguageLocales.map((lang) => (
                    <Link
                      key={lang}
                      href={buildLocaleHref(lang)}
                      className={`group relative inline-flex -translate-y-0.5 text-[13px] font-medium uppercase tracking-[0.1em] transition-[color,transform] duration-300 ease-out hover:-translate-y-[1.5px] focus-visible:-translate-y-[1.5px] sm:text-[14px] after:absolute after:-bottom-1 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-black/60 after:transition-transform after:duration-300 after:ease-out hover:after:scale-x-100 focus-visible:after:scale-x-100 ${
                        lang === locale ? "text-black" : "text-black/40 hover:text-black/70"
                      }`}
                    >
                      {lang.toUpperCase()}
                    </Link>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => setMenuOpen((prev) => !prev)}
                  aria-expanded={menuOpen}
                  aria-controls="inzaid-fullscreen-menu"
                  className={[
                    "relative z-[120] inline-flex min-h-10 items-center gap-2 border px-3 text-[13px] font-medium uppercase tracking-[0.12em] transition-[color,background-color,border-color] sm:min-h-11 sm:px-4 sm:text-[14px]",
                    menuOpen
                      ? "border-black bg-black text-white shadow-sm hover:border-black hover:bg-neutral-900"
                      : "border-black/20 bg-white text-black hover:border-black/35 hover:bg-black/[0.03]",
                  ].join(" ")}
                >
                  <span>{menuOpen ? t("header.close") : t("header.menu")}</span>
                  <span className="relative block h-3.5 w-3.5" aria-hidden>
                    <span
                      className={[
                        "absolute left-0 top-1/2 block h-px w-full transition-[transform,background-color] duration-300",
                        menuOpen ? "translate-y-0 rotate-45 bg-white" : "-translate-y-[4px] rotate-0 bg-black",
                      ].join(" ")}
                    />
                    <span
                      className={[
                        "absolute left-0 top-1/2 block h-px w-full transition-[transform,background-color] duration-300",
                        menuOpen ? "translate-y-0 -rotate-45 bg-white" : "translate-y-[4px] rotate-0 bg-black",
                      ].join(" ")}
                    />
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      <FullscreenMenu
        open={menuOpen}
        locale={locale}
        onClose={() => setMenuOpen(false)}
        links={mainLinks}
        socialLinks={socialLinks}
        contact={{
          label: t("header.fullscreen.contact.label"),
          email: t("header.fullscreen.contact.email"),
          note: t("header.fullscreen.contact.note"),
        }}
        ctaLabel={t("header.ctaPrimary")}
      />
    </>
  );
}
