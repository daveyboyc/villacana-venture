# Barraka and the beach · Z11

[Issue #565](https://github.com/daveyboyc/villacana-venture/issues/565) · [Draft #599](https://github.com/daveyboyc/villacana-venture/pull/599) · [Reopen on sand](https://daveyboyc.github.io/villacana-venture/afterlight?cam=B3B&t=midday&q=performance) · [Base map](https://daveyboyc.github.io/villacana-venture/base?view=map&photo=IMG_2616)

**The boardwalk works both ways. The open sand beyond it is blocked.** From B3B turn southeast towards (52,125). The player stops on visible sand at (47.44,119.95). Turning back works. The coast scene also omits the restaurant deck and white rail. These are baseline findings on unchanged code. Keep [#452](https://github.com/daveyboyc/villacana-venture/issues/452) held and [#102](https://github.com/daveyboyc/villacana-venture/issues/102) provisional. No scene, confidence, access or approval changes.

| Base Details | Afterlight midday | Afterlight golden hour |
|---|---|---|
| ![Sand return in Base](views/B3B-details.jpg) | ![Bare side and green aisle](views/B3B-midday.jpg) | ![Reverse under low sun](views/B3B-golden.jpg) |
| ![Restaurant in Base](views/B3D-details.jpg) | ![Awning and bare verge](views/B3D-midday.jpg) | ![Front lighting](views/B3D-golden.jpg) |

## Counting the evidence

[Inventory](inventory.json) preserves the D fingerprints, sources, input digests and revisions, summary with literal missing IDs and problem lists, feature and authored rows, component rows keyed by componentColumns and walk graph. [Full-size local inventory](photos.json) records paths, decoded dimensions, SHA-256 and brief annotations for all 88 sources. [Area brief](../../../../refs/areas/barraka-beach.md) and [sheet](../../../../reference/contact-sheets/barraka-beach.jpg) give their order. The 79 catalogued sources include the Apple Maps aerial. IMG_3107–3115 remain nine pin suggestions. The blue boards, white rail and palms warrant a site check before associating them with this terrace. Full-size checks focused on IMG_2223, 2225, 2606, 2616 and 2618. No solved local cameras. The photo loop identifies 87 requiring solutions or limitations. Similar bearings cannot supply depth.

* D validated at empty claim 30eabe92 on e8c94794. Parity **0/367 verified** with zero accepted exclusions, 149 authored rows and 10,206 components. All 367 remain in missingParity. The 9,478 problem IDs include 9,252 unmatched components, 144 unmatched sources, 51 ambiguous links, 11 duplicate candidates, five instance-count flags, five exclusion reviews and two untested edges. Categories overlap. Zero unplaced records. No local D views.
* Of the 32 primary IDs, six concern the beach, boardwalk, planter, boat, beds and façade. Eight are registry parts (6265501UF1366N_part9 through part12, 6465801UF1366N_part5 and part6, 6466344UF1366N_part1 and part2). Keep the 6465801 outlines dashed and their exclusions pending. They cannot locate a cooking hut. The other 18 cover four Dalí patios, 13 wall sections and the coastal south face. Keep patio boundaries solid and reconcile their rear faces with [Dalí](../dali/). Carry all 335 whole-resort features once into #568, including distant streets, objects and pools. A broad overlap supplies no local match. The Cervantes and middle-pool exclusion candidates stay with those owners.
* D has **0/0 public directions and 0/0 public destinations**, both unassessed. Both walk:path-segment:barraka-boardwalk:1 and walk:path-segment:barraka-boardwalk:2 are unknown and untested there. The two destinations walk:seafront:beach and walk:seafront:restaurant are also unknown. Field results below leave those records unsigned.

## Movement and support

[Travel](travel.json) records the coast mesh census and 866 samples in paths. Each row gives east X, south Z, ground Y, downward hit Y in scene metres and material cue. The actual Afterlight player advanced synchronously at 50 ms per update with forward input and steering towards each target, within 9 cm for a pass. No teleport between legs. This isolates collision and support from frame timing, device input and region switching.

| Directed test | Result |
|---|---|
| B3B (45,117.25) → timber end (43,115) → bend (36,107) → head (31,101) → paseo point 64 (28.87,96.28) | Four legs reached. Pebble → deck → tile. Worst ground change 35.45 mm or less. |
| Same route back to B3B | Four reached. Worst 35.37 mm or less. No missing floor ray in either direction. Preserve the inferred pink apron, header, worn grain, continuous backing and recessed end. |
| B3B → (52,125) → B3B | Stalled before the target, returned from contact. B3 limits the final run to 1.35 m around a segment ending at (46.5,119). No far-side reverse start on this build. |
| B3B → terrace table (36.4,116.8) → B3B | Stalled at (42.79,116.81), returned. A diagnostic towards a known furniture anchor. No entitlement to walk through a table or enter the restaurant. |
| Point controls | Planter (36,102), boat (39,105.7), shell (30,109), traced shore (51.98,193.42) and offshore (51.98,202) rejected. B3B allowed. The narrow corridor itself excludes those points. Object-specific collision and the exact water limit remain untested. |

The public paseo continues past the glazed front (B3D) to the Picasso mouth (P2F). Leave continuous promenade checks with #566, the lane beyond the drain with [Picasso](../picasso/) and the closed Guillermo gate and railing with [main pool](../main-pool/). No H1 journey or public dining access established. The lateral blue path, runs between beds, dry shoreline parallel to the water, both deck ends and any other unmarked sand approaches lack tested graph edges. Treat as unresolved, with no private exclusion inferred. Keep the sea, building interior, fenced plots and solid fixtures restricted.

## Map, structure and finish

[Base plan](../../../../src/blueprint.ts) and [Afterlight coast](../../../../src/pilot/areas/P2/index.ts) consume the [same map](../../../../public/map/skeleton.json). The plan draws the coast, pink paseo, terrace, verge, two board sections, sign marker and boat triangle. B3 uses the shared aisle and the restaurant ring, adding a narrow walk mask. Neither the marker nor the map's broad sand polygon describes a safe route. The [path inventory](../../../../public/path-network.json) splits the aisle at the bend and omits the approach and sand extensions from this area's D graph.

At X = 51.98 m the older [villacana.json](../../../../public/map/villacana.json) coastline interpolates to Z = 168.46 m between (48.9,171.4) and (83,138.8). The skeleton trace reaches Z = 193.42 m, nearly 25 m farther south along this sample line. [Inspect](../../../../src/slice.ts) uses that older map for CoastField and the skeleton for seafront outlines. Keep the trace and its uncertainty for local review. Both coastlines lie far beyond the player stop.

1. **Deck discrepancy.** Base building 6364501UF1366S_part8 and area:barraka overlap. Avoid a second shell. The map terrace has five vertices. [Base decking](../../../../src/seafront.ts) spans the first four, while its perimeter uses all five. The outer edge from (38.71,111.3) to (51.09,125.28) measures about 18.7 m, inconsistent with the brief's approximate 6.5 m depth. Check the fifth corner and actual depth before reuse. IMG_2606 shows a timber floor, white chair and horizontal rail above a separate blue walk. [B3](../../../../src/pilot/areas/B3/index.ts) skips the deck, passes no rail polygon, strips seats, room and low floor, and makes glazing opaque. Missing deck components include component:049565401e78819450675cd0, component:e254dbf3f928e69c44bb0b01 and component:fff81ec8f7908a145e44d2bc. Retain Base's table, chair, parasol and rail inventory. Flag the absent roped lounge and menu furniture separately against IMG_2609 and 2631. The frontage dispute stays open.
2. **Protect richer openings.** [IMG_2618](../../../../public/photos-ref/IMG_2618.jpg) clearly shows three separate groups of three brown windows, two lower slots, a high louvre, a black door and a timber band. Keep Afterlight's nine windows and two slots over Base's six and one. The inventory counts 12 Base and 18 coast window submeshes. Retain the southwest clerestory, red scallops, lettering, glazing divisions, thatch and rooftop tank. Neither the window stations nor the 4.8 m parapet are measured. The older laser roof median 2.89 m and high 3.67 m remain unresolved. Keep the foundation level and check against survey before moving.
3. **Aisle and beds.** [IMG_2616](../../../../public/photos-ref/IMG_2616.jpg) shows the planted lettering and boat left of the green aisle, terra-cotta pots to the right and a narrow blue branch beyond. B3 and B3A recover the order and add a sign foot and tray. The shrubs obscure lettering, the shelter and pot row are absent and the boat lacks Base's fire sprites. Keep the hull, rim, ash and logs. [IMG_2223](../../../../public/photos-ref/IMG_2223.jpg) shows smoke and plastic blue-white beds. [IMG_2225](../../../../public/photos-ref/IMG_2225.jpg) shows cream cushions on timber under drooping straw. Three representative paired sets at (29,139), (24,144), (19,149) survive in the shared generator, consistent with three cone meshes. Neither the full seasonal rows nor the blue connection appear along B3C. Preserve the clearance guard and estimated positions.
4. **Levels and surface.** The beach-fall estimate of 1–2 m above water has low confidence. Preserve the [Esri trace](../../../../data/shoreline_trace.json) with 3–5 m uncertainty, tide unknown. IMG_2285 and 2298–2300 show changing bands of mixed pebbles and sand. The B3C view has a large even expanse before a flat sea plane. Water motion and near-shore detail remain unresolved. Wall audit found zero enclosure or setback candidates and three estimate-only gaps, barraka-cooking-shelter, barraka-facade and barraka-slot-drains. Keep the net mound and kayaks in IMG_2619 unresolved too.

Against [H1, H9, H2, H12, H11 and H6](../../../ELENA_STANDARD.md), missing furniture, plain lower walls, sparse planting and absent drains prevent Elena finish. Record red visual and access findings pending independent review. Existing discrepancies remain open.

## Proposed repairs for #568

Keep each proposal separate after the audit, subject to #452 release and #102 evidence. Use the same captures, independent review, desktop and touch returning patrols, evidence gates and protected walks before merging. Roll back each failing slice as a unit and refresh these findings.

1. **Restore the dry beach approach first.** B3 and P2 owners reserve src/pilot/areas/B3/index.ts and P2/index.ts. From [B3C](https://daveyboyc.github.io/villacana-venture/afterlight?cam=B3C) follow the board end across base:area:beach, return via the same header, and test lateral travel both ways. Use IMG_2616 and 2300. Require supported sand beyond (52,125), continuous transition and explicit water, deck, boat, planter and shell negatives. Preserve base:area:sea. First resolve terrace overlap with the deck owner. Request a continuous reverse from wet line to aisle with both bed rows in frame.
2. **Measure the deck before replacing it.** At [B3B](https://daveyboyc.github.io/villacana-venture/afterlight?cam=B3B), reconcile the three component IDs above with IMG_2606 and requests barraka-deck-from-sand and barraka-approach-wall. Reserve the authoritative terrace source, src/seafront.ts, src/barraka-facade.ts and B3 sequentially with paseo. Check all five edges, underside support, rail ends and furniture against actual sand from both approaches. Retest board clearance and the closed room. Keep access unknown until entrances are documented.
3. **Recover frontage and seating detail.** At [B3D](https://daveyboyc.github.io/villacana-venture/afterlight?cam=B3D) and [B3A](https://daveyboyc.github.io/villacana-venture/afterlight?cam=B3A) reconcile barraka-lounge-garden, barraka-facade and barraka-beach-seating after the deck. Reserve data/barraka_frontage.json, src/barraka-frontage.ts and src/barraka-boardwalk.ts with P2. Use IMG_2223, 2225, 2604, 2616, 2618 and 2631. Check the return past the planter and along the paseo, readable sign, distinct beds, lighting, grounded pots, drains and no duplicate glazing. Request a lateral shot down the blue branch to identify its endpoints.

## Replay

Use the [D instructions](../../report/README.md) with a matching A export. Run the following from the project root in a scratch checkout. The capture script rewrites local images and travel records. Start Vite on the specified port in another terminal.

~~~sh
python3 scripts/photo_loop.py --area barraka-beach
python3 scripts/audit_wall_candidates.py --area barraka-beach
npm run audit:coverage -- --base "$A_EXPORT" --area barraka-beach
npm run dev -- --port 4565 --strictPort
PLAYWRIGHT_CHROMIUM_EXECUTABLE=/tmp/mesa-chromium node docs/coverage/areas/barraka-beach/capture.cjs
node docs/coverage/areas/barraka-beach/capture.cjs --check
~~~

Use a local Chromium executable where the Mesa wrapper is unavailable. [Captures](views/) are matched at 800 × 450, DPR 1, 62° vertical field, each scene's own standing height. Read requested and actual poses, light, performance tier and hashes in travel.json. For each row compare Layout, Details and the two Afterlight times. This documentary change uses one runtime for baseline and candidate. No real phone, performance, placement or independent verdict here.

| Pose | Layout | Details | Midday | Golden | Photo context |
|---|---|---|---|---|---|
| B3 | [layout](views/B3-layout.jpg) | [details](views/B3-details.jpg) | [midday](views/B3-midday.jpg) | [golden](views/B3-golden.jpg) | [IMG_2616](../../../../public/photos-ref/IMG_2616.jpg) |
| B3A | [layout](views/B3A-layout.jpg) | [details](views/B3A-details.jpg) | [midday](views/B3A-midday.jpg) | [golden](views/B3A-golden.jpg) | [IMG_2346](../../../../public/photos-ref/IMG_2346.jpg) |
| B3B | [layout](views/B3B-layout.jpg) | [details](views/B3B-details.jpg) | [midday](views/B3B-midday.jpg) | [golden](views/B3B-golden.jpg) | [IMG_2615](../../../../public/photos-ref/IMG_2615.jpg) |
| B3C | [layout](views/B3C-layout.jpg) | [details](views/B3C-details.jpg) | [midday](views/B3C-midday.jpg) | [golden](views/B3C-golden.jpg) | [IMG_2347](../../../../public/photos-ref/IMG_2347.jpg) |
| B3D | [layout](views/B3D-layout.jpg) | [details](views/B3D-details.jpg) | [midday](views/B3D-midday.jpg) | [golden](views/B3D-golden.jpg) | [IMG_2604](../../../../public/photos-ref/IMG_2604.jpg) |
| P2F | [layout](views/P2F-layout.jpg) | [details](views/P2F-details.jpg) | [midday](views/P2F-midday.jpg) | [golden](views/P2F-golden.jpg) | [IMG_2613](../../../../public/photos-ref/IMG_2613.jpg) |
| Bend | [layout](views/Bend-layout.jpg) | [details](views/Bend-details.jpg) | [midday](views/Bend-midday.jpg) | [golden](views/Bend-golden.jpg) | [IMG_2615](../../../../public/photos-ref/IMG_2615.jpg) |
| NE | [layout](views/NE-layout.jpg) | [details](views/NE-details.jpg) | [midday](views/NE-midday.jpg) | [golden](views/NE-golden.jpg) | [IMG_2618](../../../../public/photos-ref/IMG_2618.jpg) |

Bend looks down across the board edge into the blank lower wall. NE is oblique. IMG_2615 looks seaward and cannot establish the B3B inland reverse. P2F is an adjoining control beyond the local brief. Photo links describe subjects, without solved reprojection.

Base B3C puts the white rail immediately against the right edge of the last boards. B3B looks back along the same rail. Both views open onto bare sand in Afterlight. B3D Details shows rope posts, signboards, parasol and dining chairs in front of the glass where Afterlight leaves a largely bare verge. P2F retains the striped blue post and dark drain but loses the long finished lane view in the coast build. Keep that separate from the boardwalk result. All 32 captures passed pose and lens checks. No recorded page or image errors.


[Independent photo and browser review](independent/README.md)
