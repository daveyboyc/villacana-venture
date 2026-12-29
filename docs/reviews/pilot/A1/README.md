# A1 · Paving across mesh boundaries

Codex · #399 under #381 · pilot base `3479eba21035971fc1e04e3872663ad4a559efda` · runtime `2271ebe`

A paving grid belongs to a physical run. Adjacent meshes share its frame until a photographed change of finish. [Profiles and shader helpers](../../../../src/pilot/render/materials/paving.ts) supply both area builders and the ground material. The ground lookup still uses the existing uniforms. No new lane, rectangle or mat slots, material passes, terrain edits, footprint changes or Roam changes. #405 owns future packing and capacity changes.

## What the sources support

I checked the [W1 photo inventory](../W1/photos.md), [W1 aerial](../W1/plan.jpg), [layout](../W1/inspect-layout.jpg), [details](../W1/inspect-details.jpg), [W2 plan](../W2/plan.jpg), [Inspect](../W2/views/inspect0.png), [details](../W2/views/clear1.png) and the [Eva verification](../W2/verification.md). #379 and #378 supply the fixtures. The images establish material order and approximate tile counts. None of these comparisons measures joint width or independently solves the cameras.

* IMG_2264 and 2468 look west along four clay columns. At Miguel the patterned inset turns away from the lane. IMG_2471 and 3086 distinguish the cross channel and lighter uphill apron from the Elena ramp. The [W1 level samples](../W1/levels.csv) fall 6.58 to 6.13 m between crest and slot. The pilot falls 0.95 to 0.57 m in its own datum, a 70 mm difference in drop.
* IMG_2708 locates the second grate. IMG_2709 separates the blue corner inserts, plain treads and private red ramp. IMG_2711–12 look down the public split towards the pool. IMG_2333 reverses it. The pilot retains the 0.50 m rise over 2.60 m and three stone steps. The gate taper still intrudes 56 mm into the uncut NW registry corner. No survey approval or verified Miguel shortcut.
* Used Drive originals for 2264, 2471 and 2334, repository photo copies and the earlier W2 review for the other views. For a measured correction, photograph a tape along and across a full course at each switch, showing the portal jambs, channel ends or ramp divider. Level both edges through the transitions.

## Boundary ownership and dimensions

All distances are metres. Along increases towards Elena on W1 and towards the pool on W2. Positive cross points to the right in each of those directions.

| Boundary | Owner and rule |
| --- | --- |
| Cervantes at the physical W1/B0 seam | W1 ends at B0 RAMP station 30, approximately W1 s 17.14. B0 owns the continuation. Both use the same world projection from the Cervantes bed axis, pitch 0.36, first joint at (11.50, −0.72). The mesh seam causes no tile reset. |
| Miguel mouth | B0 owns the oblique passage and octagonal inset past c +0.84 inside its opening. Keep the north aggregate strip continuous. This is a separate join from station 17.14. |
| Crossing and uphill apron | W1 owns the aggregate breaks at 11.50 and 10.10, half-widths 0.056 and 0.082. The 0.40 apron starts its grid at (10.10, −0.92). Existing channel hardware stands above the apron. The outer 0.115 strip is aggregate. D2 owns the road. |
| Eva lane and drains | W2 owns four 0.43 courses with 0.14 aggregate margins on a 2 m band. Joint origin is end + 0.08. Iron replaces a 0.132 strip at 0.45 and 26.08. Separate faces carry the landing, 0.225 porch lattice with blue inserts and plain treads. F2 #408 owns the private steps and trim. |
| Eva landing and ramp | W2 blends from station 32 to 34.56219 and covers B0 a 3.45 down to 2.60. B0 takes the public ramp and stone treads there. B0 axes reverse. At the ramp head, (0.85 − 0.09) + 2.60 = 8 × 0.42 and 0.02 + 0.19 + 1.5 × 0.42 = 2 × 0.42. The joints therefore meet on whole courses. The stone side starts at B0 cross +0.02 and shares the garden's world-space stone pattern. |

