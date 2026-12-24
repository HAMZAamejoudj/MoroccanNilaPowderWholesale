import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Cta } from "@/components/Cta";
import { DataTable } from "@/components/DataTable";
import { Faq } from "@/components/Faq";
import { Figure } from "@/components/Figure";
import { JsonLd } from "@/components/JsonLd";
import { MeshRuler } from "@/components/MeshRuler";
import { ProductIndex } from "@/components/ProductIndex";
import { Rich } from "@/components/Rich";
import { Link } from "@/i18n/navigation";
import { getPosts } from "@/lib/content";
import type { LP } from "@/lib/page";
import { faqLd, pageMetadata } from "@/lib/seo";

type Item = { t: string; d: string };
type QA = { q: string; a: string };

export async function generateMetadata({ params }: LP): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "home" });
  return pageMetadata({ locale, path: "/", title: t("title"), description: t("description") });
}

const stageImages = ["stoneClose", "texture", "jar"] as const;

export default async function Home({ params }: LP) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("home");
  const raw = <T,>(k: string) => t.raw(k) as T;
  const faq = raw<QA[]>("faq.items");
  const posts = getPosts(locale).slice(0, 4);
  return (
    <>
      <JsonLd data={faqLd(faq)} />

      {/* 01 Hero */}
      <section className="border-b border-line lg:grid lg:min-h-[min(46rem,calc(100vh-4.75rem))] lg:grid-cols-[1.12fr_1fr]">
        <div className="flex flex-col justify-center px-[clamp(1.25rem,4vw,3.5rem)] py-14 lg:py-16 lg:ps-[max(clamp(1.25rem,4vw,3.5rem),calc((100vw-82rem)/2+3.5rem))]">
          <h1 className="h-xl max-w-[15ch]">{t("h1a")}{" "}<span className="mt-[.35em] block text-[.52em] leading-[1.25] font-medium text-mineral" style={{ color: "#476789" }}>{t("h1b")}</span></h1>
          <p className="lead mt-7 max-w-xl">{t("intro")}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link href="/products" className="btn btn-solid">{t("ctaProducts")}</Link>
            <Link href="/quote" className="btn btn-line">{t("ctaQuote")}</Link>
          </div>
        </div>
        <Figure k="stone" priority caption={false} className="relative" imgClass="h-[22rem] lg:absolute lg:inset-0 lg:h-full" sizes="(min-width: 1024px) 50vw, 100vw" />
      </section>

      {/* 02 Discover */}
      <section className="wrap section">
        <h2 className="h-lg max-w-4xl">{t("discover.title")}</h2>
        <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_1fr] lg:gap-20">
          <p className="lead"><Rich text={t("discover.p1")} /></p>
          <p><Rich text={t("discover.p2")} /></p>
        </div>
      </section>

      {/* Video showcase */}
      <section className="border-t border-line bg-soft">
        <div className="wrap section grid items-center gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
          <div className="overflow-hidden border border-line bg-nila">
            <video src="/videos/nila-showcase.mp4" autoPlay loop muted playsInline preload="metadata" aria-label={t("video.alt")} className="block aspect-video w-full object-cover" />
          </div>
          <div>
            <h2 className="h-lg">{t("video.title")}</h2>
            <p className="lead mt-5">{t("video.text")}</p>
            <p className="mt-7"><Link href="/products/nila-powder" className="btn btn-line">{t("video.link")}</Link></p>
          </div>
        </div>
      </section>

      {/* 03 Stone to powder */}
      <section className="border-y border-line bg-white">
        <div className="wrap section">
          <div className="max-w-3xl"><h2 className="h-lg">{t("process.title")}</h2><p className="mt-5">{t("process.text")}</p></div>
          <ol className="mt-12 grid gap-x-6 gap-y-12 md:grid-cols-3">
            {raw<Item[]>("process.steps").map((s, i) => (
              <li key={i} className={["", "md:mt-14", "md:mt-28"][i]}>
                <Figure k={stageImages[i]} caption={false} imgClass="aspect-[4/3]" sizes="(min-width: 768px) 33vw, 100vw" />
                <h3 className="mt-5 text-xl">{s.t}</h3><p className="mt-2">{s.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 04 Collection */}
      <section className="wrap section">
        <div className="mb-10 grid gap-5 lg:grid-cols-2 lg:items-end"><h2 className="h-lg">{t("collection.title")}</h2><p className="max-w-xl lg:justify-self-end">{t("collection.text")}</p></div>
        <ProductIndex />
      </section>

      {/* 05 Stone vs powder */}
      <section className="border-t border-line">
        <div className="wrap section grid gap-10 lg:grid-cols-[1fr_1.9fr] lg:gap-16">
          <div><h2 className="h-lg">{t("versus.title")}</h2><p className="mt-5">{t("versus.text")}</p><p className="mt-5"><Link className="link font-semibold" href="/blog/nila-stone-vs-nila-powder">{t("versus.link")}</Link></p></div>
          <DataTable rows={raw<string[][]>("versus.rows")} label={t("versus.title")} />
        </div>
      </section>

      {/* 06 Mineral vs botanical */}
      <section className="on-dark">
        <div className="wrap section">
          <h2 className="h-lg max-w-4xl">{t("identity.title")}</h2>
          <p className="lead mt-6 max-w-3xl">{t("identity.text")}</p>
          <div className="mt-12"><DataTable rows={raw<string[][]>("identity.rows")} label={t("identity.title")} /></div>
          <p className="mt-10 max-w-3xl"><Rich text={t("identity.note")} /></p>
        </div>
      </section>

      {/* 07 Particle size */}
      <section className="wrap section">
        <div className="mb-10 grid gap-6 lg:grid-cols-2 lg:gap-20"><h2 className="h-lg">{t("mesh.title")}</h2><p><Rich text={t("mesh.text")} /></p></div>
        <MeshRuler />
      </section>

      {/* 08 Finished products */}
      <section className="border-y border-line bg-soft">
        <div className="wrap section">
          <h2 className="h-lg max-w-3xl">{t("finished.title")}</h2>
          <div className="mt-12 grid gap-14 lg:grid-cols-[1.2fr_1fr] lg:items-center lg:gap-16">
            <div><Figure k="sabounia" imgClass="aspect-square" /></div>
            <div><h3 className="h-md"><Link href="/products/nila-sabounia" className="hover:underline">{t("finished.sabT")}</Link></h3><p className="mt-4 max-w-xl">{t("finished.sabD")}</p><p className="mt-6 max-w-xl">{t("finished.note")}</p></div>
          </div>
        </div>
      </section>

      {/* 09 Heritage + 10 Applications */}
      <section className="wrap section grid gap-16 lg:grid-cols-[1.1fr_1fr] lg:gap-24">
        <div>
          <h2 className="h-lg">{t("heritage.title")}</h2>
          {raw<string[]>("heritage.p").map((p, i) => <p key={i} className={i ? "mt-4" : "lead mt-7"}><Rich text={p} /></p>)}
        </div>
        <div>
          <h2 className="h-lg">{t("uses.title")}</h2>
          <dl className="mt-7 border-t border-line">{raw<Item[]>("uses.items").map((x) => <div key={x.t} className="border-b border-line py-4"><dt className="font-semibold text-nila">{x.t}</dt><dd className="mt-1">{x.d}</dd></div>)}</dl>
          <p className="mt-5 text-[.97rem]">{t("uses.note")}</p>
        </div>
      </section>

      {/* 11 Quality */}
      <section className="border-y border-line bg-white">
        <div className="wrap section">
          <div className="grid gap-6 lg:grid-cols-2 lg:gap-20"><h2 className="h-lg">{t("quality.title")}</h2><p>{t("quality.text")}</p></div>
          <div className="mt-12"><DataTable rows={raw<string[][]>("quality.rows")} label={t("quality.title")} /></div>
          <p className="mt-8"><Link className="link font-semibold" href="/quality">{t("quality.link")}</Link></p>
        </div>
      </section>

      {/* 12 Wholesale */}
      <section className="lg:grid lg:grid-cols-2">
        <Figure k="pails" caption={false} className="relative" imgClass="h-[26rem] lg:absolute lg:inset-0 lg:h-full" />
        <div className="section px-[clamp(1.25rem,4vw,5rem)]">
          <h2 className="h-lg">{t("wholesale.title")}</h2>
          <p className="lead mt-6 max-w-xl">{t("wholesale.text")}</p>
          <dl className="mt-8 max-w-xl border-t border-line">{raw<Item[]>("wholesale.facts").map((x) => <div key={x.t} className="grid gap-1 border-b border-line py-3.5 sm:grid-cols-[11rem_1fr]"><dt className="font-semibold text-nila">{x.t}</dt><dd>{x.d}</dd></div>)}</dl>
          <p className="mt-8"><Link href="/wholesale" className="btn btn-line">{t("wholesale.link")}</Link></p>
        </div>
      </section>

      {/* 13 Private label */}
      <section className="border-t border-line bg-soft">
        <div className="wrap section grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
          <div><h2 className="h-lg">{t("pl.title")}</h2><p className="mt-6">{t("pl.text")}</p><p className="mt-8"><Link href="/private-label" className="btn btn-line">{t("pl.link")}</Link></p></div>
          <ol>{raw<Item[]>("pl.steps").map((x, i) => <li key={i} className="grid grid-cols-[3.5rem_1fr] border-t border-line py-5"><span aria-hidden className="text-3xl leading-none font-semibold tabular-nums" style={{ color: "#476789" }}>{i + 1}</span><span><strong className="text-lg text-nila">{x.t}</strong><br />{x.d}</span></li>)}</ol>
        </div>
      </section>

      {/* 14 Resources + 15 Journal */}
      <section className="wrap section grid gap-16 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
        <div>
          <h2 className="h-lg">{t("resources.title")}</h2>
          <ul className="mt-7 border-t border-line">{raw<{ t: string; d: string; h: string }[]>("resources.items").map((x) => <li key={x.h} className="border-b border-line"><Link href={x.h} className="block py-4"><span className="font-semibold text-nila">{x.t}</span><br />{x.d}</Link></li>)}</ul>
        </div>
        {posts.length > 0 && <div>
          <h2 className="h-lg">{t("journal.title")}</h2>
          <ul className="mt-7">{posts.map((p, i) => <li key={p.slug} className="border-t border-line py-5"><h3 className={i ? "text-xl" : "h-md"}><Link href={`/blog/${p.slug}`} className="hover:underline">{p.meta.h1}</Link></h3><p className="mt-2">{p.meta.description}</p></li>)}</ul>
          <p className="mt-2"><Link href="/blog" className="link font-semibold">{t("journal.link")}</Link></p>
        </div>}
      </section>

      {/* 16 FAQ */}
      <section className="border-t border-line"><div className="wrap section grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-16"><h2 className="h-lg">{t("faq.title")}</h2><Faq items={faq} /></div></section>

      {/* 17 CTA; 18 footer is in the layout */}
      <Cta />
    </>
  );
}
