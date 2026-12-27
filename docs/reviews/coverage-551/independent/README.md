# Independent check of #551

Detached `e1b679bb5908c3abfd086a97556d643ca7b6c7be`, Vite port 4651. I checked the issue and originals independently of the builder report. `git diff --quiet 5a50a8ad...HEAD -- src data public` passed. The unchanged runtime means each capture below serves as the before and after view. No shared geometry was changed.

## First decision

**Return for repair on e1b679bb.** All four tests in `node --test tests/coverage/base.test.cjs` passed. Reordering the original synthetic scene preserved the components. Deleting a planter wall and copying a shutter in one Details instancer correctly triggered missing-component, removed-component and duplicate-instance. The estimated planter and two east hatches survived. Further independent probes exposed two defects.

1. In `inventory(sourceInventory(), {})`, 32 unmatched authored records have an exact feature ID. For example `data/objects.json` record `o1` has a matching `base:objects.json:o1`. The fallback lookup adds a prefix absent from its index.
2. In Details, use instancers named `kit` with identical material and bounds per part `[x,0,10,x+1,0.5,11]`. Change groups with x values [1,2] and [3,4] to [1,2] and [2,3,4]. The repeated instance at x=2 goes unreported and a removed component appears. Reordering [1,2,4] and [1,3,4] loses an interior instance and falsely reports a removal. The two groups share outer bounds, so the second group's contents disappear. Removing x=1 from [1,2,3] also loses the specific removed instance ID when its parent bounds change.

## Photographic checks

I opened the 1200 × 1600 originals. [IMG_2444](../../../../public/photos-ref/IMG_2444.jpg) shows a raised white planter and dense clipped hedge left of octagonal paving. It ends before the lawn and pollarded tree. Opposite, a barred opening and downpipe mark the gable. [IMG_3202](../../../../public/photos-ref/IMG_3202.jpg) looks back across the drain and open lawn. The visible squared corner can be checked separately from the obscured extent of the hedge behind the tree. [IMG_2520](../../../../public/photos-ref/IMG_2520.jpg) shows patterned terracotta, a pebble inset between raised thresholds, recessed shutters, pendant, pots, arch and paired gates. The register offset, scale and gate depth remain uncertain. Keep the open `elena-walkway-west-gates` photo request and floor dispute.

## Browser

Chromium 156.0.8078.79 on Linux with Mesa, performance tier, midday, 62° vertical FOV, desktop 840 × 480. The camera links open /afterlight. Subsequent viewpoints use the runtime's goHero method. Positions below are the actual camera XYZ in metres, followed by heading and pitch in degrees. I used a browser input event in the emulated browser to begin each route, then stepped the live player at 40 ms intervals with normal forward input, collision, step response and deceleration, rotating 180° at the end. There was no reset within a return trip. Captures use page or canvas screenshots.

| Original | Independent view | Actual XYZ, heading, pitch | Observation |
|---|---|---|---|
| [2520](../../../../public/photos-ref/IMG_2520.jpg) | [H1](H1.jpg) | −155.33, 1.75, 38.82 · 240.29, −10 | Tile inserts and central pebble flower, recessed shutters, pots, arch and paired gates remain. The gate leaves look shut here and ajar in the photo. The lamp is mostly out of frame. |
| [2537](../../../../public/photos-ref/IMG_2537.jpg) | [H9](H9.jpg) | −158.10, 2.11, 42.68 · 330.29, −13 | Raised doorway with grille and mat beside the wider door. The photo's 22 tile above it isn't apparent. |
| [2459](../../../../public/photos-ref/IMG_2459.jpg) | [H2](H2.jpg) | −153.56, 1.62, 38.15 · 240.29, −21 | Three white risers on the left and a red ramp on the right match. The stud texture is much less prominent. |
| [2800](../../../../public/photos-ref/IMG_2800.jpg) | [H12](H12.jpg) | −145.35, 1.62, 52.76 · 308, −4 | Different leg of the junction. Name tiles, lamp, palms and pink blossoms are present. No depth conclusion from this camera. |
| [2286](../../../../public/photos-ref/IMG_2286.jpg) | [H11](H11.jpg) | −151.80, 1.62, 56.70 · 239, −11 | Drain, ramp left and three steps right, white kerbs and planted boundary visible. |
| [2974](../../../../public/photos-ref/IMG_2974.jpg) | [H6](H6.jpg) | −153.77, 1.62, 38.905 · 325, −8 | Narrow tiled approach, wall, lamp and open garden gateway remain. The planted edge is sparser than in the photo. |
| [2444](../../../../public/photos-ref/IMG_2444.jpg) | [X3A](X3A.jpg) | −88.50, 1.35, 19.00 · 59, −8 | Raised planter and hedge left, white gable and pipe right, lawn before the lit car park. Hedge and path are much darker here. |
| [3202](../../../../public/photos-ref/IMG_3202.jpg) | [X3B](X3B.jpg) | −75.20, 1.23, 11.00 · 239, −10 | Junction lawn, tree, lamp and raised corner visible. The perpendicular hedge appears green down to ground, unlike the photographed white base. The return length remains unresolved. |
| [2444](../../../../public/photos-ref/IMG_2444.jpg) | [Planter close-up](X3-low.jpg) | −85.20, 1.00, 17.00 · 345, −32 | Continuous top edge and end, no visible hole to the paving. |
| [2520](../../../../public/photos-ref/IMG_2520.jpg) | [Tunnel close-up](H1-low.jpg) | −158.60, 1.55, 40.68 · 240, −32 | Inserts continue up to the pots. Both pots appear seated. |

