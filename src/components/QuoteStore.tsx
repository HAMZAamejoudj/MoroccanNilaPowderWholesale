"use client";
import { createContext, useCallback, useContext, useMemo, useSyncExternalStore } from "react";
import type { Line, LineKey } from "@/lib/quote";

const KEY = "nila-quote";
const EMPTY: Line[] = [];
let memory: Line[] | null = null;
const listeners = new Set<() => void>();

function read(): Line[] {
  if (memory) return memory;
  try {
    const v = JSON.parse(localStorage.getItem(KEY) ?? "[]");
    memory = Array.isArray(v) ? v.slice(0, 12) : [];
  } catch {
    memory = [];
  }
  return memory;
}
function write(next: Line[]) {
  memory = next;
  try { localStorage.setItem(KEY, JSON.stringify(next)); } catch { /* private mode: keep the list in memory */ }
  listeners.forEach((l) => l());
}
const subscribe = (l: () => void) => { listeners.add(l); return () => listeners.delete(l); };

type Store = { lines: Line[]; add: (p: LineKey) => void; update: (i: number, patch: Partial<Line>) => void; remove: (i: number) => void; clear: () => void };
const Ctx = createContext<Store | null>(null);

export function QuoteProvider({ children }: { children: React.ReactNode }) {
  const lines = useSyncExternalStore(subscribe, read, () => EMPTY);
  const add = useCallback((product: LineKey) => {
    const cur = read();
    if (cur.some((l) => l.product === product) || cur.length >= 12) return;
    write([...cur, { product, quantity: "", unit: "kg", packaging: "advise" }]);
  }, []);
  const update = useCallback((i: number, patch: Partial<Line>) => write(read().map((l, n) => (n === i ? { ...l, ...patch } : l))), []);
  const remove = useCallback((i: number) => write(read().filter((_, n) => n !== i)), []);
  const clear = useCallback(() => write([]), []);
  const value = useMemo(() => ({ lines, add, update, remove, clear }), [lines, add, update, remove, clear]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
export const useQuote = () => {
  const c = useContext(Ctx);
  if (!c) throw new Error("useQuote needs QuoteProvider");
  return c;
};