## Middle pool follow-up

The reference model and pilot differ beyond this paving scope. [Middle pool notes](../../../MIDDLE_POOL.md) and [terrain controls](../../../../data/terrain.json) put the SW foot at +0.16 with a 0.53 rise and the NW foot at +0.40 with a 0.52 rise relative to the deck. The pilot uses a flat base, local 0.50 rises and a confined NW spur. It does not carry the broader western grade behind the retaining planter. B0 should compare IMG_2331–33 with both sides of the planter, level the deck, lower path, wall ends and upper frontages, then check garden thresholds against the resulting terrain.

Beyond the south gate, [IMG_2334](../../../../public/photos-ref/IMG_2334.jpg) and the [frontage map](../../../../data/middle_pool_lane_frontages.json) show a low left planted border and two raised beds on the right separated by a doorway. The reference [3D builder](../../../../src/middle-pool-lane-frontages.ts) and blueprint read those records. The pilot omits that set. S1 #387 should check the three outlines against the adjoining facades in both directions and keep the doorway open. The mapped heights 0.18, 0.55 and 0.48 m and hidden ends are estimates. B0 retains the gate. No garden geometry was inferred from paving alone.

## Reproduction

Install with `npm ci` and start Vite with `npm run dev`. Set `PILOT_BASE` to its origin and `PLAYWRIGHT_CHROMIUM_EXECUTABLE` to Chromium. Run the candidate script against a Vite server on the base revision with `node scripts/pilot_A1.cjs /tmp/before --before`. Switch the server to the candidate and run `node scripts/pilot_A1.cjs /tmp/after` and `TIME=golden node scripts/pilot_A1.cjs /tmp/golden`. The runner fixes the clock, 540 × 480 viewport and 68° vertical FOV. Pose tuples in the script are frame, station, cross, compass yaw, pitch and eye height. See the PR for independent decisions and publication checks.

The base passed 212 single-floor probes. The candidate passed those plus three ramp-head UV probes in both lighting conditions. Worst route height error was 0.0191 mm, and the maximum difference in grout phase was 0.0034 mm after rounding up. These numbers describe mesh arithmetic only. Rays exclude triangle edges, test either side of the actual joins and count the named route surfaces separately from raised fittings. All nine comparisons retain the courses, with no new clipped joints, coplanar paving or rectangular patches visible. At B0 a 2.60 the landing still looks more pitted than the smoother ramp. A5 #403 should compare the clay finishes at grazing angles before adjusting wear.

| Fixture | Pilot base | Candidate | Golden hour |
| --- | --- | --- | --- |
| W1 and B0 from above | [seam](before/seam.jpg) | [seam](after/seam.jpg) | [seam](golden/seam.jpg) |
| W1 and B0 at 0.38 m | [seamLow](before/seamLow.jpg) | [seamLow](after/seamLow.jpg) | [seamLow](golden/seamLow.jpg) |
| Miguel inlay and covers | [miguel](before/miguel.jpg) | [miguel](after/miguel.jpg) | [miguel](golden/miguel.jpg) |
| Cervantes slot and apron | [slot](before/slot.jpg) | [slot](after/slot.jpg) | [slot](golden/slot.jpg) |
| Eva grate | [drain](before/drain.jpg) | [drain](after/drain.jpg) | [drain](golden/drain.jpg) |
| Decorated porch and private ramp | [threshold](before/threshold.jpg) | [threshold](after/threshold.jpg) | [threshold](golden/threshold.jpg) |
| Gate landing | [landing](before/landing.jpg) | [landing](after/landing.jpg) | [landing](golden/landing.jpg) |
| Public ramp at 0.46 m | [rampLow](before/rampLow.jpg) | [rampLow](after/rampLow.jpg) | [rampLow](golden/rampLow.jpg) |
| Clay and stone split | [ramp](before/ramp.jpg) | [ramp](after/ramp.jpg) | [ramp](golden/ramp.jpg) |
