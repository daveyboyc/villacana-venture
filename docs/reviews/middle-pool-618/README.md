# Middle Pool southwest ramp · #618

[Area inventory and remaining issues](https://github.com/daveyboyc/villacana-venture/issues/818#issuecomment-8238518626) · [independent baseline](../../coverage/areas/middle-pool/independent/README.md) · [Base terrace records](../../../data/raised_terraces.json)

## What the photos support

[2333](../../../public/photos-ref/IMG_2333.jpg) looks up the ramp. Follow the white edge below the clipped hibiscus on the left, the pebble margins and the three stone steps on the right. Looking back from [2711](../../../public/photos-ref/IMG_2711.jpg) and [2712](../../../public/photos-ref/IMG_2712.jpg) reverses the two beds and shows a pink bloom. [2245](../../../public/photos-ref/IMG_2245.jpg), [2246](../../../public/photos-ref/IMG_2246.jpg) and [2247](../../../public/photos-ref/IMG_2247.jpg) inform the taller, separate narrow-leaved sprays above the stair return. Check the existing lane and gateway against [2710](../../../public/photos-ref/IMG_2710.jpg) and [2248](../../../public/photos-ref/IMG_2248.jpg).

**Base parity is partial.** MP1 now reads both middle-pool-sw-hedge-bed and middle-pool-oleander-bed. Their Base front lines project about 1.03 m from the local EVA axis. The narrower pilot tiles and steps end at −0.64 and +0.60 m. The estimated faces at ±0.85 m leave pebble strips, with the existing coping profile above. The hedge starts at 0.24 m along the axis, the oleanders after the planter return at 0.715 m. Both stop at 2.31 m before the folded gate. The 0.55 m hedge bed uses the deck datum. The 0.20 m oleander bed uses the existing 0.50 m landing datum. All fits, plant counts and end treatments are estimates. No new survey or placement acceptance. A square reverse showing both kerbs, pier and a measured tile behind the oleanders would constrain the ends. The upper private patio floor remains untraced.

## Visitor comparisons

Chromium phone emulation at 390 × 760, performance, vertical FOV 78°, EV +0.4. Canvas captures use X, Z, yaw and pitch in degrees with normal player height except for the low inspection. Before is 201b18f7. No physical handset test.

| Pose | Before midday | Draft midday | Draft golden |
|---|---|---|---|
| H20 · −133.55, 99.15, 239°, −11° | ![](before618-H20.jpg) | ![](after618-H20.jpg) | ![](golden618-H20.jpg) |
| Foot · −134.27, 99.68, 239°, −17°, Y 0.83 | ![](before618-foot.jpg) | ![](after618-foot.jpg) | ![](golden618-foot.jpg) |
| Return · −137.87, 101.78, 59°, −27° | ![](before618-return.jpg) | ![](after618-return.jpg) | ![](golden618-return.jpg) |
| W2-2710 · −140.84410956, 104.18909524, 49°, −12° | ![](before618-W2-2710.jpg) | ![](after618-W2-2710.jpg) | ![](golden618-W2-2710.jpg) |

The [midday side view](after618-side.jpg) and [golden side view](golden618-side.jpg) from −136.15, 101.06, 300°, −10° look across the ramp at the oleander stems. The first material trial left bare stems in the production view. The pilot material now shows narrow leaf fans in front of the existing private garden. From H20 the original west hedge still masks part of the row. The new hedge shades the lower tiles and the white edge reads against the terracotta. From W2 the gate remains open to the deck. The bank ends are straighter than the photographed turns. Gate notices, overhead flowers and deck paving are separate work.

**Walkability passes locally for the ramp and steps.** Run the following against Vite on 4618 from the repository root with Chromium installed.

```sh
export PILOT_BASE=http://localhost:4618
node docs/reviews/middle-pool-618/check.cjs
node scripts/pilot_MP1_route.cjs
node scripts/pilot_W2_route.cjs
```

The integrated Player travelled H20 through the gate into W2 and back via each side. Across 732 samples the visible paving and walking height agreed within 1 mm. All 820 bed probes denied entry. The lowest sampled hedge vertices sit 8–18 mm into visible soil and oleander stems 14–23 mm. Other approaches still need review.

In separate Chromium input checks, synthetic W key and touch-stick events each drove both round trips. The test steered yaw toward each waypoint and skipped rendering during input playback. Steering directly at each bed stopped about 0.85 m short of a target 1.45 m off axis. Phone captures above use the normal production renderer.

**Regression and limits.** The first CI comparison caught an overlap with the 90 mm outer half of middle-pool-west-planter. The revised start clears that face. The local check also rejects new coping over the return. The automated fault classifier did not identify the stem, leaf and pebble meshes in the initial run. Use the soil tests and close views for those.

MP1 passed 1,143 samples. The standalone W2 command reports no movement errors, then fails its final capacity assertion on both 201b18f7 and this draft. It expects at most 16 segments and counts 19. The [runtime table](../../../src/pilot/scene/surfaceTable.ts) allows 24. The test and shared scene are unchanged.

## Area status

**Elena finish remains open.** Compare H1, H9, H2, H12, H11 and H6 in the [standard](../../ELENA_STANDARD.md). This is the delta from the [eight-category inventory with sources and visitor links](https://github.com/daveyboyc/villacana-venture/issues/818#issuecomment-8238518626). No whole-area approval, access change or new measured level.

| Category | Current status and next evidence |
|---|---|
| Fronts | Preserve middle-pool-north-patio-doors (#769). The hidden return behind gap:middle-pool-west-fronts (#620) needs an oblique showing both feet and the tree corner. |
| Ground | Preserve the middle-pool-north-path fork (#768). Check the #615 south path branch in both directions and keep the deck detour. |
| Levels | Preserve middle-pool-sw-steps (#804). Check north white step surfaces against 2332 and 2713 for #619. |
| Boundaries | Existing middle-pool-south-gate arch and ironwork stay. Recheck the bare continuation and shortened planter in MP2 and MP2R against 2192 and 2334 for #617. |
| Covered passages | Keep the north pergola. East gateway visibility (#616) and W2 notices remain open. No inferred passage beyond the photos. |
| Planting | Both southwest beds in this draft. Next candidate is middle-pool-nw-hedge-bed (#619) at H16 and MP1/MP1R. Protect the north terrace and keep o38 out of the opening. |
| Fittings | Compare bench tile and foliage to 2335. Preserve drains, ladder and rings. No confirmed NW shower location (#770). |
| Pool | Keep the clear shoulder (#803) and water exclusion. Compare middle-deck slab finish with 2195 and 2245. Entry position o26/27 needs a wide view with fixed landmarks. |
