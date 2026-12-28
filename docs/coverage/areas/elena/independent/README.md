# Elena · independent audit review for #567

Reviewed detached `2c791f96c9d00b8b30c5cf966a5c73b6136507e6` against merge base `e8c94794`. The candidate changes only documentation and evidence. The same runtime serves as before and after. No geometry or placement approval.

## Sources and method

I opened the [six benchmark views](../../../../reviews/elena-standard/standard.jpg), the [original photo directory](../../../../../public/photos-ref/) and clean and marked copies of notes 1–6 from play-notes `493929e2` before comparing the submission. I used 1200 × 1600 originals, including native-scale crops. Image numbers below mean IMG_####.jpg.

- [2686](../../../../../public/photos-ref/IMG_2686.jpg), [2974](../../../../../public/photos-ref/IMG_2974.jpg), 2969, 2971, 2806, 2461 and 2199–2201 distinguish the projecting grilles, twisted bars, woody climbing plants, paired trees, exposed soil, raised beds and white portal returns.
- 2537, 2520, 2459, 2518, 2519, 2202, 2203 and 2361 show separate recessed doorways, patterned thresholds, three risers beside the red ramp, arch and pots. 2507 and 2508 record a separate passage marked 25. Visible leaf positions alone cannot settle access rights.
- 2800, 2286, 2342 and 2328 separate the planted junction from the drain, lawn corner and second ramp. 2330 and 2331 show the lawn route and stone fork. 3165, 3169 and 3170 show gate and garden context, with different views of the openings.

I ran `npm run audit:coverage -- --base /workspace/scratch/zones/base594.json --area elena`. D validated its inputs and returned 1,323 findings. It credited 0/104 Base IDs, left ten edges unclassified and lacked placement for tun-001 and tun-002. Neither a missing adjudication nor H9's flat-view flag establishes missing geometry.

## Independent comparisons

Chromium on Mesa opened `/afterlight?cam=H1&q=performance` on port 4667. I used the in-page hero selector and player camera for the individual views. Desktop is 660 × 360 with HUD and place labels hidden, notes visible. [Desktop log](desktop.json) gives the observed camera xyz, compass degrees, pitch, vertical FOV, lighting, ground, walkability and frame for each shot. Each image shares its log ID. These are corresponding sightlines with different framing from the portrait photographs.

| Independent capture | Finding |
|---|---|
| [H1](H1.jpg), [H9](H9.jpg), [H2](H2.jpg) | 2520 and 2537 agree on the sequence of patterned paving, mats, separate doors and shutters, narrowing to pots and the arch. H9 visibly has recessed openings despite D's flag. 2459 and 2518 support the separate red ramp beside the white step faces. The grille on the narrow door is softer at this tier. |
| [H12](H12.jpg) | The sign, lamp, flowers and fan planting occupy the corner as in 2800. The rendered bed is tidier and the leaf masses are much more uniform. |
| [H6](H6.jpg), [H7](H7.jpg), [H10](H10.jpg) | The portal pier and plaque are supported by 2806 and 2518. H6 lacks the prominent foreground tree of the old control at this framing. 2974 itself shows a clear right-hand wall at the mouth and 2686 shows the pair farther back along the lane. H7 has circles, shutter slats and green projecting bars, but the plant lacks the pronounced woody trunk of 2461. H10 shows a clear threshold from tile to irregular stone, with a tree beyond and a rounded cap. The side-on ironwork is hard to read compared with 2974 and 3170. The pool glazing in 3165 should not be used to locate this gate alone. |
| [H11](H11.jpg), [H21](H21.jpg), [H22](H22.jpg) | The ramp sits left of the three rises. Midday resolves the cross-drain, two inset covers, rounded white lawn return and tree beside the circular lid. These landmarks agree with 2286, 2328 and 2342. |
| [H14](H14.jpg), [H15](H15.jpg) | The clipped trees and cross-path on the lawn side agree broadly with 2330. H15 gives a stone fork at grass like 2331. The photo has much more irregular paving and a clearer glass edge. |
| [Approach](lane.jpg), [mouth](mouth.jpg), [reverse](reverse.jpg) | The bed on the right reads as repeated hedge and pink climber at the south approach. At the mouth, a slight trunk is visible at the edge. Looking out of the passage reveals a tree, white wall and thin planting. 2686 and 2199–2201 show a much more varied garden with substantial trunks, bare soil patches and low planting, including in the return direction of 2203. This is a fidelity concern, without proof of a missing tree instance. |

