import { routing } from "@/i18n/routing";

/** Public path of a page in one language: English at the root, the others under /fr, /es, /ar. */
export const localePath = (locale: string, p: string) => {
  const clean = p === "/" ? "" : p;
  return locale === routing.defaultLocale ? clean || "/" : `/${locale}${clean}`;
};
