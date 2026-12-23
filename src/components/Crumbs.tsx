import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { breadcrumbLd } from "@/lib/seo";
import { JsonLd } from "./JsonLd";

export function Crumbs({ items }: { items: { name: string; path: string }[] }) {
  const t = useTranslations("nav");
  const locale = useLocale();
  const all = [{ name: t("home"), path: "/" }, ...items];
  return (
    <nav aria-label={t("breadcrumb")} className="text-[.9rem]">
      <JsonLd data={breadcrumbLd(locale, all)} />
      <ol className="flex flex-wrap gap-x-2 gap-y-1">
        {all.map((it, i) => (
          <li key={it.path} className="flex gap-2">
            {i > 0 && <span aria-hidden className="text-sand">/</span>}
            {i < all.length - 1 ? <Link href={it.path} className="hover:underline">{it.name}</Link> : <span aria-current="page" className="text-ink/75">{it.name}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}
