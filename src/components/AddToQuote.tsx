"use client";
import { Check } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import type { LineKey } from "@/lib/quote";
import { useQuote } from "./QuoteStore";

export function AddToQuote({ product }: { product: LineKey }) {
  const t = useTranslations("quote");
  const { lines, add } = useQuote();
  const added = lines.some((l) => l.product === product);
  return added ? (
    <Link href="/quote" className="btn btn-solid"><Check aria-hidden className="size-5" strokeWidth={2} />{t("added")}</Link>
  ) : (
    <button type="button" className="btn btn-solid" onClick={() => add(product)}>{t("add")}</button>
  );
}