The W key moved the camera from each start. [H1 outbound](H1-out.jpg) reached −163.11, 2.02, 43.26, then [returned](H1-return.jpg) to −155.43, 1.88, 38.88, 0.115 m from the start in plan. [X3A outbound](X3A-out.jpg) reached −75.28, 1.24, 11.06, then [returned](X3A-return.jpg) to −88.40, 1.35, 18.94, 0.114 m from the start. Reverse headings were 60.29° and 239° respectively, with initial pitch retained. Both end positions on each leg were walkable. The lane at (−86.09, 17.57) was walkable. The planter at (−87.04, 16.60) and the solid side of the tunnel at (−160, 38) were blocked.

## Recheck of the repair

I extracted the code, fixtures and summary at `35a5742cf3b14e4f4a96b92a8de08ef0545f88b0` with `git archive`. Only documentation changed after the repair at `85d6613f3364b97d1a6fce4d88158f72fd838f02`. The runtime, data, public files and browser scanner remained identical to e1b679bb. Eight tests passed. I reran my probes. All 32 IDs now link, the cross-group copy is detected once, the removed edge retains its instance ID and reordering the equal envelopes preserves both interiors. A changed batch can still report a removed component. Its surviving instances are retained.

I ran the exported Base capture function in the same Chromium session at port 4651, reusing the browser process and opening separate fresh pages at 960 × 600 CSS pixels with its clock and unbatched Inspect settings. The browser returned 6,640 Layout groups and 15,550 Details groups. I passed the resulting raw groups independently through both revisions and compared every summary value, including controls, to each checked-in report with strict deep equality. Both matched. The [repaired totals](../../../coverage/base/summary.json) have 892 source features, 16,804 component signatures, 7,183 Layout observations and 1,008,360 Details observations. The unmatched authored count fell from 842 to 810. I compared summary fields and sampled feature records. I did not compare individual vertices.

- `base:cervantes_lane_edges.json:cervantes-east-north-thuja-planter` retains estimated confidence. The [source ring](../../../../data/cervantes_lane_edges.json) feeds [Base](../../../../src/cervantes-lane-edges.ts) and [X3](../../../../src/pilot/areas/X3/plan.ts). Both Base modes have four wall groups and one soil group. Its 25 associated signatures span 0.154–2.157 m with planting. The visible corner and the unresolved return are separate observations.
- `base:elena_walkway.json:elena-walkway-floor` retains estimated confidence and disputed placement. The [walkway](../../../../data/elena_walkway.json) under registry part 6265201UF1366N_part5 drives the [Base mesh](../../../../src/elena-walkway.ts) and [Afterlight mat](../../../../src/pilot/scene/b0Ground.ts). Both Base modes show three floor groups and one mat at 1.167 m. The other five source aggregates in this file still lack runtime aliases, including the steps visible at H2. Unmatched does not establish absence.
- Five skips include empty `main-pool-lawn/main-pool-deck-tiles` geometry in each mode. That observation alone cannot establish a missing physical deck. The 352 unmatched sources, 9,804 unmatched components, 57 ambiguous links and repeated signatures remain review work.

## Touch check

Chromium mobile touch emulation at 720 × 390, landscape, midday, performance, 62° FOV. I dispatched touch start and release on the upper portion of the 128 px [thumbstick](phone-controls.jpg) before continuing each trip via the live player as on desktop. No physical phone was attached. Headings and pitch matched desktop on each leg.

- [X3A](phone-X3A.jpg) began at −88.50, 1.35, 19.00. Touch alone advanced 0.51 m to XZ (−88.06, 18.74). The [outbound](phone-X3A-out.jpg) leg reached −75.25, 1.23, 11.04, then [returned](phone-X3A-return.jpg) to −88.44, 1.35, 18.96. The planter, paving and opposing gable were still present.
- [H1](phone-H1.jpg) began at −155.33, 1.76, 38.82. Touch alone advanced 0.51 m to XZ (−155.77, 39.07). The [outbound](phone-H1-out.jpg) leg reached −163.06, 2.02, 43.23, then [returned](phone-H1-return.jpg) to −155.39, 1.89, 38.85. The pots and tile inset remain visible at the start and the paired gates at the far end. The same solid and open samples behaved as on desktop. Neither run produced a page exception.

## Verdict

**Pass for the scope of #551 at 35a5742c after one repair.** The two sample assemblies can be followed from photographs to Base and Afterlight. The runtime is unchanged and the sampled coverage survives. Both browser routes returned without a reset. The unresolved hedge return and gate differences remain open. This is a Base inventory review. It grants no area-wide coverage, Elena finish, access-network or placement approval.
