import type { Metadata } from "next";
import { allowIndexing, business, siteUrl } from "@/data/business";
import { ogLocale, routing, type Locale } from "@/i18n/routing";
import { localePath } from "./paths";

export const absolute = (locale: string, p: string) => {
  const u = siteUrl + localePath(locale, p);
  return u.endsWith("/") && p === "/" && locale === routing.defaultLocale ? siteUrl + "/" : u;
};

export function pageMetadata(o: { locale: Locale; path: string; title: string; description: string; locales?: readonly Locale[]; type?: "website" | "article"; noindex?: boolean; image?: string }): Metadata {
  const locales = o.locales ?? routing.locales;
  const languages: Record<string, string> = Object.fromEntries(locales.map((l) => [l, absolute(l, o.path)]));
  if (locales.includes("en")) languages["x-default"] = absolute("en", o.path);
  const image = o.image ?? "/images/og.jpg";
  return {
    title: o.title,
    description: o.description,
    alternates: { canonical: absolute(o.locale, o.path), languages },
    robots: allowIndexing && !o.noindex ? { index: true, follow: true } : { index: false, follow: true },
    openGraph: { title: o.title, description: o.description, url: absolute(o.locale, o.path), siteName: business.name, locale: ogLocale[o.locale], type: o.type ?? "website", images: [image] },
    twitter: { card: "summary_large_image", title: o.title, description: o.description, images: [image] },
  };
}

export const orgId = `${siteUrl}/#organization`;

export const organizationLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": orgId,
  name: business.name,
  url: siteUrl,
  parentOrganization: { "@type": "Organization", name: business.group },
  email: business.email,
  telephone: business.phone,
  address: {
    "@type": "PostalAddress",
    streetAddress: business.address.street,
    postalCode: business.address.postalCode,
    addressLocality: business.address.city,
    addressCountry: business.address.country,
  },
  sameAs: business.social.map((s) => s.href),
};

export const breadcrumbLd = (locale: string, items: { name: string; path: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: absolute(locale, it.path) })),
});

export const faqLd = (items: { q: string; a: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: items.map((i) => ({ "@type": "Question", name: i.q, acceptedAnswer: { "@type": "Answer", text: i.a.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/\*/g, "") } })),
});
