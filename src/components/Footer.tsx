import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { business, waLink } from "@/data/business";
import { products } from "@/data/products";
import { Mark } from "./Header";

export function Footer() {
  const t = useTranslations();
  const col = "space-y-2.5 text-[.97rem]";
  return (
    <footer className="border-t border-line bg-soft">
      <div className="wrap grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.3fr]">
        <div>
          <p className="flex items-center gap-3 text-xl font-bold tracking-tight text-nila"><Mark className="size-9" />Moroccan Nila</p>
          <p className="mt-5 max-w-sm">{t("footer.about")}</p>
        </div>
        <nav aria-label={t("nav.products")}>
          <h2 className="mb-4 text-base font-semibold tracking-normal">{t("nav.products")}</h2>
          <ul className={col}>{products.map((p) => <li key={p.slug}><Link className="hover:underline" href={`/products/${p.slug}`}>{t(`product.${p.slug}.short`)}</Link></li>)}</ul>
        </nav>
        <nav aria-label={t("footer.site")}>
          <h2 className="mb-4 text-base font-semibold tracking-normal">{t("footer.site")}</h2>
          <ul className={col}>{([["guide", "/guide"], ["wholesale", "/wholesale"], ["privateLabel", "/private-label"], ["quality", "/quality"], ["blog", "/blog"], ["faq", "/faq"], ["about", "/about"]] as const).map(([k, h]) => <li key={k}><Link className="hover:underline" href={h}>{t(`nav.${k}`)}</Link></li>)}</ul>
        </nav>
        <div>
          <h2 className="mb-4 text-base font-semibold tracking-normal">{t("nav.contact")}</h2>
          <address className={`${col} not-italic`}>
            <p>{business.group}<br /><bdi>{business.address.street}</bdi><br />{business.address.postalCode} {t("footer.city")}</p>
            <p><a className="link" href={`mailto:${business.email}`}>{business.email}</a></p>
            <p><a className="link" href={business.phoneHref} dir="ltr">{business.phone}</a></p>
            <p><a className="link" href={waLink(t("cta.wa"))} target="_blank" rel="noopener">WhatsApp</a></p>
          </address>
        </div>
      </div>
      <div className="border-t border-line"><div className="wrap flex flex-wrap justify-between gap-4 py-5 text-[.9rem]">
        <p>© {new Date().getFullYear()} {business.group}</p>
        <p className="flex gap-6"><Link href="/privacy" className="hover:underline">{t("nav.privacy")}</Link><Link href="/terms" className="hover:underline">{t("nav.terms")}</Link></p>
      </div></div>
    </footer>
  );
}
