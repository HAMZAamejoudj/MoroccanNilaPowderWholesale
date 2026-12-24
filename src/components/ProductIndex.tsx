import Image from "next/image";
import { useTranslations } from "next-intl";
import { images, products } from "@/data/products";
import { Link } from "@/i18n/navigation";
import { FamilyFilter } from "./FamilyFilter";

/** Specimen-style index of the catalogue: one row per product. */
export function ProductIndex({ filters = false, heading = "h3" }: { filters?: boolean; heading?: "h2" | "h3" }) {
  const t = useTranslations();
  const H = heading;
  const list = (
    <ul className="border-t-2 border-nila">
      {products.map((p) => {
        const im = p.images[0] && images[p.images[0]];
        return (
          <li key={p.slug} data-family={p.family} className="border-b border-line">
            <Link href={`/products/${p.slug}`} className="group grid items-center gap-x-8 gap-y-3 py-6 sm:grid-cols-[9rem_1fr] lg:grid-cols-[11rem_1.1fr_1.2fr_auto]">
              <span className="block aspect-[4/3] overflow-hidden bg-nila">
                {im ? <Image src={im.src} width={im.w} height={im.h} alt={t(`product.${p.slug}.name`)} sizes="(min-width: 640px) 11rem, 100vw" className="size-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  : <span className="grid size-full place-items-center text-4xl font-semibold text-white" aria-hidden>{p.no}</span>}
              </span>
              <span>
                <H className="text-[1.45rem] font-semibold leading-tight group-hover:underline group-hover:decoration-sand group-hover:decoration-2 group-hover:underline-offset-4">{t(`product.${p.slug}.name`)}</H>
                <span className="mt-1 block text-ink/80">{t(`ui.${p.family}`)}</span>
              </span>
              <span className="sm:col-start-2 lg:col-start-auto">{t(`product.${p.slug}.line`)}</span>
              <span className="text-[.95rem] font-semibold text-nila sm:col-start-2 lg:col-start-auto lg:w-36" dir="ltr">{p.packs.map((x) => x.replace(" ", "\u00a0")).join(" · ")}</span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
  return filters ? <FamilyFilter labels={{ all: t("ui.all"), raw: t("ui.raw"), finished: t("ui.finished"), group: t("ui.filter") }}>{list}</FamilyFilter> : list;
}
