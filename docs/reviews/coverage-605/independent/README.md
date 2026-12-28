# Independent verification · #605

**PASS for the #605 evidence refresh at `9f4abcba3848cdc1dbf6585362ff989295358428`.** Coverage remains incomplete. See the final verification below.

## Scope and sources

I used detached `59ad2490d27e3dc217b479513fa012e39b7b85f5` on port 4695. The scene, data, public assets, exporter and verifier code match `c626e675`. I opened the 18 full-size originals cited below before reading the #605 builder review. Checks cover the evidence refresh. All measurements here are runtime observations. No placement, access, area finish or device approval follows.

## Base inventory

I recomputed SHA-256 over JSON.stringify on each full inventory after removing only revision, base and timestamp. The current exporter returns inputDigest `b9a8cd8f9008274c4442838f4caa4f61185ce37bf93c9fd1e285370d8ce73b54`. Replacing just that field in the #594 inventory reproduced the exact key of the fresh export at `185b5009`. This tests the entire object including records, bounds, instances, links, gaps and findings.

For the alternate representation I reconstructed the [#594 input](../../coverage-594/independent/README.md) from the #554 loaded archive, including #594’s four additional surfaces.ts source references. I required the exact old manifest key before substituting the new digest. Both resulting keys and values match the [candidate manifest](../../../coverage/report/inventories.json).

| Representation | #594 key prefix | #605 key prefix | Components | Layout | Details |
|---|---|---|---:|---:|---:|
| Crossed cards, observed in the fresh run | 3b882ea7 | 0ed8dec9 | 16,804 | 7,183 | 1,008,360 |
| Loaded models, archive verification | d7984a5b | 4c677255 | 16,808 | 7,183 | 1,008,364 |

The inventory still has 892 source features and 1,385 named records, with 352 unmatched sources and 9,804 unmatched components.

## North Pool

[IMG_3170](../../../../public/photos-ref/IMG_3170.jpg) distinguishes the buff stone cuts above pale risers beside the rounded white bed. [IMG_3169](../../../../public/photos-ref/IMG_3169.jpg) shows the lawn, tall yucca cluster, bin and gate. The cluster hides the steps from that direction. I compared the [#603 review](../../north-pool-step-edges/README.md) and its landscape midday and portrait golden pairs. The joints previously striped the vertical lips. The change leaves the tread pattern on top and reduces staining below. The NP1 source diff changes the surface shader. Wear, grain and evening colour remain estimates. The protected 120-frame review belongs to that scene change. This documentation refresh leaves its runtime untouched.

## Eye-level checks

These are fresh Chromium/Mesa visitor frames at 800 × 450, DPR 1, midday, Performance. I used [the recorder’s](../../../../scripts/coverage/views.cjs) named camera and read back the active lens, position, heading and pitch. Every lens was 62°, including NP6 (authored 55°). All starts were walkable. See [actual poses and checksums](views.json). The independent order started with NP6, H10 and H17 before the previous ten controls. I compared structure and visible features with [#594](../../coverage-594/captures/). H1 is conspicuously darker here, with a mean absolute RGB difference of 47.45/255. The [exposure pass](../../../../src/pilot/render/post/exposure.ts) uses the previous frame, so this reordered run cannot isolate a lighting change.

| Photo | Independent view | Observation |
|---|---|---|
| 3170 and 3169 above | [NP6](NP6-midday.jpg) | Three pale risers, buff edges, curved bed, path cover and open gate. Both leaves stand open in the render. The left leaf partly closes the opening in 3170. |
| [3165](../../../../public/photos-ref/IMG_3165.jpg) and [2974](../../../../public/photos-ref/IMG_2974.jpg) | [H10](H10-midday.jpg) | Red tiles meet stone at the arch. Lawn and tree beyond agree better with 2974. The right grille, planter and close pool barrier seen in the authored reference 3165 are absent here. Keep the viewpoint association unresolved. |
| [2204](../../../../public/photos-ref/IMG_2204.jpg) | [H17](H17-midday.jpg) | Pool curves, rails, rings and deck tongue read clearly. I cannot resolve the glass perimeter in this frame. The original looks down from above. |
| [2520](../../../../public/photos-ref/IMG_2520.jpg) | [H1](H1-midday.jpg) | Floor flower, staggered inserts, paired pots, door recesses and arch remain visible. Far gates look pale. |
| [2537](../../../../public/photos-ref/IMG_2537.jpg) | [H9](H9-midday.jpg) | Shutter left of the arched recess, grille and mat. The number above the door is missing from this view. |
| [2459](../../../../public/photos-ref/IMG_2459.jpg) | [H2](H2-midday.jpg) | Three white fronts beside the red ramp. The ramp looks smoother than the studded photo surface. |
| [2800](../../../../public/photos-ref/IMG_2800.jpg) | [H12](H12-midday.jpg) | Flowering corner, tiled name and lamp. Fan palms are sparse and the camera faces down the other branch. |
| [2286](../../../../public/photos-ref/IMG_2286.jpg) | [H11](H11-midday.jpg) | Cross drain, ramp left and steps right. Right hedge has less variation than the original. |
| [2974](../../../../public/photos-ref/IMG_2974.jpg) | [H6](H6-midday.jpg) | Lamp, column bands, planters and gateway beyond the terracotta lane remain. Left grille is hard to resolve. |
| [2444](../../../../public/photos-ref/IMG_2444.jpg) | [X3A](X3A-midday.jpg) | White planter edge, dark paving, pipe and grille toward the car park. The lane remains deeply shaded. |
| [3202](../../../../public/photos-ref/IMG_3202.jpg) | [X3B](X3B-midday.jpg) | Pollard, lamp and service covers visible. White return below the hedge looks short. |
| [2336](../../../../public/photos-ref/IMG_2336.jpg) | [E2](E2-midday.jpg) | Lamp and lawn left of tile run. Uniform hedge and rounded tree lack the photographed detail. |
| [2504](../../../../public/photos-ref/IMG_2504.jpg) and [2340](../../../../public/photos-ref/IMG_2340.jpg) | [E2A](E2A-midday.jpg) | The gate opens onto bare ground and horizon. The pool garden, ironwork, clipped hedge and curved cap remain unresolved. |

## Independent Base comparisons

I reused the Inspect comparison camera at each horizontal position, heading, pitch and lens. Both modes retained Base's own eye height. All 29 stills passed camera and checksum checks, and each Details capture reported done. Against the five corresponding #594 pairs, only E2A in both modes and H11 Details had different pixels, with mean absolute RGB differences below 0.006/255.

| Layout | Details | Observation |
|---|---|---|
| [NP6](NP6-layout.jpg) | [Patio](NP6-details.jpg) | Three steps beside the curved planter. Furniture and flowers appear in Details. The paving has visible material boundaries. |
| [H10](H10-layout.jpg) | [Gate](H10-details.jpg) | Tile run ends at the stone path. I can see a bollard beyond but no iron leaves from here. |
| [H17](H17-layout.jpg) | [Pool](H17-details.jpg) | Steps and rails visible. Details adds two rings in frame, a striped awning and twin showers. |
| [H1](H1-layout.jpg) | [Tunnel](H1-details.jpg) | Floor inserts and paired doors present. Hanging lamp and plants appear in Details. |
| [H9](H9-layout.jpg) | [Doorways](H9-details.jpg) | Both stills are flat colour. Keep both unverified despite matching poses. |
| [H11](H11-layout.jpg) | [Cervantes](H11-details.jpg) | Grate and steps visible. The right planting bed has more bare soil than in 2286. |
| [X3B](X3B-layout.jpg) | [Junction](X3B-details.jpg) | Dark foreground gaps and extra steps on the right persist. |
| [E2A](E2A-layout.jpg) | [Eva](E2A-details.jpg) | Buildings and greenery show through the gate in Details. The visitor page lacks that backdrop. |

## Walk export and independent movement

At `fea7db5c`, I verified the current walk fingerprint and compared all 232 nodes, 202 edges and 22 destinations to the prior report. All static records, direction outcomes and defect lists match. The five public joins still interrupt all ten directions. The largest consecutive ground changes at Picasso were 0.6434 m and 0.6498 m, at the lawn 0.2859 m and 0.3611 m, and at the promenade 0.5935 m and 0.5763 m. Keep these runtime differences separate from physical step heights. No active sample failed the 12 cm support check.

Silvia remains blocked with the reverse unavailable. [IMG_2664](../../../../public/photos-ref/IMG_2664.jpg) shows a tiled lane to an arch and cannot establish the whole connection. [IMG_2297](../../../../public/photos-ref/IMG_2297.jpg) shows the closed gate beside mesh fencing. Dalí still carries jump and transition defects in both directions, with access unknown. I reviewed these traces without independently walking those two routes.

I opened /afterlight with visitor controls on, using Chromium on a shared host. I used W and S at 480 × 320 CSS pixels and the upper and lower stick at 360 × 512 with touch emulation. The movement captures use DPR 0.5 and midday Performance. Each new route began at a checked camera position. I used the named camera helper between routes in the same loaded region. Each out-and-back pair used continuous visitor input without resetting the position between legs. The linked records include poses, observed player samples, ground and downward surface rays. A return from a stop means retreat, with no claim of access from inside.

| Route and record | Entry | Across or stopped | Back |
|---|---|---|---|
| [desktop-gate](desktop-gate.json) | [Start](desktop-gate-entry.jpg) | [End](desktop-gate-end.jpg) | [Return](desktop-gate-return.jpg) |
| [desktop-eva](desktop-eva.json) | [Start](desktop-eva-entry.jpg) | [End](desktop-eva-end.jpg) | [Return](desktop-eva-return.jpg) |
| [desktop-threshold](desktop-threshold.json) | [Start](desktop-threshold-entry.jpg) | [End](desktop-threshold-end.jpg) | [Return](desktop-threshold-return.jpg) |
| [touch-gate](touch-gate.json) | [Start](touch-gate-entry.jpg) | [End](touch-gate-end.jpg) | [Return](touch-gate-return.jpg) |
| [touch-eva](touch-eva.json) | [Start](touch-eva-entry.jpg) | [End](touch-eva-end.jpg) | [Return](touch-eva-return.jpg) |
| [touch-threshold](touch-threshold.json) | [Start](touch-threshold-entry.jpg) | [End](touch-threshold-end.jpg) | [Return](touch-threshold-return.jpg) |

**Gateway.** At bearing −30.22688°, pitch −20°, I aimed one metre either side of the intersection of the [Elena lane and gate](../../../../data/elena_north.json). Both controls passed through to stone paving and backed onto tile with no loading veil. The hedge corner, path cover, yucca and bollard remained in view. This only tests the simulated open leaves.

**Eva.** From the pool side at −115.739, 83.515 m, bearing 59.62675°, pitch −20°, both controls entered Eva and returned. Ground changed 0 → 0.06 → 0 m. The scene switched beneath the veil on every leg. Plain ground and walls gave way to green lawn, a tree and hedges, then disappeared on return. This remains a continuity failure.

**Restricted threshold.** [IMG_2334](../../../../public/photos-ref/IMG_2334.jpg) shows a separate raised entry beside the open double gate. At bearing −121.44096°, pitch −20°, both controls stopped about 1.34 m along the 2.45 m probe, between the white planters. Both backed away. A blocked entry is expected. The plain face in the render leaves the recess unresolved.

Desktop used 62° and emulated touch 78°. Arrival means an active sample within 18 cm of the target in the expected region. Stopped touch positions include overshoot, for example about 22 cm on the threshold retreat. Across the six round trips, no active trace sample failed walkability or support. Maximum sampled stride was 0.210 m desktop and 0.176 m touch. Support during the veil remains inconclusive. The browser logged no page or image errors. These software-rendered checks give no physical phone timing.

## Final verification at 9f4abcba

I checked out the candidate detached. Only documentation differs from the runtime at `c626e675`. I repeated the walk comparison and checked the [builder report](../README.md) against the originals and independent observations above. The unresolved H10 sightline, gate leaf angle and estimated stair wear are consistent with my review.

I ran `node scripts/coverage/views.cjs --check --out docs/coverage/views/baseline.json` and reviewed the [46 captures](../captures/). All ten cameras, both profiles and the checksums passed. All 40 matched camera records agree with #594. The 20 shared camera records in my independent sample agree exactly with this candidate. Of the 20 Base stills, only E2A Layout and Details differ in pixels from #594, by less than 0.005/255 mean absolute RGB. Both H9 views remain flat. The matched sequence reduces the [H1 midday](../captures/H1-midday.jpg) difference to 0.83/255 versus #594. The maximum among the 20 matched Afterlight stills is 6.24/255 at H9 midday. The larger difference in my reordered H1 run is consistent with exposure history. I saw no lost opening, riser or other structural regression in the matched views.

Each profile completed three round trips with a loading veil on every leg. The longest interruption was 74.921 s on desktop and 75.544 s on emulated touch. The 350 ms desktop turn still missed. Sustained input and the touch swipe worked. Both reopened the note at X −155.195, Z 34.840, bearing 179.4°. Host memory pressure included an out-of-memory kill during the shared run. Keep performance and physical device sign-off open.

All 45 coverage tests passed. I ran `npm run audit:coverage -- --base /workspace/scratch/zones/base605.json` and verified the global report. Input validation passed with fingerprint `8df98051b10601135af9a9c435b1f62ccd08ecea576e56ed7b35c18cb41438ee`. The report retains 0/892 approved matches, zero exclusions, 0/10 uninterrupted public directions, 218 unknown access records, 196 edges with untested directions, 11 unplaced records and 11,478 findings. Public destinations remain unassessed and Elena finish remains unverified.

**Next action.** The coordinator can proceed with the remaining integration and deployment checks. Keep all access, placement, continuity and visual findings open.

**Workflow lesson.** Repeat named cameras in the same order for brightness comparisons. An independently reordered run is useful for checking shapes but can change exposure.
