import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { waLink } from "@/data/business";

export function Cta() {
  const t = useTranslations("cta");
  return (
    <section className="on-dark">
      <div className="wrap section grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-end">
        <div>
          <h2 className="h-lg max-w-3xl">{t("title")}</h2>
          <p className="lead mt-6 max-w-2xl">{t("text")}</p>
        </div>
        <div className="flex flex-wrap gap-3 lg:justify-end">
          <Link href="/quote" className="btn btn-solid">{t("quote")}</Link>
          <a href={waLink(t("wa"))} className="btn btn-line" target="_blank" rel="noopener">WhatsApp</a>
        </div>
      </div>
    </section>
  );
}
