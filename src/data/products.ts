/**
 * The confirmed Nila catalogue. A product is listed here only when it was found in the
 * group's own catalogue (sources in docs/research/NILA-PRODUCT-INVENTORY.md).
 * Names and all other text live in src/messages and src/content, per language.
 */
export type ImageKey = "stone" | "stoneClose" | "texture" | "pails" | "jar" | "bag" | "maskBulk" | "maskPail" | "sabounia" | "soapPail";

export const images: Record<ImageKey, { src: string; w: number; h: number; render?: boolean }> = {
  stone: { src: "/images/hero-nila.jpg", w: 1024, h: 1024 },
  stoneClose: { src: "/images/nila-stone-close.webp", w: 960, h: 750 },
  texture: { src: "/images/nila-powder-texture.webp", w: 760, h: 490 },
  pails: { src: "/images/nila-powder-pails.webp", w: 1140, h: 1279 },
  jar: { src: "/images/nila-powder-jar.webp", w: 806, h: 937 },
  bag: { src: "/images/nila-powder-bag.webp", w: 434, h: 934 },
  maskBulk: { src: "/images/nila-mask-bulk.webp", w: 1300, h: 1303 },
  // `render: true` = pack visual, not a photograph of stock. The site says so under the image.
  maskPail: { src: "/images/nila-mask-pail.webp", w: 522, h: 785, render: true },
  sabounia: { src: "/images/nila-sabounia-jar.webp", w: 785, h: 785, render: true },
  soapPail: { src: "/images/nila-soap-pail.webp", w: 785, h: 785, render: true },
};

export type ProductSlug = "nila-stone" | "nila-powder" | "nila-sabounia";
export type Family = "raw" | "finished";

export type Product = {
  slug: ProductSlug;
  no: string;
  family: Family;
  images: ImageKey[];
  /** Pack sizes listed in the group's catalogue (sources: NILA-PRODUCT-INVENTORY.md). */
  packs: string[];
  related: ProductSlug[];
  posts: string[];
};

export const products: Product[] = [
  { slug: "nila-stone", no: "01", family: "raw", images: ["stone", "stoneClose"], packs: ["5 kg"], related: ["nila-powder", "nila-sabounia"], posts: ["nila-stone-vs-nila-powder", "nila-stone-to-powder-processing", "what-is-moroccan-nila"] },
  { slug: "nila-powder", no: "02", family: "raw", images: ["jar", "pails", "texture"], packs: ["1 kg", "5 kg", "25 kg", "50 g", "100 g", "200 g"], related: ["nila-stone", "nila-sabounia"], posts: ["evaluate-nila-powder-quality", "nila-particle-size-325-mesh", "nila-powder-in-cosmetic-formulations"] },
  { slug: "nila-sabounia", no: "03", family: "finished", images: ["sabounia", "soapPail"], packs: ["250 g", "500 g", "5 kg", "10 kg", "20 kg"], related: ["nila-powder", "nila-stone"], posts: ["nila-soap-and-scrub-selection", "nila-saharan-beauty-rituals", "private-label-nila-guide"] },
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
