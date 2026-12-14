# Calle Eva west | Construction review

The 34.64 m pilot walk ends at the tangent before the Dalí curb. See the [station table, photographic sequence and measurement requests](README.md), [earlier reviews](reviews.md) and [workflow](workflow.md). Preserve the B0 stair, ramp, garden, pool and gate. D2 still owns the road, curb and Patricia fork.

## Independent checks of the integrated baseline

**Reviewer A, photographic match.** Compared the Drive originals IMG_2549 and IMG_2705–2712 to the mapped outlines, both directions, the garden oblique and downward frames 91, 93 and 96–98. Four columns and grate alignment read well. Highest priorities were the porch cheeks, planter ends, B0 grout transition, dark generated front, curved gate crown, tree fork, trained wall stems, pier flowers, porch insets and cover, then wider fan blades.

**Reviewer B, construction.** At `9f80e1b`, 14 crossings and 742 collision samples passed. Surface rays nevertheless found roughly 0.64 m of overlapping clay and Miguel paving. The two heights crossed near s 21.37. Other issues included an open ramp, single-sided bed, proud lawn edge, soil under spur tiles, wooden drain bars, unbacked lid, two misplaced climber roots, buried door trim and different tile scales on neighbouring stairs.

## Corrections

* Miguel terminates at the line c −1.50. Each side intersects it independently. The apron meets the four-column path at c −1.00. Hold s 20.78–23.61 at +0.60 m. Additional rays caught the old stub gradient in the player height at lateral offsets even after the visible overlap was gone.
* The two drains interrupt the clay mesh. Cast bars sit on metal beds, the graded round lid carries raised rings and studs, and the garden spurs replace the soil within their bounds. The landing transitions to B0's 420 mm grid, colour and narrower joints. Material selection on the private porch and treads follows the face attribute.
* The rubber ramp has a base and returned cheeks. Solid treads, white end caps, planter returns, recessed frames, gate crowns and a continuous arch soffit replace thin or stepped elements. Limewash on local generated walls reduces exaggerated dark breakup.
* Connected laterals, secondary shoots, wider paddles and two bounded root pockets address the planting review. Ground inspection and collision tests remain separate checks.

## Reproduction

Run `npm ci` and `npm run dev`, then set PILOT_BASE to the server origin and PLAYWRIGHT_CHROMIUM_EXECUTABLE to the Chromium executable. The photographic viewer uses existing repository web references. Original photographs stay outside Git.

```sh
node scripts/pilot_W2_route.cjs
node scripts/pilot_elena.cjs
PREFIX=new- node scripts/pilot_W2_views.cjs
SWEEP=1 PREFIX=new- node scripts/pilot_W2_views.cjs
TIME=golden PREFIX=evening- node scripts/pilot_W2_views.cjs 2706 2708 2549 2710 2709
```

Views 80–88 examine the stair, planter, covered crossing, tree base, opposite recess, reverse gate approach, spur and doorways. The 26 overlapping downward views use 1.55 m intervals from the west tangent to the pool flagstones. Interactive camera framing varies with screen size.

## Geometric uncertainty

The NW registry face at c −1.52…−1.45 and SE face at +1.03…+1.00 support the working centre. The mapped line near −0.90 would place the paving inside the NW building. The last 0.886 m lateral transition remains an inference. Measure jamb-to-grout offsets, planter corners, porch depth and a reciprocal gate-to-drain sightline. At Miguel record the wall-to-first-joint distances on both sides and a reverse view through the courtyard. Level from deck to curb through both grates. These observations would resolve placement. They do not excuse open faces or overlapping surfaces.

## Reuse and review practice

Parameterise the four-corner slab, swept wall section, opening width, jamb depth, sill and shutter or grille pattern. Retain independent dimensions for each garden, the porch and the gate taper. Use supported lateral shoots and folded midribs, then vary fork height, direction and crown shape. Keep the pilot timber and iron library. Wall weathering benefits from a local height datum. Compare sky-facing plaster and shaded returns separately.

Proposed PRD addition — require one oblique from each side of every shared junction, a continuous downward sweep and a ray test that counts rendered surfaces as well as checking height. A successful walk alone missed both the Miguel overlap and the height discrepancy. Ask the photo reviewer to report placement separately and the construction reviewer to name the affected mesh, station and lateral offset.

