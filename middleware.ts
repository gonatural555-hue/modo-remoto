import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { defaultLocale, locales } from "@/lib/i18n/config";

const PUBLIC_FILE = /\.(.*)$/;

/** Rutas legales antiguas (FR/IT) → equivalente en español. El resto se reescribe con el mismo path bajo /es. */
const LEGACY_FR_IT_SEGMENT_TO_ES: Record<string, string> = {
  "politique-de-confidentialite": "politica-de-privacidad",
  "politique-de-cookies": "politica-de-cookies",
  "conditions-generales": "terminos-y-condiciones",
  "avis-de-non-responsabilite": "descargo-de-responsabilidad",
  "informativa-sulla-privacy": "politica-de-privacidad",
  "informativa-sui-cookie": "politica-de-cookies",
  "termini-e-condizioni": "terminos-y-condiciones",
  "esclusione-di-responsabilita": "descargo-de-responsabilidad",
};

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (
    pathname.startsWith("/api") ||
    pathname.startsWith("/_next") ||
    PUBLIC_FILE.test(pathname)
  ) {
    return NextResponse.next();
  }

  const segments = pathname.split("/").filter(Boolean);
  const first = segments[0];
  if (first === "fr" || first === "it") {
    const tail = segments.slice(1);
    const url = request.nextUrl.clone();
    if (tail.length === 0) {
      url.pathname = `/${defaultLocale}`;
      return NextResponse.redirect(url, 308);
    }
    const mappedFirst = LEGACY_FR_IT_SEGMENT_TO_ES[tail[0]] ?? tail[0];
    const restPath = [mappedFirst, ...tail.slice(1)].join("/");
    url.pathname = `/${defaultLocale}/${restPath}`;
    return NextResponse.redirect(url, 308);
  }

  const hasLocale = locales.some(
    (locale) => pathname === `/${locale}` || pathname.startsWith(`/${locale}/`)
  );

  const headers = new Headers(request.headers);

  if (hasLocale) {
    const locale = pathname.split("/")[1];
    headers.set("x-locale", locale);
    return NextResponse.next({ request: { headers } });
  }

  const url = request.nextUrl.clone();
  url.pathname = `/${defaultLocale}${pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ["/((?!_next|api|.*\\..*).*)"],
};

