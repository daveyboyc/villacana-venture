# North Pool #701 coverage evidence

The browser probes ran on candidate `19c3c3b91c3d28ae01811c6ed127fbbf78dc050e` with base `76dd5a67bb0fb0ca1f573b0e65c1547066f8827f`. The [#689 baseline](../../north-688/coverage/README.md) covers revision `948c83a6`. These observations grant no new feature, access or area approvals.

- [Walk traces](../../../coverage/walk/report.json)
- [Matched cameras and profiles](../../../coverage/views/baseline.json)
- [Captures](captures/)
- [Combined coverage report](../../../coverage/report/summary.md)

## Browser conditions

Vite served the same clean checkout on port 4832. The [walk probe](../../../coverage/walk/README.md) and [camera recorder](../../../coverage/views/README.md) ran concurrently in Chromium 156.0.8078.79 with Mesa software rendering and two worker threads per renderer. All 45 coverage fixtures passed. The runs shared CPU time, so measured intervals are diagnostic only. Touch was emulated. Physical handset speed and thermal behaviour remain untested.

## Travel observations

All 232 nodes, 22 destinations and 202 edge definitions matched #689. The eight sampled edges retained their forward and reverse outcomes and defect classes. The other 194 edges remain untested.

All five public joins permitted a return trip with an interruption. Picasso, Lawn and Promenade retained ground changes greater than 25 cm. Dalí still showed jumps and transitions in both directions. Silvia–Patricia and the restricted MP2 doorway blocked the outward probe, with no reverse start available. No active travel sample flagged missing support. During loading, ground support could not be established on 258 outward samples at Eva and 59 at Picasso, compared with 232 and 55 previously. The number of samples varies with loading time.

## Saved position

The [desktop](captures/desktop-note.jpg) and [emulated touch](captures/touch-emulation-note.jpg) views both show the lantern on the white arch, three terracotta steps, red ramp and the Note control with zero local saves. The portrait crop excludes most of the lane to the left. The recorder opens a saved pose link. It does not submit feedback or exercise upload recovery.

## Matched cameras

The recorder verified all ten camera controls, both browser profiles and the capture hashes. Desktop and touch each completed three Eva round trips and reopened the saved position within tolerance. Both still showed the loading veil. The 350 ms desktop right-arrow press produced no measurable turn, while a sustained press and the touch swipe both changed heading. All five open findings match #689.

The [H6 midday](captures/H6-midday.jpg) and [golden-hour](captures/H6-golden.jpg) views retain the terracotta lane, lamp, green grille and arch. The [previous golden-hour frame](../../north-688/coverage/captures/H6-golden.jpg) is slightly darker. The mean absolute difference across RGB channels on a 0–255 scale measured 1.24 at midday and 5.53 at golden hour. The latter was the largest change among 20 Afterlight comparisons. Frame brightness and moving foliage can vary. These controls show the lane from a distance and cannot establish the accuracy of the planting close up.

Of 20 Base comparisons, 18 matched pixel for pixel. The remaining two, E2A Layout and Details, each differed by less than 0.01 per channel on average. [H9 Layout](captures/H9-layout.jpg) and [H9 Details](captures/H9-details.jpg) remain single-colour captures. The camera obstruction check is still open.
