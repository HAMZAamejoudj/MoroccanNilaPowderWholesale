import { Plus } from "lucide-react";
import { Rich } from "./Rich";

export function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="border-t border-line">
      {items.map((it) => (
        <details key={it.q} className="group border-b border-line">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5 text-[1.08rem] font-semibold leading-snug text-nila">
            <span>{it.q}</span>
            <Plus aria-hidden className="mt-0.5 size-5 shrink-0 transition-transform duration-200 group-open:rotate-45" strokeWidth={1.75} />
          </summary>
          <p className="max-w-3xl pb-6 pe-10"><Rich text={it.a} /></p>
        </details>
      ))}
    </div>
  );
}
