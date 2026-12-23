"use client";
import { X } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useRef, useState } from "react";
import { Link } from "@/i18n/navigation";
import { business, waLink } from "@/data/business";
import { documentKeys, inquirySchema, inquiryText, lineKeys, packagingKeys, type Inquiry, type Line, type LineKey } from "@/lib/quote";
import { useQuote } from "./QuoteStore";

type Status = "idle" | "sending" | "sent" | "invalid" | "rate" | "failed";

export function QuoteForm({ kind }: { kind: Inquiry["kind"] }) {
  const t = useTranslations("quote");
  const locale = useLocale();
  const { lines, add, update, remove, clear } = useQuote();
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<string[]>([]);
  const [fallback, setFallback] = useState("");
  const msg = useRef<HTMLDivElement>(null);
  const isQuote = kind === "quote";
  const has = (f: string) => errors.includes(f);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const s = (k: string) => String(fd.get(k) ?? "");
    const data = {
      kind, locale, lines, name: s("name"), company: s("company"), email: s("email"), phone: s("phone"), country: s("country"),
      privateLabel: s("privateLabel") || "no", documents: fd.getAll("documents"), notes: s("notes"), consent: fd.get("consent") === "on", website: s("website"),
    };
    const parsed = inquirySchema.safeParse(data);
    if (!parsed.success) {
      const bad = [...new Set(parsed.error.issues.map((i) => String(i.path[0])))];
      setErrors(bad);
      setStatus("invalid");
      const el = bad.map((b) => form.elements.namedItem(b)).find((x) => x instanceof HTMLElement);
      if (el instanceof HTMLElement) el.focus(); else msg.current?.focus();
      return;
    }
    setErrors([]);
    setStatus("sending");
    setFallback(inquiryText(parsed.data));
    try {
      const r = await fetch("/api/quote", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(parsed.data) });
      const j = await r.json().catch(() => null);
      if (r.ok && j?.ok === true) { setStatus("sent"); clear(); form.reset(); }
      else setStatus(r.status === 422 ? "invalid" : r.status === 429 ? "rate" : "failed");
    } catch { setStatus("failed"); }
    requestAnimationFrame(() => msg.current?.focus());
  }

  const field = (name: string, o: { type?: string; required?: boolean; auto?: string } = {}) => (
    <div>
      <label className="label" htmlFor={`${kind}-${name}`}>{t(`f.${name}`)}{o.required && <span aria-hidden> *</span>}</label>
      <input id={`${kind}-${name}`} name={name} type={o.type ?? "text"} required={o.required} autoComplete={o.auto} className="field" dir={o.type === "email" || o.type === "tel" ? "ltr" : undefined} aria-invalid={has(name)} aria-describedby={has(name) ? `${kind}-${name}-e` : undefined} />
      {has(name) && <p id={`${kind}-${name}-e`} className="mt-1 text-[.9rem] text-[#8f2a17]">{t(`e.${name}`)}</p>}
    </div>
  );

  return (
    <form onSubmit={submit} noValidate className="space-y-14">
      {(isQuote || lines.length > 0) && (
        <fieldset>
          <legend className="h-md font-semibold tracking-tight text-nila">{t(isQuote ? "step1" : "selected")}</legend>
          {isQuote && (
            <div className="mt-5 flex flex-wrap gap-2">
              {lineKeys.map((k) => {
                const on = lines.some((l) => l.product === k);
                return (
                  <button key={k} type="button" aria-pressed={on} onClick={() => (on ? remove(lines.findIndex((l) => l.product === k)) : add(k))}
                    className="min-h-11 border border-[#9a9184] bg-white px-4 py-2 text-[.97rem] font-semibold text-nila transition-colors hover:border-nila aria-pressed:border-nila aria-pressed:bg-nila aria-pressed:text-white">
                    {t(`p.${k}`)}
                  </button>
                );
              })}
            </div>
          )}
          {isQuote && has("lines") && <p className="mt-3 text-[#8f2a17]">{t("e.lines")}</p>}
          {isQuote && <p className="mt-4 max-w-2xl text-[.95rem] text-ink/80">{t("requestNote")}</p>}
          <ul className="mt-6 border-t border-line">
            {lines.map((l, i) => <LineRow key={l.product} l={l} i={i} update={update} remove={remove} />)}
          </ul>
        </fieldset>
      )}

      {isQuote && (
        <fieldset>
          <legend className="h-md font-semibold tracking-tight text-nila">{t("step2")}</legend>
          <div className="mt-6 grid gap-8 md:grid-cols-2">
            <div role="radiogroup" aria-label={t("pl")}>
              <p className="label">{t("pl")}</p>
              {(["no", "yes", "unsure"] as const).map((v) => (
                <label key={v} className="flex min-h-10 items-center gap-3"><input type="radio" name="privateLabel" value={v} defaultChecked={v === "no"} className="size-5 accent-nila" />{t(`pl_${v}`)}</label>
              ))}
            </div>
            <div role="group" aria-label={t("docs")}>
              <p className="label">{t("docs")}</p>
              {documentKeys.map((v) => (
                <label key={v} className="flex min-h-10 items-center gap-3"><input type="checkbox" name="documents" value={v} className="size-5 shrink-0 accent-nila" />{t(`d.${v}`)}</label>
              ))}
            </div>
          </div>
        </fieldset>
      )}

      <fieldset>
        <legend className="h-md font-semibold tracking-tight text-nila">{t(isQuote ? "step3" : "details")}</legend>
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {field("name", { required: true, auto: "name" })}
          {field("company", { auto: "organization" })}
          {field("email", { type: "email", required: true, auto: "email" })}
          {field("phone", { type: "tel", auto: "tel" })}
          {field("country", { required: true, auto: "country-name" })}
        </div>
        <div className="mt-5">
          <label className="label" htmlFor={`${kind}-notes`}>{t(isQuote ? "f.notes" : "f.message")}{!isQuote && <span aria-hidden> *</span>}</label>
          <textarea id={`${kind}-notes`} name="notes" rows={5} maxLength={4000} className="field" aria-invalid={has("notes")} />
          {has("notes") && <p className="mt-1 text-[.9rem] text-[#8f2a17]">{t("e.notes")}</p>}
        </div>
        <div aria-hidden className="absolute -start-[9999px] h-0 overflow-hidden"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
        <label className="mt-5 flex items-start gap-3">
          <input type="checkbox" name="consent" required className="mt-1 size-5 shrink-0 accent-nila" aria-invalid={has("consent")} />
          <span>{t.rich("consent", { a: (c) => <Link href="/privacy" className="link">{c}</Link> })}</span>
        </label>
        {has("consent") && <p className="mt-1 text-[.9rem] text-[#8f2a17]">{t("e.consent")}</p>}
      </fieldset>

      <div>
        <button type="submit" className="btn btn-solid" disabled={status === "sending"}>{t(status === "sending" ? "sending" : isQuote ? "send" : "sendMessage")}</button>
        <div ref={msg} tabIndex={-1} role="status" className="mt-5 outline-none">
          {status === "sent" && <p className="border-s-4 border-nila bg-soft px-5 py-4">{t("sent")}</p>}
          {status === "invalid" && <p className="border-s-4 border-[#a3341f] bg-white px-5 py-4">{t("invalid")}</p>}
          {status === "rate" && <p className="border-s-4 border-[#a3341f] bg-white px-5 py-4">{t("rate")}</p>}
          {status === "failed" && (
            <div className="border-s-4 border-[#a3341f] bg-white px-5 py-4" data-testid="failed">
              <p>{t("failed")}</p>
              <p className="mt-4 flex flex-wrap gap-3">
                <a className="btn btn-solid" href={waLink(fallback)} target="_blank" rel="noopener">{t("viaWa")}</a>
                <a className="btn btn-line" href={`mailto:${business.email}?subject=${encodeURIComponent("Nila inquiry")}&body=${encodeURIComponent(fallback)}`}>{t("viaMail")}</a>
              </p>
            </div>
          )}
        </div>
      </div>
    </form>
  );
}

