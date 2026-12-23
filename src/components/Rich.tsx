import { Fragment, type ReactNode } from "react";
import { Link } from "@/i18n/navigation";

/** Inline **bold**, *italic* and [links](/path). */
export function Rich({ text }: { text: string }) {
  const out: ReactNode[] = [];
  const re = /\*\*(.+?)\*\*|\*(.+?)\*|\[([^\]]+)\]\(([^)]+)\)/g;
  let last = 0;
  for (const m of text.matchAll(re)) {
    if (m.index > last) out.push(text.slice(last, m.index));
    if (m[1]) out.push(<strong className="font-semibold text-nila">{m[1]}</strong>);
    else if (m[2]) out.push(<em>{m[2]}</em>);
    else if (m[4].startsWith("/")) out.push(<Link className="link" href={m[4]}>{m[3]}</Link>);
    else out.push(<a className="link" href={m[4]} rel="noopener" target={m[4].startsWith("http") ? "_blank" : undefined}>{m[3]}</a>);
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return <>{out.map((n, i) => <Fragment key={i}>{n}</Fragment>)}</>;
}
