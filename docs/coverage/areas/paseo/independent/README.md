# Independent review · Paseo #566

Reviewed detached `0481df4812daf1803425c1bd7e47686919d06ecc` against merge base `e8c947940949e70674f0280b13ffddf8d460eacb`. All 61 changed files are under this area's documentation. The before and after runtime is identical. Independent reviewer, no scene edits.

## Reproduction

- Regenerated D with `npm run audit:coverage -- --base /workspace/scratch/zones/base594.json --area paseo`. Valid inputs, fingerprint `5fb3abc98cb2c67a606530bb61d252312539b07206569fa39e2ba299b7d709f6`. D reports 0/280 matched Base IDs, 0/2 passed public directions, 76 unknown access items, 74 edges with untested directions and 5,288 findings. This is a conservative inventory. The visible promenade and player tests below show why zero credited matches cannot mean the whole paseo is absent.
- Inspected the [six Elena standard panels](../../../../reviews/elena-standard/standard.jpg) and 14 full-size [originals](../../../../../public/photos-ref/) before builder conclusions. H1/H9 establish individual recessed openings and paving detail, H2/H11 the changes in ground level and drain, H12/H6 the layered vegetation, fixtures and kerbs. Used the published control sheet after stopping a slow optional live Elena load.
- Chromium via Mesa, local Vite 4666, `/afterlight?cam=P2B&q=performance&t=midday`. [Actual camera poses](poses.jsonl) record XYZ, heading and pitch in degrees, vertical field of view, tier, light, region, frame count and page or HTTP errors. Camera changes use the running app's hero or walkable pose controls. These are approximate viewpoints, without camera calibration.

## Travel

[Player run](player.json) starts at point 1 of the Base skeleton's seafront paseo, follows all 64 points through point 64 and reverses in place. Each row gives target X/Z, actual player X/ground Y/Z and update count. In the loaded coast build I steered the actual player at full walking input every 50 ms of simulated time to within 14 cm of each point. It reached (28.768, 96.356) and returned to (−117.835, 239.831) without a reset. This synchronous test exercises collision and terrain within the build. It does not run the region transition loop or replace real input checks.

[Complete centreline sample](line.json) includes all 71 Base points in each direction. Every segment was divided into k intervals of at most 15 cm with both endpoints tested. A point fails if blocked or lacking finite ground. Of 2,724 samples each way, 1,228 failed. The gap check caught 21 of 30 samples on the western extension and 29 of 38 on the first eastern extension, then all samples farther east. The negative control, the intervening point 1–64 span, had zero failures either way. These are limits of the coast build. Public access beyond either end requires separate evidence.

**Desktop, 720 × 405.** W/S from P2B moved east to (−109.47, 231.16) then back to (−110.35, 231.95). From a separate approach (−3.91, 134.51, 315°, −23°), holding W stopped at (−4.65, 133.83), about 0.56 m short of Guillermo's gate centre. S backed away to (−3.96, 134.52). No reset on either return.

**Emulated touch, 390 × 844.** Chromium mobile mode with touch enabled, DPR 1. Touch events on the visible thumbstick drove the player from [P2B](touch-P2B.jpg) to (−109.67, 231.34) and back to (−110.38, 231.98). On the same separate Guillermo approach, the [gate](touch-sill.jpg) held at (−4.63, 133.80). Reversing returned to (−3.95, 134.47) without a reset. See [the portrait gate](touch-P2D.jpg) and [the west view](touch-P2C.jpg). The separate [player](touch-player.json) and [line](touch-line.json) probes matched desktop byte for byte. No physical phone test.

## Photo comparison

| Matched renders | Full-size IMG references | What I see |
| --- | --- | --- |
| [East](P2B.jpg) and [west](P2C.jpg) | 2350, 2352, 2227 | Pink paving, narrow edge, yellow plinth, dark green fence and white lamps occur in sequence. The regular block courses, coarse fence grid and repetitive arched frontage miss irregular stone, finer wire, screening, balconies, palms and layered gardens. The distant beach view cannot settle the height. |
| [Public](P2D.jpg), [private side](P2E.jpg), [near sill](sill.jpg) | 2485, 2766, 2602 | Guillermo has the shallow arched hood, ringed leaf and striped crossing. The signs, keypad, pier lights and flowering shrubs are conspicuously absent. The bare lawn side lacks the photographed tiled approach detail. The private-side camera is a reference position only. |
| [Inside](P2.jpg), [apron](P2A.jpg) | 2282, 2297 | Dalí has a barred leaf beside a low white mesh return, asphalt, kerb and narrow red ledge. The sign, keypad and hedge beside the door are missing from the inside view. |
| [West limit](west-end.jpg) | 2637 | The view along the last strip shows an abrupt transition to open ground and jagged surface edges. The approach, stone return and two service inserts need a closer matched comparison from farther back. |
| [Picasso](P2F.jpg) and [east limit](east-end.jpg) | 2613, 3064 | Bollard and dark drain are clear at Picasso, with little of the raised pavement and lane detail beyond. The continuation shows a pink bend, a broken-looking inland edge and bare verge. IMG_3064 faces back along the fence, so it supports the material and boundary comparison only. |
| [Barraka](B3D.jpg) | 2604, 2609, 2631 | The red awning, glazing, lawn edge and rails survive. The rope line, lounge chairs, parasol and menu furniture are missing. |

