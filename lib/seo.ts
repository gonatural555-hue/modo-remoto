import type { Metadata } from "next";
import { defaultLocale, locales, type Locale } from "@/lib/i18n/config";

const OG_LOCALES: Record<Locale, string> = {
  en: "en_US",
  es: "es_ES",
};

export const LEGAL_SLUGS: Record<
  "privacy" | "cookies" | "terms" | "disclaimer",
  Record<Locale, string>
> = {
  privacy: {
    en: "privacy-policy",
    es: "politica-de-privacidad",
  },
  cookies: {
    en: "cookie-policy",
    es: "politica-de-cookies",
  },
  terms: {
    en: "terms-and-conditions",
    es: "terminos-y-condiciones",
  },
  disclaimer: {
    en: "disclaimer",
    es: "descargo-de-responsabilidad",
  },
};

export function getSiteUrl() {
  const envUrl = process.env.NEXT_PUBLIC_BASE_URL;
  const vercelUrl = process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : null;
  const baseUrl = envUrl || vercelUrl || "http://localhost:3000";
  return baseUrl.replace(/\/+$/, "");
}

export function toAbsoluteUrl(path: string) {
  if (!path) return getSiteUrl();
  if (path.startsWith("http")) return path;
  return `${getSiteUrl()}${path.startsWith("/") ? path : `/${path}`}`;
}

export function buildAlternates({
  locale,
  pathByLocale,
}: {
  locale: Locale;
  pathByLocale: Record<Locale, string>;
}) {
  const languages: Record<string, string> = {};
  for (const l of locales) {
    languages[l] = toAbsoluteUrl(pathByLocale[l]);
  }
  languages["x-default"] = toAbsoluteUrl(pathByLocale[defaultLocale]);
  return {
    canonical: toAbsoluteUrl(pathByLocale[locale]),
    languages,
  };
}

export function buildMetadata({
  locale,
  title,
  description,
  pathByLocale,
  ogImage,
  ogTitle,
  ogDescription,
  ogType = "website",
}: {
  locale: Locale;
  title: string;
  description: string;
  pathByLocale: Record<Locale, string>;
  ogImage?: string;
  ogTitle?: string;
  ogDescription?: string;
  ogType?: "website" | "article" | "product";
}): Metadata {
  const url = toAbsoluteUrl(pathByLocale[locale]);
  const imageUrl = toAbsoluteUrl(ogImage || "/assets/images/blog/blog-hero.webp");
  const openGraphType = ogType === "product" ? "website" : ogType;

  return {
    title,
    description,
    alternates: buildAlternates({ locale, pathByLocale }),
    openGraph: {
      title: ogTitle || title,
      description: ogDescription || description,
      url,
      type: openGraphType,
      locale: OG_LOCALES[locale],
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
        },
      ],
    },
  };
}

export function formatTemplate(template: string, params: Record<string, string>) {
  return Object.keys(params).reduce(
    (acc, key) => acc.replace(new RegExp(`\\{${key}\\}`, "g"), params[key]),
    template
  );
}

