# Picasso · lowered entry arm · #661

Walk [from the south](https://daveyboyc.github.io/villacana-venture/afterlight?cam=X3C&pose=-107.7,-60.4,0,-18) or [from the north](https://daveyboyc.github.io/villacana-venture/afterlight?cam=X3C&pose=-107.8,-66,180,-14). Walk straight ahead, then back up. The white and red beam should stop you from either side. To follow the footpath, pass around the west end via (−112.3, −61). The old direct diagonal from X3C to (−113.2, −65.6) cuts through the beam. Discard that straight crossing as evidence for the north-lanes mouth. Keep the historical audit visible until a fresh survey.

## Placement and access

The independent pre-edit review compared [IMG_3131](../../../public/photos-ref/IMG_3131.jpg) and the October street views with the plan on 493aa581. X3 was unchanged through 5cd65927. The white island, cabinet, low approach arm, rest, bollard and booth agree in arrangement. The image does not establish a surveyed gap or a public crossing. References for #132 and #396 are still estimates. This correction preserves the layout from #557.

[Maps 03](../../../reference/google-maps/03-street-view-loira-entry-barrier-2024-10.jpg) · [Maps 04](../../../reference/google-maps/04-street-view-bolivia-exit-barrier-2024-10.jpg) · [Maps 05](../../../reference/google-maps/05-3d-top-down-car-park-north-entrance.jpg) · [Maps 06](../../../reference/google-maps/06-street-view-bolivia-gatehouse-north-2024-10.jpg) · [Maps 07](../../../reference/google-maps/07-street-view-bolivia-gatehouse-window-2024-10.jpg) · [Maps 08](../../../reference/google-maps/08-street-view-bolivia-exit-lane-2024-10.jpg)

The pivot (−104.95, −62.87) is 0.21 m from the flange centre (−104.982, −63.078). Rendering and collision share that offset, the direction to the rest (−110.492, −62.228), length and angle. The entry stays at 0°, about 0.95 m above the sloping ground. At X −107.7 its centre is Z −62.6583. A 0.024 m half-width plus 0.28 m shoulder margin stops the player before the mesh. A test along the pivot line alone would miss the defect. The raised 68° exit at X −93 is a walkthrough convention. Maps 04 and 08 show it down.

Keep the existing ±1.5 m and ±5° uncertainty. The plinth is solid. The bollard at (−111.3, −61.87) remains a visual detail with a walkable centre in both versions. No new ground opens. Photo requests `picasso-gatehouse-west-clearance` and `picasso-gatehouse-east-clearance` ask for eye-level views from safe public footways showing both island ends, kerbs, signs, bollard and connections to Juan Gris and the long wall. Leave access unchanged pending evidence.

## Matched views

[Camera positions, poses, lenses, lighting, tier and errors](views.json). The entry arm and rest remain aligned in both lights. Base retains the same island and the brick approach. X3A still has simpler planting and a dark distant strip. The Elena controls retain the arch, steps, façades, planting and tiled routes. No area grade change or Elena finish claim.

| View | Original | Base layout | Details | Inspect lighting | Afterlight midday | Golden |
|---|---|---|---|---|---|---|
| X3C | [IMG_3131](../../../public/photos-ref/IMG_3131.jpg) | [layout](captures/X3C-layout.jpg) | [details](captures/X3C-details.jpg) | [lighting](captures/X3C-lighting.jpg) | [midday](captures/X3C-midday.jpg) | [golden](captures/X3C-golden.jpg) |
| X3A | [IMG_2444](../../../public/photos-ref/IMG_2444.jpg) | [layout](captures/X3A-layout.jpg) | [details](captures/X3A-details.jpg) | [lighting](captures/X3A-lighting.jpg) | [midday](captures/X3A-midday.jpg) | [golden](captures/X3A-golden.jpg) |
| H6 | [IMG_2974](../../../public/photos-ref/IMG_2974.jpg) | — | — | — | [midday](captures/H6-midday.jpg) | — |
| H11 | [IMG_2286](../../../public/photos-ref/IMG_2286.jpg) | — | — | — | [midday](captures/H11-midday.jpg) | — |
| H12 | [IMG_2800](../../../public/photos-ref/IMG_2800.jpg) | — | — | — | [midday](captures/H12-midday.jpg) | — |
| H2 | [IMG_2459](../../../public/photos-ref/IMG_2459.jpg) | — | — | — | [midday](captures/H2-midday.jpg) | — |
| H9 | [IMG_2537](../../../public/photos-ref/IMG_2537.jpg) | — | — | — | [midday](captures/H9-midday.jpg) | — |
| H1 | [IMG_2520](../../../public/photos-ref/IMG_2520.jpg) | — | — | — | [midday](captures/H1-midday.jpg) | — |

## Real player

Baseline 2e87639d (main 5cd65927 plus claim), candidate 7afe8b82 with X3 code at 61d1879d. Chromium performance tier. Hold W then S, or drag the on-screen stick forward then backward with emulated touch. Each row is one continuous visit. JSON files record the exact URL, viewport, yaw, pitch, field of view, frame samples, walkability and errors. The south baseline reached the far side of the beam. Both candidate approaches stop and allow retreat. The exit is the negative control.

| Run | X | Start Z | Out Z | Return Z | Images |
|---|---:|---:|---:|---:|---|
| [before-keys-south](before-keys-south.json) | -107.7 | -60.400 | -64.533 | -60.610 | [start](before-keys-south-start.jpg) · [out](before-keys-south-out.jpg) · [back](before-keys-south-back.jpg) |
| [after-touch-south](after-touch-south.json) | -107.7 | -60.400 | -62.324 | -60.267 | [start](after-touch-south-start.jpg) · [out](after-touch-south-out.jpg) · [back](after-touch-south-back.jpg) |
| [after-touch-north](after-touch-north.json) | -107.8 | -66.000 | -62.959 | -66.251 | [start](after-touch-north-start.jpg) · [out](after-touch-north-out.jpg) · [back](after-touch-north-back.jpg) |
| [after-keys-south](after-keys-south.json) | -107.7 | -60.400 | -62.340 | -60.521 | [start](after-keys-south-start.jpg) · [out](after-keys-south-out.jpg) · [back](after-keys-south-back.jpg) |
| [after-keys-north](after-keys-north.json) | -107.8 | -66.000 | -62.950 | -65.824 | [start](after-keys-north-start.jpg) · [out](after-keys-north-out.jpg) · [back](after-keys-north-back.jpg) |
| [after-keys-exit](after-keys-exit.json) | -93.2 | -62.000 | -68.233 | -62.210 | [start](after-keys-exit-start.jpg) · [out](after-keys-exit-out.jpg) · [back](after-keys-exit-back.jpg) |

The straight approach to the old north-lanes endpoint also reaches a pre-existing raised planter near Z −64.565 to −65.6. Ground support underneath does not prove clearance there. Use the brick route to (−115.1, −63) for a clear control. The rest has a small visible gap to the arm in close-up and the stripe proportions differ from the photograph. No barrier mesh was moved.

## Independent review · scoped pass

A separate reviewer on detached 61d1879d checked the originals, [Base](independent/base.json), [keyboard](independent/keys.json), [touch](independent/touch.json) and [local grid](independent/grid.json). Browse [their frames](independent/), including the [low view](independent/keys-close.jpg), [south stop](independent/keys-south-out.jpg) and [reverse touch stop](independent/touch-north-out.jpg). The reviewer confirmed the only subsequent runtime delta through e5aae244 was the North Pool rail work on main. Both X3 files match the reviewed revision.

| Approach | Keyboard stop or furthest Z → return | Emulated touch Z → return |
|---|---|---|
| South | −62.342 → −60.482 | −62.348 → −59.809 |
| North | −62.953 → −65.883 | −62.952 → −66.631 |
| Exit X −93 | −66.338 → −62.625 | −67.223 → −61.645 |
| Booth X −100 | −63.805 → −62.344 | −63.802 → −62.023 |

No reset, page or HTTP errors. Touch overshot the starts on retreat. No physical handset tested. Nearest ground support on the approaches was within 3.1 mm. The booth also has an existing island surface 183 mm above ground. The brick join passed 41/41 samples and X3A passed 81/81, with nearest support within 4.8 and 6.8 mm respectively.

The 5 cm grid found 178,596 unchanged points, 1,485 newly blocked within the arm envelope and zero newly open. All 101 beam samples switched from open to blocked. Independent vertical rays hit the mesh at 41/41 beam locations. The shoulder at (−107.7, −62.43) stops without a mesh overhead. The centre at (−107.7, −62.65) stops with a mesh at +0.983 m.

In the independent JSON, capture rows contain the trace, light and tier. Trace columns are frame, player XYZ, camera XYZ, heading, pitch, field of view in degrees, ground Y and walkability. Probe columns are X, Z, walkability, ground Y and hits as height above ground, mesh and parent. Canvas captures use performance mode at 512 × 288 and 320 × 180.

## Recheck

Run `node --test scripts/pilot_X3_test.cjs` and, with Vite running, `PILOT_BASE=http://localhost:4731 node scripts/pilot_X3_barrier.cjs` using your server port. Check horizontal rays against both actual arm faces. The integrated run passed the five plan tests and all six browser cases. The first 90-second launch timed out under software rendering. The retry allowed 600 seconds. Both area photo loops and wall audits ran. Three generated conflicts after #707 were rebuilt from merged sources. The dashboard checks passed. The historical register test requires an untracked global capture absent in this worktree and could not run. The prior whole-resort report remains stale. See [#710](https://github.com/daveyboyc/villacana-venture/pull/710) for patrol results, deployment and production replay.
