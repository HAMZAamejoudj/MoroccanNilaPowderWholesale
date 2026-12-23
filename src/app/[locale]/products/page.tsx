import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { Blocks } from "@/components/Blocks";
import { Crumbs } from "@/components/Crumbs";
import { Cta } from "@/components/Cta";
import { JsonLd } from "@/components/JsonLd";
import { ProductIndex } from "@/components/ProductIndex";
import { faqItems, getDoc } from "@/lib/content";
import type { LP } from "@/lib/page";
import { faqLd, pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: LP): Promise<Metadata> {
  const { locale } = await params;
  const d = getDoc(locale, "products");
  return d ? pageMetadata({ locale, path: "/products", title: d.meta.title, description: d.meta.description }) : {};
}

export default async function Page({ params }: LP) {
  const { locale } = await params;
  setRequestLocale(locale);
  const doc = getDoc(locale, "products");
  if (!doc) notFound();
  const t = await getTranslations("nav");
  return (
    <>
      <JsonLd data={faqLd(faqItems(doc))} />
      <header className="wrap pt-8 pb-14">
        <Crumbs items={[{ name: t("products"), path: "/products" }]} />
        <h1 className="h-lg mt-10 max-w-4xl lg:mt-16">{doc.meta.h1}</h1>
        <p className="lead mt-6 max-w-3xl">{doc.meta.intro}</p>
      </header>
      <div className="wrap pb-20"><ProductIndex filters heading="h2" /></div>
      <div className="border-t border-line bg-white"><div className="wrap section lg:ps-[clamp(5rem,20vw,20rem)]"><Blocks blocks={doc.blocks} /></div></div>
      <Cta />
    </>
  );
}
