# #644 independent check

Reviewed in a detached checkout of 9346658e4700762220258a93616a8bb70ae5ef87 against 523ffb5. The checkout, cc628bd and reviewed head **761ebbb354aeb8a8c703c2a1c5949281d5c301e4** all have identical src and public/map to this base. These captures therefore apply before and after. Only requests changed in data. I also reviewed the corrected request text, regenerated loop, scorecard and graph outputs, placement images and the probe on this head.

## Independent source read

I opened the six Elena standards and full local files under [public/photos-ref](../../../../public/photos-ref) before looking at the builder’s findings. Camera matches here are approximate visual comparisons.

* IMG_2661–63 show square tiles, joint bands and hatches, a cart beside garden doors and the partly screened Patricia name at a planted corner with a defibrillator arrow and drain. They do not locate both ends of the 5.032 m map offset. IMG_2664 and 2671 show four courses towards a curved gate with lawn beyond, white beds, projecting straight grilles, shutters and layered planting.
* IMG_2655–58 show a textured ramp to the left of three white risers with dark edge strips, a patterned passage and the Silvia 22/44 tile sign. IMG_2669 has different tread edges, planters, numbering and a gate opposite instead of the open run to house doors. Do not identify the two flights from the ramp alone.
* IMG_2646–47 show an open iron gate, a long narrow lane and a return wall. IMG_2651–54 and 2571–72 show a two-course spur between shrubs and green screening reaching a crosspath by garden lawns and private doors. A public route onwards to Patricia cannot be established there.

## Reproduction

Start Vite on 4645 and run from the repository root with Playwright installed. Set SILVIA_OUTPUT to a fresh scratch directory shared by all commands. Optionally set CHROME to a browser path or Mesa wrapper and ROOT to a different server URL with trailing slash. Run `node docs/reviews/silvia-644/independent/check.cjs visual coast keys touch` and `node docs/reviews/silvia-644/independent/base.cjs`. Each rerun overwrites the corresponding scratch captures. For portability the replay now imports the matching Three r170 module from the checkout as a data URL instead of using the Vite resource URL, verifies the starting pose and allows extra time for cold Mesa compiles after an initial 240 s timeout. Per-mode JSONL files include poses, actual camera xyz and FOV, tier and light. Trace rows hold player xyz, camera xyz, walkability, model ground Y, downward hit Y and mesh name. The ray checks nearby upward-facing non-instanced mesh support in the starting visible world. It does not establish the paving type or prove an entire route. The starting pose changes only between trials. W/S or the emulated touch stick drives each outward and reverse leg.

## Route evidence

[Layout](base-offset-layout.jpg), [Details](base-offset-details.jpg) and [Inspect lighting](base-offset-afterlight.jpg) retain the offset outline and existing frontages. In Afterlight the [four-column surface](keys-north-in.jpg) ends on open brown ground. At [Jorge](keys-south-in.jpg) a short tiled strip terminates by grass without the screened garden fork. The [private opening](keys-private-in.jpg) remains bounded by beds. Missing corner fittings, returns, layered planting and confirmed paving continuity keep this far below Elena. The photographs support keeping the gaps open for investigation.

The gate frame projects the ends to stations 30.368 and 30.374. All 52 offset samples including both mapped corners fail in the Elena and Jorge worlds. Testing each world matters. From Jorge only 48 of 417 points along the southern line are walkable, including its junction with Jorge. All 417 fail from Elena. Do not treat the Base strip as rendered public access.

Run `node docs/reviews/silvia-644/independent/summary.cjs keys touch` to derive the distances and support totals from the trace files.

| Input | North travel | Private travel | Jorge travel | Support |
| --- | ---: | ---: | ---: | --- |
| [Keyboard 560 × 320](keys.jsonl) | 3.468 m | 1.105 m | 4.748 m | 197/197 |
| [Touch 400 × 530](touch.jsonl) | 3.468 m | 1.099 m | 4.749 m | 259/259 |

The north run stops at station 29.47, about 0.90 m short. The private trial starts at (8.00, 0.25) in the gate frame. Its stop near transverse 1.35 protects the doorway. On the keyboard all three runs return within 0.13 m of start. On touch each passed within 0.09 m of start, then settled 0.16–0.28 m away after release. All 456 walk samples matched the ground elevation. Horizontal camera sway stayed within 12 mm and both runs logged zero page or HTTP errors. A deliberate [unsupported MP2R link](visual-fallback.jpg) to (−114.93,132.39) actually lands at (−120.340,114.161). The [valid station 26 link](keys-north-in.jpg) opens at its requested coordinates. Recording the actual start catches a false pass caused by a silent camera fallback.

I reran the candidate's coast probe on port 4645. Its [coast result](probe/coast.json) has 416 strip hits in 417 rays and just two walkable hits, matching the builder. Collision and visible paving must be checked separately.

**Scoped pass for evidence and diagnostics.** The amended 2669 wording correctly puts the gate beyond the arch. The two linked requests cover the unmapped returns, missing scale and unresolved access at the fork. The seaward-lanes scorecard moves from 13 to 15 open locations. The aerial is too blurred and occluded to establish measured edges. No through walk, Elena finish, placement or access approval. Obtain reciprocal, scaled views of the corners and both arms through to Jorge and confirm permitted access before any new travel.

## Visual controls

[H1](visual-H1.jpg), [H9](visual-H9.jpg), [H2](visual-H2.jpg), [H12](visual-H12.jpg), [H11](visual-H11.jpg) and [H6](visual-H6.jpg) preserve recessed openings, patterned flooring, the stair/ramp pair, name tiles, kerbs and layered beds. These are small performance-tier views with the HUD visible. [Midday](visual-north.jpg) and [golden hour](visual-north-golden.jpg) both show the lane returning towards MP2. The [grilles](visual-grilles.jpg) and four courses survive. Compare the [low view](visual-low.jpg) and [golden stop ahead](visual-approach-golden.jpg) with the missing Patricia corner in the outward direction. The [Base cameras](base.jsonl) confirm the offset, [Jorge branch](base-branch-details.jpg) and [gate lane](base-gate-details.jpg) in each of the three Inspect modes.

From Jorge the [midday](visual-branch.jpg) and [golden](visual-branch-golden.jpg) views agree on the gap. The [return](visual-return.jpg) shows the tiled branch and cross lane. The [L3 fallback](coast-fallback.jpg) lands at (−120.92,216.71). Independent [coast sampling](coast.jsonl) confirms 0/52 on the offset and 3/417 on the southern line.