### Notes and submitted evidence

I used the recorded direction vectors for the headings and pitch, the original x/z positions and 70° FOV in Afterlight. Each renderer supplies its own floor and eye height.

- [1](note1.jpg), [5](note5.jpg) and [6](note6.jpg) show an arch meeting a solid pier by the lamp. I do not see a floating lintel at these views. [2](note2.jpg) shows planted edging below the grilles.
- The player rejects the original positions of [3](note3.jpg) and [4](note4.jpg). I forced those viewpoints for inspection only. The hedge hides the lower patio opening in 3 and foliage fills 4, a sync test. Neither counts as a public destination or a successful reopen.
- After those captures I read the submitted report. `node docs/coverage/areas/elena/capture.cjs --check` passed. Independently generated D inputs, fingerprint, records and summaries matched the submitted JSON. The [submitted low view](../images/sill-midday.jpg) confirms the ramp edge, and [Base north](../images/north-details.jpg) separates the beds and spur that read as a continuous screen [in Afterlight](lane.jpg). The [photo of door 22](../../../../../public/photos-ref/IMG_2537.jpg) has a number and service cover that [H9](H9.jpg) fails to reproduce. I counted 403,142 pixels of 403,200 at RGB (241,242,244) in each submitted Base H9 JPEG.
- I decoded and verified dimensions and SHA-256 for 117 distinct inventoried files. In the submitted travel traces the eight placed segments each finish within 0.103 m of their intended endpoint in each direction. No recorded horizontal interval on those segments exceeds 0.106 m. There is no equivalent trace for the two unplaced tunnels.

### Base comparison and negative control

I ran the Inspect comparison reader at 800 × 450, 62° vertical FOV, DPR 1, using the local Layout and Details modes. [Base poses and image digests](base.json) retain actual heights and view settings. [H9 Layout](H9-layout.jpg) and [H9 Details](H9-details.jpg) each have **360,000 of 360,000** pixels at RGB (241,242,244). That reproduces the unusable comparison, independent of the submitted 840 × 480 framing.

Keeping the bearing, pitch and FOV fixed, I shifted the camera 1.99 m from (−158.10, 42.68) to (−158.95, 40.88). [Layout](H9-axis-layout.jpg) and [Details](H9-axis-details.jpg) now clearly show the number 22 at upper left, grille doors and double door. Details adds two distinct mats. The flat-view check must flag the original pose and spare this control and [H1](H1-details.jpg). The result suggests an obstructed camera and rules out using that flat image to infer absent doors. The cause of the obstruction remains open.

[H7 Details](H7-details.jpg) has a second arched shutter beside the grille and a distinct white box. [North Details](lane-details.jpg) shows separated beds and a break in the kerb. [H10 Details](H10-details.jpg) has a much plainer gate treatment. The maps and photographs warrant keeping both the Base features and richer Afterlight ironwork in scope. The photos do not establish every generated opening.

Base [note 1](note1-details.jpg), [5](note5-details.jpg) and [6](note6-details.jpg) now show both supports. [Note 2](note2-details.jpg) retains the long raised strip and planting. [Note 3](note3-details.jpg) has a tall hedge and [4](note4-details.jpg) is largely wall. Neither confirms the concealed patio or establishes a passage.

## Movement retest

The first keyboard run on `2c791f96` reached the [private gate](keysGate.jpg) and stopped on continued input. It returned to (−153.783, 37.986), where the screenshot failed during a host out-of-memory event. I kept the initial log through the stop and repeated the route separately.

The integrated candidate `dcbcd73cb24f8ee48c09a9b8ba1c0d79d65ebadc` includes the north pool step material change from #603. The earlier comparisons are for the original audit head. No Base geometry changed between those heads.

