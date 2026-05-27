export const locales = ["es", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "es";

/** Idiomas del selector del header / menú (mismo conjunto que `locales`). */
export const headerLanguageLocales = locales;

