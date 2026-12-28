# Independent renewal after #608 and #609

I archived the [first review](../README.md) and verified the archive against the integrated copy. My detached browser target `a3943f8c97dbbb294888bf296b571fbec31c318e` has the runtime of `398e71d0`. The 18 full-size originals I inspected in the first review are unchanged. The Performance renderer now skips offscreen ranges of opaque trunks and hedge cores. The note HUD also changed. Both changes require fresh observations.

## Base comparison

I recalculated both [manifest keys](../../../../coverage/report/inventories.json) using the old card export and the #554 loaded-model archive reconstructed as in the [first review](../README.md). I required both old keys before replacing inputDigest alone. Excluding the three run fields, the cards key changes from `0ed8dec9` to `0dea43f2`, and the loaded-model key from `4c677255` to `bc4dd1d1`. The second key matches the fresh export in full. A direct comparison with the earlier card key fails because the loader finished both models on this run.

Only eight component IDs differ, all in Details and owned by whole-resort. The table omits the common `component:` prefix.

| Earlier card | Loaded banana parts | Candidate areas |
|---|---|---|
| `0cb88c62c43ef44245d3c150` | `16e467ac627727d3d3c4cc1e`, `790ecb602211f1da4e8be79e`, `b8471b3e38b4fb492bd61b07` | barraka-beach, paseo, south-pool. The last part lacks the south-pool tag. |
| `471288711bdecfb4ef4ec9fd` | `38547d2956f7ac6e45c55c4e`, `96195c08eacedef9501348c2`, `aa58eacd0008087611a840b6` | barraka-beach, cervantes, dali |

Removing two cards and adding six parts changes the component count from 16,804 to 16,808 and unmatched components from 9,804 to 9,808. Layout remains at 7,183. Details increases by four to 1,008,364. The overlapping area counts cannot be summed. These substitutions do not establish new features or changed placement.

## Independent Performance views

I used one local Chromium session with Mesa at port 4695, midday, HUD hidden, DPR 1. Open `/afterlight?cam=NP6&t=midday&q=performance&hud=0` and switch to the named cameras in sequence. Read back the rendered lens, even for NP6 authored at 55°. I used [desktop](desktop.json) at 800 × 450, 62° and [emulated touch](portrait.json) at 390 × 844, 78°. I opened E2 and E2A separately in Eva on desktop. The two subsequent detached checkouts changed documentation only.

| Desktop | Touch | Comparison against original photos |
|---|---|---|
| [NP6](NP6-midday.jpg) | [NP6](portrait-NP6-midday.jpg) | IMG_3170 shows a partially closed leaf. Here both open out. The curved hedge and thin branching tree survive in both crops. Desktop shows three stone lips beside the bed. Portrait omits the flight. |
| [NP7](NP7-midday.jpg) | [NP7](portrait-NP7-midday.jpg) | As in IMG_3169 the yucca trunk and bin hide the steps farther back. The bollard and cover fall outside the portrait crop. |
| [H10](H10-midday.jpg) | [H10](portrait-H10-midday.jpg) | Pink flowers over the opening and the tree ahead remain consistent with the approach in IMG_2974. Check the photo association before relying on IMG_3165, which looks towards glass between grilles. |
| [H17](H17-midday.jpg) | [H17](portrait-H17-midday.jpg) | The pool lobes, rails, life rings and opposite hedge remain visible. The low angle cannot settle the fence alignment or pool footprint from IMG_2204. |

I also ran the [range check](../../../north-mobile-607/check.js) from NP7 on desktop. Across 24 camera variations it tested 3,456,078 skipped trunk triangles and 3,409,534 skipped hedge core triangles against the clip planes, with no reported clipping or restoration failure. This tests those camera samples only.

## Export checks

I reviewed `9b2d4052` and repeated the image and global audit checks at **`6613dc7666200e8d49eac5e18679d0b84bb78829`**. Only the [review](../../README.md) and its North Pool evidence changed between them. All 45 coverage tests passed on both. I checked the latter against the same raw export with both banana models loaded.

