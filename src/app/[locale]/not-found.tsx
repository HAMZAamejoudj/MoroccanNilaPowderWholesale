import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

export default function NotFound() {
  const t = useTranslations("ui");
  return (
    <div className="wrap section">
      <h1 className="h-lg">{t("nf")}</h1>
      <p className="lead mt-5 max-w-xl">{t("nfText")}</p>
      <p className="mt-8 flex flex-wrap gap-3"><Link className="btn btn-solid" href="/products">{t("seeProducts")}</Link><Link className="btn btn-line" href="/contact">{t("contact")}</Link></p>
    </div>
  );
}
