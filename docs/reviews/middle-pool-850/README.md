# Middle Pool · the bank across from the saved camera

[#850](https://github.com/daveyboyc/villacana-venture/issues/850) · [Original clean and marked PNGs and note](https://github.com/daveyboyc/villacana-venture/tree/a68ba70cadbd102599c4ee1290bdf4a843ed50ad/feedback/play-notes/2026-12-31T09-36-12Z_middle-pool_2ioe) · [Live camera](https://daveyboyc.github.io/villacana-venture/afterlight?pose=-133.605,86.681,270.14,-5.23&t=midday&q=performance&autostart=1) · [Draft camera](https://daveyboyc.github.io/villacana-venture/pr-851/afterlight?pose=-133.605,86.681,270.14,-5.23&t=midday&q=performance&autostart=1)

Dave circled the area between the north path and brown door. His central ray crosses the absent planter and reaches ground at (−142.156, 0, 87.505). The lower marks hit middle-pool-north-path. The comment contains three categories and no object name. The original build bd66348, fresh [production replay](live.jpg) and local main eb09e44 show bare ground beneath the tree. Only generated indexes changed between the upload and this baseline.

## Evidence and limits

[IMG_2331](../../../public/photos-ref/IMG_2331.jpg) shows stone touching a low white face on the right when looking downhill. [IMG_2332](../../../public/photos-ref/IMG_2332.jpg) and [IMG_2713](../../../public/photos-ref/IMG_2713.jpg) look back from the pool. A clipped hedge rises from the wall beyond the break for the stair, on the left before the pergola. [IMG_2715](../../../public/photos-ref/IMG_2715.jpg) confirms the finish beside the lawn. These are opposing views, not a new solve.

* **Base inheritance** — Restore [middle-pool-nw-hedge-bed](../../../data/raised_terraces.json#L417) only. Reuse the eight outline vertices, front edges 0–2, 180 mm render, 35 mm coping and 15 mm overhang, soil and the recorded clipped planting. Three straight runs approximate the photographed curve. The hidden rear and ends are soil cuts. The hedge uses the street kit sprays and foliage core, 1 m high, 0.7 m deep, inset 0.5 m. Rounded ends and overlap are visual estimates.
* **Levels and finish** — Apply the registered 0.4 m rise to the existing #806 gate grade at the Base point (−138.1, 86.2). Local soil y ≈ 0.597 m. This is a local rendering datum, not an absolute survey height. The cap stays level as the path climbs. An initial trial left up to 0.38 m of green grade mesh visible. Join the existing stone polygon to those same three front edges at its unchanged 24 mm offset. No edits to the lane, lawn outline, walking masks or grades.
* **Walkability** — No change to player code, water, closed houses, gate or stair. The existing stair, pergola and door stay in place. The geometry check samples 90 sections including the stone 5 mm from the face, 330 submerged branch vertices and 3,340 inaccessible bed samples. Nearest sampled walkable point along the face normals is 0.34 m away (20 mm sampling). The gate to west path and return took 914 updates in total at forward magnitudes 1 and 0.8.
* **Elena finish** — This restores the foreground bank. The upper private ground, tree base, exact gate tie and apparent low door threshold behind it remain unresolved. A scaled view showing both posts, the wall end, door sill, stair and pool together, plus a reverse from the deck, would constrain the ±0.7 m registration and hidden grade. Preserve the #619 and #616 holds. No change to access or new structural measurement. Placement remains estimated and open to correction.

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

The scene test requires both soil and coping at their recorded offsets and checks the underlying stone against the existing slope. Browser controls send touch and keyboard events with automatic heading, without drawing intermediate frames. The route starts at the saved viewpoint, passes #768, turns at the gate, returns and heads to the west path and back. This is browser emulation, with no physical device timing claim. The saved midday view adds four calls and 10,844 rendered triangles including the additional stone triangulation. Keep the visual and independent checks separate from the route test.
