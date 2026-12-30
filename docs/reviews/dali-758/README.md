# Dalí from Cervantes to the Patricia frontage

[Draft #799](https://github.com/daveyboyc/villacana-venture/pull/799) · [#758](https://github.com/daveyboyc/villacana-venture/issues/758) · [Coverage](../../coverage/geometry/progress.md)

The audit identified 133 candidates in 758 Dalí IDs and 46 draft route breaks. This is a builder comparison of selected geometry. Route completion, measured placement and Elena finish remain separate reviews.

| Eye view | Families off | Inherited |
|---|---|---|
| D2 looking south | [Before](off.jpg) | [After](on.jpg) |
| Across the aisle at golden hour | [Straight edge](straight.jpg) | [Mapped fence](wire.jpg) |
| South garden, diagnostic outside the route | [Before](garden-off.jpg) | [After](garden.jpg) |

[Reverse aisle](return.jpg) · [Bay row](bays.jpg) · [Portrait](portrait.jpg)

## Source selection

- **dali-west-fence** uses the five runs in `dali_cervantes.json` and their plinth, white toe and clipped outer hedge from `dali_street.json`. This spans the 14 Dalí and 12 overlapping whole-resort post flags. IMG_2269, 2270, 2277 and 2278 show the fence behind the kerb. The plinth follows D2 asphalt. The existing taller tree screen and black street lanterns keep their owners. The straight approximation returns when disabled or unloaded.
- **dali-frontages** takes eight wall records, four private garden doors, the shutter, five stepped beds with shrubs and climbers and two giant Strelitzia from `dali_frontages.json`. This includes the flagged south clump, planter 5 shrub and whole-resort planter 1 climber. Compare IMG_2293, 2699, 2700 and 3082. Wall and box feet extend to D2’s lower backing. The tops keep Base steps. The Patricia mouth stays clear. Five cars use Base row 1 slots and dimensions. The paint follows their 2.5 m spacing.
- **dali-backdrop** instances the four lightweight Base tree models at the 102 selected `backdrop.json` anchors. The probe recomputes the inventory hashes against [gaps.csv](../../coverage/geometry/gaps.csv). The outer ground is visual support only. Tree placement and planting extent are estimates.

**Limits.** D2 has no paved northern row for `dali-car-r0-b15`. Leave the other bay rows for the ground pass. The existing screen stands in for the additional outer trees and palm. Keep the separate `objects.json` clumps at the path edge pending ground reconciliation with the giant plants. No new dwelling shells belonged to this Dalí selection. No changes to seaward parcels, the coastal gate, public route limits or #791. No claim that every flagged ID has passed.

## Broadleaf support · 30 December

[Station 30 before](west30-before.jpg) · [After](west30-after.jpg). The first independent review found daylight between trunks and crowns. With current main in the draft, the new regression reproduced 29 gaps of 0.39–0.60 m. The far broadleaf bark now reaches 4 m locally, inside foliage that starts at 3.34 m. Only the Dalí bark instances change. The shared model, crown heights, anchors and other species stay unchanged.

The probe checks the vertical overlap of the transformed parts at each of the 102 anchors. All 102 passed after the fix. Matched west views from stations 12, 30 and 45 show the trunks meeting the foliage. The density of the outer planting and the distant hedge at the end of the street remain open finish items.

## Hedge approaches after #791

The whole-resort test reached the back of the hedge on the new fallback ground. The wire alone stopped a through crossing but left the hedge accessible. The loader now covers the strip from the mapped fence to the back of the planting, using the same outward offsets as Base. Rollback reserves only the original straight edge. The unchanged Main Pool approach test passed from both sides. Checks covered 260 hedge pieces and 175 one-metre intervals on the fallback edge.

## Replay

From a Vite server on port 4878 run `node scripts/coverage/dali.cjs layout-checks.local/on`. Repeat with distinct output directories and `--off` or `--touch`. Check D2, D2R, D2E, the kerb, stalls and garden in both lights. The disabled comparison retains D2’s aligned paint.

The probe samples 2,582 positions along the fence, 459 on the wall runs, the closed doors, shutter and parked cars. It checks 4,757 points on the D2 route including the Cervantes and Eva crossings, the Patricia mouth against the new collision, and repeated leave and mount. After syncing #791, David’s boundary check reports zero routes with gaps. A clear mouth alone does not establish a continuous public route.

The initial production build, placement, geometry and Layout checks passed. Layout exercised 21 routes both ways over 482 segments. The 17 loader, registry and protected-view tests passed. Desktop, disabled-family and emulated touch probes recorded no page or shader errors. Physical phone performance is unmeasured.
