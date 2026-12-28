# Independent review · Picasso #561

Reviewed detached `8eb77aa32fa17f35fbf2fafdc44c67f2c52cc587` against main `887b0b19a7525c8add2d1f790d7bdfcdfeee1fbe`. The diff is confined to the audit folder. The same runtime serves as before and after. I opened the full repository copies of the photographs and the Elena controls and made my own captures before consulting the report.

Chromium with software Mesa, local Vite port 4661, `/afterlight?cam=X3A&t=midday&q=performance&hud=1`. The built-in camera selector set each pose with the light held at midday. [Desktop](desktop.json) is 760 × 428 at 62° vertical FOV. [Emulated touch](phone.json) is 390 × 740 at 78°. DPR 1 in both. Captures show the rendered canvas. Logs give requested x, z, bearing, pitch and actual camera x, y, z in metres. A selected view may stand outside walking space. These are visual comparisons, with no calibrated alignment or hardware performance claim.

## Reference comparisons

The six Elena views show how discrete openings, mats, tiled steps, adjoining ramps, white kerbs and planted edges read at eye level. See [H1](desktop-H1.jpg), [H9](desktop-H9.jpg), [H2](desktop-H2.jpg), [H12](desktop-H12.jpg), [H11](desktop-H11.jpg) and [H6](desktop-H6.jpg).

| Full reference | Independent | Submitted | Base |
|---|---|---|---|
| [IMG_2444](../../../../../public/photos-ref/IMG_2444.jpg) | [X3A](desktop-X3A.jpg) | [Midday](../captures/X3A-midday.jpg) | [Details](../captures/X3A-details.jpg) |
| [IMG_3202](../../../../../public/photos-ref/IMG_3202.jpg) | [X3B](desktop-X3B.jpg) | [Midday](../captures/X3B-midday.jpg) | [Details](../captures/X3B-details.jpg) |
| [IMG_3131](../../../../../public/photos-ref/IMG_3131.jpg) | [X3C](desktop-X3C.jpg) | [Midday](../captures/X3C-midday.jpg) | [Details](../captures/X3C-details.jpg) |
| [IMG_3100](../../../../../public/photos-ref/IMG_3100.jpg) | [X3D](desktop-X3D.jpg) | [Midday](../captures/X3D-midday.jpg) | [Details](../captures/X3D-details.jpg) |
| [IMG_3098](../../../../../public/photos-ref/IMG_3098.jpg) | [X3E](desktop-X3E.jpg) | [Midday](../captures/X3E-midday.jpg) | [Details](../captures/X3E-details.jpg) |
| [IMG_3099](../../../../../public/photos-ref/IMG_3099.jpg) | [X3F](desktop-X3F.jpg) | [Midday](../captures/X3F-midday.jpg) | [Details](../captures/X3F-details.jpg) |
| [IMG_3125](../../../../../public/photos-ref/IMG_3125.jpg) | [X3G](desktop-X3G.jpg) | [Midday](../captures/X3G-midday.jpg) | [Details](../captures/X3G-details.jpg) |
| [IMG_3124](../../../../../public/photos-ref/IMG_3124.jpg) | [X3H](desktop-X3H.jpg) | [Midday](../captures/X3H-midday.jpg) | [Details](../captures/X3H-details.jpg) |
| [IMG_3105](../../../../../public/photos-ref/IMG_3105.jpg) | [X3I](desktop-X3I.jpg) | [Midday](../captures/X3I-midday.jpg) | [Details](../captures/X3I-details.jpg) |
| [IMG_3118](../../../../../public/photos-ref/IMG_3118.jpg) | [X3J](desktop-X3J.jpg) | [Midday](../captures/X3J-midday.jpg) | [Details](../captures/X3J-details.jpg) |
| [IMG_2613](../../../../../public/photos-ref/IMG_2613.jpg) | [X3K](desktop-X3K.jpg) | [Midday](../captures/X3K-midday.jpg) | [Details](../captures/X3K-details.jpg) |

