"use client";
import { useState } from "react";

const keys = ["all", "raw", "finished"] as const;

export function FamilyFilter({ labels, children }: { labels: Record<(typeof keys)[number] | "group", string>; children: React.ReactNode }) {
  const [f, setF] = useState<(typeof keys)[number]>("all");
  return (
    <div className={f === "raw" ? "[&_[data-family=finished]]:hidden" : f === "finished" ? "[&_[data-family=raw]]:hidden" : ""}>
      <div role="group" aria-label={labels.group} className="mb-8 flex flex-wrap gap-2">
        {keys.map((k) => (
          <button key={k} type="button" aria-pressed={f === k} onClick={() => setF(k)} className="min-h-11 border border-nila px-5 font-semibold text-nila transition-colors hover:bg-soft aria-pressed:bg-nila aria-pressed:text-white">{labels[k]}</button>
        ))}
      </div>
      {children}
    </div>
  );
}
