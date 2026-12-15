# #449 · Calle Elena · Restore the covered hall

[Draft #453](https://github.com/daveyboyc/villacana-venture/pull/453) · [H1 midday](https://daveyboyc.github.io/villacana-venture/pr-453/pilot.html?cam=H1&t=midday) · [Golden](https://daveyboyc.github.io/villacana-venture/pr-453/pilot.html?cam=H1&t=golden) · [Baseline](https://daveyboyc.github.io/villacana-venture/pr-377/pilot.html?cam=H1&t=midday)

**Visual hold.** The integration owner is the coordinator on pilot/issue-449 at marker ded3bf2398246b9d1ae813e858ceecf116f1a4a5, from pilot eec3440cc018e4eb49afe6cd481422bee76d49b9. Preserve the reservation and the separate #434 claim. Check the latest review on #453 before resuming. No placement or route certification.

## Evidence boundary

- IMG_2520, 2519 and 2690 support one pendant, paired recessed entrances and the west arch. IMG_3163 has different openings. The existing 2.6 m station remains an estimate. Reverse 2203 supports limewash and branching canes opposite the entrance. Use 2459 for the three portal steps. No public connection beyond the private gates.
- IMG_2691 supports stepped casings. Do not assume four identical interiors, precise hardware locations or the identity of 2522, 2523 and 2692. Preserve blanks and private stops. IMG_2202 and 2361 support a paired gate and shaped lintel. The exact rise, bar spacing, rear wall, branches, crown sizes and soil lines are estimates. Original model and survey sources are unchanged.
- At 360 × 480 the eight passage poses use 65° vertical field of view and H9 uses 62°. The original phone pose is unsolved. Compare order and silhouette, never infer physical dimensions from this framing. The 0.4 m rise, 0.24 m tiling and passage registration remain provisional. See #145–148 and the [photo register](https://github.com/daveyboyc/villacana-venture/issues/398#issuecomment-7729241529). Capture reciprocal uninterrupted side sweeps including soffit, jambs, thresholds and measured tile width.

## Review log

1. ba0b3cd passed the 14-leg simulated route. A and B held the angular soil wedge on the pots. B found missing short stems. Rays through the grille hit the garden end at station 17.99 m beyond the light falloff.
2. 46ddfe6 reordered 32 sectors, added supports, restored backdrop light and revised the mosaic. A passed the bounded appearance changes provisionally. B passed construction, four bays and the 14-leg route. V held every frame, including H1 at 6.0 both times and the reverse at 4.8 and 4.6. The motif disappeared above a 6.3 cm footprint. This revision passed build, placement and pilot_elena. The independent layout suite stopped at the known South Dalí 0.16 m rise.
3. 85517a2 separates stone and flower filtering, reduces timber contrast, restores the unlit pane, thins the canopy and revisits both portals. Reverse probes hit existing stucco at −3.405 m. Replace the first generated pink mass only, keep the adjacent random sequence and anchor individual canes to that face. Retest all views. Earlier ratings cannot approve this revision.
4. 9245df5 restored the six interior arcs and separated the cap and pane. H1 midday scored 6.6. The registration hold remained.
5. d83e2c8 varied the court shrubs, rooted the east tree and curved the yucca leaves. H1 6.8, reverse 6.2 midday. Public draft bundle matched the local production build. D2-west-screen first intercepted the ray above the gate at station 57.17 m. See [sightline report](https://github.com/daveyboyc/villacana-venture/issues/434#issuecomment-7731801873).
6. f2fe65c improved plaster return light, projected a narrower cool reflection, revised door fittings and shaped the tree fork. Independent V scored H1 7.2 and paving 7.4. B found the yucca outside its pot and a negative projected blur risk. [Reviews](https://github.com/daveyboyc/villacana-venture/pull/453#issuecomment-7732496896).
7. f38013e passed the repeat B checks after seating the stem in soil and clamping the reflected travel. Added H9 at 62° against IMG_2537 in both presets, alongside the eight 65° poses. Opposing mat decoration, low vents, stem shapes, sky scatter and profiles are reversible. H1 reached 7.4, paving 7.6 midday. Grazing glare on the return doors and the dark strip above the east bed need correction. Rays at x137 and x174, y154 and y163 in the 360 × 480 reverse frame hit lime plaster near station −10.5 m.
8. Recheck H9 across both landings, the raised lip, reverse daylight behind the tree, varnish at grazing angles and the mat print. Keep the release hold on the unresolved upper façade and the four doorway stations. The first gateway is the extent of the current trace in data/elena_gated_entry.json. IMG_2202 supports an upper opening beyond the gate but does not fix its depth. The neighbouring D2 claim is unchanged.

9. c949c29 passed local construction and movement. Both upper façades remain provisional. Pass nine changes only the dark stain on the north-west door and print contrast on its mat. Review H9 against IMG_2537. The visible sill lip extends 16 mm beyond the collision step, as before. Confirm the overhang on location.

### Survey needed before acceptance

Use the shared covered-hall request in #398. Record the ramp to the pots and back, one wall per direction. Keep both arches, threshold edges, ceiling and mat in overlapping shots. Include the pitch between adjacent grout joints with a ruler and the rise from the finished passage floor to a sill. Measure differing sills separately. Look through each arch. From the public side of the west arch capture both outer posts, centre pier, floor at their bases, lintel, upper openings, roof and tree together from two level positions a known number of tiles apart laterally. Avoid faces, names and private interiors. The reported uncertainty for IMG_2537 is 19 m and even the 3.2 m for IMG_2522 exceeds the 2.66 m separation of the bay centres. Keep the 0.60 m panel offset provisional.

## Replay

Run Vite on each revision. Run the candidate capture script against both servers with separate output directories. Use the browser path installed on the host.

```sh
export PLAYWRIGHT_CHROMIUM_EXECUTABLE=/usr/bin/chromium
PILOT_BASE=http://localhost:4731 node scripts/pilot_H1.cjs /tmp/elena-candidate
PILOT_BASE=http://localhost:4731 node scripts/pilot_elena.cjs
npm run test:layout
npm run build
python3 scripts/check_placement_changes.py --base origin/main
```

Replay the H1, reverse, threshold, paving, low arch, ceiling and two approach views at both times. Compare the original model using Inspect Layout and Show details. Check the public lane off centre, turn at the private gate, walk back through the hall and repeat towards both pools. Still captures reset the pose for comparison. They cannot prove an uncut walk, touch controls, audio or physical-device frame times. Require fresh independent reviews on the combined result. Only the numbered queue can land a passing revision in the pilot.
