import { z } from "zod";

export const documentKeys = ["identity", "coa", "sds", "tds", "inci", "metals", "particle"] as const;
export const packagingKeys = ["bag", "pail", "jar", "pouch", "advise"] as const;

/** Lines a buyer can add. "micronized" is a particle-size request, not a stocked product. */
export const lineKeys = ["nila-stone", "nila-powder", "micronized", "nila-sabounia", "scrub"] as const;
export type LineKey = (typeof lineKeys)[number];

export const lineSchema = z.object({
  product: z.enum(lineKeys),
  quantity: z.string().trim().max(20),
  unit: z.enum(["kg", "pcs"]),
  packaging: z.enum(packagingKeys),
});
export type Line = z.infer<typeof lineSchema>;

export const inquirySchema = z.object({
  kind: z.enum(["quote", "contact"]),
  locale: z.string().max(5),
  name: z.string().trim().min(2).max(120),
  company: z.string().trim().max(160),
  email: z.email().max(200),
  phone: z.string().trim().max(40),
  country: z.string().trim().min(2).max(80),
  lines: z.array(lineSchema).max(12),
  privateLabel: z.enum(["no", "yes", "unsure"]),
  documents: z.array(z.enum(documentKeys)).max(documentKeys.length),
  notes: z.string().trim().max(4000),
  consent: z.literal(true),
  website: z.string().max(200), // honeypot: people never see it, bots fill it in
}).refine((d) => d.kind === "contact" || d.lines.length > 0, { path: ["lines"] })
  .refine((d) => d.kind === "quote" || d.notes.length >= 5, { path: ["notes"] });
export type Inquiry = z.infer<typeof inquirySchema>;

export function inquiryText(d: Inquiry) {
  return [
    `${d.kind === "quote" ? "Quote request" : "Message"} from moroccannilapowderwholesale.com (${d.locale})`,
    "",
    `Name: ${d.name}`,
    `Company: ${d.company || "-"}`,
    `Email: ${d.email}`,
    `Phone: ${d.phone || "-"}`,
    `Destination: ${d.country}`,
    "",
    ...d.lines.map((l, i) => `${i + 1}. ${l.product} | ${l.quantity || "quantity open"} ${l.unit} | packaging: ${l.packaging}`),
    ...(d.kind === "quote" ? [`Private label: ${d.privateLabel}`, `Documents: ${d.documents.join(", ") || "-"}`] : []),
    "",
    d.notes || "(no notes)",
  ].join("\n");
}
