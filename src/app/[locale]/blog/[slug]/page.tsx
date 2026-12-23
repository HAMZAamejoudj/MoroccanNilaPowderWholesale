import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { Blocks } from "@/components/Blocks";
import { Crumbs } from "@/components/Crumbs";
import { Cta } from "@/components/Cta";
import { Figure } from "@/components/Figure";
import { JsonLd } from "@/components/JsonLd";
import { Toc } from "@/components/Toc";
import { images, products, type ImageKey } from "@/data/products";
import { siteUrl } from "@/data/business";
import { routing, type Locale } from "@/i18n/routing";
import { Link } from "@/i18n/navigation";
import { faqItems, getDoc, localesFor, postSlugs } from "@/lib/content";
import { absolute, faqLd, orgId, pageMetadata } from "@/lib/seo";

type P = { params: Promise<{ locale: Locale; slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => routing.locales.flatMap((locale) => postSlugs.filter((s) => getDoc(locale, `blog/${s}`)).map((slug) => ({ locale, slug })));

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { locale, slug } = await params;
  const d = getDoc(locale, `blog/${slug}`);
  return d ? pageMetadata({ locale, path: `/blog/${slug}`, title: d.meta.title, description: d.meta.description, locales: localesFor(`blog/${slug}`), type: "article", image: images[d.meta.image as ImageKey].src }) : {};
}

export default async function Page({ params }: P) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const doc = getDoc(locale, `blog/${slug}`);
  if (!doc) notFound();
  const t = await getTranslations();
  const image = doc.meta.image as ImageKey;
  const faq = faqItems(doc);
  const related = products.filter((p) => p.posts.includes(slug));
  const date = new Date("2026-12-22T00:00:00Z");
  return (
    <>
      {faq.length > 0 && <JsonLd data={faqLd(faq)} />}
      <JsonLd data={{ "@context": "https://schema.org", "@type": "BlogPosting", headline: doc.meta.h1, description: doc.meta.description, inLanguage: locale, image: siteUrl + images[image].src, datePublished: "2026-12-22", dateModified: "2026-12-22", mainEntityOfPage: absolute(locale, `/blog/${slug}`), author: { "@id": orgId }, publisher: { "@id": orgId } }} />
      <article>
        <header className="wrap pt-8">
          <Crumbs items={[{ name: t("nav.blog"), path: "/blog" }, { name: doc.meta.h1, path: `/blog/${slug}` }]} />
          <h1 className="h-lg mt-10 max-w-4xl lg:mt-16">{doc.meta.h1}</h1>
          <p className="lead mt-6 max-w-3xl">{doc.meta.intro}</p>
          <p className="mt-6 text-[.92rem] text-ink/75"><time dateTime="2026-12-22">{new Intl.DateTimeFormat(locale === "ar" ? "ar-MA-u-nu-latn" : locale, { dateStyle: "long", timeZone: "UTC" }).format(date)}</time> · {t("ui.minutes", { n: Math.max(3, Math.round(doc.words / 210)) })}</p>
          <Figure k={image} priority className="mt-10 max-w-[52rem]" imgClass="aspect-[16/9]" sizes="(min-width: 900px) 52rem, 100vw" />
        </header>
        <div className="wrap section grid gap-12 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-20">
          <Toc blocks={doc.blocks} />
          <div className="min-w-0">
            <Blocks blocks={doc.blocks} />
            {related.length > 0 && (
              <aside className="mt-16 max-w-[44rem] border-t-2 border-nila pt-5">
                <h2 className="text-xl">{t("ui.products")}</h2>
                <ul className="mt-3">{related.map((p) => <li key={p.slug} className="border-b border-line"><Link href={`/products/${p.slug}`} className="block py-3.5"><span className="font-semibold text-nila">{t(`product.${p.slug}.name`)}</span><br />{t(`product.${p.slug}.line`)}</Link></li>)}</ul>
              </aside>
            )}
          </div>
        </div>
      </article>
      <Cta />
    </>
  );
}
