import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Crumbs } from "@/components/Crumbs";
import { QuoteForm } from "@/components/QuoteForm";
import { business, waLink } from "@/data/business";
import { Link } from "@/i18n/navigation";
import type { LP } from "@/lib/page";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: LP): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "contact" });
  return pageMetadata({ locale, path: "/contact", title: t("title"), description: t("description") });
}

export default async function Page({ params }: LP) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations();
  const rows: [string, React.ReactNode][] = [
    [t("contact.email"), <a key="e" className="link" href={`mailto:${business.email}`}>{business.email}</a>],
    [t("contact.phone"), <a key="p" className="link" dir="ltr" href={business.phoneHref}>{business.phone}</a>],
    ["WhatsApp", <a key="w" className="link" href={waLink(t("cta.wa"))} target="_blank" rel="noopener">{t("contact.wa")}</a>],
    [t("contact.address"), <span key="a">{business.group}<br /><bdi>{business.address.street}</bdi><br />{business.address.postalCode} {t("footer.city")}</span>],
  ];
  return (
    <div className="wrap pt-8 pb-24">
      <Crumbs items={[{ name: t("nav.contact"), path: "/contact" }]} />
      <div className="mt-10 grid gap-16 lg:mt-16 lg:grid-cols-[1fr_1.2fr] lg:gap-24">
        <div>
          <h1 className="h-lg">{t("contact.h1")}</h1>
          <p className="lead mt-6">{t("contact.intro")}</p>
          <dl className="mt-10 border-t border-line">{rows.map(([k, v]) => <div key={k} className="border-b border-line py-4"><dt className="font-semibold text-nila">{k}</dt><dd className="mt-1">{v}</dd></div>)}</dl>
          <h2 className="h-md mt-12">{t("contact.beforeTitle")}</h2>
          <p className="mt-3">{t("contact.before")}</p>
          <p className="mt-5"><Link href="/quote" className="link font-semibold">{t("contact.toQuote")}</Link></p>
        </div>
        <QuoteForm kind="contact" />
      </div>
    </div>
  );
}
