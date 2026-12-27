# Main pool and toddler pool · Z02

[Issue #556](https://github.com/daveyboyc/villacana-venture/issues/556) · [PR #584](https://github.com/daveyboyc/villacana-venture/pull/584) · [D procedure](../../report/README.md) · [Local evidence](../../../../refs/areas/main-pool.md) · [Reopen at the gate](https://daveyboyc.github.io/villacana-venture/afterlight?cam=P2E&t=midday&q=performance)

**Both pools are absent in the coast build.** The approach from inside the gate stops near the start of the lawn. The paseo itself passes the gate in both directions. Keep the closed leaf, walls and railings solid. The audit changes no runtime or evidence grades. These gaps predate the report.

| Base Details | Afterlight coast, diagnostic pose |
|---|---|
| ![Two basins and the narrow coping between them](details-deck.jpg) | ![Plain backing at the same camera](midday-deck.jpg) |

Starting main `27537010`, empty claim `e1901973`. [Inventory](inventory.json) preserves D's input revisions, digests, fingerprint, area summary and every area record, with unsigned checks appended. The [photo manifest](photos.json) gives exact local source paths, sizes and hashes. [Travel](travel.json) and [Inspect](base.json) give actual camera positions and capture metadata. Baseline and candidate use the same runtime.

## What D counts

| Test | Snapshot | Interpretation |
|---|---|---|
| Base parity | 0/111, no exclusions | 21 primary main-pool IDs, 90 shared under whole-resort. All 111 stay in missingParity until reviewed. |
| Public directions and destinations | Both 0/0, unassessed | D supplies no local edge. Both walk:pool-surround:main and walk:pool-surround:toddler remain access unknown and untested in D. Field attempts below do not rewrite B. |
| Components | 2,025 plus 50 authored rows | 1,923 unmatched components, 55 unmatched sources, two ambiguous Picasso lane terrace links. Four duplicate candidates concern the Enrique fan palm and a part6 mullion. Preserve for review. |
| Finish | Red finding, Elena unverified | 1,985 distinct problem IDs. No unplaced D records. An absent source match alone cannot establish missing geometry. |

For exact IDs see `summaries[0].byProblem`, `missingParity` and `records`. Rows retain owners, affected areas, source IDs, confidence and component bounds, levels, materials and mode counts. Individual generated instance keys stay in A, indexed by the same component ID. The following groups partition the 111 features. A name hit is only a lead.

* **10 missing in P2** — both registry waters, main-pool-deck-band, main-pool-deck-tiles, clubhouse-front, enrique-shop-front, enrique-step-finish, lawn-bollards-bins, jorge-lane-lawn-palm and lawn-east-path. The last is an inferred pale line, possibly a trench. It grants no access.
* **43 buildings** — 33 named P2 shells, eight standing parts without a P2 name hit, two zero-storey outlines (6465301UF1366N_part3 and 6465801UF1366N_part2). Keep the Picasso wall distinct from that latter strip. Check shells against Base holes, rear faces, support and generated openings. P2/houses.ts excludes the terrace IDs from generic dressing. Preserve the plain kiosk and plain lawn houses where the photos rule out porches.
* **24 unmatched objects** — enrique-steps-1 through 3 and main-pool-1, 6–8, 12–25, 34, 37–38. Includes three rings, three ladders, eight loungers, a parasol and plants. No evidence of like-for-like replacements at the deck. Check shared planting before restoring, especially the J2 planter. Preserve clear walking space and seasonal uncertainty.
* **Six unresolved backdrops and three partial surfaces** — P2/index.ts supplies grass backing. It does not establish parity for the two lawn outlines, boundary wall, hedge, kiosk and white rooms. P2/context.ts uses the apron polygon, inner path and only the first four vertices of the first pink line. Both side branches and the run to the deck are absent. The reverse view shows a strip ending in grass.
* **Five protected coast features, 17 shared approaches and three other streets** — keep P2's gate, sill, ramp wall, railing, crossing and barrier details, B3's beach, Barraka shell and fittings, J2's paving, lantana, western planting and patio walls, and X3's formal garden, courtyard, 90 Miles block and office fronts. Preserve P2D/E/F, J2C/D and local lighting. P2F shows the drain, blue post and short paving patch. The rest of the lane cannot be credited from this mouth. Resolve Eva, Patricia and Teodoro with their lane owners. Never sum shared IDs across reports.

## Map and threshold reconciliation

[Base map](https://daveyboyc.github.io/villacana-venture/base?view=map&photo=IMG_2764) draws both [registry rings](../../../../public/map/skeleton.json) via blueprint.ts. Inspect reads them in slice.ts. P2/index.ts fetches that same map but builds the seafront, inland backing and contextual patches without drawing the two basins. The older villacana.json polygons (48 Main and nine Shallow vertices) differ. Inspect reads that file for coastal context. Do not use those short polygons to replace the registry. [P2F](midday-P2F.jpg) is a separate Picasso transfer, so the coast build alone cannot decide the service lane's access.

Two Base public rooms are missing as standalone D destinations. Preserve the 36 [restaurant anchors](../../../../data/restaurant_anchor_contract.json), their host cuts and the `restaurant-complex/` components. The rooms are inferred layouts, with floor-contact Y before the host drape. Their exact entrances and current operating access need ground photographs looking in and back out. Keep back-of-house use unresolved.

| Additional destination | Terrace to threshold (X,Z) | What the current P2 shells lack |
|---|---|---|
| restaurant_interiors.json:90miles-room | 90miles.balcony (−10.986,67.36) to 90miles.entrance (−11.607,66.363) | Part5 edge 19 glazed opening onto part4, bar, column, tables, stage and piano. Protect X3's separate sign. |
| restaurant_interiors.json:enriques-room | enriques.terrace (−36.224,82.684) to enriques.entrance (−37.488,82.026) | Part5 edges 25–26, part6 passage, bar and dining room, tables, stools and pendants. This door is distinct from the shop beside the stairs. |

## Matched views

| Subject | Source | Base Inspect | Afterlight |
|---|---|---|---|
| Both rings and terrace | [Apple 05](../../../../reference/apple-maps/05-top-down-main-pool-and-lawn.png) | [Details](details-overview.jpg) | [Across deck](midday-deck.jpg) · [golden](golden-deck.jpg) |
| Lawn towards clubhouse | [2764](../../../../public/photos-ref/IMG_2764.jpg) | [Layout](layout-lawn.jpg) · [Details](details-lawn.jpg) · [Inspect lighting](details-golden.jpg) | [Midday](midday-lawn.jpg) · [golden](golden-lawn.jpg) |
| Enrique descent | [2777](../../../../public/photos-ref/IMG_2777.jpg) | [Details](details-stairs.jpg) | [Midday](midday-stairs.jpg) |
| Toddler side and lawn return | [3077](../../../../public/photos-ref/IMG_3077.jpg) | [Deck](details-deck.jpg) · [return](details-reverse.jpg) | [Deck](midday-deck.jpg) · [return](midday-reverse.jpg) |
| Inside gate | [2602](../../../../public/photos-ref/IMG_2602.jpg) | [Details](details-fallback.jpg) · [low](details-low.jpg) | [P2E fallback](midday-fallback.jpg) · [golden](golden-fallback.jpg) · [low](midday-low.jpg) |
| Outside gate | [2766](../../../../public/photos-ref/IMG_2766.jpg) | [Details](details-P2D.jpg) | [P2D](midday-P2D.jpg) · [golden](golden-P2D.jpg) |
| Service lane mouth | [2613](../../../../public/photos-ref/IMG_2613.jpg) | See shared lane below | [P2F](midday-P2F.jpg) |

Base shows pale coping wrapping the small dark basin separately from the main water. A narrow shared strip at the neck is visible, with no established walking width. The lawn view retains the pink trunk, bin and bollards, but has scattered vegetation on the paving and a steep blue object at the left edge. Recheck ground support before carrying these details across. The distant plain shells and straight mullion pattern leave the clubhouse below the photographic standard even in Base.

At the Enrique camera the Base parapet hides the treads visible in IMG_2777. This angle tests the drop and view across both waters, with no riser alignment claim. Request a return from the foot including all landings. On the inner gate face, the Base mosaic shower, bin and planting drop out in P2E. Outside, P2/index.ts replaces the Comunidad sign material with plain off-white and the lettering disappears. Restore the sign under #566 review, keeping the closed leaf, zebra and sill.

The first row is an orientation pair. For exact pairs, Base Inspect uses the recorded Afterlight camera, 62° vertical field, 800 × 450, +X east, +Z south, Y in model metres. Camera targets in [capture.cjs](capture.cjs) use compass bearing and pitch in degrees. Low is a lowered diagnostic. P2D retains the session lens. The lawn, deck, reverse and stairs use forced diagnostic positions outside permitted movement. [Requesting the lawn normally](https://daveyboyc.github.io/villacana-venture/afterlight?cam=P2E&pose=-13,119.2,337,-6&t=midday&q=performance) actually returns P2E at (-7.3, -0.245, 131.3), bearing 133°, pitch −4°. Photographs guide subject and orientation. None of the 39 cameras is solved.

## Evidence by approach

The 44 reviewed references in the [area brief](../../../../refs/areas/main-pool.md#reviewed-references) comprise 39 locally published photos and five Apple Maps views. Local copies were decoded at full resolution. Private Drive originals were outside this capture. Use these groups with the manifest.

| References (IMG unless marked) | What to compare and what remains uncertain |
|---|---|
| 2764, 2765, 2603, 3076, 3077, 3073 | Grass to pink fork, capped bollards, slatted bin, drain, tall palm right of the path, blue signs, two tiers of glazing, white roof fins and eastern wall. P2 shows unbroken backing and plain masses. Check sign spans, lower doors and palm foot. |
| 2772–2777, 2823, 2597, 2598 | Jorge sign and Guillermo squares to octagons, lantana wall, covers and slot drain, higher shop and ramp, white parapets, black rail, terracotta, pale nosings and cobalt patterned riser. 2777 looks down to tiled paving, curved kerb, ladder and ring. No defensible riser count from this view. |
| Apple 05, 10, 11, 12, 13 | Registry context, separate small basin, clubhouse curve, east gap and two flights. Do not restore the early Guillermo slope from 3D imagery. Verify the east opening on foot. |
| 2600, 2602, 2759–2763, 3075 | Tiled inside path, green mesh, grass, hedge and shower, white service room and planting. No opening through the ramp wall. Verify the kiosk return, service door identity and supports. |
| 2226, 2484, 2485, 2766, 2767, 3068, 3072, 3074 | Distant beach view, green bars on stone, zebra, plumbago, sign and closed iron leaf. Both gate faces and crossing survive. P2D lacks the dense blue planting beside the opening. |
| 2609, 2610, 2611, 2630 | Barraka terrace, corner, drain and lawn boundary. Check bend, rail height and terrace support with beach and paseo owners. |
| 2613, 3118, 3119, 2725 | Service lane, Picasso forecourt and barred laundry corridor. No proven passage from this lane to the deck, rooms or laundry. Keep the barred threshold and private patios closed. |

[Elena controls](../../../reviews/elena-standard/standard.jpg) H1/H9 show recessed openings, H2/H11 stepped and ramped surfaces, H12 continuous planting and paving, H6 shutters and garden boundaries. The missing water, glazing, paving, fittings and levels fail this comparison in either light. Preserve Dave's omission of the photographed glass fence. Water exclusion remains required.

## Routes and restrictions

[Physical samples](travel.json) come from the production Player class against the loaded coast world. Each 50 ms sample is [X,Z,ground Y,smoothed eye Y] in metres. Record actual camera XYZ separately in views. The public control turns back without a reset. The two sides of a closed boundary require separate starts. GroundY includes an inland fallback, so a finite value cannot certify support. Probe rows give [X,Z,walkable,ground Y]. False at a starting point means the direction could not be attempted.

| Segment and intended use | Outward | Return | Consequence |
|---|---|---|---|
| Paseo through zebra, public, #566 | (−5.884,136.779) to (−1.671,132.507), 60 samples | Back to (−5.895,136.790), 62 samples | Worst ground changes 0.0211 and 0.0216 m. Preserve crossing and crossfall. |
| guillermo-beach-gate, protected by closed iron leaf | From paseo stops at (−4.648,133.821) | From inside stops at (−5.353,133.090) | 91 samples each, no crossing. Gate at (−5.02,133.41), floor −1.66. Keep the wall along the ramp closed too. |
| Inside apron towards lawn, communal candidate | From (−6.447,132.010) stalls at (−7.729,130.758) | (−9.295,129.201) cannot start | P2/index.ts limits the inside camera strip to 3.8 m depth and ±0.75 m. Opening the leaf would bypass the wrong boundary. |
| Guillermo via Jorge, #555 | [J2C](https://daveyboyc.github.io/villacana-venture/afterlight?cam=J2C) towards shops and [J2D](https://daveyboyc.github.io/villacana-venture/afterlight?cam=J2D) back | #582 Guillermo line samples span (−33.333,104.599) to (−18.007,129.765). First southern block (−17.955,129.850). | J2 only accepts −24.75 < d < 4.75 at station 136.16. No local transfer in joins.ts. The mapped foot (−12.2,137.4) cannot start the inner path. |
| Lawn trunk, shower spur, kiosk spur and inner path | Only first trunk vertex accepted, 1/7. Side branches each 0/3. Inner path 0/4. | No legal far ends in P2 | Unreachable in both directions. Inner tiles meet the gate inside the wall, no free shortcut onto paseo. Verify lawn use separately from store access. |
| Enrique and shop approach | Stair endpoints (−35,97.51) and (−31.04,104.82) rejected. Shop (−35.7,96.2) rejected. | Neither end can start in coast | Distinguish shop ascent, ramp, terrace outside and curved descent. The Base room is a public target. Operating access and under-terrace doors remain unresolved. |
| East steps, 90 Miles and Picasso #561 | [P2F](https://daveyboyc.github.io/villacana-venture/afterlight?cam=P2F) at (28.7,97.4) legal at drain. East line 0/6. | No verified return via wall or terrace | Separate service lane from narrow flight (−5.31,66.68) to (−5.99,71.90). Flight endpoints blocked in the local probes. Through-walk untested. Confirm opening and intended access first. |
| Both deck circuits, toddler approach and shared neck | 0/11 on outer deck band. No legal start for either circuit | Both reverses untested | Keep surrounds distinct from water. Main centre sample (−20,90) and all 668 ring vertices blocked. Toddler centre sample (−9.66,83) and 188 vertices blocked. Broad area denial masks any missing local water collider. |

[Approach intervals](approaches.json) independently sample mapped lines at ≤0.10 m in Chromium using P2, J2 and the local X3 plan plus join strips. The `elena` key here is X3 alone. This is static collision evidence, not continuous travel. Each interval has first and last [X,Z,Y,allowed] and a count. Count a shared vertex once. All three probes admit **zero** samples on main-pool-steps (54), main-pool-ramp (86), deck band (417), both pink branches (42 and 26), inner path (70), east line (148), 90 Miles entrance (13) and Enrique entrance (16). P2 admits only the initial 18/323 trunk samples, first blocked at (−5.997,131.374). That centreline departs from the normal-to-gate player trace. Jorge admits 296/993 on Guillermo, with the same interval endpoints as #582. X3 admits 358/358 on Picasso beach lane and P2 only two. Preserve that X3 approach. Neither its centreline nor the P2F handoff proves entry through the wall.

The registry bounds are [−29.23,77.85,−6.83,101.97] and [−13.37,79.47,−5.95,86.43]. Preserve both rings, tiled basin walls, caustics, waterline, coping, ladders and each support. Model drop 3 m versus survey −2.87 m. Do not transfer that drop to Guillermo. The survey places the descent on the paseo near the gate. In [pool-levels.ts](../../../../src/pool-levels.ts), main-pool-ramp is actually Enrique's stair and main-pool-steps is the estimated east flight. Use the 26° transform there for turned data only. Review terrace holes and part3's possible cover. No confirmed new public tunnel. The survey cannot verify the east step count, thresholds or private rights.

## Proposed repairs for the combined queue

These are candidates for E. Keep #395 as historical context. Target main and coordinate shared edits separately. No builder may grade a position from these photos alone.

1. **Deck and two basins**. Reserve the P2 pool renderer with the shared kit owner. From [P2E](https://daveyboyc.github.io/villacana-venture/afterlight?cam=P2E) reproduce the fallback, then compare the diagnostic deck with IMG_2764, 2777 and Apple 05. Consume the two base:pool IDs, main-pool-deck-band and tiles at surveyed supports. Before opening circulation, test both surrounds clockwise and anticlockwise, forbid both waters from each approach and recheck #565 Barraka and #566 gate. Roll back the P2 addition if supports disappear or a boundary leaks.
2. **Guillermo to Enrique**. After the deck and #555 agreement, reserve a single editor for J2/P2 transfer, stair profile and supports. Start J2C, reach the exterior landing, descend main-pool-ramp, return to J2D. Request enrique-shop-front-square for the ramp, hidden shop storey and rail. Compare 2773–2777 and 2823. Preserve the planter and keep private doors barred. Revert the transfer if the route jumps or loses J2 paving.
3. **Inside lawn**. After a legal inland approach, extend lawn-pink-paths and branches, lawn-inner-path, lawn-white-rooms and kiosk edge from the deck to the inside of P2E and back. Reserve P2/context.ts separately from #566 crossing work. Compare 2600, 2602, 2763–2766, 3076. Request guillermo-foot-closure, kiosk-faces and lawn-palm-foot. Require a continuous supported return and both existing gate stops. Roll back any new walk surface that escapes the mesh.
4. **East approach and restaurant faces**. Coordinate #561 before changing X3 or P2. Resolve lawn-east-path and picasso-lawn-wall with square-on views from each side and a view down the east stairs to the toddler apron. Confirm 90 Miles exterior access and test out and back from the verified upper opening. Keep walls and laundry protected. Restore clubhouse-front glazing, roof silhouette, signs and fittings from 2764, 3076 and 3077 without doubling X3. Remove only the new pass on regression. Queue the remaining props after structure and levels.

5. **Two restaurant rooms**. After the terrace and openings, reserve the shared room reader and one P2 consumer. Retain both room IDs above, part4 as the single supporting terrace, fixture clearances and the raised stage. Request square-on entrances from the terrace, counters and returns from inside. Walk in and back out from each identified public landing. Check door edges against Base from both sides and reject any duplicate shell, passage through the bar or loss of X3 detail. Revert only the new room consumer on failure.

## Reproduction

Run from the checkout root with a validated full A export and Vite on 4556. Use the system Chromium override when needed. Capture scripts write only the area evidence. Use an isolated worktree for a fresh run. Triage commands found zero solved cameras, one untraced enclosure, two setbacks and four gaps (enrique-shop-storey, main-pool-glass-fence, picasso-service-road-to-beach and slope-fence-sandstone-mesh).

~~~sh
python3 scripts/photo_loop.py --area main-pool
python3 scripts/audit_wall_candidates.py --area main-pool
npm run audit:coverage -- --base /tmp/base551.json --area main-pool
area=docs/coverage/areas/main-pool
node "$area/capture.cjs"
node "$area/base.cjs"
node "$area/approaches.cjs"
python3 "$area/inventory.py"
~~~

The builder used Chromium on Linux, performance tier, desktop DPR 1. [Afterlight captures](capture.cjs) reuse a session per light. [Inspect](base.cjs) uses the Base scene directly via slice.html and an in-memory camera override. This preserves the scene sources. The report does not certify a physical phone, deployment, supported access beyond sampled routes, Elena finish or placement.

For the red case, run `node docs/coverage/areas/main-pool/capture.cjs --check` on the saved travel file. At this baseline it prints the successful paseo, protected gate and water controls, then exits 1 on the inaccessible lawn, deck and stair cameras. It is an area diagnostic outside CI. An initial Inspect run was stopped after Layout to avoid streaming deferred details through software rendering. A reflected camera contaminated the Layout overview metadata, so that overview was discarded. The first Details pass lost its camera hook during lighting setup. The repeat waits for the switch before recording. The Details run loads the full kit before sampling and reconnects the normal Inspect lighting control after export.


[Independent photo and browser review](independent/README.md)
