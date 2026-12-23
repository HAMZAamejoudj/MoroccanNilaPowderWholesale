import { Rich } from "./Rich";

export function DataTable({ rows, label }: { rows: string[][]; label: string }) {
  const [head, ...body] = rows;
  return (
    <div className="overflow-x-auto" tabIndex={0} role="region" aria-label={label}>
      <table className="tbl">
        <thead><tr>{head.map((c, i) => (c ? <th key={i} scope="col"><Rich text={c} /></th> : <td key={i} />))}</tr></thead>
        <tbody>
          {body.map((r, i) => (
            <tr key={i}>{r.map((c, j) => (j === 0 ? <th key={j} scope="row"><Rich text={c} /></th> : <td key={j} data-label={head[j].replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/\*/g, "")}><Rich text={c} /></td>))}</tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