- X3A and X3B maintain the white edge beside the paving, opposite grille and downpipe, lawn, pollard and lamp. There is an abrupt stop to the white base where the hedge turns. IMG_3202 supports a white return behind the pollard but leaves its depth uncertain.
- X3C has the boom, rest post, separate bollard and named plinth. [Street View 03](../../../../../reference/google-maps/03-street-view-loira-entry-barrier-2024-10.jpg), [04](../../../../../reference/google-maps/04-street-view-bolivia-exit-barrier-2024-10.jpg) and [Google Maps 3D 05](../../../../../reference/google-maps/05-3d-top-down-car-park-north-entrance.jpg) show separate entry and exit arms beside the island. Imagery © Google 2026, Street View October 2024, 3D capture date unknown.
- X3D–F retain the clipped palm island, accessible paint and tiled step, office sign, bin-store signage, fire box and door. The office frontage looks sparse beside IMG_3098. X3F does not show the open leaf as clearly as IMG_3099.
- X3G–J keep the long white road wall opposite cypress planting, sliding door, service kerb, tower and high sign. The dark recess and conduit in IMG_3124 are unresolved. The Base X3G wall appears black. The white road face remains clearly visible in Afterlight.
- X3K retains the projecting eaves, low wall, grate and striped bollard visible in IMG_2613 and [IMG_3067](../../../../../public/photos-ref/IMG_3067.jpg). The second drain and wall fittings are less legible. The HUD-on camera triggered the coast transition here. My first five subsequent views rendered black at the old coordinates. I discarded those samples and repeated them in a separate page. This is an important limit on using a frozen camera to judge the join.

## Audit checks

Rebuilt D with `npm run audit:coverage -- --base /tmp/base551.json --area picasso`. Valid input, fingerprint `a05f7019a58f872d64aa57e796985b82ad659f40f937a398d40e0e993a898066`. Compared parsed fields in common with [the submitted inventory](../inventory.json). They match except for the expected revision. The summary has 2,197 findings including ten distinct untested edges. Parity remains 0/111 verified, public directions 0/4 in D and nine unknown access IDs. Destination reach is unassessed. D alone misses the boom crossing. The saved probe check and all five `scripts/pilot_X3_test.cjs` tests pass, including the cap geometry control.

## Browser checks

In the logs each trip lists camera x, y, z, ground y and allowed standing position, then the reverse from the reached endpoint without resetting. Entry used synthetic events through the running game, Shift with W/S and the emulated touch joystick. Other short trips used the page's active Player and camera with forward and reverse at 100 ms steps. Separate starts isolate local checks. The ray logs list visible mesh hits from above, highest first.

- The [upper steps](desktop-upper.jpg) and [touch view](phone-upper.jpg) show the split. At station 1.42 m on the upper flight, the two offsets share ground Y 0.43625 m. The first downward hit at −0.44 m is 0.628 m, about 192 mm above support. At +0.44 m the ramp is within 8 mm. This distinguishes tread mismatch from a general offset. The [lower view](desktop-lower.jpg) lacks the three risers in [Base](../captures/lower-details.jpg). The survey constrains rises of 0.45 and 0.42 m. Neither drop has a confirming photo for the step layout.
- The [corner](desktop-corner.jpg) and [touch view](phone-corner.jpg) distinguish the capped planter from the missing white return. Keep the request for an unobstructed view of both ends. Compare the [west plot](desktop-west.jpg) with [Base](../captures/west-details.jpg) and [IMG_3196](../../../../../public/photos-ref/IMG_3196.jpg). One frontage does not establish the layout or access rights of a whole row.
- Entry at x −107.7 allowed passage through the visibly lowered [arm](desktop-entry.jpg). Desktop went from z −60.40 to −64.52 and back to −60.48. [Touch](phone-entry.jpg) went from z −60.40 to −64.54 and back to −60.54. At z −62.658 a ray hits the arm at 1.685 m against ground 0.702 m. The nearby z −62.5 sample misses the arm. The [raised exit](desktop-exit.jpg) at x −93.2 permits travel either way with no such hit. The gatehouse centre denies standing. Its south approach stops near z −63.96, and the X3G approach toward the long wall also stops and permits retreat.
- From the corner, 59° toward the car park and back, both centreline climbs at 329° and the exit all returned within 0.30 m of their starts. All 23 desktop and three touch captures match the requested x and z after the repeat. No page exceptions or HTTP error responses were recorded. The bare ground beyond the boom and the exposed west plot remain visual limits.

## Verdict

**Pass for the scoped documentary audit.** The photographs and independent browser samples support the key findings. Base and existing Afterlight work survive unchanged in this diff. Full feature parity and continuous access remain unverified. The boom and upper stair support fail the local checks. Picasso remains below Elena finish, especially at the exposed west plots, incomplete planter base and plain service setback. Keep the reported repairs and requests open. No placement approval.
