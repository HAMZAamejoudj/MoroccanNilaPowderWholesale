import { useTranslations } from "next-intl";
import type { ImageKey } from "@/data/products";
import { faqItems, type Doc } from "@/lib/content";
import { faqLd } from "@/lib/seo";
import { Blocks } from "./Blocks";
import { Crumbs } from "./Crumbs";
import { Cta } from "./Cta";
import { Figure } from "./Figure";
import { JsonLd } from "./JsonLd";
import { Toc } from "./Toc";

export function ContentPage({ doc, path, name, cta = true, children }: { doc: Doc; path: string; name: string; cta?: boolean; children?: React.ReactNode }) {
  const t = useTranslations("ui");
  const faq = faqItems(doc);
  const image = doc.meta.image as ImageKey | undefined;
  return (
    <>
      {faq.length > 0 && <JsonLd data={faqLd(faq)} />}
      <header className="border-b border-line">
        <div className={`wrap grid gap-10 pt-8 ${image ? "lg:grid-cols-[1.35fr_1fr]" : ""}`}>
          <div className="pb-12 lg:pb-20">
            <Crumbs items={[{ name, path }]} />
            <h1 className="h-lg mt-10 max-w-3xl lg:mt-16">{doc.meta.h1}</h1>
            <p className="lead mt-6 max-w-2xl">{doc.meta.intro}</p>
            {doc.meta.updated && <p className="mt-6 text-[.92rem] text-ink/75">{t("updated")} {doc.meta.updated}</p>}
          </div>
          {image && <Figure k={image} priority caption={false} className="-mx-[clamp(1.25rem,4vw,3.5rem)] lg:mx-0" imgClass="h-64 lg:h-full lg:max-h-[34rem]" sizes="(min-width: 1024px) 40vw, 100vw" />}
        </div>
      </header>
      <div className="wrap section grid gap-12 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-20">
        <Toc blocks={doc.blocks} />
        <div className="min-w-0"><Blocks blocks={doc.blocks} />{children}</div>
      </div>
      {cta && <Cta />}
    </>
  );
}
