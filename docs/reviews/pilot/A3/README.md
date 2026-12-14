# Miguel banana and rooted planting · A3 · #401

Reference pilot be5a70f. Planting implementation 8781b58. Review the [existing banana model and its source comparison](../../banana-asset/README.md), [Inspect Layout](../W1/inspect-layout.jpg), [Show details](../W1/inspect-details.jpg), [plan](../W1/plan.jpg) and [W1 camera inventory](../W1/photos.md). See also #279, #281, #282 and the #383 bed retained by #400.

## Where the tree belongs

The [map object](../../../../data/objects.json) miguel-banana-1 sets x −170.47, z 63.99, turn −45°. With the W1 axis from (−194.62,82.22), this gives station 30.08 and offset −3.295 m. The 20 m in the object note starts at the Dalí crossing near station 10. The former three smooth crowns near stations 19–20 put the tree about ten metres too far west. The older asset comparison is useful for shape, but its earlier position has been superseded.

| Source | Check and result |
|---|---|
| IMG_3090 and 3092 | Facing east from station 11.76, offset −.12 and from 16.7, offset 0, the mapped root is about 9.8° and 13.9° left of the lane respectively. The map derives from those photos, so this tests the coordinate conversion only. The root remains behind the north garden wall at offset −2.00. |
| IMG_2274 and 2468 | Broad torn leaves above the lane, striped dracaena, a clipped low layer and climbing canes. The reverse view still has less dense cover than the photo. The mapped banana reads smaller from the sign than the original generic crowns. Check the near views for the green hands, dark rachis and violet bud. |
| IMG_2549 and 2706 | Branching and ground cover, Strelitzia leaves and climbing habit. These guide construction. They do not locate additional trees on Miguel. |

The garden plane is y=0, the lane .60, visible north soil .69 and the wall coping 2.365. The unraised model left its bud at 1.96 behind the wall. A local soil mound reaches .60, placing the bud near the photo horizon and above the wall. Its foot is inside the private garden. No route, wall, floor, source map or collision changed. This is an inference. The north patio has no surveyed floor tie. Keep the original ±3 m along and ±1 m across uncertainty. W1 needs a garden-side reverse view tying the root and coping to a common scale, then another lane view of the bunch. The existing 70 mm W1 level discrepancy stays with the levels owner.

## Plant construction

Use the same 1,701,524-byte banana GLB at both settings. The pilot samples the original colour, alpha and glow textures, including the photographed fruit. It adapts the glow to the pilot exposure and writes the pilot shading buffers. The original normal texture is unused. The model loads once alongside the inland world. A failed request leaves the route usable and warns in the console. The general asset and Roam are unchanged.

The generic mass at station 29.3 hid the bunch. Replace that one mass with seven low climbing canes rooted in the existing bed, retaining the original random draws for all other areas. The W1 streams restart at the former bed boundaries. A shorter spray keeps its terminal leaves. Both detail levels keep the same stem network. Shade branches and climbers use tapered forks with sprays on their centre lines. Shared tree twigs now extend to their parent tips. The ten shared Strelitzia clumps retain their blade and flower positions, with 40 new tapered flower stalks.

| W1 planting triangles | Base both | Performance | Balanced |
|---|---:|---:|---:|
| Garden leaves | 450,288 | 277,888 | 471,488 |
| Bark and palm stems | 42,424 | 43,712 | 43,712 |
| Banana and soil | included above | 36,490 + 80 | 36,490 + 80 |
| Total | 492,712 | 358,170 | 551,770 |

The three GLB meshes and the soil add four draws before shadow passes. Counts use the loaded index buffers. The separate shared Strelitzia change adds 560 triangles in the existing trunk batch. Balanced costs 59,058 more W1 triangles. Performance saves 134,542. Physical phone timing and survey acceptance are pending.

## Matched midday views

Chromium software WebGL, 480 × 640, vertical FOV 78°, eye 1.62 m above ground. The base view is a diagnostic at y=1.35 behind the wall, outside the public route. Poses in [pilot_A3.cjs](../../../../scripts/pilot_A3.cjs) are station, offset, yaw and pitch. The fruit row checks the bearing from IMG_3092. Use the under view for the hands and bud, partly hidden by a low leaf nearer the approach.

| View | Performance before | Performance after | Balanced before | Balanced after |
|---|---|---|---|---|
| under | ![old](performance/before/under.jpg) | ![new](performance/after/under.jpg) | ![old](balanced/before/under.jpg) | ![new](balanced/after/under.jpg) |
| approach | ![old](performance/before/approach.jpg) | ![new](performance/after/approach.jpg) | ![old](balanced/before/approach.jpg) | ![new](balanced/after/approach.jpg) |
| fruit | ![old](performance/before/fruit.jpg) | ![new](performance/after/fruit.jpg) | ![old](balanced/before/fruit.jpg) | ![new](balanced/after/fruit.jpg) |
| near | ![old](performance/before/near.jpg) | ![new](performance/after/near.jpg) | ![old](balanced/before/near.jpg) | ![new](balanced/after/near.jpg) |
| hands | ![old](performance/before/hands.jpg) | ![new](performance/after/hands.jpg) | ![old](balanced/before/hands.jpg) | ![new](balanced/after/hands.jpg) |
| reverse | ![old](performance/before/reverse.jpg) | ![new](performance/after/reverse.jpg) | ![old](balanced/before/reverse.jpg) | ![new](balanced/after/reverse.jpg) |
| base | ![old](performance/before/base.jpg) | ![new](performance/after/base.jpg) | ![old](balanced/before/base.jpg) | ![new](balanced/after/base.jpg) |
| hedge | ![old](performance/before/hedge.jpg) | ![new](performance/after/hedge.jpg) | ![old](balanced/before/hedge.jpg) | ![new](balanced/after/hedge.jpg) |
| tree | ![old](performance/before/tree.jpg) | ![new](performance/after/tree.jpg) | ![old](balanced/before/tree.jpg) | ![new](balanced/after/tree.jpg) |

## Reproduce

Run against Vite with the committed script. Point PILOT_BASE at a separate checkout of the base and add a trailing `before` to each A3 command for the original views.

```sh
export PILOT_BASE=http://localhost:4741 PLAYWRIGHT_CHROMIUM_EXECUTABLE=/usr/bin/chromium
node scripts/pilot_A3.cjs /tmp/performance performance
node scripts/pilot_A3.cjs /tmp/balanced balanced
node scripts/pilot_W1_views.cjs /tmp/w1 midday
ONLY=3090,2274,2468,eave node scripts/pilot_W1_views.cjs /tmp/gold golden
node scripts/pilot_W2_route.cjs
node scripts/pilot_A2.cjs
node scripts/pilot_elena.cjs
python3 scripts/check_placement_changes.py --base origin/main
npm run build
npm run test:layout
```

Both A3 runs passed 202 lane probes apiece, stem equality across settings, the bed substitution fixture, branch and leaf support, single-model placement and root contact. The stem enters the mound by 13 mm, the bud ends at y=2.5505 and the lowest sampled leaf over the lane (absolute offset under .90 m) is at y=4.409. Lower tips at y=2.63 extend over the planted edge beyond the kerb. Independent construction checks found all 120 shared Strelitzia blade and 40 flower anchors supported, 18 route legs and 2,972 floor and construction probes clear. Build, placement and the seven adjacent source checks passed. The separate layout test stops at the pre-existing South Dalí .16 m rise outside this planting change. The levels owner must reconcile that survey conflict before later assertions can be certified.
