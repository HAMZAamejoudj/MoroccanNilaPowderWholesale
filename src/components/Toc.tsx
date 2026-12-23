import { useTranslations } from "next-intl";
import type { Block } from "@/lib/content";

export function Toc({ blocks }: { blocks: Block[] }) {
  const t = useTranslations("ui");
  const heads = blocks.flatMap((b) => (b.t === "h2" ? [b] : []));
  if (heads.length < 3) return <div className="hidden lg:block" />;
  return (
    <nav aria-label={t("toc")} className="lg:sticky lg:top-28 lg:max-h-[calc(100vh-9rem)] lg:self-start lg:overflow-y-auto">
      <p className="font-semibold text-nila">{t("toc")}</p>
      <ol className="mt-3 space-y-2 border-s border-line text-[.92rem] leading-snug">
        {heads.map((h) => <li key={h.id}><a href={`#${h.id}`} className="-ms-px block border-s-2 border-transparent ps-4 hover:border-nila hover:text-nila">{h.text}</a></li>)}
      </ol>
    </nav>
  );
}
