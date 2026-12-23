import type { ImageKey } from "@/data/products";
import type { Block } from "@/lib/content";
import { DataTable } from "./DataTable";
import { Faq } from "./Faq";
import { Figure } from "./Figure";
import { MeshRuler } from "./MeshRuler";
import { Rich } from "./Rich";

export function Blocks({ blocks }: { blocks: Block[] }) {
  // Name each table after the heading above it, for screen readers.
  const headingBefore = (i: number) => {
    const h = blocks.slice(0, i).findLast((b) => b.t === "h2" || b.t === "h3");
    return h && "text" in h ? h.text : "";
  };
  return (
    <div className="prose">
      {blocks.map((b, i) => {
        switch (b.t) {
          case "h2": return <h2 key={i} id={b.id}>{b.text}</h2>;
          case "h3": return <h3 key={i} id={b.id}>{b.text}</h3>;
          case "p": return <p key={i}><Rich text={b.text} /></p>;
          case "note": return <p key={i} className="border-s-4 border-sand bg-soft px-5 py-4"><Rich text={b.text} /></p>;
          case "ul": return <ul key={i}>{b.items.map((x, j) => <li key={j}><Rich text={x} /></li>)}</ul>;
          case "ol": return (
            <ol key={i}>
              {b.items.map((x, j) => (
                <li key={j} className="flex gap-5 border-t border-line pt-3 pb-1">
                  <span aria-hidden className="w-6 shrink-0 text-lg font-semibold tabular-nums text-mineral">{j + 1}</span>
                  <span><Rich text={x} /></span>
                </li>
              ))}
            </ol>
          );
          case "table": return <DataTable key={i} rows={b.rows} label={headingBefore(i)} />;
          case "faq": return <Faq key={i} items={b.items} />;
          case "fig": return <Figure key={i} k={b.key as ImageKey} className="max-w-[44rem] pt-3" imgClass="max-h-[30rem]" sizes="(min-width: 768px) 44rem, 100vw" />;
          case "mesh": return <MeshRuler key={i} />;
        }
      })}
    </div>
  );
}
