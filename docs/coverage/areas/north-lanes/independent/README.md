# Independent reproduction · #557

Detached candidate `e2f5bdd449ff0531426939ef12534ced584b876c` against `27537010e6c5e39568c6187b4b8de7d86601dce4`. The entire diff is inside the north-lanes audit directory. Base, the runtime, access rules and confidence records are unchanged. The same captures therefore apply before and after.

I reran `node scripts/coverage/report-cli.cjs --area north-lanes --base /tmp/base551.json` with the supplied Base export. Inputs passed, fingerprint `a05f7019a58f872d64aa57e796985b82ad659f40f937a398d40e0e993a898066`. D credits 0 of 90 Base matches, with 14 unknown-access edges, 14 lacking complete directional tests, six unplaced and 971 findings. Public directions and destinations remain unassessed. Zero credited matches cannot establish that all features are absent.

## Source comparisons

I opened the full originals and the six Elena controls before consulting the report. [Actual camera records](poses.json) give east, elevation and south in metres, heading, pitch and vertical FOV in degrees, time and walkability. Local Chromium, Mesa, `/afterlight?cam=X3C&t=midday&q=performance`, desktop 860 × 480 and emulated landscape phone 740 × 360, DPR 1. Custom views use the live camera API. These are visual checks, without a solved lens or placement approval.

- [H1](H1.jpg), [H9](H9.jpg), [H2](H2.jpg), [H12](H12.jpg), [H11](H11.jpg), [H6](H6.jpg) set the comparison for recessed openings, individually edged steps, ramps, layered planting and continuous paving.
- [Google Street View 03](../../../../../reference/google-maps/03-street-view-loira-entry-barrier-2024-10.jpg) and [04](../../../../../reference/google-maps/04-street-view-bolivia-exit-barrier-2024-10.jpg), October 2024, and [Google Maps 3D 05](../../../../../reference/google-maps/05-3d-top-down-car-park-north-entrance.jpg), imagery © Google 2026, distinguish two barrier arms around an island. The overhead image supports the arrangement only. The east arm was down in Street View.
- [IMG_3131](../../../../../public/photos-ref/IMG_3131.jpg) against [X3C](X3C.jpg) shows the same foreground boom, paired support and bollard, white plinth and path behind. The rendered boom has alternating blocks where the original has long red borders. The wall return and planting are sparse, and the visible front differs in its openings. Preserve the composition while checking those details separately.
- [South approach](south.jpg) at x −107.8, z −66 shows the closed arm with the cabinet on the left, the rest and bollard on the right and parked cars beyond. Street View 03 shows a much denser frontage and palms.
- [North close-up](north.jpg) at x −107.8, z −62.06 looks down across that arm. Asphalt ends sharply in brown ground with a pale void beyond. [IMG_3130](../../../../../public/photos-ref/IMG_3130.jpg) shows continuous road frontage, a white planted return and roadside signs. This is an approach comparison only. The photo does not fix the precise edge position.
- [IMG_2448](../../../../../public/photos-ref/IMG_2448.jpg) against [junction](join.jpg) supports the split between ramp on the left and two edged risers on the right beside a clipped hedge. The dense climbers, grilles and corner name tiles are much less evident. This angle does not resolve the foreground covers, lane naming or a through-route.
- [Gate approach](approach.jpg) and [reverse](reverse.jpg) show a capped portal and square tile changing to pale stone. Both leaves stand open. [IMG_3170](../../../../../public/photos-ref/IMG_3170.jpg) shows one leaf across part of the opening, with a round hedge return and projecting steps on the right. The photo alone cannot determine access policy.

## Reconciliation

After the independent captures I checked the submitted inventory against D. All 1,627 records and the full summaries array agree. I recalculated SHA-256 for all 46 reference files, 42 submitted captures and 12 supplemental files and found no differences. My detailed visual comparison covers the seven originals cited above, at their full repository resolutions.

The eight placed D edges have two endpoints each. I subdivided each straight line into equal intervals at most 0.25 m long, including both endpoints. Each browser queried the running world's walkability and recorded the first rejected point from each direction. This checks the centreline, without simulating sliding or granting access. The six unplaced tunnel candidates have no usable endpoints and were skipped.

## Browser checks

[Desktop edge samples](keysEdges.json) show 91 of 91 points clear on Bolivia. Loira segments 1 and 2 fail throughout. On segment 3 the first rejected point from the Bolivia end is (−110.488, −72.191). Isabel 1 and Alberto also fail close to their connected ends, at (−164.861, 17.955) and (−113.334, 31.448) respectively. Isabel 2 and 3 are blocked throughout. These results agree with the submitted travel tests within the limitations of sampling straight lines.

The input trials start on the apron at (−107.8, −64) facing south. A lowered arm crosses near Z −62.64. I applied forward input and then reverse without repositioning. A separate eastward run from (−103.1, −66) tests the neighbouring gatehouse footprint and retreat. The numbers below use actual camera readings, including head motion. Each capture follows the corresponding reading and may include further settling.

| Input | Boom crossing and return, camera Z | Gatehouse stop and retreat, camera X |
|---|---|---|
| Desktop Shift + W then S | −64 → [−61.845](keysForward.jpg) → −63.996 | −103.1 → [−102.182](keysStop.jpg) → −103.201 |
| Emulated touch stick | −64 → [−60.771](touchForward.jpg) → −63.996 | −103.1 → [−102.181](touchStop.jpg) → −104.293 |

No page errors were reported in either context.

[Touch samples](touchEdges.json) agree with desktop on all eight edge summaries covering 1,209 sampled points. The phone trial used Chromium touch events on the visible virtual stick. No physical device was involved.

**Verdict — pass the #557 audit with defects open.** The camera crosses the lowered arm in both directions on both input modes. A collision check should flag these crossings and allow the unobstructed Bolivia line. The adjacent gatehouse stops movement and allows withdrawal. From its contact point the view extends into the island toward the raised exit, so visual closure at eye level needs a separate check. Neither a raised arm nor a walkable sample establishes pedestrian permission.

The report matches the reviewed source comparisons and preserves Base by leaving the scene unchanged. Full area coverage and Elena finish remain unverified. Keep the entry collision, abrupt road edge, disconnected lane ends and missing frontage detail open. No placement or public-access approval.
