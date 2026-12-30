# Covered passages in Afterlight

## Placement inventory

Use the existing model coordinates. The [network](../../../public/path-network.json) leaves all portal points null. Its source groups are not independent proof of identity, direction or public access.

| Candidate | Model anchor | Evidence still missing |
|---|---|---|
| tun-001 | Elena, H1/H2/H9, `elena_walkway.json` | Independent registration of both portal photos. The private gate remains closed. |
| tun-002 | Dalí end, `6265201UF1366N_part2` | Opposite signed portal and link to the far roof-view arch. Retain the courtyard face. |
| tun-003 / 004 | North alley, `6165501UF1366N_part3` / `part6` | Both portal views, levels, side openings and connections. |
| tun-005 / 006 | North alley, `6266601UF1366N_part3` / `part1` | Same, including the jog at the western return and the Alberto end. |
| tun-007 / 008 | Isabel and Cervantes, `6265401UF1366N_part1` / `part2` | Both ends, sill levels, side openings and access. |
| Silvia | Approximate west transform in `silvia_map.json`, IMG_2190–91 | Heading conflict. Need opposite portal and common anchors to choose between hosts. |
| Jorge | Placed 39–67 arcade in `south_pool_passage.json`, IMG_2283, 2294–95, 2639–45 | Unplaced entrance:J group (IMG_2185, 2187) needs a signed reverse view and shared features to tie it to a host. |
| CALLE MIGUEL | Estimated Afterlight H4, IMG_2541, 2469 and 2544 | IMG_2288 shows the same door, palm, mat and bench arrangement as IMG_2541. No separate registered portal. A reverse view tied to surveyed anchors would establish depth. |

No new position for an unmatched source group. The registry fixes the footprint only. The six inferred shuttered windows create no new entrances.

## What to check

- H1, H2 and H9 use the original batches, lighting, pebble mats, coir, pots and measured-in-tiles stair profile. The kit splits the walls, builds the panelled leaves and shuttered windows and supplies both the ramp geometry and the walking height.
- H4 uses the existing bay stations. Jorge 39–67 keeps the two L3 door locations and open centre court. IMG_2639, IMG_2640 and IMG_2983 show the paired panels, white threshold and inset paving. Silvia retains the owner's four single leaves, round knobs and four full pots.
- On tun-002 through tun-008 the walls follow the registry edges, including the jog and the two side openings in tun-005, to the North Pool alley and the north-west lane. The upper floor uses Base's 2.6 m clearance above the high end. Kerb section and square-and-dot paving are provisional finishes. The 2.2 m Dalí return stays in place. The north sightline hedge stops before tun-003. The shallow arch at each end, wall lamp and single closed window with a tiled sill on the longest wall of tun-003 through tun-008 are inferred. The corresponding building IDs in `data/confidence.json` cover the fittings, without changing any registry outline.
- [First independent review](https://github.com/daveyboyc/villacana-venture/pull/807#issuecomment-8214514602) found light leaks, terrain crossing Silvia’s west tiles and a disconnected east arch. The roof, returns and reveals now cast into a local shadow camera. Run `node scripts/coverage/tunnel-shadows.cjs http://localhost:5173 /tmp/passage-views` against Vite. It reads the rendered midday shadow depths and captures both ends and the interior. A sunlit strip at an open mouth is possible.
- Base’s `silvia-outdoor-apron` connects to the MP2 lane at station 14.62 m. The public apron crosses the lane reservation, away from the two private brick thresholds. The estimated slopes join the unchanged lane and west terrain to the level slab. The test continues 2.5 m beyond each end and checks the actual backing triangles. The provisional host and disputed heading remain unchanged.
- [Second independent review](https://github.com/daveyboyc/villacana-venture/pull/807#issuecomment-8215662730) found neighbouring stucco in front of the shutters and three unsupported arch ends. Tun-003 through tun-008 now use a 4 cm recess in the 6 cm wall face. The alley end of tun-005’s west arch rests on a short return. Tun-008’s Cervantes arch meets the first two wall corners behind the street. The tunnel test checks the first hit of 12 rays per window from the walking line and a ground-to-springing wall beneath both feet of every arch.
- [The withdrawn third review](https://github.com/daveyboyc/villacana-venture/pull/807#issuecomment-8217548782) found a return across the public lane that enters tun-005 from the north-west. Outline edge 3–4, (-190.72, -2.57) to (-189.36, -3.46), is now a side mouth with no wall or kerb across it. The lane-side foot of the west arch rests on its own 25 cm return at the first corner, like the alley side. The tunnel test walks the lane both ways, checks the sightline and compares every outline edge of the seven registry passages with the inherited solids switched off. On main only edge 3 of tun-005 fails. One 0.4 m survey cell at (-221.6, 16.8) stays closed. It is about 10 cm from the outside face of the tun-003 return, and no route uses it.
- The Isabel end of tun-007 descends to the new #802 crossing. Its approach and the Cervantes landing use continuous grades and keep the backing triangles below the tiles. The collision probe samples three lines at 5 cm intervals against the real region and David’s boundary. It checks step limits in both directions, floor support, overhead clearance, obstructing faces, side walls, private doors, overlapping bays and the 36/34 gate. Run `node scripts/check_afterlight_walks.cjs tunnels`.

## Matched renders

Run the same capture script from the PR against two Vite servers, one at the starting revision `74ab988a` and one at the PR head. For an isolated comparison the extraction is `81ea8b18`. The script uses the real hero cameras, performance quality, a fixed animation and light-shaft clocks, matched sampling phase and the same airborne dust positions. Keep images outside Git.

```sh
node scripts/coverage/tunnel-views.cjs http://127.0.0.1:4883 layout-checks.local/control
node scripts/coverage/tunnel-views.cjs http://127.0.0.1:4882 layout-checks.local/final
for image in layout-checks.local/control/*.png
do
  compare -metric AE "$image" "layout-checks.local/final/$(basename "$image")" null:
  echo " $image"
done
```

In the builder run at 800 × 450, all six PNGs for the isolated extraction matched the starting revision pixel for pixel. The indexed positions, normals and UVs matched across 68 architecture and floor meshes (829,540 vertices). The complete scene also adds the second tunnel beyond the gates. Record the full head separately in the PR checkpoint.

Compare both lights at full resolution. Animated or lighting differences should be reported separately from the shape and finish of the hall. A walking pass does not validate photo placement.

## North-west lane at tun-005

[IMG_3157](../../../public/photos-ref/IMG_3157.jpg), [IMG_3158](../../../public/photos-ref/IMG_3158.jpg) and [IMG_3159](../../../public/photos-ref/IMG_3159.jpg) look through a crossing towards the same pool gate, signs, barred windows and planted margins as [IMG_3164](../../../public/photos-ref/IMG_3164.jpg). The two rows of square clay pavers, aggregate margins, channel drain, white arch reveals with projecting bands and suspended lantern are visible. The patterned red floor meets the margins from the side. The camera pins are unsolved. Matching this crossing to the two side mouths of `6266601UF1366N_part3`, the dimensions and the view back up the lane are inferred. The existing Juan Gris wall stays closed. Its climber is inferred. Neither the registry nor the surveyed levels change. The last 2.8 m ease into the lower NP3 walking datum. From the pool side, check that the tiles follow this descent without folding over the alley lip.

Check both midday portraits in Afterlight with `cam=H1`, looking in at `pose=-191.8,-5.6,144,-3` and out at `pose=-188.6,-1.2,-36,-3`. Also check along the passage from both ends and from the pool alley. Preserve both short west arch supports and the through walk in each direction.
