# Independent review of the Eva to Patricia survey

**Survey findings PASS. Continuous access and Elena finish REJECT.** Detached b173f2b, merge base c169cf4. No source or asset changes in the survey. The branch incorporating defc6f9 and 91099db changes neither the relevant D2 and W2 code nor any Dalí, Patricia or Eva west footpath records in the path network.

[Overhead ramp check](patricia/README.md) · [Camera positions and light](cameras.json) · [Inputs, support and restricted points](movement.json) · [Measurements and field guide](../README.md)

| View and full-size reference | Midday | Golden hour |
|---|---|---|
| Eva from [2549](../../../../public/photos-ref/IMG_2549.jpg) | ![Eva tiles](W2-2549-midday.jpg) | ![Eva tiles at golden hour](W2-2549-golden.jpg) |
| Last tiles near [2552](../../../../public/photos-ref/IMG_2552.jpg) | ![Path ending in grass](D2E-midday.jpg) | ![Path ending in grass at golden hour](D2E-golden.jpg) |
| Road near [2556](../../../../public/photos-ref/IMG_2556.jpg) | ![Dalí asphalt](D2R-midday.jpg) | ![Dalí asphalt at golden hour](D2R-golden.jpg) |
| Looking back towards [2704](../../../../public/photos-ref/IMG_2704.jpg) | ![T junction with beds](return-midday.jpg) | ![T junction at golden hour](return-golden.jpg) |

## Evidence I checked before the builder report

* In full-size 2552 and 2704 I see the curved kerbs, grass island and red transverse drain at Eva, with a lamp and camera. 2556 and 2703 show a four-tile path below the parking edge. 2291 identifies Marta and its separate drain. 2292 and 2558 show the cover and change from a grass bank to a narrow sunken planted strip. 2701 and 2293 show a five-tile ramp, dark green hatch beside the ramp, a transverse grate at the foot and the parking edge above the path. I used the six Elena examples H1, H9, H2, H12, H11 and H6 for finish comparison. These observations establish ordering, with no camera solves or surveyed dimensions.
* I inverted the public map in the Base frame. The Patricia lane starts at station 29.754 and offset 3.847, 0.304 m past the ramp centre and on the current landing. The 3.804 m difference is from the earlier 25.950 end. Moving the present ramp that far would double count the gap. The height marker projects to 42.804 and 2.421, about 12.1 m from the nearest ramp corner. A positive rise at that pin cannot settle the actual ramp height. My section at the centre gives 0.093 m using the endpoints. The survey's 0.092 m samples are 1 cm inside. The strip level records by Cervantes do not justify a blanket local height correction.
* I built the D2 meshes separately using the existing road and tile materials with neutral materials for shared non-ground details. At the two replay starts the floor and triangle heights agree to under 1 mm. D2 asphalt visibly continues beyond the collision area. At station 47.76 the Eva overlap still admits a point, so the 47.75 cutoff alone cannot establish the stop. At 51.085, the end of Dalí segment 5, the road surface exists and access fails.

## Review of the reports

I checked the four input reports and the 554 simulated player updates for the turn and return. The two approaches stall and a retreat is possible. At the ramp there is no valid separate start. Marta has one prohibited point tested, with no general gate verdict. The Inspect checker now waits for the actual finish and registers a Roam host. The requested light on the canvas alone cannot establish whether Inspect loaded the finish.

I verified the hashes for all 60 historical Dalí audit captures. The low and south pairs match the replay X, Z, yaw and pitch. Their Base and Afterlight eye heights differ. Both Afterlight lights show the short spur ending in grass and the asphalt continuing without the lower path, grass bank, ramp and detailed frontage. Base Layout and Details show the missing path, verge and landing. The historical D2 lighting metadata cannot confirm the actual finish. The earliest available ancestor 887b0b1 carrying the audit has identical D2 source, terrain, kerb and Player. Shared world and pool-end W2 detailing have since changed.

## My browser check

Chromium 156.0.8078.79 on Mesa llvmpipe, detached b173f2b. One warm Performance scene at midday with 62° vertical field. The input test suppressed the pipeline image pass while preserving the app's camera updates, player and collision. The keyboard viewport was 544 × 342. The stick used DevTools touch events at 390 × 680 with touch controls shown in the same scene. Both used a 192 × 112 internal target. These checks do not establish handset performance or portrait framing.

* I walked W2-2549 from Eva station 21 toward the turn. I turned onto the spur at 1.48 by keys and 2.08 by stick, descending to offsets 5.05 and 4.68. I backed out in each run and returned to stations 21.43 and 20.96. This route took the spur before station 0. The separate scripted player trace in the survey goes through station 0.
* I restarted at the exact D2E pose for a different heading. Keyboard reached (−163.331, 124.123), stick (−163.390, 124.159), both at the 5.05 edge, then backed up.
* From the exact D2R pose keyboard reached (−173.267, 125.120), stick (−173.252, 125.110). Both stopped at road station 47.92. I backed up past station 43.4, tried entering a bay and stopped at lateral offset 1.72 with each input. I returned along the road to station 46.46 and 46.26 respectively. No reset between forward and return on any run.
* In the same browser scene I ray-tested opaque, upward-facing D2 and W2 mesh surfaces under every recorded leg's start and end. All 44 endpoint readings had support within 1 mm. No page errors were recorded during movement. At road station 20, offset 1.70 was open, 1.75 closed. The Marta arch centre and four nearby points were blocked. Five samples across the ramp centre and the mapped start of Patricia were blocked. These point tests cannot certify all private thresholds.

## Integrated survey and checks

I ran the revised survey from the integration checkout based on ab0c9db. Its output exactly matches the original probe. It separately checks that the lane starts beyond the old end, inside the present landing, and that the ramp centre is inside the footprint while the recorded pin is outside its stated accuracy. This would flag a corrected survey pin for reinspection. I compared the integrated W2, D2E and D2R midday captures and camera records with my three independent browser captures. The tile run and planting at Eva survive, with less canopy than in 2549. Both sets show the grass beyond the abrupt tiled end and the bare road edge where the lower walk belongs.

The checker now supplies the Roam host and waits for the active finish on the actual canvas. This addresses the risk of claiming golden-hour Inspect lighting from a requested light alone.

For the 288 × 180 camera checks I drew one frame on demand with the original pipeline, standard Performance settings and an adjusted target size and camera aspect. The log records the camera at draw time. Exposure can vary between individual frames.

My independent midday and golden-hour views of W2-2549, D2E and D2R support the same diagnosis. The light changes while both breaks remain. Looking back from the spur toward Eva, the tile run meets a straight cross path with short rounded kerbs and broad beds. In 2704 the four-tile path curves, with a narrow grass margin on the parking side and planting under the grille. The poses are estimates. This survey supports keeping the issue open and gathering measured views of the bend, retaining edge, hatch and vertical fall before construction.
