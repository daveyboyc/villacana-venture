# Calle Eva · the first bench garden

[Unfinished PR preview, looking back to 58](https://daveyboyc.github.io/villacana-venture/pr-825/afterlight?cam=E2A&pose=-78.029,61.414,229,-6&t=midday&q=performance) · [E2 dimensions and sources](../../../data/eva_bench_fronts.json)

Stacked on [#821](https://github.com/daveyboyc/villacana-venture/pull/821). The **before** column includes the new return at 58 on a9d33dd6. Compare the short garden row, the opposite wall, the edge of the paving and the distant view. Positions are metres from Teodoro in the E2 frame, centred on the walk. All pairs use 390 × 844, performance, midday, HUD hidden.

| View · distance / yaw / pitch | Before | After |
|---|---|---|
| Toward 58 · 24 / 235 / −14 | [Before](beyond-before.jpg) | [After](beyond-after.jpg) |
| Bench, lantern and path · 22 / 230 / −9 | [Before](bench-before.jpg) | [After](bench-after.jpg) |
| Returning corner · 19.5 / 201 / −7 | [Before](front-before.jpg) | [After](front-after.jpg) |
| Glazing behind the hedge · 7.5 / 115 / 3 | [Before](green-before.jpg) | [After](green-after.jpg) |
| Behind the seat · 18 / 162 / 2 | [Before](bed-before.jpg) | [After](bed-after.jpg) |
| Opposite hood · 19.4 / 270 / 4 | [Before](close-before.jpg) | [After](close-after.jpg) |
| Window at arm’s length · 18 / 318 / 5 | [Before](wall-before.jpg) | [After](wall-after.jpg) |
| Up the lane · 11 / 59.6 / −9 | [Before](ahead-before.jpg) | [After](ahead-after.jpg) |
| Looking east · 16 / 61 / −6 | [Before](east-before.jpg) | [After](east-after.jpg) |

## What the photos support

1. [2785](../../../public/photos-ref/IMG_2785.jpg) and [2731](../../../public/photos-ref/IMG_2731.jpg) look back along the octagons toward the Middle Pool. One hooded opening sits in a white wall. The drains and round cover precede the paving change. Replace the repeated shutters on edge 5 of 6365201UF1366N_part1. Keep the wall, floor and crossing levels. The narrow shoulders meet the existing paving without widening the public walk.
2. [2786](../../../public/photos-ref/IMG_2786.jpg), [2787](../../../public/photos-ref/IMG_2787.jpg) and [2732](../../../public/photos-ref/IMG_2732.jpg) show the bench tile, high fans, flowering corner, upper corner panes, brown frames and hedge turning around the little lawn. Anchor to the existing bench, lamp and registry steps on 6365101UF1366N_part9. The beds turn behind the seat. The closed timber panel in IMG_2732 stands between two short sections at the end of the paved spur. The set-back and hidden extent of the covered corner still need a square-on view. No new public entrance.
3. [3005](../../../public/photos-ref/IMG_3005.jpg), [3006](../../../public/photos-ref/IMG_3006.jpg) and [3007](../../../public/photos-ref/IMG_3007.jpg) give the reverse order, white reveals and climbers, plus the balcony rhythm in the distance. Use the southwest plane, 11 bays, three tiers and roof from [X3 section 5C](../../../src/pilot/areas/X3/architecture.ts) in E2 only. This is an elevation beyond the scene change. The full hotel remains in X3. Omit the generated porch over the far stretch of path in this scene only.

## Review limits

The three estimates are eva-bench-gardens, eva-bench-window and eva-bench-sightline. The opening offsets behind foliage, reveal depth on opaque shells, cover distances, short borders, plant form and distant visibility are approximate. The full-size repository views are diagnostic comparisons. They do not supply a calibrated solve or measured approval. The opposite window remains closed. Keep the existing walk, lamp positions and transitions. Check both directions independently.

## Checks from the path

Additional portraits show [the timber panel from 17.5 m](timber-after.jpg), [the whole return from 26 m](hero-after.jpg), [the two fans beside the lantern from 21.2 m](clump-after.jpg), [the hood from 16 m](check-after.jpg) and [the far return from 35.5 m](clear-after.jpg). Watch the outer leaves past the bench. The first full fault comparison passed, but the Eva walk found foliage over the walking line twice near 40 m. Turning that climber onto the side wall of 6365201UF1366N_part18 cleared both points. The repeat through E2 recorded 8,460 steps, 8,874 samples, no errors and a maximum ground mismatch below 0.14 mm.

The planter probe now reads the actual bed direction for each return. All 26 ends were checked across 154 sections. No exposed soil or hedge leaks were detected. Its Node canvas stand-in only supplies materials for the signs and lamp. The portrait captures use the browser materials. See the PR checks for the whole-resort comparison and joins. Each estimate has its own field request. The two entries from #821 are carried through unchanged.

The first solid timber panel reached too far into the garden. The full comparison caught one lost square at (−84.4, 69.6). The 40 mm boards now meet the front edges of the beds as in IMG_2732. The estimated opening is 0.82 m wide, with paving to match. With fallback ground enabled the rear point and (−84.4, 70.0) connect in both directions, including intermediate positions. The centre of the panel at lane coordinates (16.3, 3.57) stays blocked. Exact width and offset remain open under eva-first-bench-returns.
