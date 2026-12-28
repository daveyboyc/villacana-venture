# Structure first in Afterlight

The [register](coverage/whole-resort/README.md) reconciles the 13 audits. Use the [repair order](coverage/whole-resort/repairs.md) and [live claims](https://github.com/daveyboyc/villacana-venture/issues/549). Refresh affected evidence when code changes. Do not repeat completed audits before starting a repair.

## Choose work

Protect existing Calle Elena and North Pool work. Defer discretionary cosmetic changes there while structural gaps and broken public connections remain. Fix regressions, accessibility, performance and placement errors as they arise. Respect the Barraka hold, private thresholds and open evidence requests.

| Pass | Evidence needed before advancing |
| --- | --- |
| Structure | Every Base ID assigned to an owner, with a visible shared form, checked authored replacement or explicit approved exclusion. Inspect both sides in Clay. |
| Connections | Test both public directions with the player. Record obstructions, wrong heights, missing support, loading seams and unintended private access separately. |
| Accuracy | Check floor levels, steps, openings, silhouettes, rear faces and neighbouring boundaries against survey and full photos. |
| Materials | Check colour, paving direction, scale and repeated assets in Material at the same poses. |
| Detail | Compare fittings, planting and architecture against the Calle Elena standard. |
| Finish | Review lighting, transitions and device performance with the existing protected captures. |

Dispatch across the resort in this order. Never delay local safety checks until a later pass. Keep a gap open until the appropriate evidence exists. An unmatched name alone cannot justify adding geometry. A diagnostic camera cannot establish a public route.

## One source per feature

Keep measured dimensions in shared data. Read the same ID, outline and levels in Base and Afterlight. Derive support and collision from that plan. Prefer the richer authored version when it covers the same feature. Otherwise build the simpler representation in its owning region. Replace it atomically when the detailed version is ready. Do not layer a second copy or grant access automatically. Prove source changes propagate, then check the actual visible children and count replacements exactly once.

Start with the pool reader and the two Main Pool basins in #569. Apply that pattern to the next confirmed gap. Keep measured, estimated and inferred details distinct. Add a regression check per migrated feature family.

## Roles and handoff

| Responsibility | Deliverable |
| --- | --- |
| Coordinator | Reconcile open claims and play notes with the queue, reserve files, assign the highest priority unblocked item and maintain one checkpoint on its PR. |
| Geometry | Shared plan, clay views, placement evidence, levels and count tests. |
| Connectivity | Player paths, supports, water and private barriers, both directions at every affected join. |
| Environment art | Reuse the kit, record local variants and preserve richer neighbouring work. |
| Independent photo verifier | Rebuild the exact candidate and compare against full references and protected views. Only a non-builder signs off. |
| Performance | Balanced and Performance profiles, portrait phone, memory and transition checks. Record emulation separately. |

These are responsibilities for each run. Keep the existing limit on simultaneous work and coordinate shared edits. At handoff record the tested commit, region, feature IDs, camera links, evidence gaps, next action and owner. Update the register on verified evidence only. Leave unknowns unscored.

## Review controls and reusable parts

Use Camera & light → View, or append `&review=clay` or `&review=material` to a camera URL. Clear the review parameter for finished Afterlight. Clay uses the active geometry's normals, shadows and available occlusion. Material shows diffuse surface colours on pilot and coast materials. Custom effects may have their own shading. Compare identical poses before accepting a detail change.

Use `src/pilot/kit/front.ts` for local wall panels, recessed openings, shutters, glazing, arch hoods, balconies, tiled roofs, lamps and railings. Use `kit/arch.ts` for through arches in a street frame. Keep local dimensions outside the kit. Reuse `scene/poolKit.ts` for basins, fittings and obstacles, `scene/materials.ts` for shared finishes and `src/clipped-plants.ts` for planting. Check all consumers when a shared part changes.

Serve with `npm run dev`. Run `BASE_URL=http://localhost:4731 node scripts/check_inspection.mjs H1 NP6 P2E`. Supply CHROMIUM when using a system browser. Keep the protected North Pool review and normal CI gates.
