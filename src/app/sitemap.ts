import type { MetadataRoute } from "next";
import { products } from "@/data/products";
import { routing, type Locale } from "@/i18n/routing";
import { localesFor, postSlugs } from "@/lib/content";
import { absolute } from "@/lib/seo";

const pages = ["/", "/products", "/guide", "/wholesale", "/private-label", "/quality", "/about", "/blog", "/faq", "/contact", "/quote", "/privacy", "/terms"];

export default function sitemap(): MetadataRoute.Sitemap {
  const all: { path: string; locales: readonly Locale[] }[] = [
    ...pages.map((path) => ({ path, locales: routing.locales })),
    ...products.map((p) => ({ path: `/products/${p.slug}`, locales: localesFor(`products/${p.slug}`) })),
    ...postSlugs.map((s) => ({ path: `/blog/${s}`, locales: localesFor(`blog/${s}`) })),
  ];
  return all.flatMap(({ path, locales }) =>
    locales.map((l) => ({
      url: absolute(l, path),
      alternates: { languages: Object.fromEntries(locales.map((x) => [x, absolute(x, path)])) },
    })),
  );
}