- **Walk** — Against the pre-foliage run at `9f4abcba`, the 232 nodes, 202 edges, 22 destinations and directional outcomes retain the same defects. The largest ground switches at Picasso (0.6434 / 0.6490 m), lawn (0.2832 / 0.3616 m) and promenade (0.5946 / 0.5745 m) need investigation across the region change. Silvia and MP2 stall and lack reverse starts. Dalí still jumps and its access remains unknown.
- **Views** — The recorder verified ten views and two profiles. I inspected the 46 images. All 40 matched cameras agree with `9f4abcba`. The Base pairs retain the flat H9 façade and X3B foreground cut. Only E2A changed in decoded Base pixels by less than 0.004 mean absolute RGB levels out of 255. Afterlight differs most at H6 and H11 golden hour (9.40 and 8.95). My separate midday controls preserve the pots and pebble inset at H1, grille and mat at H9, ramp at H2, palm and lamp at H12, drain and hedge beside the steps at H11, and arch planting at H6. X3A/B stay dark. E2's repeated hedges and E2A's empty opening still miss garden detail.
- **Profiles** — Three round trips on each profile show the loading veil on all twelve legs. The short desktop tap again missed, a sustained key turned from 239.63° to 246.52° and the touch swipe reached 253.38°. Both reopened the saved pose (−155.195, 34.840, 179.4°). This checks reopening only. No pending upload was exercised.
- **Global** — `npm run audit:coverage -- --base /workspace/scratch/zones/base605.json` validated the inputs with fingerprint `193c8d3f9c5e5c25ab9b3a5976acfab630c7bc2ee8fb35d7c3a28823a8224918`. The 11,482 findings include the net four extra unmatched parts. There are 0/892 matched Base IDs, zero exclusions, 0/10 uninterrupted public directions, 218 unknown access records, 196 edges with untested directions and 11 unplaced. Public destinations remain unassessed and Elena finish unverified.


## Fresh movement checks

With the HUD on I set the [same three starting poses](../README.md) separately, at pitch −20°. I held W then S at 480 × 320, and the upper then lower stick at 360 × 512 with emulated touch, both at DPR 0.5. I kept the same live visitor between the two legs of each trip. I stopped on an active sample within 18 cm of target in the expected region or after 12 stalled frames. The final camera can coast after release.

| Trace | Approach | Stop | Retreat |
|---|---|---|---|
| [desktop-eva](desktop-eva.json) | [Start](desktop-eva-entry.jpg) | [End](desktop-eva-end.jpg) | [Return](desktop-eva-return.jpg) |
| [desktop-threshold](desktop-threshold.json) | [Start](desktop-threshold-entry.jpg) | [End](desktop-threshold-end.jpg) | [Return](desktop-threshold-return.jpg) |
| [desktop-gate](desktop-gate.json) | [Start](desktop-gate-entry.jpg) | [End](desktop-gate-end.jpg) | [Return](desktop-gate-return.jpg) |
| [touch-eva](touch-eva.json) | [Start](touch-eva-entry.jpg) | [End](touch-eva-end.jpg) | [Return](touch-eva-return.jpg) |
| [touch-threshold](touch-threshold.json) | [Start](touch-threshold-entry.jpg) | [End](touch-threshold-end.jpg) | [Return](touch-threshold-return.jpg) |
| [touch-gate](touch-gate.json) | [Start](touch-gate-entry.jpg) | [End](touch-gate-end.jpg) | [Return](touch-gate-return.jpg) |

Both controls crossed the gate onto stone and returned to tile. The trunk, hedge, cover and bollard remained in view. The restricted MP2 approach stopped between the raised beds at 1.340 m desktop and 1.344 m touch, then allowed retreat. The plain face still leaves the recess in IMG_2334 unresolved. Both controls reached Eva and returned through a veil in each direction. The plain ground beyond the lane still switches to a lawn with a tree and hedge. The touch return coasted 23 cm beyond its target.

Across the six trips no active sample failed walkability or lacked opaque upward-facing support within 12 cm of the local floor. Maximum sampled stride was 0.210 m desktop and 0.176 m touch. This cannot assess support during world switches. All 44 independent image hashes and starting camera checks passed with [no reported browser errors](findings.json). No physical phone was tested.

## Verdict

**Pass for #605 input freshness at `6613dc76`.** Keep the gate association, sightline gaps, interruptions and access questions open. The software run cannot establish phone performance. Preserve separate manifest keys for both model states so a change in loader timing does not mask a real scene change.
