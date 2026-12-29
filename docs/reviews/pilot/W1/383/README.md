# W1 · Miguel planter · #383

Owner @daveyboyc via Codex, pilot base `ae9e0fcb3e32288475e0bb4d22ce5bd613bbe6bb`. The existing 24.95–25.78 m soil top stopped above bare paving. From the lane, looking down, grey aggregate showed **inside** the white return. The aggregate strip on the lane side belongs there.

## Evidence and limits

[IMG_2468](after/2468.jpg) looks west from Miguel and [IMG_2274](after/2274.jpg) looks east along the north planting. Links show pilot comparisons. The originals show a continuous planted strip against the garden wall and four columns of terracotta. See the [photo inventory](../photos.md) and the original links in public/photo-map.json. IMG_2267 and 2268 look along Dalí, 2275 faces the exit, and 2281 shows the seaward turning area. The two Dalí JSON inventories describe the crossing. None measures soil depth at Miguel.

The reference feature `cervantes-north-bed-west` in data/cervantes_lane_edges.json spans stations 13.5–46.7. Its estimated offsets differ from the pilot. Only the inside of the existing planter changes. Retain the 0.69 m soil surface, wall backing at −1.90 m and existing white rim. Close the exposed faces and extend the soil beneath the adjoining hedge. No new placement approval, route or change to the Miguel portal (#157). Planting density remains with #409, adjoining baseline with #382 and Eva with #384.

## Midday comparison

Run `npm run dev` then the command below in another terminal. For the baseline, run the same capture poses on ae9e0fc without the new soil assertion. The W1 view runner defines each pose in station, lateral offset, yaw and pitch. Performance quality, 480 × 640, vertical FOV 78°, eye 1.62 m above 0.60 m, reset exposure. The directional comparisons use IMG_2274 and IMG_2468 as guides. The downward views diagnose construction.

```sh
ONLY=2274,2468,planterEast,planterWest,planterStart,planterMiddle,planterEnd,planterHandoff,hedgeEast,hedgeWest,hedgeEnd node scripts/pilot_W1_views.cjs /tmp/W1-383 midday
```

| View | Before | After |
|---|---|---|
| 2274 | ![Base 2274](before/2274.jpg) | ![Repair 2274](after/2274.jpg) |
| 2468 | ![Base 2468](before/2468.jpg) | ![Repair 2468](after/2468.jpg) |
| planterEast | ![Base planterEast](before/planterEast.jpg) | ![Repair planterEast](after/planterEast.jpg) |
| planterWest | ![Base planterWest](before/planterWest.jpg) | ![Repair planterWest](after/planterWest.jpg) |
| planterStart | ![Base planterStart](before/planterStart.jpg) | ![Repair planterStart](after/planterStart.jpg) |
| planterMiddle | ![Base planterMiddle](before/planterMiddle.jpg) | ![Repair planterMiddle](after/planterMiddle.jpg) |
| planterEnd | ![Base planterEnd](before/planterEnd.jpg) | ![Repair planterEnd](after/planterEnd.jpg) |
| planterHandoff | ![Base planterHandoff](before/planterHandoff.jpg) | ![Repair planterHandoff](after/planterHandoff.jpg) |
| hedgeEast | ![Base hedgeEast](before/hedgeEast.jpg) | ![Repair hedgeEast](after/hedgeEast.jpg) |
| hedgeWest | ![Base hedgeWest](before/hedgeWest.jpg) | ![Repair hedgeWest](after/hedgeWest.jpg) |
| hedgeEnd | ![Base hedgeEnd](before/hedgeEnd.jpg) | ![Repair hedgeEnd](after/hedgeEnd.jpg) |

## Review and reproduction

The initial patch at `4d5978f` stopped at 26.75 m. Reviewers A and B identified a second exposed strip at that cut. At `89d4807` the soil reached the continuous hedge (RAMP station 19, W1 ≈28.14 m), but the sweep still showed a small rectangle at 29.20 m. The [final downward check](after/hedgeCrown.jpg) looks across the closed end at 29.65 m under the crown. Include `hedgeCrown` in ONLY to repeat it. The end is an estimated construction overlap. The rest of the B0 bed towards the steps remains outside this repair.

The W1 runner checks 291 downward soil rays, 378 Miguel junction rays, three round trips, projecting soffits, grille clearance, forward-only spawn (stop 2.2004 m), sound and image export. Its floor mismatch was below 0.003 mm. No shared files, route rules, paving shader or random planting sequence changed.

Independent reviewers retested runtime commit `7a4fe75bee2d225a944eb9f45131e4093cdd937c`.

* A passed provisional accuracy after checking the plan, Inspect, six original photos and twelve midday renders. The triangle is gone from both approaches and the downward sweep. This does not establish surveyed placement.
* B passed construction after 475 × 47 soil probes, five side probes and 5,225 lane checks with one floor hit each. The closed end measured 29.650003 m. Forward and reverse passed.
* A thin aggregate margin remains farther east beyond the crown on the unchanged B0 side. Both reviewers prioritised #409 for the sparse hedge and visible substrate. No change to B0 steps or boundaries.

Production build and placement gate against origin/main passed. Dalí threshold, Eva lane, Silvia tunnel and Paseo wall checks passed. The layout browser flags the known 0.16 m South Dalí approach rise (#407). Keep that span provisional. See the linked PR for the exact integration tree, CI and deployment checks.
