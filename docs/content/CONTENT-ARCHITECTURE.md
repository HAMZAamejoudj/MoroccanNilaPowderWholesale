# Content architecture

| Page | Path (EN) | One job |
|---|---|---|
| Home | `/` | Explain the specialism and route buyers |
| Products | `/products` | Compare the five products and choose |
| Product ×5 | `/products/...` | Everything needed to specify one product |
| Guide | `/guide` | Broad reference: "what is Moroccan Nila" |
| Wholesale | `/wholesale` | How a bulk order works |
| Private label | `/private-label` | How your own brand works |
| Quality | `/quality` | Which evidence to ask for |
| Journal | `/blog` + 12 articles | One technical question each |
| FAQ, About, Contact, Quote, Privacy, Terms | | Service pages |

French, Spanish and Arabic use the same paths under `/fr`, `/es`, `/ar`. Path words stay in English so that links stay stable; only the prefix changes.

## Where to edit

- Long text: `src/content/<language>/*.md`. The small Markdown dialect is described at the top of `src/lib/content.ts`.
- Short text, homepage, forms: `src/messages/<language>.json`.
- Products, pack sizes, images: `src/data/products.ts`. Company facts: `src/data/business.ts`.
- After any edit run `npm run audit:content`. It fails if a translation loses a heading, table row, link or question, and it prints numbers that differ.

## Adding a product

Add one entry in `products.ts`, its names in the four message files, and one `.md` file per language. Page, index, sitemap, hreflang and footer update by themselves. Quote-builder lines are in `src/lib/quote.ts`.
