import nodemailer from "nodemailer";
import { NextResponse } from "next/server";
import { business } from "@/data/business";
import { inquirySchema, inquiryText } from "@/lib/quote";

export const runtime = "nodejs";

// Best-effort limiter per server instance. Add a platform rule for stronger protection.
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60_000);
  recent.push(now);
  if (hits.size > 5000) hits.clear();
  hits.set(ip, recent);
  return recent.length > 8;
}

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "local";
  if (limited(ip)) return NextResponse.json({ ok: false, error: "rate" }, { status: 429 });

  const parsed = inquirySchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: "invalid", fields: parsed.error.issues.map((i) => i.path.join(".")) }, { status: 422 });
  }
  const d = parsed.data;
  if (d.website) return NextResponse.json({ ok: false, error: "invalid" }, { status: 422 });

  const to = process.env.INQUIRY_TO || business.email;
  const subject = `Nila ${d.kind}: ${d.company || d.name} (${d.country})`.replace(/[\r\n]+/g, " ");
  const text = inquiryText(d);

  try {
    if (process.env.SMTP_HOST) {
      const port = Number(process.env.SMTP_PORT || 587);
      const transport = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port,
        secure: port === 465,
        auth: process.env.SMTP_USER ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS } : undefined,
      });
      await transport.sendMail({ from: process.env.INQUIRY_FROM || to, to, replyTo: { name: d.name, address: d.email }, subject, text });
      return NextResponse.json({ ok: true });
    }
    if (process.env.WEB3FORMS_ACCESS_KEY) {
      const r = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ access_key: process.env.WEB3FORMS_ACCESS_KEY, subject, from_name: d.name, replyto: d.email, email: d.email, message: text }),
      });
      const j = await r.json().catch(() => null);
      if (r.ok && j?.success) return NextResponse.json({ ok: true });
      throw new Error(`Web3Forms answered ${r.status}`);
    }
  } catch (e) {
    console.error("Inquiry delivery failed:", e instanceof Error ? e.message : e);
    return NextResponse.json({ ok: false, error: "delivery" }, { status: 502 });
  }
  // Nothing is configured: say so. Never report a success that did not happen.
  return NextResponse.json({ ok: false, error: "unconfigured" }, { status: 503 });
}
