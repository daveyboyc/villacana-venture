# Middle Pool · the bank across from the saved camera

[#850](https://github.com/daveyboyc/villacana-venture/issues/850) · [Original clean and marked PNGs and note](https://github.com/daveyboyc/villacana-venture/tree/a68ba70cadbd102599c4ee1290bdf4a843ed50ad/feedback/play-notes/2026-12-31T09-36-12Z_middle-pool_2ioe) · [Live camera](https://daveyboyc.github.io/villacana-venture/afterlight?pose=-133.605,86.681,270.14,-5.23&t=midday&q=performance&autostart=1) · [Draft camera](https://daveyboyc.github.io/villacana-venture/pr-851/afterlight?pose=-133.605,86.681,270.14,-5.23&t=midday&q=performance&autostart=1)

Dave circled the area between the north path and brown door. His central ray crosses the absent planter and reaches ground at (−142.156, 0, 87.505). The lower marks hit middle-pool-north-path. The comment contains three categories and no object name. The original build bd66348, fresh [production replay](live.jpg) and local main eb09e44 show bare ground beneath the tree. Only generated indexes changed between the upload and this baseline.

## Evidence and limits

[IMG_2331](../../../public/photos-ref/IMG_2331.jpg) shows stone touching a low white face on the right when looking downhill. [IMG_2332](../../../public/photos-ref/IMG_2332.jpg) and [IMG_2713](../../../public/photos-ref/IMG_2713.jpg) look back from the pool. A clipped hedge rises from the wall beyond the break for the stair, on the left before the pergola. [IMG_2715](../../../public/photos-ref/IMG_2715.jpg) confirms the finish beside the lawn. These are opposing views, not a new solve.

* **Base inheritance** — Restore [middle-pool-nw-hedge-bed](../../../data/raised_terraces.json#L417) only. Reuse the eight outline vertices, front edges 0–2, 180 mm render, 35 mm coping and 15 mm overhang, soil and the recorded clipped planting. Three straight runs approximate the photographed curve. The cut ends use plain render below horizontal soil. The hedge uses the street kit sprays and foliage core, 1 m high, 0.7 m deep, inset 0.5 m. Rounded ends and overlap are visual estimates.
* **Levels and finish** — Apply the registered 0.4 m rise to the existing #806 gate grade at the Base point (−138.1, 86.2). Local soil y ≈ 0.597 m. This is a local rendering datum, not an absolute survey height. The cap stays level as the path climbs. An initial trial left up to 0.38 m of green grade mesh visible. Join the existing stone polygon to those same three front edges and stair toe at its unchanged 24 mm offset. No edits to the lane, lawn outline, walking masks or grades.
* **Walkability** — No change to player code, water, closed houses, gate or stair. The existing stair, pergola and door stay in place. The geometry check samples 90 sections including the stone 5 mm from the face, 330 submerged branch vertices and 3,340 inaccessible bed samples. Nearest sampled walkable point along the face normals is 0.34 m away (20 mm sampling). The gate to west path and return took 914 updates in total at forward magnitudes 1 and 0.8.
* **Elena finish** — This restores the foreground bank. The upper private ground, tree base, exact gate tie and apparent low door threshold behind it remain unresolved. A scaled view showing both posts, the wall end, door sill, stair and pool together, plus a reverse from the deck, would constrain the ±0.7 m registration and hidden grade. Preserve the #619 and #616 holds. No change to access or new structural measurement. Placement remains estimated and open to correction.

## Stair junction after independent review

[First review](https://github.com/daveyboyc/villacana-venture/pull/851#issuecomment-8251418667) · [IMG_2331](../../../public/photos-ref/IMG_2331.jpg) · [Raised patio notes](../../MIDDLE_POOL_RAISED_PATIOS.md)

On ef46a45 the outward rays at local stair (0.60, 0.50), y 0.12 hit paint at 0.0900 m and vertical mulch at 0.13483 m. The lane was visible below at y 0.01679 m. IMG_2331 shows the low white edge meeting the steps on the downhill right. The map establishes the arrangement but cannot resolve that 22.5 cm gap. Continue the existing section to the painted side at half the modeled stair width. Keep mulch horizontal and use plain render on the exposed cuts up to soil level. The obscured rear finish is an estimate. No raised return, extra coping around the back, change to stair dimensions, new grade or access.

Left is failed ef46a45 and right is the revision in these pairs only. [MP1 uphill](repair-MP1.jpg) · [MP1R downhill](repair-MP1R.jpg) · [saved 2ioe](repair-850.jpg) · [return](repair-return.jpg) (−136.72, 91.73), 343°, −7° · [low toe](repair-toe.jpg) (−137, 0.62, 88.24), 249°, −12° · [reverse](repair-reverse.jpg) (−139.05, 1.05, 89.63), 38°, −28° · [low across](repair-low.jpg).

![Looking up the west stair](repair-MP1.jpg)

The old probe point is now inside the fill. Cast toward each face from outside each solid at y 0.12. At 91 sections including u 0.60 the largest absolute separation is 0.0000065 m rounded up. Cast down at 2,458 points over the former slot, starting 0.1 mm from the stair. All are closed to walking and supported under both the authored ground and the forced 1 m Base patch. Test the full outline separately at 663 points 1 mm inside the edge, including the hidden rear.

The low toe view also exposed a small green remnant in front of the new junction. The stone strip now follows the end of the render around to the first riser and rejoins the existing path at the stair centreline. It passes 5,006 downward probes at the same grade plus 24 mm. The lane and stair models are unchanged.

**Residual private terrain overlap.** All original edges have support. The forced Base patch still projects above the soil at 239 of 663 outline points along rear edges 5–7, up to y 0.868 m against soil y 0.597 m. The failed build and the repaired end yielded identical sample positions and heights there. The authored backing stays below. This is outside the stair contact. The check reports the overlap and rejects extension to the stair or increased extent or peak. Resolving the hidden rear grade requires private-side level evidence and separate scope.

## Saved views

Left is eb09e44 and right is the draft. Performance, 420 × 722 touch emulation, vertical FOV 78°. For notes use the exact position and direction from each JSON, including absolute eye y. The new image is 753 × 1295. Its camera is (−133.604921, 1.623940, 86.681478), yaw 270.13544°, pitch −5.23294°. Pairs use renderer time 42 and dt 0. Water, leaves and exposure can still vary.

![Saved midday view](850.jpg)

[Golden light](golden.jpg) · [Low at stair](low.jpg) (−137, 0.65, 88.24), 320°, −7° · [Uphill](up.jpg) (−136.5, 93), 344°, −19° · [Down from pergola](down.jpg) (−139.08, 81.96), 160°, −17°. Standing checks use ground + 1.62 m. Landscape pairs use midday, 512 × 288, named preset positions, angles and lenses from area.ts with the same H1 initialization on both sides.

[MP1](MP1.jpg) · [MP1R](MP1R.jpg) · [H16](H16.jpg) · [North H8](H8.jpg) · [H1](H1.jpg) · [H9](H9.jpg) · [H2](H2.jpg) · [H12](H12.jpg) · [H11](H11.jpg) · [H6](H6.jpg)

| Earlier golden note | Finding on main and what still needs checking |
| --- | --- |
| [#768](768.jpg) | Continuous stone now replaces the gap in the old upload. The cross-path shoulder and lawn still look too square versus [2714](../../../public/photos-ref/IMG_2714.jpg) and 2331. Keep the triangular lawn and verify both turns before changing its outline. |
| [#769](769.jpg) | #774 replaced the barred opening with closed louvred doors and lamps behind the parasol. Keep private. Check the original view independently on production. |
| [#770](770.jpg) | #846 replaced the rectangular grid with sparse transverse joints. [2195](../../../public/photos-ref/IMG_2195.jpg) and 2332 support that change. The east pair beside the ring in 2193/2194/2679 does not locate a shower at the west ladder. Need a wide view with ladder, drain, coping and any post foot. |

#842 was the southwest ramp below Eva. None of these notes is closed by restoring its separate northwest counterpart. Independent same-camera production verification remains required.

## Local checks

Run the following from the repository root with Chromium and dependencies installed. Serve the built dist on loopback 4793 and the Vite development site on 4792 for these scripts.

```sh
npm run build
python3 scripts/check_placement_changes.py --base origin/main
node docs/reviews/middle-pool-850/check.cjs
node docs/reviews/middle-pool-850/controls.mjs http://127.0.0.1:4793/
```

The local build and placement gate passed. The area photo loop lists 3 solved views and 39 requiring a solve or limitation. The wall inventory remains incomplete. These captures use the saved cameras rather than a fitted real-world camera. The first baseline Vite export used an absolute destination that the alias copier could not resolve. A relative destination succeeded. The first layout run during simultaneous software rendering timed out waiting for a visible reference pin. See the draft checkpoint for the isolated rerun and full CI.

The scene test requires both soil and coping at their recorded offsets and checks the underlying stone against the existing slope. Browser controls send touch and keyboard events with automatic heading, without drawing intermediate frames. The route starts at the saved viewpoint, passes #768, turns at the gate, returns and heads to the west path and back. This is browser emulation, with no physical device timing claim. The saved midday view adds four calls and 10,853 rendered triangles including the additional stone triangulation. Keep the visual and independent checks separate from the route test.
