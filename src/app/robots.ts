import type { MetadataRoute } from "next";
import { siteUrl } from "@/data/business";

// Crawling stays open so that the noindex tag can be read while ALLOW_INDEXING is off.
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/", disallow: "/api/" }, sitemap: `${siteUrl}/sitemap.xml` };
}