## Submitted evidence

The [submitted inventory](../inventory.json) matches my D inputs, fingerprint, records and summaries exactly. I decoded all 104 local files in the [image ledger](../photos.md) and verified dimensions and recorded digest prefixes. The 14 full-frame comparisons above are my visual sample. `node docs/coverage/areas/paseo/probe.cjs --check` passed against the submitted files.

The [Layout](../captures/P2D-layout.jpg) and [Details](../captures/P2D-details.jpg) captures both display the private-zone lettering. The [submitted midday](../captures/P2D-midday.jpg) and [independent midday](P2D.jpg) views both lack it, as expected from the plain material assigned in [P2](../../../../../src/pilot/areas/P2/index.ts#L90). A mesh-name check alone would miss this failure. The adjacent striped crossing remains visible and is a useful positive control. I could not establish a completed Inspect lighting switch from the [submitted frame](../captures/P2B-lighting.jpg). The desktop Guillermo stop agrees with the submitted outside stop within 1 cm. The submitted integrated transfer traces are separate from my coast-only player test.

I recalculated consecutive sample changes in `supplement.crossings`. The submitted Picasso patrol changed floor by up to 0.5941 m heading into coast and 0.5750 m on return. Dalí's longest horizontal strides were 1.981 m and 1.837 m. My [in-browser gate rule checks](gate-rules.json) returned walkable destinations on the opposite side when facing Dalí from either side. Facing away at the same spot produced no jump. Guillermo produced no transfer and its centre was blocked. These checks reproduce the distinction in code, without independently replaying the submitted integrated keyboard crossings.

## Verdict

**Pass for the #566 audit on the reviewed SHA.** The submitted account of the missing detail and incomplete access matches my checks. Base and existing Afterlight content survive this documentation-only change. No page errors or HTTP failures recorded on either coast run. **Paseo remains below Elena finish and access remains incomplete.** No placement, permission or area-completion approval. Carry the sign, gate operation, Picasso level discontinuity, both ends and frontage gaps into #568. Keep the central route and blocked private gate as controls.

## Renewed review after #605

**Pass for the refreshed audit at detached `7cabd95844032b6013d431880fe013efd7f210cd`.** The earlier figures above describe the original review. A first attempt using the new Base export on the old SHA correctly rejected mismatched inputs. I switched to `1632234cf18c243fcef0acbf897dbcdd4c8ea492`, found the missing name index and stale transfer measurements, then verified the corrections on the reviewed head.

- `npm run audit:coverage -- --base /workspace/scratch/zones/base605.json --area paseo` passed. Inputs, records, summaries and fingerprint `193c8d3f9c5e5c25ab9b3a5976acfab630c7bc2ee8fb35d7c3a28823a8224918` match the refreshed inventory. The strengthened `node docs/coverage/areas/paseo/probe.cjs --check` passed. Rebuilding the name index separately reproduced all 280 entries exactly, with 66 candidates.
- Of 6,648 records, 5,539 are shared. All 6,645 records common to both versions remain identical. As [#605 explains](../../../../reviews/coverage-605/base.md), the two loaded banana models replace crossed cards globally. Only one card overlaps this area. Here `component:0cb88c62c43ef44245d3c150` gives way to `component:16e467ac627727d3d3c4cc1e`, `component:790ecb602211f1da4e8be79e` and `component:b8471b3e38b4fb492bd61b07`. This accounts for two extra unmatched Details components and the increase to 5,290 findings. The physical plants and feature obligations remain the same.
- Recalculating from the refreshed integrated patrols gives Picasso floor changes of 0.5946 m out and 0.5745 m back, with an arrival floor of −1.9376 m. Dalí strides peak at 1.913 m and 1.979 m. The corrected report agrees. This was an evidence recheck using the existing coast photographs, captures and desktop and emulated touch observations. No repeated browser run or new placement claim. Access and finish verdicts remain unchanged.
