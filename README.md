# MoroccanNilaPowderWholesale.com

Next.js 16 (App Router), TypeScript, Tailwind CSS 4, next-intl. English, French, Spanish and Arabic (RTL).

## Run

```
npm install
npm run dev          # http://localhost:3000
npm run build && npm start
```

## Check

```
npm run typecheck
npm run lint
npm run audit:content   # word counts and translation parity
npm run test:site       # needs a running production server and Chrome
```

## Before launch

1. Read `docs/FINAL-IMPLEMENTATION-REPORT.md`, above all the owner checklist.
2. Copy `.env.example` to `.env.local` (or set the variables on Vercel) and configure form delivery.
3. Decide the lead domain (`docs/seo/DOORWAY-RISK-REMEDIATION.md`), then set `ALLOW_INDEXING=true`.
