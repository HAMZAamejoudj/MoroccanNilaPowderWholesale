// Browser test of every URL in the sitemap plus the quote builder.
// Usage: npm run build && npm start   (another terminal)   then   npm run test:site
// Env: BASE_URL (default http://localhost:3000), CHROMIUM_PATH (default: installed Chrome)
import fs from "node:fs";
import { chromium } from "playwright-core";

const BASE = process.env.BASE_URL ?? "http://localhost:3000";
const SITE = "https://www.moroccannilapowderwholesale.com";
const browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : { channel: "chrome" });
const fails = [];
const results = [];
const check = (name, ok, info = "") => { results.push([name, ok]); if (!ok) { fails.push(`${name} ${info}`); console.log("FAIL", name, info); } };

const xml = await (await fetch(`${BASE}/sitemap.xml`)).text();
const urls = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
console.log(`${urls.length} URLs in sitemap`);
const pages = new Map();
const links = new Set();

const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const pg = await ctx.newPage();
let errors = [];
pg.on("console", (m) => m.type() === "error" && errors.push(m.text()));
pg.on("pageerror", (e) => errors.push(String(e)));

for (const u of urls) {
  const path = u.replace(SITE, "") || "/";
  errors = [];
  const r = await pg.goto(BASE + path, { waitUntil: "load" });
  const d = await pg.evaluate(async () => {
    // Trigger lazy images, then wait for each to finish.
    for (let y = 0; y < document.body.scrollHeight; y += 700) { window.scrollTo({ top: y, behavior: "instant" }); await new Promise((r) => setTimeout(r, 15)); }
    const imgs = [...document.images];
    await Promise.all(imgs.map((i) => (i.complete ? 0 : new Promise((r) => { i.onload = i.onerror = r; setTimeout(r, 8000); }))));
    const q = (s) => document.querySelector(s);
    const ld = [...document.querySelectorAll('script[type="application/ld+json"]')].map((s) => { try { return JSON.parse(s.textContent)["@type"]; } catch { return "INVALID"; } });
    return {
      lang: document.documentElement.lang, dir: document.documentElement.dir, title: document.title,
      desc: q('meta[name=description]')?.content ?? "", canonical: q("link[rel=canonical]")?.href, robots: q("meta[name=robots]")?.content,
      alt: Object.fromEntries([...document.querySelectorAll("link[rel=alternate][hreflang]")].map((l) => [l.hreflang, l.href])),
      h1: document.querySelectorAll("h1").length, broken: imgs.filter((i) => !i.naturalWidth).map((i) => i.src), noAlt: imgs.filter((i) => !i.hasAttribute("alt")).length,
      ld, links: [...document.querySelectorAll("a[href^='/']")].map((a) => a.getAttribute("href").split("#")[0]),
      anchors: [...document.querySelectorAll("a[href^='#']")].map((a) => a.getAttribute("href").slice(1)).filter((id) => !document.getElementById(id)),
      text: document.body.innerText,
    };
  });
  pages.set(u, d);
  d.links.forEach((l) => links.add(l));
  const lang = path.match(/^\/(fr|es|ar)(\/|$)/)?.[1] ?? "en";
  check(`${path} 200`, r.status() === 200, r.status());
  check(`${path} lang/dir`, d.lang === lang && d.dir === (lang === "ar" ? "rtl" : "ltr"), `${d.lang} ${d.dir}`);
  check(`${path} one h1`, d.h1 === 1, d.h1);
  check(`${path} canonical`, d.canonical === u, d.canonical);
  check(`${path} meta`, d.title.length >= 20 && d.title.length <= 70 && d.desc.length >= 70 && d.desc.length <= 175, `title ${d.title.length}, description ${d.desc.length}`);
  check(`${path} images`, d.broken.length === 0 && d.noAlt === 0, d.broken.join());
  check(`${path} JSON-LD`, d.ld.length > 0 && !d.ld.includes("INVALID"));
  check(`${path} anchors`, d.anchors.length === 0, d.anchors.join());
  check(`${path} console`, errors.length === 0, errors.join(" | ").slice(0, 200));
  check(`${path} no raw markup or missing keys`, !/\*\*|\]\(|MISSING_MESSAGE|undefined|\{(n|mesh|um|hair)\}/.test(d.text));
}

const uniq = (k) => { const s = new Map(); for (const [u, d] of pages) s.set(d[k], [...(s.get(d[k]) ?? []), u]); return [...s].filter(([, v]) => v.length > 1); };
check("titles unique", uniq("title").length === 0, JSON.stringify(uniq("title")));
check("descriptions unique", uniq("desc").length === 0, JSON.stringify(uniq("desc").map((x) => x[1])));
let badAlt = 0;
for (const [u, d] of pages) for (const [l, h] of Object.entries(d.alt)) if (l !== "x-default" && (!pages.has(h) || !Object.values(pages.get(h).alt).includes(u))) badAlt++;
check("hreflang reciprocal", badAlt === 0 && [...pages.values()].every((d) => Object.keys(d.alt).length >= 2), badAlt);

