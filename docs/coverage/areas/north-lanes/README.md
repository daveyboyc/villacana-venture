# Z03 · Northern approaches

[Issue #557](https://github.com/daveyboyc/villacana-venture/issues/557) · [Draft #583](https://github.com/daveyboyc/villacana-venture/pull/583) · [Earlier questions #397](https://github.com/daveyboyc/villacana-venture/issues/397) · [Visitor start X3C](https://daveyboyc.github.io/villacana-venture/afterlight?cam=X3C&t=midday&q=performance)

**The walker passes through a lowered boom at Picasso.** The road along Bolivia works in both directions in this test, but the player cannot continue along Loira or reach Lisa’s entrance. The tiled Juan Gris lane ends for the walker within metres of its eastern mouth. The Alberto and Isabel turns stop just beyond the connected lanes. Protect those working approaches and the north pool gate.

This is an evidence-only baseline on main `27537010e6c5e39568c6187b4b8de7d86601dce4` through empty claim `d49b15692afa8fdd909262b0076d52f3b22fef9c`. The same captures describe the before and candidate runtime. No geometry, access, photo tagging, confidence, placement or grade changes. No previous matched footage establishes when these defects arose.

## What the report counts

[Inventory](inventory.json) retains all 1,627 area records from [D](../../report/README.md) with their IDs, owners, candidates, confidence, mode counts, bounds and materials where available. Its `summaries[0]` holds exact lists including `missingParity`, `shared`, `unplaced` and `byProblem`. The input revision and digest of the pinned A export differ from the reporting revision by design.

| Ledger | Result |
|---|---|
| Base | **0/90 verified**. 46 local, 44 whole-resort. 50 estimated, 18 registry, 16 inferred, six unknown. No exclusions. No duplicates adjudicated. |
| Additional evidence | 60 authored records and 1,463 component keys, of which 590 are local and 873 shared. Keep the 443 supplementary source pointers under 12 files separate, including items outside D’s automatic candidate area. IDs and pointers may refer to the same object. |
| D findings | 971 total. 28 unmatched sources, 904 unmatched components, five instance-count flags, six unplaced and 28 untested directions across 14 unknown edges. Retain A’s individual instance ledger for expansion by component ID. |
| Public access | 0/0 directed, 0/0 destinations, both unassessed. D contains no classified public destination or restricted edge here. The probes below do not change the denominators. No independent finish approval. Known gaps warrant repairs before parity or Elena review. |

[Full local reference inventory](photos.json) lists the 46 files in [brief order](../../../../refs/areas/north-lanes.md), dimensions, SHA-256, source status and visible clues. All decoded at source resolution. The 36 resort JPGs are repository web copies. The archival originals remain in Drive. The first 24 references are tagged, the final 22 are pin suggestions only. Imagery © Google, Street View October 2024 (03, 04, 06–12), Google Maps 3D supplied November 2026 (05, capture date unknown). No solved camera here. The 36 unsolved resort pictures constrain appearance and order. Metric positions remain uncertain.

## Trace the boundary

[Base map](https://daveyboyc.github.io/villacana-venture/base?view=map&photo=IMG_3133) · [Aerial comparison](../../../reviews/calle-loira/aerial-layout.jpg) · [Street axes](../../../../data/street_layout.json) · [Player samples](travel.json)

The blueprint reads the four skeleton streets and draws the wall and its openings separately. The aerial shows the outer road bend and the narrow inner strip with trees obscuring the foot. Afterlight links back to Base at the player pose. Its movement map in `scene/world.ts`, `scene/site.ts`, `areas/E1/plan.ts` and `areas/X3/plan.ts` has a much smaller extent. No public route approval follows from a line or a camera pin on either map.

Each row below refers to the `edges` array. The playback uses the real Afterlight player, 50 ms per update, forward input steered towards the target, threshold 0.11 m. Samples are [east X, south Z, ground Y] metres, rounded to 0.1 mm. Afterlight zero is +0.54 m on the middle pool datum. Each available forward probe starts at A, attempts B and turns back continuously (`back`). `reverse` independently starts at B where possible. Segment starts are isolated. A failed start is never relocated, and a stopped outbound with a successful retreat still fails. These are local movement tests, without uninterrupted network or phone certification.

| Site and owner | Physical observation and unresolved scope |
|---|---|
| Loira 1–3 and Dalí bend · Dalí | Neither end of 1 or 2 can start. Segment 3 only starts from Bolivia and stalls at (−110.299, −72.275). No entry from the Dalí end of the inner lane either. Retain asphalt, two verges and outer wall separately. The [LiDAR comparison](../../../reviews/calle-loira/README.md) reports 0.06 m median and 0.46 m worst ground difference. No solved wall height. |
| Bolivia 1 · Picasso | Both directions and return between (−108.34, −73.47) and (−87.74, −82.37). Largest forward support change 0.0037 m. The shop approach stalls at (−87.417, −85.101), the residential approach at (−95.969, −81.282). Neither far end can start. Do not enter private doors. |
| Juan Gris 1–11 · Picasso to Dalí | Eleven segments from `juan-gris-paving`, west to east. First ten have no starts. Reverse on 11 slides off axis and stops at (−115.963, −61.439). X3C to the mouth and the adjacent brick spur test both ways. Preserve the lawn edge and separate the brick spur from the through path. The grille test has no starts on either side. |
| Alberto 1 · Cervantes | North endpoint unavailable. From the south the player stops at (−113.231, 31.660). The separate perpendicular turn at E1 station 95.5 stalls at (−113.503, 31.824) and retreats. Both parallel approaches along Cervantes pass both ways. The highest sampled rise is 0.135 m on steps and 0.0119 m per update on the ramp. |
| Isabel 1–3 · Elena and north pool | From (−164.75, 18.93) the first leg stops at (−165.081, 18.232) and retreats. Other starts unavailable. Test the garden separately. Gate, lawn and pool-link each pass both ways at Y=0. The lane-side approach crosses to (−161, 25.5), then to the Isabel end and (−168.6, 19.7). Preserve water exclusion, private raised terrace, patio doors and solid gate wings. No water or door-entry test claimed. |
| Covered candidates 003–008 · Dalí, north pool and Cervantes | Both directions unplaced for all six. `tunnelCandidates` links four north-row hosts and two potential Isabel/Cervantes passages. IMG_3157–59 show a narrow arch with window grilles, drain and a view toward water. IMG_3161–62 show a wider ramp, doors and patterned tiles. Keep their identities open. No shortcut assigned from a host outline. |
| Exterior context · whole-resort | Gregorio driveway and both approximate terrace ramp probes have no starts. Keep the retaining walls, balustrade, service wing, sign and Calle de la Luz barrier. The additional 17 road, track and walkway records in `supplement[].outsideRoutes` span 81 segments outside the D network, 162 directions untested, access unknown. Include Nilo, Támesis, Camper Park, horse grounds, BV House, Fragata, hotel approach, tennis court, Macdonald pools and Albayalde in reconciliation. Fences, shop grille, stables, private villas and water remain boundaries. No public entitlement inferred from off-site outlines. |

## Lowered arm regression

Open [inside](https://daveyboyc.github.io/villacana-venture/afterlight?cam=X3C&pose=-107.8,-61.9,0,-14&t=midday) and [outside](https://daveyboyc.github.io/villacana-venture/afterlight?cam=X3C&pose=-107.8,-66,180,-14&t=midday). Move straight ahead on each visit. Compare [IMG_3131](../../../../public/photos-ref/IMG_3131.jpg), [entry](images/entry-midday.jpg), [reverse](images/X3C-midday.jpg) and [exit](images/exit-midday.jpg). The adjacent [IMG_3130](../../../../public/photos-ref/IMG_3130.jpg) shows the back of a sign and low wall. Its ±21 m location cannot identify that corner on its own.

X3’s `buildBarrier` uses the two points in `picasso_car_park.json` and an arm offset of 0.21 m towards the cabinet side. At X −107.8 the horizontal entry arm crosses Z about −62.64, height about 0.95 m. Samples −62.5512 → −62.6540 → −62.7576 pass straight through and the reverse succeeds too. The gatehouse control towards (−100, −66) stops at X −102.2075 and can retreat. The raised 68° exit allows passage both ways at X −93. Street View 04/08 and aerial 05 show it closed at capture. A movable arm has no established permanent state. Neither vehicle lane proves a pedestrian route.

The six downward ray samples in `runtime.supports` inspect non-instanced geometry. The nearest support is within 7 mm of ground at each. At the mouth a second surface rises 0.220 m above ground. Check the planter and kerb before claiming clear walking. The −62.43 ray is near the entry, outside the offset boom. The crossing test relies on the actual arm line and continuous samples. The diagnostic Three.js import logged a multiple-instance warning.

## Visual comparison and protected features

[Camera ledger](views.json) · [Image directory](images/) · [Elena controls](../../../ELENA_STANDARD.md#what-it-looks-like)

At 840 × 480 and DPR 1, each desktop comparison uses a 62° vertical lens, equal X/Z and heading, and each scene’s standing height. The camera ledger gives requested poses and measured positions, lens, quality and lighting. Raw Base eye Y is roughly 0.60 m higher at X3C and the ramp, 0.74–0.79 m higher at the garden gate. Keep the vertical references separate. These views do not measure a step between renderers. The first reverse gate request (−160.1, 25.5) was unavailable in both lights. `garden` is a separate successful golden view at (−161, 25.5). The grille is Base-only. No rejected pose masquerades as a match.

| Comparison | Builder observations to preserve or investigate |
|---|---|
| [X3C Layout](images/X3C-layout.jpg) · [Details](images/X3C-details.jpg) · [Inspect lighting](images/X3C-lighting.jpg) · [midday](images/X3C-midday.jpg) · [golden](images/X3C-golden.jpg) | IMG_3131, 3132 and 3133 support the rest post, separate bollard, plinth, street tiles, shrub border and planter. Preserve X3’s custom north windows on 6265501 parts 4/5, signs, palm backdrop, bougainvillea, lantern, security pole and gatehouse wings. X3A is a separate Thuja guard view at the Cervantes crossing. |
| [Entry Base](images/entry-details.jpg) · [Afterlight](images/entry-golden.jpg) · [Exit Base](images/exit-details.jpg) · [Afterlight](images/exit-golden.jpg) | Booms span the two lanes in Base. Only the west one is down in Afterlight. Protect cabinets, rest posts, island, narrow planter and parked-car silhouettes. The long wall appears black in both Base modes. Inspect its material and lighting before treating it as missing. |
| [Bolivia Base](images/front-details.jpg) · [Afterlight](images/front-midday.jpg) | The visible verge, lawn, pavement and glazed residential doorway in Details are replaced at eye height by a close white wall. The generic Bolivia villa in X3 is insufficient evidence of Lisa’s recessed corner, ramp, awning, projecting sign, barred return and guardrail (09–12). Distinguish central residential entry, blank west bay and east shop. The camera faces the residential stretch. Shop beyond this view remains unverified. |
| [Grille Base](images/grille-details.jpg) · [IMG_3150](../../../../public/photos-ref/IMG_3150.jpg) | The partial grille at frame left is backed by the road. X3’s `jgPts` wall runs only from (−153, −43) to (−113.6, −66.3), in solid sections. It cannot account for the complete `loira-resort-wall`, four openings, detailed sill profiles and west step. Preserve the plaque and mouth planter where a replacement joins. IMG_3134–36 show the low hedge and tall screen. Lengths remain uncertain. IMG_3143 and 3146 show the signed corner and dome camera. IMG_3149–55 constrain grille and threshold. Keep the west eight patio partitions and furnishings inferred. |
| [Cervantes Base](images/west-details.jpg) · [west](images/west-midday.jpg) · [east](images/east-midday.jpg) · [IMG_2448](../../../../public/photos-ref/IMG_2448.jpg) | Two near white risers at right beside a continuous slope, consistent with `cervantes_alberto_steps.json` despite the three-step catalogue wording. Preserve E1’s split and hedge. The rendered junction lacks the same density of climbers, sign and cover sequence. The separate Alberto 22–40 porch in IMG_2792 leaves the name assignment open. |
| [Gate Base](images/gate-details.jpg) · [in](images/gate-golden.jpg) · [out](images/garden-golden.jpg) · [IMG_3170](../../../../public/photos-ref/IMG_3170.jpg) | The garden path changes from square tile to irregular stone at the gate. The photo shows a grille across the opening. The walkthrough has open leaves. Preserve the approach, yucca, bollard, patio and constrained opening. Record current gate operation before changing access. |

H1/H9 show separate recessed doors, sill and mat details. H2 gives real steps and ramp. H12/H11 show edge returns, layered planting and risers. H6 shows the framed view to the gate. The missing lane lengths and frontage prevent Elena finish here. No pattern from the controls substitutes for local photographs.

### Reconcile the ID groups

- X3 `buildX3Architecture`, `buildX3Ground` and `buildX3PlantingAndProps` jointly supply the corner, parking, paving, vehicles, frontage and fittings. Retain all three. The runtime catalogue in `travel.json` lists 62 mesh-name groups intersecting the approach envelope, including large merged batches. One mesh can contain several objects. Instancing, procedural children, backs and support heights need separate verification.
- Eleven of 18 building keys occur in `src/pilot/data/registry.ts`. The remainder are 6165502 part 1, 6265501 parts 1, 3, 4 and 5, 6266601 part 1 and 6266801 part 5 (all UF1366N). Check X3’s additional skeleton reader and spatial cuts, especially its two explicit corner villas. No source-name match proves a rendered facade. Leave broad sea, parking, Dalí, Picasso and shared street IDs with whole-resort.
- Juan Gris pavement, both verges, four pergolas, house-side beds, hedge, screen and patio walls need a continuous counterpart behind the X3 mouth. The supplement retains the details module with 14 wall planters, five lanterns, three drapes, CCTV, plaque, twelve planting entries, six covers and four trees. No continuous implementation identified. West furniture remains illustrative. IMG_3137–40, 3144–45 and 3156 do not resolve exact side-spur alignment.
- Keep NP1’s gateway paving, planter, shutters and doors, the north pool garden and the six object candidates (two feathery trees, yucca, ladder, pump box and life ring) for the pool owner. Do not equate a generated tree with a particular object. Check `gateway-patio-door-recess`, `gateway-patio-facade-band`, `gateway-patio-yucca-bed` and `north-pool-isabel-hidden-wall` separately.
- No verified replacement for Gregorio’s stepped site or the northern outline sets. Inspect the full exterior extents including Loira north’s 20 and Lisa NE’s 144 building entries and their six pools. Keep the two groups’ nine map labels in the ledger for non-physical review. No exclusions made here.

## Proposed repairs for the combined queue

These are prospective issues after the resort audit. Assign one owner per shared file. Retain current confidence and revert any repair that opens a private threshold, loses a protected feature or changes another crossing. Renew stale observations after each change.

1. **Picasso entry collision** · Picasso owner, `picasso-car-park-north-barrier` and `picasso-car-park-exit-barrier`. Reserve X3 plan and planting. Derive both collision and visible arm from the same state and offset. From X3C and the outside pose, stop before the lowered beam both ways, retain the raised exit’s clearance and the gatehouse stop. Recheck vehicle vs pedestrian access beside the island against 03–08 and a new continuous pedestrian approach shot. Keep X3A and the white plinth.
2. **Juan Gris east, then west** · north lanes with Picasso and Dalí. Start at X3C, preserve `picasso-west-brick-path`, follow `juan-gris-paving` through the signed Alberto turn and return. Continue separately to the Dalí bend. Reserve the north ground plan, wall and pergola readers with one editor at X3’s `jgPts`. Check IMG_3131–36 and 3141–55. Resolve `juan-gris-east-walls-order` and `picasso-west-path-garden-wall` before closing the corner. Photograph overlapping house-side kerbs, screens, doorways and pergola posts at Alberto. Keep all four openings solid below their sills and bars.
3. **Alberto and Isabel branches** · Cervantes and north pool owners. Reopen [Alberto](https://daveyboyc.github.io/villacana-venture/afterlight?cam=H11&pose=-112.5865,33.3246,239,-12) and [garden](https://daveyboyc.github.io/villacana-venture/afterlight?cam=H10). Reserve E1 plan and the north pool path separately. Trace from the signed junction and from the garden, then retest confirmed public legs both ways while keeping the parallel ramp, two risers, gate and water controls. First request both ends of Alberto and Isabel from Elena, and paired exterior/interior portal views with the next named corner visible for 003–008. No blind cuts through buildings.
4. **Bolivia frontage and Loira continuation** · north lanes with whole-resort. From [Bolivia](https://daveyboyc.github.io/villacana-venture/afterlight?cam=X3C&pose=-96,-78.8,330,-5) check the residential stretch, walk east to the corner approach and return west via the junction. Reserve X3’s frontage and roads. Trace `lisa-shop-details` against 09–12 and preserve the left ramp, two risers and rail. Keep the residential threshold closed. Survey the Loira outer face, reverse from Dalí and Gregorio ramps separately before assigning routes. Resolve `loira-outer-frontage`. Keep off-site tracks and the Calle de la Luz barrier as a separate whole-resort decision.

The wall scan lists zero local untraced enclosures, seven open setbacks totalling 144 m and six recorded gaps. Priority missing spans are Alberto NE 42–46 m, SW 28–32 m and Isabel SE 32–36 m. The other setbacks are Alberto SW 44–86 m, NE 8–40 and 52–84 m, Isabel NW 14–40 m. All eight [open photo requests](../../../../data/photo_requests.json) are indexed by ID in the inventory, including the external horse entrance, camper boundary, shop and tennis approaches.

## Replay

Use Node with the project dependencies, Playwright Chromium, and Vite on the dedicated port. From the repository root run the first command in a separate shell. Reuse a complete accepted A export via `--base` if available. The recorded run used `/tmp/base551.json`. Keep the browser’s working files outside the evidence directory.

~~~sh
npm run dev -- --port 4557 --strictPort
npm run audit:coverage -- --area north-lanes
python3 scripts/photo_loop.py --area north-lanes
python3 scripts/audit_wall_candidates.py --area north-lanes
export NORTH_OUTPUT="$(mktemp -d)"
node docs/coverage/areas/north-lanes/capture.cjs
node docs/coverage/areas/north-lanes/capture.cjs --check-entry
~~~

The final command tests the expected safe behavior. It **fails on this baseline**. Unset `NORTH_OUTPUT` to test the saved travel ledger. The other checks validate the evidence only. Linux Chromium 156 used software Mesa, performance tier and no physical phone. On this host the browser launcher was `PLAYWRIGHT_CHROMIUM_EXECUTABLE=/tmp/mesa-chromium`. The replay combines the capture stages run incrementally during the audit. Inspect’s comparison host reported Afterlight light at X3C but produced a byte-identical Details image with no finish flag. Treat that lighting switch as unverified. The actual walkthrough’s golden and midday renders are distinct.

**Touch replay.** Chromium’s emulated landscape thumbstick at 840 × 480 moved from (−107.8, −62.060) through the lowered arm to Z −63.062 and back to −62.063 without a reset. The 18 samples in `views.json → touch.trace` give [frame, player X, Z, ground, camera X, Y, Z]. Desktop used player updates. No page errors observed. The gate-side rejected pose is logged separately from the successful nearby reverse. All 42 image hashes, 46 source hashes, 12 supplemental file hashes and the full D record and summary arrays were checked against the inputs. No change to live behavior or independent verdict claimed.


[Independent photo and browser review](independent/README.md)
