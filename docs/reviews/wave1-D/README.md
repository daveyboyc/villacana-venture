# Juan Gris · four inherited pergolas

[Public approach](https://daveyboyc.github.io/villacana-venture/afterlight?cam=X3C&pose=-115.75,-62,245.84,3&t=midday&q=performance) · [Disable this family](https://daveyboyc.github.io/villacana-venture/afterlight?cam=X3C&pose=-115.75,-62,245.84,3&t=midday&q=performance&inheritance=off) · [Independent review](independent/README.md) · [Base comparison](../wave1-B/independent/README.md)

At the mouth of the lane, look past the white corner beside the street sign. The first rafters are visible beyond the planter. Keep the existing Picasso barrier and the current walking limits. Only inspection cameras can see all four groups up close. Those cameras use the estimated paving height plus 1.62 m. This work does not open the lane, certify a district or complete the surrounding walls, gardens and house fronts.

| Group | Source originals | Base Details | Afterlight midday and golden | Disabled |
|---|---|---|---|---|
| East | [3135](../../../public/photos-ref/IMG_3135.jpg), [3136](../../../public/photos-ref/IMG_3136.jpg) | [Base](../wave1-B/independent/east-details.jpg) | [Day](captures/east-on-midday.jpg) · [Golden](captures/east-on-golden.jpg) | [Off](captures/east-off-midday.jpg) |
| Middle | [3146](../../../public/photos-ref/IMG_3146.jpg), [3147](../../../public/photos-ref/IMG_3147.jpg) | [Base](../wave1-B/independent/middle-details.jpg) | [Day](captures/middle-on-midday.jpg) · [Golden](captures/middle-on-golden.jpg) | [Off](captures/middle-off-midday.jpg) |
| Grille | [3149](../../../public/photos-ref/IMG_3149.jpg), [3152](../../../public/photos-ref/IMG_3152.jpg) | [Base](../wave1-B/independent/grille-details.jpg) | [Day](captures/grille-on-midday.jpg) · [Golden](captures/grille-on-golden.jpg) | [Off](captures/grille-off-midday.jpg) |
| West | [3152](../../../public/photos-ref/IMG_3152.jpg), [3153](../../../public/photos-ref/IMG_3153.jpg), [3155](../../../public/photos-ref/IMG_3155.jpg) | [Base](../wave1-B/independent/west-details.jpg) | [Day](captures/west-on-midday.jpg) · [Golden](captures/west-on-golden.jpg) | [Off](captures/west-off-midday.jpg) |

[Camera records](captures/poses.json) · [Public sightline](captures/approach-on-midday.jpg) · [Reverse](independent/on-reverse-midday.jpg) · [Western seat](independent/on-west-seat-midday.jpg). The original views are unsolved. Dark timber, white supports, the tiled strip and the sequence of groups are supported. Keep the exact spacing, heights and hidden supports estimated. The Picasso and north-lanes photo and wall audits leave the Juan Gris east wall order and Loira outer frontage unresolved.

## What the checks cover

- Use the source layout, materials local to each renderer and the existing X3 datum. The Loira wall stops at the authored Picasso handoff. The inherited strip follows the Base line to the existing mouth. It supports the posts and has closed ends. No access or route data changed.
- Base returns paired post footprints in reverse order. Match each post by containment and consume each footprint once. Keep all eight outside public travel. Five-point tests found a 45 mm gap near the end of the west cap. An inset plaster bed on the wall supports it without a change to any of the 38 source parts. 51 samples confirm contact with the wall below.
- Run `node --test scripts/coverage/*.test.* scripts/juanGrisPergolas.test.mjs`. With Vite serving the candidate, set PILOT_BASE to its root and run `node scripts/coverage/inheritance.cjs`. Repeat with `--afterlight='afterlight?inheritance=off' --allow-absent` to verify rollback. The latter is a negative control. It earns no coverage credit.
- The [earlier absence](../wave1-C/independent/README.md) showed all 38 parts missing. The [independent on](independent/on.json) and [off](independent/off.json) records cover the same walking grid. All 990 walkable positions among 35,532 samples were identical. The verifier checked six Elena controls, both lights, desktop and emulated touch. Physical mobile performance and Elena finish remain open.
- Keep this family independently reversible. The URL switch affects only the current load. For a persistent rollback, revert the integration PR in a checked follow-up, retaining the registry, shared Base reader, source and evidence.

## Builder replay

The default [comparison](captures/scene.json) found 38 tagged parts in all three modes. [Rollback](captures/rollback.json) left 38 and 38 in Base and zero in Afterlight. The capture revision ab6200d0 differs from the independent review by evidence alone. A separate [keyboard approach](captures/after-keys-south.json) and [touch approach](captures/after-touch-north.json) challenged the opposite sides of the closed barrier. Both returned without a reset.

## Additional North Pool control after #713

[Visual review](D-visual.md) · [Technical review](D-technical.md) · [Receipt](run.json)

This comparison is specific to 44360791 with the Middle Pool circuit. The optional full set passed the file check and independent reviews. It does not certify future revisions. The changes here are confined to Juan Gris geometry and its local X3 adapter. No North Pool area, global shader, material or shared rendering pipeline was edited. The historical draw-call difference needs profiling on hardware.
