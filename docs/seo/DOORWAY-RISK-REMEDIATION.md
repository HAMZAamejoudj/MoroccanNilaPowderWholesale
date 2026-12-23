# Doorway risk and remediation

Reference: [Google spam policies](https://developers.google.com/search/docs/essentials/spam-policies). Doorway abuse includes several sites that differ slightly and all target the same searches or funnel users to one place. The same page covers scaled content abuse: many pages made mainly for ranking.

## Assessment

**Risk today: high if this site is simply indexed next to the others. Acceptable if it becomes the group's one Nila site.**

- An exact-match domain, same owner, same contact, same products and same photographs as at least three other sites: this matches the pattern Google describes.
- A new design and new text do not change that.
- What does count: this site answers questions the others do not (identity tests, particle size to scale, dilution test, document meaning, per-batch status, Nila-only quotation), and it does not send users elsewhere to finish.
- 120 pages published in one day in four languages can look like scaled content. Human review by someone who knows your product is important before indexing.

## Decision for the owner

| Option | Result |
|---|---|
| **A. This site leads on Nila (recommended if you will supply test results and photographs)** | The others keep one short product entry each and link here where it helps a reader |
| B. moroccanorganica.com leads | Move the best articles there and point this domain to that section |
| C. Leave all as they are | Not recommended |

## If you choose A

1. moroccanorganica.com: fix or remove `/organica/blue-nila-powder` (it recommends competitors), merge it with `/organica/moroccan-nila-powder`, and reduce the three wholesale-sourcing posts to one.
2. moroccanskinecare.com: shorten the wholesale page and remove the leaf INCI and CAS until tested.
3. moroccanbeautywholesale.com: keep its benefits page, since it serves consumers. This guide serves buyers.
4. moroccanorganicproducts.com: keep the short format page and link its "specialist site" sentence here.
5. Do not add Nila pages to further domains.
6. Release in steps: EN and FR first, then ES and AR after native review.

Nothing was changed on any other site, and no redirect was created. Those steps need your approval.

## Safeguard in the code

Every page carries `noindex` until `ALLOW_INDEXING=true` is set on the production host. Set it only after this decision.
