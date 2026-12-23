# Final implementation report

22 December 2026. Not deployed. All pages set to `noindex`.

## Built

- 120 public URLs: 30 pages in English, French, Spanish and Arabic (RTL).
- Homepage with 18 sections, catalogue with filter, 5 product pages, guide, wholesale, private label, quality, about, 12 articles, FAQ, contact, quote builder, privacy, terms.
- Particle-size tool drawn to scale.
- Quote builder: products, quantity, packaging, private label, destination, documents, notes. The list survives page and language changes.
- Form delivery through SMTP or Web3Forms. If neither is configured, or delivery fails, the visitor is told so and gets WhatsApp and email buttons with the full request filled in.
- New visual identity: Manrope and IBM Plex Sans Arabic, your palette, real photographs, flat layout.

Of the three suggested typefaces Manrope was chosen: it is clear in tables and figures, and DM Sans is already used on a sister site.

## Tests actually run

| Test | Result |
|---|---|
| Production build, TypeScript, ESLint | Pass |
| `scripts/site-test.mjs` on all 120 URLs: status, language, H1, canonical, metadata, images, JSON-LD, console errors, hreflang, internal links, 404s | Pass |
| No sideways scroll: 13 pages × 4 languages × 6 widths (360 to 1440 px) | Pass |
| Product filter, particle tool, quote builder, form validation | Pass |
| Unconfigured form shows no false success | Pass |
| Form delivery to a local test mail server, from the Arabic page | Pass |
| Accessibility (axe) on 11 pages, desktop and phone | No violations after fixes |

Total: 1,528 automated checks. Browser: Chromium only.

**Not tested:** Safari and Firefox, real phones, Web3Forms, your real mail server, Lighthouse, Google's rich results tool, load.

## Differences from the brief

- Product pages: 5, not 9. The others could not be confirmed.
- Word targets missed on most pages: see CONTENT-QUALITY-AUDIT.md.
- Product schema left out: see KEYWORD-INTENT-MAP.md.
- Photographs are browser captures. Please send originals.
- Translations have had no native review.

## Owner checklist

**First**
- [ ] Laboratory test of stone, blue powder and indigo powder (NILA-MATERIAL-IDENTITY-REPORT.md).
- [ ] Which site leads on Nila (DOORWAY-RISK-REMEDIATION.md).
- [ ] Correct the page on moroccanorganica.com that recommends two competitors.

**Facts to confirm** (shown on the site as "published by our group")
- [ ] 5 kg bulk minimum and 50 labelled pieces; the live site said 25 kg.
- [ ] Pack sizes in `src/data/products.ts`.
- [ ] Samples, retained samples, batch numbers and certificate of origin are really offered.
- [ ] INCI lists of mask and Sabounia; almond oil in Sabounia (allergen).
- [ ] Indigo: green leaf or blue pigment? Growing country?
- [ ] Legal company name, RC and ICE.

**Photographs**
- [ ] Originals of the current photographs, and proof that you own them.
- [ ] Real pictures of the Sabounia jar, mask jar, mask pail, soap pail and indigo leaf.

**Launch**
- [ ] Mail settings, then one real test of the quote and contact forms.
- [ ] Native review of FR, ES and AR. Legal review of privacy and terms.
- [ ] A platform rate limit on `/api/quote`.
- [ ] `ALLOW_INDEXING=true` only after the domain decision; then submit the sitemap.
