import fs from "node:fs";
import path from "node:path";
import { routing, type Locale } from "@/i18n/routing";

/**
 * Small Markdown dialect used for all long-form text (src/content/<locale>/**.md).
 *   ## / ###   headings            - item      list          1. item   numbered steps
 *   | a | b |  table (row 1 = header)          > text        note
 *   ? question / = answer   FAQ     !fig key    photograph    !mesh     particle-size tool
 */
export type Block =
  | { t: "h2" | "h3"; text: string; id: string }
  | { t: "p" | "note"; text: string }
  | { t: "ul" | "ol"; items: string[] }
  | { t: "table"; rows: string[][] }
  | { t: "faq"; items: { q: string; a: string }[] }
  | { t: "fig"; key: string }
  | { t: "mesh" };

export type Doc = { meta: Record<string, string>; blocks: Block[]; words: number };

const root = path.join(process.cwd(), "src", "content");
const file = (locale: string, name: string) => path.join(root, locale, `${name}.md`);

export function localesFor(name: string): Locale[] {
  return routing.locales.filter((l) => fs.existsSync(file(l, name)));
}

const cache = new Map<string, Doc | null>();

export function getDoc(locale: string, name: string): Doc | null {
  const key = `${locale}/${name}`;
  if (process.env.NODE_ENV === "production" && cache.has(key)) return cache.get(key)!;
  const f = file(locale, name);
  const doc = fs.existsSync(f) ? parse(fs.readFileSync(f, "utf8")) : null;
  cache.set(key, doc);
  return doc;
}

export function parse(src: string): Doc {
  const meta: Record<string, string> = {};
  const m = src.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n/);
  if (m) {
    for (const line of m[1].split(/\r?\n/)) {
      const i = line.indexOf(":");
      if (i > 0) meta[line.slice(0, i).trim()] = line.slice(i + 1).trim();
    }
  }
  const body = m ? src.slice(m[0].length) : src;
  const blocks: Block[] = [];
  let h2 = 0;
  let h3 = 0;
  for (const raw of body.split(/\r?\n/)) {
    const line = raw.trim();
    if (!line) {
      // A blank line closes lists and tables, but FAQ items may be spaced out.
      if (blocks.length && blocks[blocks.length - 1].t !== "faq") blocks.push({ t: "p", text: "" });
      continue;
    }
    const last = blocks[blocks.length - 1];
    if (line.startsWith("### ")) blocks.push({ t: "h3", text: line.slice(4), id: `s${h2}-${++h3}` });
    else if (line.startsWith("## ")) {
      h3 = 0;
      blocks.push({ t: "h2", text: line.slice(3), id: `s${++h2}` });
    } else if (line.startsWith("- ")) {
      if (last?.t === "ul") last.items.push(line.slice(2));
      else blocks.push({ t: "ul", items: [line.slice(2)] });
    } else if (/^\d+\. /.test(line)) {
      const item = line.replace(/^\d+\. /, "");
      if (last?.t === "ol") last.items.push(item);
      else blocks.push({ t: "ol", items: [item] });
    } else if (line.startsWith("|")) {
      const row = line.replace(/^\||\|$/g, "").split("|").map((c) => c.trim());
      if (last?.t === "table") last.rows.push(row);
      else blocks.push({ t: "table", rows: [row] });
    } else if (line.startsWith("> ")) blocks.push({ t: "note", text: line.slice(2) });
    else if (line.startsWith("? ")) {
      if (last?.t === "faq") last.items.push({ q: line.slice(2), a: "" });
      else blocks.push({ t: "faq", items: [{ q: line.slice(2), a: "" }] });
    } else if (line.startsWith("= ") && last?.t === "faq") last.items[last.items.length - 1].a = line.slice(2);
    else if (line.startsWith("!fig ")) blocks.push({ t: "fig", key: line.slice(5) });
    else if (line === "!mesh") blocks.push({ t: "mesh" });
    else blocks.push({ t: "p", text: line });
  }
  const clean = blocks.filter((b) => !(b.t === "p" && !b.text));
  return { meta, blocks: clean, words: body.replace(/[|#>*=?!-]/g, " ").split(/\s+/).filter(Boolean).length };
}

export const faqItems = (doc: Doc) => doc.blocks.flatMap((b) => (b.t === "faq" ? b.items : []));

/** Published order; newest first. A post appears in a language only when its file exists. */
export const postSlugs = [
  "what-is-moroccan-nila",
  "mineral-nila-vs-indigofera-tinctoria",
  "nila-stone-vs-nila-powder",
  "evaluate-nila-powder-quality",
  "nila-particle-size-325-mesh",
  "nila-stone-to-powder-processing",
  "nila-powder-in-cosmetic-formulations",
  "nila-saharan-beauty-rituals",
  "nila-face-mask-raw-vs-ready-to-use",
  "nila-and-ghassoul",
  "nila-soap-and-scrub-selection",
  "private-label-nila-guide",
];

export function getPosts(locale: string) {
  return postSlugs.flatMap((slug) => {
    const doc = getDoc(locale, `blog/${slug}`);
    return doc ? [{ slug, ...doc }] : [];
  });
}
