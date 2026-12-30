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

No new position for an unmatched source group. No extra doors or windows inferred from the registry alone.

## What to check

- H1, H2 and H9 use the original batches, lighting, pebble mats, coir, pots and measured-in-tiles stair profile. The kit splits the walls, builds the panelled leaves and shuttered windows and supplies both the ramp geometry and the walking height.
- H4 uses the existing bay stations. Jorge 39–67 keeps the two L3 door locations and open centre court. IMG_2639, IMG_2640 and IMG_2983 show the paired panels, white threshold and inset paving. Silvia retains the owner's four single leaves, round knobs and four full pots.
- On tun-002 through tun-008 the walls follow the registry edges, including the jog and third opening to the North Pool alley in tun-005. The upper floor uses Base's 2.6 m clearance above the high end. Kerb section and square-and-dot paving are provisional finishes. The 2.2 m Dalí return stays in place. The north sightline hedge stops before tun-003. No evidence for individual fittings on these strips.
- The collision probe samples three lines at 5 cm intervals against the real region and David’s boundary. It checks step limits in both directions, floor support, overhead clearance, obstructing faces, side walls, private doors, overlapping bays and the 36/34 gate. Run `node scripts/check_afterlight_walks.cjs tunnels`.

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
