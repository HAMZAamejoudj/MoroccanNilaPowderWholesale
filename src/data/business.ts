/**
 * Company facts. `verified: false` means the fact comes from the live website or a
 * sister site and the owner has not yet confirmed it. Unverified claims about
 * experience, countries, partners, purity and certificates are deliberately NOT here:
 * see docs/research/EXISTING-WEBSITE-AUDIT.md.
 */
export const siteUrl = "https://www.moroccannilapowderwholesale.com";
export const allowIndexing = process.env.ALLOW_INDEXING === "true";

export const business = {
  name: "Moroccan Nila Powder Wholesale",
  group: "Organica Group",
  email: "sales@moroccannilapowderwholesale.com",
  phone: "+212 726-864565",
  phoneHref: "tel:+212726864565",
  whatsapp: "212726864565",
  address: { street: "Lot 377 N° 3/6, Sidi Ghanem, Zone Industrielle", postalCode: "40110", city: "Marrakesh", country: "MA" },
  social: [
    { name: "Instagram", href: "https://www.instagram.com/moroccanorganic" },
    { name: "Facebook", href: "https://www.facebook.com/moroccanorganica" },
    { name: "TikTok", href: "https://www.tiktok.com/@moroccanorganica" },
  ],
  verified: false,
} as const;

export const waLink = (text: string) => `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(text)}`;
