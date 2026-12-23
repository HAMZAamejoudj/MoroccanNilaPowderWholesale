import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["en", "fr", "es", "ar"],
  defaultLocale: "en",
  localePrefix: "as-needed",
  localeDetection: false,
  localeCookie: false,
  // hreflang is emitted in page metadata and in the sitemap, from the pages that really exist.
  alternateLinks: false,
});

export type Locale = (typeof routing.locales)[number];
export const localeNames: Record<Locale, string> = { en: "English", fr: "Français", es: "Español", ar: "العربية" };
export const ogLocale: Record<Locale, string> = { en: "en_US", fr: "fr_FR", es: "es_ES", ar: "ar_MA" };
