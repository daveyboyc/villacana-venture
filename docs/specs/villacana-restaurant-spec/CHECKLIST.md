# Implementation checklist

Layout review gate. Do not merge either pull request from this round.

## A — layout greybox (`spec/restaurant-interiors`)

- [x] Read the spec, both concept boards, and AGENTS.md. Boards treated as illustrations.
- [x] Reuse `6364501UF1366S` part5 / part6 / part4. No second shell. No registry footprint move.
- [x] 90 Miles and Enrique’s greyboxes inside the shell, with fitted sizes recorded as inferred.
- [x] Doors the player radius can pass. 90 Miles street door left uncut and recorded.
- [x] Terrace is the existing roof, with rails. Patio wall rules not applied.
- [x] One floor surface per room. No floor stacked on the terrace.
- [x] Anchor contract `data/restaurant_anchor_contract.json` (version 0.2.0, owner extents).
- [x] Top-down plan: `docs/reviews/restaurant-interiors/floorplan.svg` and `restaurantPlan=1` in Inspect.
- [x] Inspect screenshots at 390×844 and desktop. Paths in EVALUATION.md. Plan views show both rooms; the terrace door and the Enrique corridor are visible; Show details adds the table and stool proxies.
- [x] `scripts/test_restaurant_interiors.cjs` and `scripts/check_restaurant_contract.py`.
- [ ] Owner review of the layout in Inspect (Layout and Show details).

## B — shared props (`feature/villacana-restaurant-assets`)

- [x] Contract bytes match the layout branch.
- [x] Shared table, chair, stool, rail module, window bay, door bay, planter, and four material swatches.
- [x] No scene-registry edits (`slice.ts`, pool JSON, shell module).
- [ ] Venue-specific bar, piano, pendants and materials fitted onto the anchors. Blocked on layout approval.

## Held for after approval

- [ ] Solved-camera measurement of the interiors, if photos exist to support it.
- [ ] Decision on the missing 90 Miles street door and on Enrique’s dining side.
- [ ] The part4 road-level discrepancy (`gap:picasso-90-miles-front`). Out of this greybox.
- [ ] Merge. Not part of this round, even if checks are green.
