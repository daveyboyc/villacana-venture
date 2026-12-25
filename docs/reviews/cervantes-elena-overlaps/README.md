# Cervantes and Elena overlapping surfaces, 24 December 2026

Found by `scripts/geometry_check.py`: surfaces drawn within 5 mm of each other, which flicker or hide one another.
The resort's known faults go from 150 to 137.

| Place | Cause | Change |
|---|---|---|
| Cervantes crossing, Dalí end | Tiles, asphalt and lawn strips cut straight across ground that bends | They are split along the ground's own facets |
| Slot drain and mid-ramp cover | Sat inside the crossing tiles | Raised to 1-22 mm and 8-15 mm above them |
| Elena south paving | Began at the middle of Calle Cervantes | Begins at its edge |
| Ramp foot drain | Slats level with the drain body | Slats raised 3 mm |
| Cane pergola | Beams, posts and canes each followed the slope separately | One frame, grounded once; posts reach the ground |
| Arched door, east end | Leaf, surround and wall shared a face | Surround 0.18 m taller, leaf set apart |
| Elena north beds | Soil and kerbs lifted as whole blocks | They follow the ground |
| Junction lawn kerbs | Sank under the lane tiles in places | Lane side stands about 0.14 m above the tiles, its recorded height |

No wall, record or mesh was removed.

## Independent review: two rounds

A separate agent compared the models before and after with its own renders and probes, and looked at 21 photos.

- **Round 1, rejected.** The first version of the lawn kerb change buried the kerb that IMG_2262, IMG_2286, IMG_2328
  and IMG_2329 show standing clear of the tiles. The geometry check did not see it.
- **Round 2.** Lawn kerbs, drain and side effects approved with notes: no part of either lane kerb is hidden and the
  tops stand 0.144-0.160 m above the tiles. **The garden-door bed soil was rejected again**, because stopping it at the
  lane bed left a visible hole. That file is back as it was on `main` and the fault stays on the list.

It is **not placement approval**. Open points, all in `data/discrepancies.json`:

- `cervantes-garden-door-bed-soil-overlap`: parked after two failed reviews, with a photo request.
- `elena-junction-lawns-cross-path-level`: the path between the lawns is about 0.23 m too low, so the kerbs step by
  0.21 m at its two corners. The step was 0.03-0.04 m before this change.

The photos cannot settle the door surround's height, the exact Elena/Cervantes joint line, the exact kerb height or the
pergola's post feet.

## Wall gaps

Six gaps need new photos (`cervantes-east-south-wall-joint`, `cervantes-north-partitions-feet`,
`cervantes-south-wall-ends`): no solved camera there is accurate enough to move a wall end. The seventh, at Elena's north
corner, is a misread and is listed under `accepted`: the two walls meet in the model, though planting hides the joint in
the photos.

Pictures: before on the left, after on the right.
