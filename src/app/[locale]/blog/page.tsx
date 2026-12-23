import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Crumbs } from "@/components/Crumbs";
import { Figure } from "@/components/Figure";
import type { ImageKey } from "@/data/products";
import { Link } from "@/i18n/navigation";
import { getPosts } from "@/lib/content";
import type { LP } from "@/lib/page";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: LP): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "blog" });
  return pageMetadata({ locale, path: "/blog", title: t("title"), description: t("description") });
}

export default async function Page({ params }: LP) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations();
  const [lead, ...rest] = getPosts(locale);
  return (
    <div className="wrap pt-8 pb-24">
      <Crumbs items={[{ name: t("nav.blog"), path: "/blog" }]} />
      <h1 className="h-lg mt-10 lg:mt-16">{t("blog.h1")}</h1>
      <p className="lead mt-6 max-w-2xl">{t("blog.intro")}</p>
      {lead && (
        <article className="mt-14 grid gap-8 border-t-2 border-nila pt-8 lg:grid-cols-2 lg:gap-14">
          <Figure k={lead.meta.image as ImageKey} caption={false} imgClass="aspect-[16/10]" />
          <div className="self-center"><h2 className="h-md"><Link className="hover:underline" href={`/blog/${lead.slug}`}>{lead.meta.h1}</Link></h2><p className="mt-4">{lead.meta.description}</p></div>
        </article>
      )}
      <ul className="mt-14 border-t border-line">
        {rest.map((p) => (
          <li key={p.slug} className="grid gap-3 border-b border-line py-7 md:grid-cols-[1.1fr_1fr] md:gap-14">
            <h2 className="text-xl leading-snug"><Link className="hover:underline" href={`/blog/${p.slug}`}>{p.meta.h1}</Link></h2>
            <p>{p.meta.description}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