const badLinks = [];
for (const l of links) { const r = await fetch(BASE + l, { redirect: "manual" }); if (r.status !== 200) badLinks.push(`${l} ${r.status}`); }
check(`internal links (${links.size})`, badLinks.length === 0, badLinks.join(", "));
for (const p of ["/does-not-exist", "/ar/nope", "/products/unknown", "/blog/unknown"]) check(`404 ${p}`, (await fetch(BASE + p)).status === 404);

// Layout: no sideways scroll at phone, tablet and desktop widths.
const layoutPaths = ["", "/products", "/products/nila-powder", "/products/nila-sabounia", "/guide", "/wholesale", "/private-label", "/quality", "/blog", "/blog/evaluate-nila-powder-quality", "/contact", "/quote", "/faq"];
for (const [w, h] of [[360, 740], [390, 844], [768, 1024], [1024, 768], [1280, 800], [1440, 900]]) {
  await pg.setViewportSize({ width: w, height: h });
  for (const loc of ["", "/fr", "/es", "/ar"]) for (const p of layoutPaths) {
    await pg.goto(BASE + (loc + p || "/"), { waitUntil: "domcontentloaded" });
    const over = await pg.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    check(`${w}px ${loc + p || "/"} fits`, over <= 1, `overflow ${over}`);
  }
}

// Interaction
await pg.setViewportSize({ width: 1280, height: 900 });
await pg.goto(`${BASE}/products`);
await pg.locator("[data-family]").first().waitFor();
await pg.locator("main button[aria-pressed]").nth(2).click();
check("product filter", (await pg.locator("[data-family=raw]:visible").count()) === 0 && (await pg.locator("[data-family=finished]:visible").count()) === 1);
await pg.goto(`${BASE}/`);
await pg.locator("[data-testid=mesh] button", { hasText: /^200$/ }).click();
check("mesh tool", (await pg.locator("[data-testid=mesh]").innerText()).includes("75 µm"));
await pg.goto(`${BASE}/products/nila-stone`);
await pg.getByRole("button", { name: "Add to quote request" }).click();
await pg.goto(`${BASE}/fr/contact`);
check("selection kept on contact page", (await pg.locator("[data-line=nila-stone]").count()) === 1);
await pg.goto(`${BASE}/quote`);
check("selection kept on quote page", (await pg.locator("[data-line=nila-stone]").count()) === 1 && (await pg.locator("[data-testid=count]").innerText()) === "(1)");
await pg.locator("fieldset button", { hasText: "Micronized" }).click();
await pg.getByRole("button", { name: "Send quote request" }).click();
check("empty form is refused", (await pg.locator("[aria-invalid=true]").count()) >= 3 && (await pg.locator("[role=status]").innerText()).length > 0);
await pg.locator("[data-line=nila-stone] input").fill("25");
await pg.fill("[name=name]", "Test Buyer"); await pg.fill("[name=email]", "buyer@example.com"); await pg.fill("[name=country]", "Belgium");
await pg.fill("[name=notes]", "Automated test. Please ignore."); await pg.locator("[name=documents]").first().check(); await pg.locator("[name=privateLabel][value=yes]").check(); await pg.check("[name=consent]");
const [resp] = await Promise.all([pg.waitForResponse("**/api/quote"), pg.getByRole("button", { name: "Send quote request" }).click()]);
await pg.waitForTimeout(300);
const status = await pg.locator("[role=status]").innerText();
if (resp.status() === 200) check("request delivered, success shown", status.startsWith("Your request has been sent") && (await pg.locator("[data-line]").count()) === 0, status);
else {
  check("not configured: no false success", resp.status() === 503 && status.startsWith("Your request was not sent"), `${resp.status()} ${status}`);
  const wa = await pg.locator("[data-testid=failed] a").first().getAttribute("href");
  check("WhatsApp fallback carries the request", decodeURIComponent(wa).includes("nila-stone | 25 kg") && decodeURIComponent(wa).includes("Belgium"));
}
const post = (b) => fetch(`${BASE}/api/quote`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(b) }).then((r) => r.status);
check("API refuses bad data", (await post({ name: "x" })) === 422);

await browser.close();
const passed = results.filter((r) => r[1]).length;
console.log(`\n${passed}/${results.length} checks passed`);
fs.mkdirSync("test-results", { recursive: true });
fs.writeFileSync("test-results/site-test.json", JSON.stringify({ date: new Date().toISOString(), base: BASE, urls: urls.length, checks: results.length, passed, fails }, null, 2));
process.exit(fails.length ? 1 : 0);
