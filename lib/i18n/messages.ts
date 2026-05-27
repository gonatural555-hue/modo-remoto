import { defaultLocale, locales, type Locale } from "@/lib/i18n/config";

export async function getMessages(locale: Locale) {
  const safe = (locales as readonly string[]).includes(locale as string)
    ? locale
    : defaultLocale;
  return (await import(`@/messages/${safe}.json`)).default as Record<string, any>;
}