function LineRow({ l, i, update, remove }: { l: Line; i: number; update: (i: number, p: Partial<Line>) => void; remove: (i: number) => void }) {
  const t = useTranslations("quote");
  const name = t(`p.${l.product as LineKey}`);
  return (
    <li className="grid grid-cols-[1fr_auto] items-end gap-4 border-b border-line py-5 md:grid-cols-[1.3fr_1fr_1.4fr_auto]" data-line={l.product}>
      <p className="col-span-2 self-center font-semibold text-nila md:col-span-1">{name}</p>
      <div className="col-span-2 flex md:col-span-1">
        <label className="flex-1"><span className="label">{t("quantity")}</span>
          <input className="field" inputMode="decimal" maxLength={20} value={l.quantity} onChange={(e) => update(i, { quantity: e.target.value })} /></label>
        <label className="w-24"><span className="label sr-only">{t("unit")}</span>
          <select aria-label={t("unit")} className="field mt-[1.95rem] border-s-0" value={l.unit} onChange={(e) => update(i, { unit: e.target.value as Line["unit"] })}>
            <option value="kg">{t("kg")}</option><option value="pcs">{t("pcs")}</option>
          </select></label>
      </div>
      <label><span className="label">{t("packaging")}</span>
        <select className="field" value={l.packaging} onChange={(e) => update(i, { packaging: e.target.value as Line["packaging"] })}>
          {packagingKeys.map((k) => <option key={k} value={k}>{t(`k.${k}`)}</option>)}
        </select></label>
      <button type="button" onClick={() => remove(i)} aria-label={`${t("remove")}: ${name}`} className="grid size-12 place-items-center border border-line text-nila hover:border-nila"><X aria-hidden className="size-5" /></button>
    </li>
  );
}
