import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Crumbs } from "@/components/Crumbs";
import { QuoteForm } from "@/components/QuoteForm";
import type { LP } from "@/lib/page";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: LP): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "quotePage" });
  return pageMetadata({ locale, path: "/quote", title: t("title"), description: t("description") });
}

export default async function Page({ params }: LP) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations();
  const next = t.raw("quotePage.next") as string[];
  return (
    <div className="wrap pt-8 pb-24">
      <Crumbs items={[{ name: t("nav.quote"), path: "/quote" }]} />
      <h1 className="h-lg mt-10 max-w-3xl lg:mt-16">{t("quotePage.h1")}</h1>
      <p className="lead mt-6 max-w-2xl">{t("quotePage.intro")}</p>
      <div className="mt-14 grid gap-16 lg:grid-cols-[1fr_19rem] lg:gap-20">
        <div className="min-w-0"><QuoteForm kind="quote" /></div>
        <aside className="self-start border-t-2 border-nila pt-5 lg:sticky lg:top-28">
          <h2 className="text-xl">{t("quotePage.nextTitle")}</h2>
          <ol className="mt-4 space-y-4">{next.map((s, i) => <li key={i} className="flex gap-4"><span aria-hidden className="font-semibold tabular-nums text-mineral">{i + 1}</span><span>{s}</span></li>)}</ol>
        </aside>
      </div>
    </div>
  );
}
