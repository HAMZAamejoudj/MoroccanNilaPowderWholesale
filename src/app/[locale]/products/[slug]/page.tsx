import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { AddToQuote } from "@/components/AddToQuote";
import { Blocks } from "@/components/Blocks";
import { Crumbs } from "@/components/Crumbs";
import { Cta } from "@/components/Cta";
import { Figure } from "@/components/Figure";
import { JsonLd } from "@/components/JsonLd";
import { Toc } from "@/components/Toc";
import { waLink } from "@/data/business";
import { getProduct, images, products } from "@/data/products";
import { routing, type Locale } from "@/i18n/routing";
import { Link } from "@/i18n/navigation";
import { faqItems, getDoc, localesFor } from "@/lib/content";
import { faqLd, pageMetadata } from "@/lib/seo";

type P = { params: Promise<{ locale: Locale; slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => routing.locales.flatMap((locale) => products.map((p) => ({ locale, slug: p.slug })));

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { locale, slug } = await params;
  const d = getDoc(locale, `products/${slug}`);
  const p = getProduct(slug);
  return d && p ? pageMetadata({ locale, path: `/products/${slug}`, title: d.meta.title, description: d.meta.description, locales: localesFor(`products/${slug}`), image: p.images[0] ? images[p.images[0]].src : undefined }) : {};
}

export default async function Page({ params }: P) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const p = getProduct(slug);
  const doc = p && getDoc(locale, `products/${slug}`);
  if (!p || !doc) notFound();
  const t = await getTranslations();
  const name = t(`product.${p.slug}.name`);
  const facts: [string, React.ReactNode][] = [
    [t("ui.identity"), t(`product.${p.slug}.identity`)],
    [t("ui.form"), t(`product.${p.slug}.form`)],
    [t("ui.packs"), <bdi key="packs" dir="ltr">{p.packs.map((x) => x.replace(" ", "\u00a0")).join(" · ")}</bdi>],
    [t("ui.moq"), t("ui.moqValue")],
  ];
  const posts = p.posts.flatMap((s) => { const d = getDoc(locale, `blog/${s}`); return d ? [{ s, h1: d.meta.h1 }] : []; });
  return (
    <>
      <JsonLd data={faqLd(faqItems(doc))} />
      <header className="border-b border-line">
        <div className="wrap grid gap-10 pt-8 lg:grid-cols-2 lg:gap-16">
          <div className="pb-4 lg:pb-16">
            <Crumbs items={[{ name: t("nav.products"), path: "/products" }, { name, path: `/products/${slug}` }]} />
            <h1 className="h-lg mt-10">{doc.meta.h1}</h1>
            <p className="lead mt-6 max-w-xl">{doc.meta.intro}</p>
            <dl className="mt-8 border-t border-line">
              {facts.map(([k, v]) => (
                <div key={k} className="grid gap-x-6 gap-y-0.5 border-b border-line py-3 sm:grid-cols-[10rem_1fr]"><dt className="font-semibold text-nila">{k}</dt><dd>{v}</dd></div>
              ))}
            </dl>
            <div className="mt-8 flex flex-wrap gap-3">
              <AddToQuote product={p.slug} />
              <a className="btn btn-line" target="_blank" rel="noopener" href={waLink(`${t("cta.wa")} (${name})`)}>WhatsApp</a>
            </div>
          </div>
          <Gallery slug={p.slug} no={p.no} name={name} pending={t("ui.photoPending")} />
        </div>
      </header>
      <div className="wrap section grid gap-12 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-20">
        <Toc blocks={doc.blocks} />
        <div className="min-w-0"><Blocks blocks={doc.blocks} /></div>
      </div>
      <section className="border-t border-line bg-soft">
        <div className="wrap grid gap-12 py-16 md:grid-cols-2">
          <div><h2 className="h-md">{t("ui.related")}</h2>
            <ul className="mt-5 border-t border-line">{p.related.map((r) => <li key={r} className="border-b border-line"><Link href={`/products/${r}`} className="block py-4 hover:text-nila"><span className="block font-semibold text-nila">{t(`product.${r}.name`)}</span>{t(`product.${r}.line`)}</Link></li>)}</ul></div>
          {posts.length > 0 && <div><h2 className="h-md">{t("ui.reading")}</h2>
            <ul className="mt-5 border-t border-line">{posts.map((x) => <li key={x.s} className="border-b border-line"><Link href={`/blog/${x.s}`} className="block py-4 font-semibold text-nila hover:underline">{x.h1}</Link></li>)}</ul></div>}
        </div>
      </section>
      <Cta />
    </>
  );
}

function Gallery({ slug, no, name, pending }: { slug: string; no: string; name: string; pending: string }) {
  const p = getProduct(slug)!;
  const [first, ...rest] = p.images;
  if (!first) {
    return (
      <div className="flex min-h-80 flex-col justify-between bg-nila p-8 text-white lg:mb-16 lg:p-12">
        <p className="text-[clamp(5rem,14vw,11rem)] font-semibold leading-none tracking-tighter text-[#9db6d2]" aria-hidden>{no}</p>
        <div><p className="text-2xl font-semibold">{name}</p><p className="mt-2 text-[#dfe5ee]">{pending}</p></div>
      </div>
    );
  }
  return (
    <div className="space-y-6 pb-12 lg:pb-16">
      <Figure k={first} priority imgClass="aspect-[5/4] lg:aspect-square" />
      {rest.length > 0 && <div className={`grid gap-6 ${rest.length > 1 ? "grid-cols-2" : "sm:w-2/3"}`}>{rest.map((k) => <Figure key={k} k={k} imgClass="aspect-square" sizes="(min-width: 1024px) 25vw, 50vw" />)}</div>}
    </div>
  );
}
