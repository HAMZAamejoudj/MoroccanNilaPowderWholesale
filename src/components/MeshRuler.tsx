"use client";
import { useTranslations } from "next-intl";
import { useState } from "react";

/** Nominal openings from the ASTM E11 sieve series, in micrometres. */
const sieves = [[60, 250], [80, 180], [100, 150], [140, 106], [200, 75], [270, 53], [325, 45], [400, 38]] as const;
const HAIR = 70; // typical human hair, for scale

export function MeshRuler() {
  const t = useTranslations("mesh");
  const [i, setI] = useState(6);
  const [mesh, um] = sieves[i];
  return (
    <div className="border border-line bg-white" data-testid="mesh">
      <div className="grid gap-8 p-6 md:grid-cols-[1.1fr_1fr] md:p-10">
        <div className="flex flex-col">
          <p className="font-semibold text-nila">{t("pick")}</p>
          <div className="mt-4 grid grid-cols-4 gap-2" role="group" aria-label={t("pick")}>
            {sieves.map(([m], n) => (
              <button key={m} type="button" aria-pressed={n === i} onClick={() => setI(n)}
                className="min-h-11 border border-line font-semibold tabular-nums text-nila transition-colors hover:border-nila aria-pressed:border-nila aria-pressed:bg-nila aria-pressed:text-white">
                {m}
              </button>
            ))}
          </div>
          <p className="mt-8 flex flex-wrap items-baseline gap-x-3 text-nila" aria-live="polite">
            <span className="text-[clamp(2.6rem,5vw,4rem)] font-semibold leading-none tracking-tight tabular-nums" dir="ltr">{um} µm</span>
            <span>{t("opening", { mesh })}</span>
          </p>
          <p className="mt-4 max-w-md">{t("explain", { mesh, um })}</p>
        </div>
        <div>
          <svg viewBox="0 0 320 300" className="w-full" role="img" aria-label={t("svg", { mesh, um, hair: HAIR })}>
            <g fill="none" stroke="#d5cbbb">{sieves.map(([m, u]) => <rect key={m} x={20} y={270 - u} width={u} height={u} />)}</g>
            <rect x={20} y={270 - um} width={um} height={um} fill="#263f68" style={{ transition: "all .25s" }} />
            <circle cx={284} cy={270 - HAIR / 2} r={HAIR / 2} fill="#c5a783" />
          </svg>
          <p className="mt-1 text-[.88rem] text-ink/75">{t("key", { hair: HAIR })}</p>
        </div>
      </div>
    </div>
  );
}