- [Keyboard log](walk.json), 480 × 270 desktop, performance. From [H1](walkStart.jpg) I held Shift+W to the [private iron gate](walkGate.jpg), then applied forward input again. Horizontal displacement was under 0.001 m at (−165.890, 44.894). Shift+S brought me [back down the steps](walkReturn.jpg) to ground level (−154.663, 38.489) without resetting. In a separate leg from (−145.08, 52.69), I moved [up Elena](walkLane.jpg) and [back onto the Cervantes crossing](walkCorner.jpg). No bare gap or missing floor was apparent.
- [H10](walkNorth.jpg) to [stone path](walkStone.jpg) and [back](walkNorthReturn.jpg) is the open-gate control. Keyboard movement covered 4.82 m each way and returned within 0.001 m. A detector that flags every iron gate as blocked would fail here. The [garden-side view](gardenStair.jpg) shows the curved white return, mottled stair edges and both open leaves beside a clear lane. Compare [3170](../../../../../public/photos-ref/IMG_3170.jpg) for the stair and [3169](../../../../../public/photos-ref/IMG_3169.jpg) for the garden. The leaf angles vary between sources. There were no recorded desktop page or console errors.
- [Touch log](phone.json), 390 × 640 Chromium touch emulation, performance. The on-screen stick moved from [H1](stickStart.jpg) about 3.23 m [up to the landing](stickForward.jpg) and [back](stickReturn.jpg) within 0.001 m. From a separate court start, repeated forward input held at (−165.905, 44.867). [The post fills the close-up](stickGate.jpg). [Backing away](stickBack.jpg) resolves the two closed gates. At [H10](stickNorth.jpg) I moved 5.47 m [onto stone](stickStone.jpg) and [returned](stickNorthReturn.jpg) within 0.001 m. No missing floor or page or console error appeared. I selected each leg's starting pose separately and used uninterrupted movement for each out-and-back. This was not a physical phone test.

### Later foliage comparison

I reviewed the [#608 Performance comparisons](https://github.com/daveyboyc/villacana-venture/blob/e98c1a0c67d40ce84162896759972e6d56cfd9bb/docs/reviews/north-mobile-607/README.md) on main `e98c1a0c` beside 3169, 3170 and 2204. NP7 retains the yucca, flowers, bin, rounded bed and gate opening. H17 retains the hedges and pool edge. Maximum absolute channel differences in the decoded 390 × 844 pairs were 7/255 for NP7, 3/255 for H17 and zero for hedge. The hedge close-up shows only leaves and cannot establish path clearance. These images support keeping the same Elena findings. This is a review of supplied images, separate from my movement runs.

## Verdict

**Pass the scoped audit.** The report distinguishes the north garden gate, private 36/34 gates and unregistered 25 passage, and keeps its findings open. The observed route and photo differences agree with the audit. The documentation changes preserve Base and Afterlight content. Complete parity and Elena finish remain **unverified**. In particular the number 22, service cover, garden spur, hidden patio and 25 passage require further work. Carry these into #568. No approval for physical placement, changed access or issue closure follows from this review.

## Integrated evidence review after #606

**Pass the renewed audit on detached `74b8eda8c2614e86811465259b70a19f6a4b6768`.** I reran `npm run audit:coverage -- --base /workspace/scratch/zones/base605.json --area elena` and `node docs/coverage/areas/elena/capture.cjs --check`. Both passed. The regenerated inputs, fingerprint, inventory metadata, records and summaries matched the submission. The global Base inventory changed from 16,804 to 16,808 components with two loaded banana models in place of crossed cards. Elena still has 1,581 records and 1,323 findings, 0/104 confirmed matches, ten unclassified edges and two unplaced tunnels.

Within those 1,581 records, only ten Afterlight image hashes differ from `2c791f96`. I checked the hashes against both sets of JPEGs and compared [earlier](../../../../reviews/coverage-594/captures/) and [renewed](../../../../reviews/coverage-605/captures/) midday and golden views for H1, H2, H6, H9 and H12. The recorded camera settings and Base hashes match exactly. The arch and pots, stair split, pier and grille, recessed bays and planted return remain visible. The H9 obstruction in Base and the missing number in Afterlight remain open.

I checked the #609 storage and delivery changes and the [updated browser profiles](../../../views/baseline.json). Saved pose construction did not change. Note 6 reopened on [desktop](../../../../reviews/coverage-605/captures/desktop-note.jpg) and [emulated touch](../../../../reviews/coverage-605/captures/touch-emulation-note.jpg) at x −155.195, z 34.840 and heading 179.4°, with the same lamp and pier. Pitch stayed within 0.11° of −6° and eye height varied by less than 4 mm between runs. All six local note records in the area view log are unchanged. I reviewed these updated captures without submitting notes or testing pending upload recovery. The scoped verdict and open findings stand.
