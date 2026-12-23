"use client";
import { Check, ChevronDown, Globe, Menu, X } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import NextLink from "next/link";
import { useEffect, useRef, useState } from "react";
import { Link, usePathname } from "@/i18n/navigation";
import { localeNames, routing } from "@/i18n/routing";
import { localePath } from "@/lib/paths";
import { useQuote } from "./QuoteStore";

const nav = [["products", "/products"], ["guide", "/guide"], ["wholesale", "/wholesale"], ["privateLabel", "/private-label"], ["quality", "/quality"], ["blog", "/blog"]] as const;

export function Mark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden className={className}>
      <path d="M4 20 10 6l12-3 7 11-5 13-14 2z" fill="currentColor" />
      <path d="m10 6 6 11 13-3M16 17l-6 12M16 17 4 20" fill="none" stroke="var(--mark-line, #f4f0e8)" strokeWidth="1.1" />
    </svg>
  );
}

/** `partial` maps a path to the languages it exists in, for articles not yet translated. */
export function Header({ partial }: { partial: Record<string, string[]> }) {
  const t = useTranslations("nav");
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const { lines } = useQuote();
  const active = (href: string) => pathname === href || pathname.startsWith(href + "/");
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/95 backdrop-blur-sm">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-white focus:p-3">{t("skip")}</a>
      <div className="wrap flex h-[4.5rem] items-center justify-between gap-4 lg:gap-6">
        <Link href="/" onClick={() => setOpen(false)} className="flex shrink-0 items-center gap-3 text-nila">
          <Mark className="size-9" />
          <span className="leading-none"><span className="block text-[1.12rem] font-bold tracking-tight">Moroccan Nila</span><span className="mt-1 block text-[.8rem] text-ink/75">Powder Wholesale</span></span>
        </Link>
        <nav aria-label={t("main")} className="hidden items-center gap-6 text-[.95rem] font-medium xl:flex">
          {nav.map(([k, h]) => <Link key={k} href={h} aria-current={active(h) ? "page" : undefined} className="whitespace-nowrap border-b-2 border-transparent py-1 transition-colors hover:text-nila aria-[current=page]:border-sand aria-[current=page]:text-nila">{t(k)}</Link>)}
        </nav>
        <div className="flex shrink-0 items-center gap-2.5">
          <div className="hidden md:block"><Lang partial={partial} pathname={pathname} /></div>
          <Link href="/quote" className="btn btn-solid hidden !min-h-10 !px-4 !py-2 text-[.92rem] whitespace-nowrap sm:inline-flex">{t("quote")}{lines.length > 0 && <span className="tabular-nums" data-testid="count">({lines.length})</span>}</Link>
          <button type="button" className="grid size-10 place-items-center border border-line text-nila transition-colors hover:bg-soft xl:hidden" aria-expanded={open} aria-controls="menu" aria-label={t(open ? "close" : "menu")} onClick={() => setOpen(!open)}>
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>
      {open && (
        <div id="menu" className="max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-line bg-paper xl:hidden">
          <nav aria-label={t("main")} className="wrap py-4">
            {[...nav, ["about", "/about"], ["faq", "/faq"], ["contact", "/contact"]].map(([k, h]) => (
              <Link key={k} href={h} onClick={() => setOpen(false)} className="block border-b border-line py-3.5 text-lg font-semibold text-nila">{t(k)}</Link>
            ))}
            <div className="space-y-4 py-5">
              <Lang partial={partial} pathname={pathname} variant="inline" />
              <Link href="/quote" onClick={() => setOpen(false)} className="btn btn-solid w-full sm:hidden">{t("quote")}{lines.length > 0 && ` (${lines.length})`}</Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

function Lang({ partial, pathname, variant = "dropdown" }: { partial: Record<string, string[]>; pathname: string; variant?: "dropdown" | "inline" }) {
  const locale = useLocale();
  const t = useTranslations("nav");
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  if (variant === "inline") {
    return (
      <ul aria-label={t("language")} className="grid grid-cols-2 gap-2 text-[.92rem] font-medium">
        {routing.locales.map((l) => {
          const exists = !partial[pathname] || partial[pathname].includes(l);
          const current = l === locale;
          return (
            <li key={l}>
              <NextLink
                href={localePath(l, exists ? pathname : "/blog")}
                hrefLang={l}
                lang={l}
                aria-current={current ? "true" : undefined}
                className={`flex items-center justify-between border px-3 py-2.5 transition-colors ${current ? "border-nila bg-nila text-white" : "border-line bg-paper text-ink hover:border-nila hover:text-nila"}`}
              >
                <span>{localeNames[l]}</span>
                <span className={`text-[.78rem] font-semibold uppercase ${current ? "text-white/80" : "text-ink/55"}`}>{l}</span>
              </NextLink>
            </li>
          );
        })}
      </ul>
    );
  }

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        aria-label={t("language")}
        aria-expanded={open}
        aria-haspopup="menu"
        onClick={() => setOpen((v) => !v)}
        className="flex h-10 items-center gap-2 border border-line bg-paper px-3 text-[.88rem] font-semibold text-ink transition-colors hover:border-nila hover:text-nila"
      >
        <Globe className="size-4 text-mineral" aria-hidden />
        <span className="uppercase">{locale}</span>
        <ChevronDown className={`size-3.5 text-ink/60 transition-transform ${open ? "rotate-180" : ""}`} aria-hidden />
      </button>
      {open && (
        <ul role="menu" aria-label={t("language")} className="absolute end-0 top-full z-50 mt-2 min-w-44 border border-line bg-paper p-1.5 shadow-lg">
          {routing.locales.map((l) => {
            const exists = !partial[pathname] || partial[pathname].includes(l);
            const current = l === locale;
            return (
              <li key={l} role="none">
                <NextLink
                  role="menuitem"
                  href={localePath(l, exists ? pathname : "/blog")}
                  hrefLang={l}
                  lang={l}
                  aria-current={current ? "true" : undefined}
                  onClick={() => setOpen(false)}
                  className={`flex items-center justify-between gap-3 px-3 py-2 text-[.9rem] transition-colors ${current ? "bg-soft font-semibold text-nila" : "text-ink hover:bg-soft/70 hover:text-nila"}`}
                >
                  <span>{localeNames[l]}</span>
                  <span className="flex items-center gap-1.5">
                    <span className="text-[.75rem] font-semibold uppercase text-ink/50">{l}</span>
                    {current && <Check className="size-3.5 text-nila" aria-hidden />}
                  </span>
                </NextLink>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
