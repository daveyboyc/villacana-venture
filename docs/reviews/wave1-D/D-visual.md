# Independent North Pool visual review for #734

**PASS · minimum 8/10** at 44360791fa3afbd8374daa89e3b6c0673d7c70e0 after #713 integration. I found no visible regression attributable to the Juan Gris integration. I inspected all 120 candidate frames and the eight reference photos in the supplied D-north packet. The read-only command `python3 -B scripts/review_north.py ../D-north --check` verified all 120 captures at this clean head. No new rendering. The following scores apply to each named gate individually in both midday and golden light.

| Gate | Balanced | Performance | Portrait Performance |
|---|---|---|---|
| stair, NP6 | 9 | 8 | 8 |
| H10 | 8 | 8 | 8 |
| hedge, patioLeaves | 8 | 8 | 8 |
| yucca, NP7 | 9 | 8 | 8 |
| NP5 | 8 | 8 | 8 |
| H8, H17 | 9 | 8 | 8 |
| deckLow | 8 | 8 | 8 |
| ladderEast | 9 | 8 | 8 |
| H6pilot | 8 | 8 | 8 |
| H10floor, H8root | — | — | 8 |

These 82 gates retain the curved planter, irregular stone path and adjoining stair read from IMG_3170. The H10 gate and H6 lane show a continuous tiled approach, visible arch and transition to stone. The wall growth and planters are sparser than IMG_3165 and IMG_2974. The canopy, bin, clipped hedge and shuttered homes remain consistent with the adjacent NP5, NP6 and NP7 views and IMG_3167 and IMG_3169. Performance has lighter hedge shading and a more exposed earth strip. Portrait stair is a tight planter crop, so I checked the flight itself in the neighbouring landscape views. H8, H17 and deckLow retain the curved water edge, pale coping, planting and rail fittings suggested by IMG_2204–2206. The darker golden H17 still resolves the far edge. The photo cameras are provisional and these quality scores do not establish surveyed placement.

All 38 adjacent frames checked. Production H6 retains the same gateway axis, red ramp and floor continuity as H6pilot, with a clearer lamp and pillar view. South and east front and angled views show stable rail bases and no gaps along the coping. Across each of six four-frame eastTreads series the water highlights shift without the ladder, treads or deck jumping or disappearing. These samples cannot establish real-time smoothness.

All 120 JPEGs differ from the stored #593 hashes. The supplied comparison has hashes and counts rather than side-by-side baseline renders. Across both lights the call deltas span +3 to +86 on desktop and +3 to +61 in portrait. Balanced triangles increase by 14,244 to 16,576. Performance drops by 63,319 to 556,772 triangles and portrait drops by 94,999 to 531,512. H10 and H6 deserve attention for draw calls. No claim of measured phone FPS or isolation of the cost of this PR from intervening changes. Keep the baseline unchanged. Regenerate the packet if the head changes.
