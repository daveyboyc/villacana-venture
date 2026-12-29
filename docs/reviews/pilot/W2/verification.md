# Eva west gate and Miguel outlet · #384

Codex · W2 audit against pilot `67769a3de0284b1f1965d35deeba51139af97a21` · [Original join table](README.md) · [Aerial and registry](plan.jpg) · [Inspect Layout](views/inspect0.png) · [Details](views/clear1.png)

**Keep both joins provisional.** The walk works in the cut pilot model. Its last northwest corner conflicts with the uncut registry. Neither a measured placement nor a new verified connection follows from this audit. No scene, registry, Roam, B0, filler or detail changes. #378 supplied the W2 proposal and #380 integrated it.

## What fits

Use the straight Eva tile frame in `src/pilot/areas/W2/plan.ts`. Station s increases towards the pool, c towards the southeast, in metres. Project each point by taking its displacement from (−167.692, 120.859) along the unit axis and its right normal. Compare the two edges at centre ±1. The B0 gate centre is at B0 station 3.30. The interface 0.15 m farther west at 3.45 projects to (34.562193, −0.885521). The pilot shifts from zero at 29.50 to that offset over 5.062193 projected metres.

| Registry control in public/map/skeleton.json | Observation and consequence |
| --- | --- |
| NW 6265801UF1366N_part5 | At s 24.490 the face lies at −1.453. Sliding the entire lane to the gate axis would put the margin 0.432 m inside this house. The current edge leaves 0.453 m. |
| SE 6264401UF1366S_part3 | From s 24.236 to 32.929 the face runs from +1.034 to +0.999. A straight edge at +1 just clips the last vertex by 1.4 mm. Interpolating the face at the taper break gives a minimum tapered clearance of 12.6 mm at s 29.50. |
| NW final corner (−139.37, 101.67) | At s 34.165 the registry is at −1.760 and the tapered edge at −1.816. **56 mm overlap** remains. The pilot cuts the source mass and builds its own wall and bed. This explains a clear walk despite the conflict. |

The test prints minimum signed gaps at nearby registry vertices and the taper break for straight, translated and tapered alternatives. Negative means intrusion. These are model comparisons only. The aerial canopy hides the critical margin. No solved pair, held-out error, photographic RMS or scoped placement approval is available. The 57 mm regression bound rounds the observed conflict outwards and confers no acceptance.

## Read the route in both directions

* IMG_2551–52 face Dalí and its bend and drain. 2553 turns back. 2705–07 approach past the lawn, planting and garden spurs. 2549 looks west toward parked cars. It cannot locate a northern portal in depth.
* 2708 looks past the second grate towards the pool. Match the green mailbox on the reverse in 2248. The apparent straight grout in these views makes the pilot bend questionable. 2709 shows the separate private tiled porch, two steps and short ramp. There is no evidence of public access through it.
* 2710 looks through the open gate. 2711–12 descend to the garden with steps on the left and ramp on the right. 2333 reverses the view. B0 owns this split, with the stair northwest. The three rises total 0.50 m within the 0.45–0.55 m photo range. The 2.60 m ramp in middle_pool_steps exceeds the 1.5–2 m survey-note estimate. The [W2 lidar comparison](README.md#placement-limits-and-requests) uses a 2 m grid and a different datum. It cannot resolve a nosing.
* Miguel is a different, inferred side opening at W2 s 22.212, c −0.857 and +0.600 m pilot height. A working lateral crossing does not identify either real portal. Exclude it from route totals.

Reviewed original-resolution derivatives of 2248, 2333, 2549, 2551–53 and 2710–12. Used repository copies for 2705–09 because matching originals were unavailable. See [matched views](compare.html).

**Next field check** · W2 and B0 should photograph west from between the jambs to the 2708 grate and east from the grate to both jambs. Tape the central joint and both margins perpendicular to the last NW corner and opposite wall in both frames. Level from the garden paving to all three noses, ramp head and grate. Reproject both walls and retest the edge before moving the gate. #134 owns the lane inventory. #157 needs an uninterrupted reverse sequence from Eva through the suspected outlet with the courtyard and signed portals identifiable. Keep the porch private. D2 owns the open road end.

## Reproduce the comparison

Run `npm ci` and `npm run dev` at the pilot base, then on the issue branch. Export `PILOT_BASE=http://localhost:4731` and set `PLAYWRIGHT_CHROMIUM_EXECUTABLE` to Chromium. Run `node scripts/pilot_W2_route.cjs` and `PREFIX=eva- node scripts/pilot_W2_views.cjs 2708 2549 2710 2709 2248 2333 93 96`. The latter writes midday stills under /tmp at 480 × 640 and 68° vertical FOV. Compare with the earlier [approach](construction/2708.jpg), [reverse](construction/2549.jpg), [porch](construction/2709.jpg) and [gate](construction/2710.jpg). Pose tuples (station, heading, pitch) are (21.7, 62, −10), (21, 239, −11), (28.6, 17, −23) and (31.6, 49, −12). View 93 looks down across the landing and 96 across the inferred mouth.

| Check | Before | After |
| --- | --- | --- |
| Six legs, 723 lane and 51 landing probes, 14 lateral walks, 735 single-hit Miguel probes | Pass | Same, 7 mm worst lane difference, stable 22 meshes / 71 emitters / 11 world children |
| Lime wall faces | No direct assertion | Four horizontal rays at s 24.7 and 27.3 to c −1.49 and +1.04 |
| Single floor within 3 mm of expected grade and matching access | First hit on selected mesh at landing | 40 lane and edge probes including drain, 21 stair, 21 ramp and 18 landing probes across W2 clay, iron and B0 upper lane |

The first sweep found two stacked hits at s 29.49 and 29.51, c +0.98. The private nosing at y 0.725 covers the outer margin over clay at about 0.55. Those positions are blocked. Test the single exposed floor at +0.90 and assert both layers separately under the nosing. F2 (#408) should check the projection against a measured sill view. The west planter guard blocks stair c +0.54 at B0 stations 0.11, 0.46 and 0.56 despite a single tread below. Retain the guard and test the inner strip. B0 owns that clearance. No physical phone or frame-time acceptance is claimed.

Production build and placement against origin/main passed. Eva lane, Eva walled lawn, middle pool, Dalí threshold, Silvia tunnel and Paseo wall checks passed. The wider layout test stops at the previously recorded South Dalí 0.16 m rise (#378 and #380). Later assertions remain untested. This audit leaves that unrelated route unchanged. See the linked PR for independent reviews and deployment.
