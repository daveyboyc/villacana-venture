# Independent review of #555

Detached revision `b28bca9e7200a62f71bd317e3e9848200551a5cc`. I reviewed the documentation change only. Its diff against the main merge base is confined to the area report, so these captures show the same runtime before and after. No model, access, confidence or placement changes.

## Independent reproduction

I opened the [six Elena controls](../../../../reviews/elena-standard/standard.jpg) and local 1200 × 1600 originals before consulting the builder's conclusions. [Observations](observations.json) give actual eye XYZ, player XZ, heading and pitch in degrees, vertical FOV, light, tier, ground response and frame for the captures named by key. Chromium on software Mesa, one browser, local Vite port 4655, performance quality, 62° vertical. Start at [the approach](http://localhost:4655/afterlight?cam=MP2R&q=performance&pose=-113.34448,126.29344,148.56,-12). Use forward, reverse, then right strafe on the same player. Separate stills use the camera poses recorded in the log.

The south gate forward vector and its perpendicular define station and offset in metres. Intersecting the first Patricia segment in street_layout.json with offset +0.50 gives 30.36520 (30.37 rounded). At zero offset it is 30.36425. The S1 paving ends at 29.70, leaving about 0.67 m to that mapped line. The 0.23 m margin stops the centre sooner. The rendered world's walkability changes between 29.46 and 29.48 at offset +0.52. A continuation check fails here and at 30.37. A control at 27 passes. Both sides at 27 (−0.50 and +1.60) reject movement, as does the private frontage beyond the doorway at 8.05, +2.40. These results do not establish public access to an unknown side passage.

| Input | Start | Forward limit | Reverse without reset | Right edge |
|---|---|---|---|---|
| Desktop 800 × 500, W/S/D | [Start](desktop-approach.jpg) | [Stop](desktop-stop.jpg) | [Back](desktop-back.jpg) | [Edge](desktop-edge.jpg) |
| Touch emulation 390 × 740, thumbstick | [Start](touch-approach.jpg) | [Stop](touch-stop.jpg) | [Back](touch-back.jpg) | [Edge](touch-edge.jpg) |

## Inventory check

`npm run audit:coverage -- --area seaward-lanes --base /tmp/base551.json` passed input validation using the supplied Base extract. The fingerprint and entire set of 2,449 record IDs match [the inventory](../inventory.json), including 113 Base features, 36 authored records, 14 edges and 2,286 components. D reports 0/113 confirmed parity, 0/4 passed public directions, 12 unknown access records, 14 edges with untested directions, two unplaced and 2,054 findings. Destination reachability is unassessed. These are open evidence counts, not proof that every feature is physically absent.

The mapped Silvia endpoint itself (−110.64, 129.76) projects to 30.36830, confirming the builder's 0.66830 m difference from the paving end. My measured desktop stop was 29.4678, then 26.1745 after reversing, with the right strafe stopping at +1.2696. The emulated touchscreen stopped at 29.4699, reversed to 26.3870 and strafed to +1.2700. Both profiles agreed on all nine walkability probes. This checks a real stop without relying on a missing pavement texture as a proxy for collision.

I re-ran `node docs/coverage/areas/seaward-lanes/probe.cjs --check` with D present. It passed. I decoded the 162 [catalogue files](../photos.md) and checked dimensions and digest prefixes, verified all 36 capture hashes and compared the nine sets of matched Layout, Details, midday and golden frames. The close visual review below uses selected originals. No new Base capture or independent survey is claimed.

## Photo comparisons

* [2664](../../../../../public/photos-ref/IMG_2664.jpg) and [2671](../../../../../public/photos-ref/IMG_2671.jpg) face towards the gateway. My [reverse view](desktop-reverse.jpg) shows four tile courses towards the pool, but extensive bare ground at the edges and mostly plain walls where the photos show raised beds, projecting grilles, shutters and mature planting. The [downward view](desktop-low.jpg) looks the other way. [Base Details](../captures/End-details.jpg) carries the junction paving across the frame. Afterlight shows bare ground. The photographs do not set the crossing distance.
* [2656](../../../../../public/photos-ref/IMG_2656.jpg) has 22–44 tiles, hanging lanterns and a planted court beyond the arch. [2669](../../../../../public/photos-ref/IMG_2669.jpg) has 2–20, a different exit with two pots and ironwork, steps beside a red ramp and a patterned floor. The treatments are related but the mouths need separate identification. No placement or permission to traverse follows from these views.
* [MP2R](desktop-MP2R.jpg) preserves beds, a grille and a tile run near the pool. The gateway head and leaves are hard to distinguish here. [2334](../../../../../public/photos-ref/IMG_2334.jpg) gives the opposite direction from the gate, showing the ironwork and stone-to-tile change. Use it as context only.
* [J2](desktop-J2.jpg) and [2182](../../../../../public/photos-ref/IMG_2182.jpg) agree on a bench left and hedge walls with inset lights right. The planted edges and individual façades are sparse. [J2A](desktop-J2A.jpg) keeps the flags, lamp and portal of [2697](../../../../../public/photos-ref/IMG_2697.jpg), but loses the parking surface, cars, climbing flowers and finer bars.
* [J2B](desktop-J2B.jpg) retains the right turn, lamp and hedge wall. [2234](../../../../../public/photos-ref/IMG_2234.jpg) shows sign tiles, a projecting grille, climbing greenery and more drainage at the corner. The branch begins with square tiles in the photo. Check the point of change to octagons before accepting that detail.
* [J2C](desktop-J2C.jpg) and [J2D](desktop-J2D.jpg) retain the yellow flowers, low wall and two paving types in [2773](../../../../../public/photos-ref/IMG_2773.jpg) and [2823](../../../../../public/photos-ref/IMG_2823.jpg). The pool and building behind the wall are missing from the inland view. Seaward, the photographed drain and enclosed descent become a flat cutoff onto grass.
* [J2E](desktop-J2E.jpg) reverses [2230](../../../../../public/photos-ref/IMG_2230.jpg). Keep the interrupted hedge wall and brick thresholds. Patio furniture and planting remain sparse. Both private thresholds at Jorge stations 112.95 and 115.25, offset −1.1, rejected standing while the lane at 117 was open.

The Silvia spur at Jorge station 50.94 accepts offset −4.5 and rejects −5. The Teodoro branch at 93.415 accepts −4.5. Guillermo at 136.16 accepts −24.6 and +4.6, rejects −25 and +5. The bench and house spurs reject the points in the builder's report. These are point probes in the live browser world, separate from the continuous S1 input trials.

## Verdict

**Pass the audit as a record of incomplete coverage.** The report distinguishes the verified local approach from unconfirmed destinations, crossings and private thresholds. The submitted evidence changes preserve the Base and Afterlight runtime. The junction is missing in Afterlight and equivalence to Base is unverified. The photos support specific details and the identified gaps, without establishing dimensions or access. The area falls short of the six Elena controls in the continuity of planting, individual openings, pavement edges and level transitions.

No page exceptions or HTTP error responses in the independent runs. Touch was emulated. I did not test a physical phone, give placement approval or verify every transfer. Keep the unknown branches unresolved until a continuous photo sequence covers the offset, both turns and the near and far ends of each passage.
