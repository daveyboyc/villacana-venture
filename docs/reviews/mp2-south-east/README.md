# Middle Pool south and east · MP2

MP2-Jan01 starts from c77dab01. Numbers refer to the [local photo ledger](../../coverage/areas/middle-pool/photos.md). The audit predates the gate and paving repairs. This inventory covers the southern approach, turn by the shower and eastern path. The northwest bed is excluded.

| Category | Retained on main | Check against originals |
|---|---|---|
| House fronts | South and east shutter groups, terraces and balcony | #24 fixes the visible bays only. The continuation beyond the fourth door and the return are inferred. |
| Ground | Stone fork, gate grate and red cover, tile apron | Check the extra flush service covers at the eastern entrance in #21 and #37. |
| Levels | Existing path, thresholds, terrace and deck | No new grade or step inferred from the foliage in #15. |
| Boundaries | Open double leaves and bench planter at south, single leaf at east, private gaps | #1, #13 and #39 show the planted edge. Keep the retired left bed out of the clear lane. |
| Covered passages | Shallow south gate head | #1 and #42 give no basis for extending a roof across the approach. |
| Planting | Cypresses, raised beds, hedges, lawn and palms | Check the stems climbing above the south beds (#1, #39, #42), growth at the terrace (#24) and clipped eastern edge (#5, #6, #7). |
| Fittings | Grilles, timber shutters, tiled bench, eastern signs and scrolls | Missing grille hoods and centre ornaments (#1, #39). Check path light and bin pairing (#5, #9, #12). |
| Pool | Existing ring, apron and shower | Preserve the water exclusion and reviewed edge. No extra rails or steps from historic views. |

Temporary equipment in #1 is excluded. Photo estimates convey appearance only. Unseen recesses and precise dimensions remain unresolved.

## Builder comparison for #857

The [garden record](../../../data/middle_pool_garden.json) owns the estimate. The [source ledger](../../coverage/areas/middle-pool/photos.md) links the originals. The catalogue exposes the approach line for review. It is not a new route. The first four south bays and existing east house frames remain in MP1. MP2 uses the kit directly because the street loader has no Middle Pool scene.

Matched against c77dab01 locally with 390 × 844 Performance, midday, vertical field of view 62°, full-frame renderer counters reset before each capture. Each row below gives map x and z in metres followed by heading and pitch in degrees. The low views use camera heights of 0.76 and 0.55 m. Camera positions are for inspection, not solved measurements.

| Where | Pose | Main → draft calls | What changed or remains uncertain |
|---|---|---|---|
| South approach | −127.236, 102.613, 148.56, −12 | 114 → 117 | #1. The existing opening frames a more planted right edge. The slotted grate, red lid and left hedge stay. Left lane face remains plainer and the distant continuation is outside this scope. |
| Grille return | −121.837, 111.443, 203, −12 | 171 → 173 | #39 and #42. Iron eyes over the brown slats and white courses above. The low view from −123.845, 108.158, 187, −5 shows the cane and open break. No speculative private door. |
| Silvia return | −120.340, 114.161, 329, −11 | 580 → 583 | #39. The corner screens the paper and symbols on the narrow pier. No change to the clear lane. |
| South garden | −119.8, 97.35, 87, −1 | 168 → 175 | #24 and #6. Trained growth and pots break up the long plaster between bays. The lamp pair and shrub rhythm beyond the visible doors are inferred. The kit crowns and vines are simpler and less dense than in the photos. |
| From the bend | −116.6, 93.2, 347, −8 | 331 → 339 | #6, #7 and #12. The return planting stops on the private lawn. The end walls behind the grouped shrubs remain plain. |
| Eastern threshold | −116.49, 83.96, 240, −37 | 163 → 170 | #21 and #37. A dark lid follows the tile strip, then a pale one in the stone, with the larger round cover at the gate. No raised tread. |
| Looking back | −117.55, 90.5, 170, −4 | 110 → 117 | #5 and #24. The low shot shows the path and balcony, with the vine by the support. The first estimate put part of the light on walkable lawn. See the corrected footprint below. |

Across 37 public poses the median was 171 → 174 and the paired increases ranged from two to eight. The peak of 583 is a dense existing sightline. These are calls on software WebGL, not phone frame times. H1, H9, H2, H12, H11 and H6 informed the comparison. H15 sees the southern garden across the water. Include the applicable [Calle Elena review](../../PILOT.md). No changed scenery was visible from the North Pool controls H17 or H8.

The field-correction request is mp2-garden-finish. The estimate awaits a separate session checking the full originals and its own views. The independent whole-area finish decision remains open.

## East light correction after [independent review](https://github.com/daveyboyc/villacana-venture/pull/857#issuecomment-8280772129)

On the first estimate the reviewer could stand inside the light. I reproduced the stop at (−120.61959, 84.98028) from (−120.60, 84.10), 181°, −70°, using 17 forward and 13 released Player updates at 30 Hz. The old 137 mm radius disk included 730 walkable points on a 5 mm lattice. The fix moves only the light from (−120.57, 84.99) to (−119.59, 86.02). Its size, walking limits, bin, hedge and grades stay unchanged.

At (−121.55, 84.86), 112°, −33°, the bin and light overlap in the old portrait. The revised view shows the light on the right with grass between them as in IMG_2679. Their axes are about 1.03 m apart. The low return from (−121.42, 85.67), 97°, −10°, eye 0.65 m, shows the base touching turf. The existing hedge screens it from the gate. The meter box and hedge are closer than in the photograph and the exact offset remains estimated. All eight paired 390 × 844 midday Performance views retained their draw counts, including 148 at the bin and 117 at MP2.

I compared the merged-main scene before and after moving the light with the actual Player and Performance world. Results matched with Base mounted, after leaving it and after remount.

- All 2,361 samples in the new disk hit MP1-patio-lawns at 0.014 m. None of the 4,513 points out to 190 mm were walkable. The former stop stayed open at 0.05161 m with no light geometry.
- From (−120.6, 84.1), (−121.3, 85.3), (−120.88, 86.72), (−118.1, 85), (−117.95, 87) and (−120.24, 86.02), aim at the new centre and targets offset perpendicular to it by ±0.13 and ±0.26 m. All 30 approaches per state had the same end coordinates and grades as before. The smallest sampled axis distance was 214 mm, 77 mm clear of the foot.
- I sampled projected mesh triangles between 0 and 1.95 m at up to 18 mm spacing. No open points were found on the kit solids (shrub cores and lamps), pots and sills, planting, grille iron or notice. Plaster trim starts above 2.39 m. The paving covers remain flush. These are bounded checks. The independent estimate and whole-area decisions stay open.
