import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { ContentPage } from "@/components/ContentPage";
import type { Locale } from "@/i18n/routing";
import { getDoc } from "./content";
import { pageMetadata } from "./seo";

export type LP = { params: Promise<{ locale: Locale }> };

/** Builds metadata + page for the text-led pages, whose copy lives in src/content/<locale>/<file>.md */
export function contentRoute(file: string, navKey: string, cta = true) {
  const path = `/${file}`;
  async function generateMetadata({ params }: LP): Promise<Metadata> {
    const { locale } = await params;
    const doc = getDoc(locale, file);
    return doc ? pageMetadata({ locale, path, title: doc.meta.title, description: doc.meta.description }) : {};
  }
  async function Page({ params }: LP) {
    const { locale } = await params;
    setRequestLocale(locale);
    const doc = getDoc(locale, file);
    if (!doc) notFound();
    const t = await getTranslations("nav");
    return <ContentPage doc={doc} path={path} name={t(navKey)} cta={cta} />;
  }
  return { generateMetadata, Page };
}