## Recheck and disposition

**A** found the changes suitable for draft review. The closed ramp, stepped edges, blue inserts, cap ends, gate crown and supported vines read better. The first retest exposed a sliver along the ramp collar, a white gap through the tree knee and overly black lids. The lower planting and SE climbers were thinner than the photos. The registry supported the nominal axis, with the taper still unresolved.

**B** passed construction and movement for coordinator review. Fourteen actual player legs at 0, ±0.45, ±0.65 and ±0.74 m across the opening, 742 sampled points and seven surface transects found no blockages or remaining duplicate surfaces. B checked reverse and oblique frames 80–88 and the first 16 sweep frames. The projection and dark ironwork were flagged independently. This does not certify photographic placement.

**Follow-up.** In `f131d43` the trunk shares rings across the bend, branches have capped ends, and the low collar stops at the ramp cheek. Castings use local oxide colouring and raised ribs. Lower planting continues around the clipped hedge returns and under the tree. The earlier review frames are distinct from these final refinements. The final trunk and ramp close-ups show the gap and tab removed. Some angular branches, sparse vertical shoots, simplified rooflines, deep shade and the unfinished horizon beyond D2 remain evident. Check the shared light and shadow bounds on the other routes and test frame pacing on real mobile hardware.

| Verification | Outcome |
|---|---|
| Production build from a clean worktree | Passed. Vite noted large chunks. The regenerated patio inventory was restored. |
| Placement gate against origin/main | Passed. No new placement verification claimed. |
| Eva lane, walled lawn and middle pool source checks | Passed |
| W2 performance preset | Six full legs, 723 lane rays, 51 landing rays, three torso tracks, 14 offset Miguel legs and 735 crossing surface checks passed. Worst absolute ground difference 6.992 mm. Counts stayed at 22 W2 meshes, 80 emitters and 10 world children. |
| Elena regression | Passed, including the three retained SW rises |
| Layout browser regression | Stops on the pre-existing South Dalí approach rise of 0.16 m. Same on unchanged baseline. Later assertions did not run. |
| Geometry budget | At densities 0.5, 0.8 and 1, W2 has 381,476 / 420,898 / 430,444 triangles and 31.94 / 35.25 / 36.05 MB of attribute and index data. Software rendering under concurrent checks does not establish an FPS threshold. |

## Render pairs

The matched field viewer is [compare.html](compare.html). Frames below use the performance preset. The original integrated render is on the left. The right column includes the review corrections.

| Integrated baseline | Revised |
|---|---|
| ![Original corner](views/2705.jpg) | ![Revised corner](construction/2705.jpg) |
| ![Original porch](views/2709.jpg) | ![Revised porch](construction/2709.jpg) |
| ![Original ramp](construction/before-80.jpg) | ![Ramp and casting](construction/80.jpg) |
| ![Original entrance](construction/before-84.jpg) | ![Entrance tread grid](construction/84.jpg) |
| ![Original turn](construction/before-88.jpg) | ![Tree bend](construction/88.jpg) |
| ![Original landing](views/93.jpg) | ![B0 transition](construction/93.jpg) |
| ![Original crossing](construction/before-82.jpg) | ![Miguel seam](construction/82.jpg) |

## Lighting

| Midday | Golden hour |
|---|---|
| ![Midday 2706](construction/2706.jpg) | ![Golden 2706](construction/gold-2706.jpg) |
| ![Midday 2708](construction/2708.jpg) | ![Golden 2708](construction/gold-2708.jpg) |
| ![Midday 2709](construction/2709.jpg) | ![Golden 2709](construction/gold-2709.jpg) |
| ![Midday 2710](construction/2710.jpg) | ![Golden 2710](construction/gold-2710.jpg) |
| ![Midday 2549](construction/2549.jpg) | ![Golden 2549](construction/gold-2549.jpg) |

[Reverse from gate](construction/85.jpg) · [Porch return](construction/81.jpg) · [Garden oblique](construction/86.jpg) · [Recess](construction/87.jpg) · [Near planter](construction/83.jpg)

## Continuous ground inspection

From the Dalí limit toward the flagstones, row by row. The edges are also visible at wider angles in the oblique views above.

![26 downward frames](construction/sweep.jpg)
