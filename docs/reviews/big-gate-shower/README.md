# Big Pool · Shower on the lawn face of the east gate wing

[Reservation](https://github.com/daveyboyc/villacana-venture/issues/818#issuecomment-8245387128) · [earlier cross-build diagnosis](https://github.com/daveyboyc/villacana-venture/issues/818#issuecomment-8240681935) · [39 indexed photographs](../../../refs/areas/main-pool.md)

## What the photographs establish

[2759](../../../public/photos-ref/IMG_2759.jpg) locates the shower on the short wing to the left when facing the sea. [2761](../../../public/photos-ref/IMG_2761.jpg) shows the dark tiled border across the top and sides, small grey tiles, two circular fittings, a short exposed pipe above the cap and a bell-shaped head. The short white return obscures part of the right side. [3077](../../../public/photos-ref/IMG_3077.jpg) looks back over a pink surface with a perimeter grate. [2766](../../../public/photos-ref/IMG_2766.jpg) shows the plain exterior, arch, plumbago and zebra. No photo establishes a freestanding shower screen.

## Whole area still open

| Elena category | Evidence and remaining work |
|---|---|
| Fronts | Built clubhouse glazing, fins, awnings and shop. Missing kiosk treatment. 2762 and 3075 show part of the wall and doorway. Need a continuous view of the kiosk faces before fixing the opening and returns. |
| Ground | Wrong inland surface. 2603, 2764–65 and 3076 show continuous pink resin and forks. 2763 shows the separate tiled return. The short coast proxy can disappear under the aerial, and the inland sea backdrop intersects the walk. Keep #612 separate. |
| Levels | Built Enrique steps and rail. 2777 only partly resolves the last tread to mat and kerb. Obtain both views and a scale as requested in #569. The east stair foot to landing and Guillermo closure remain unconfirmed. |
| Boundaries | Built arch, wing, closed leaf, real railing and crossing. The short shower-side return is partly visible in 2761. Need an oblique frame showing both ends before modelling it. Keep the approved open pool lawn without glass fencing. |
| Covered passages | The gate hood is visible. 2725 alone cannot locate further sheltered connections. Need terrace-to-door and reverse views before inferring restaurant access. |
| Planting | Built deck Strelitzia. Missing path-side palm and bed, hedge return and kiosk planting. 2762 shows broad leaves and a silver shrub. 2765 and 3076 place the palm to the right of the pink path. Need the foot and bed edges in one frame. |
| Fittings | Existing pool hardware and shop menu retained. Gate shower addressed here. Bollards, bin, lid and drain positions still need alignment with the restored ground. Verify the lower shower outlet, grate and return together with a tile scale. |
| Pools | Built Main and toddler basins, narrow coping, deck, three ladders and three rings from #806. The mat, socket and lawn transition remain under review. No seasonal props inferred from the summer views. |

Coverage remains partial. Local route checks do not establish whole-area connectivity. Elena finish remains incomplete and requires independent review. Compare the [six original controls](../../ELENA_STANDARD.md#what-it-looks-like) for the depth at H1/H9, level and drain contacts at H2/H11 and layered edges and planting at H12/H6.

## Fit and exclusions

Source remains [main_pool_lawn.json](../../../data/main_pool_lawn.json) · `lawn-sea-hedge`, estimated. Placement and measurements remain unverified. The Base shower is private to [addMainPoolLawn](../../../src/main-pool-lawn.ts), which also builds the deck, steps, shop and walls. P2 therefore reads the existing record directly, adapts the mosaic and metalwork locally and leaves Base untouched. No change to feature coordinates, terrain, solids or authority to walk. No transfer of #694.

The Base centre (−3.67, 131.84) and −134.6° rotation put the 900 × 40 mm panel 0.996 m along the existing 1.600 m wing, with its centre 142 mm inside the lawn side of the centreline. The wall is 250 mm thick. A 1.95 m panel from the Base recipe would project beyond this P2 cap. Instead measure the existing wall at the pipe. End the border 70 mm below the cap, keeping both outside edges on white plaster. The two round fittings and short cap-mounted riser follow 2761. Their heights, the tile count and the head profile are estimates. The cap and wall contact are testable independently of the player floor.

**Tray held.** Base centres a 950 × 800 × 40 mm tray 420 mm out at ground +10 mm. At the wall centre P2 inland is −1.775 m. The nominal underside is −1.805 m. At the outer corner (local −0.475, +0.82) the visible lawn is −1.857 m with the aerial off and the aerial is −1.821 m with it on. Other corners reach −1.754 m. The outer edge is walkable. A level tray would float at one end and sink at another. IMG_3077 also shows pink surfacing with a grate. Obtain a square-on image of the complete shower from cap to drain and an oblique view including the gate jamb, return end and outer grate with a grate width. Wait for surveyed support at the branch before adding a foot. No additions to #612.

## Matched phone captures

[Walk from the lawn](https://daveyboyc.github.io/villacana-venture/pr-848/afterlight?cam=P2E&pose=-9,126,137,-9&q=performance&t=midday) · [inspect the wall](https://daveyboyc.github.io/villacana-venture/pr-848/afterlight?cam=P2E&pose=-6.7,129.4,128,-9&q=performance&t=midday)

Afterlight mobile Chromium, 390 × 700, performance, 78° FOV, midday unless specified. Left is b4bb437, right is the shower build. Entry uses the public URL. Other stills use walkable poses in that same session. Eye 1.62 m except the 1.06 m low check. Pose order is x, z, yaw, pitch. The 2759 and 2761 seeds at (−12.56,119.9) and (−12.4,117.2) are outside P2 walking support. The lawn comparisons use public alternatives and cannot verify the original lens or distance.

| View | Before | After |
|---|---|---|
| 2759 approach · −9,126,137,−9 · head now breaks the roofline of the low wall. The aerial seam remains. | ![Blank wing](entry-before.jpg) | ![Shower on left](entry.jpg) |
| 2761 detail · −6.7,129.4,128,−9 · white margin, dark border and fittings. Metal is subdued in shade. | ![Bare plaster](near-before.jpg) | ![Mosaic close](near.jpg) |
| 2761 direction · −9,126,116,0 · wing at right edge | ![Sea before](oblique-before.jpg) | ![Sea after](oblique.jpg) |
| Inside across apron · −6.7,132,93,−11 · aerial off. No unsupported foot or additional wall. | ![Wing side](apron-before.jpg) | ![Riser profile](apron.jpg) |
| Low · −5.4,130.2,134,−21 · lower fitting and contact | ![Foot before](low-before.jpg) | ![Foot after](low.jpg) |
| 3077 return direction · −6.7,132,313,−7 · lawn and short path only. Grate and continuous surface unresolved. | ![Return before](reverse-before.jpg) | ![Return after](reverse.jpg) |
| P2D position · −1.6,132.5,255,−8 · closed exterior | ![Gate before](outside-before.jpg) | ![Gate after](outside.jpg) |
| 2766 seed · −2.06,131.83,233,0 · no mosaic on the outer wall | ![Crossing before](2766-before.jpg) | ![Crossing after](2766.jpg) |
| Golden · −9,126,146,0 · check silhouette against sea | ![Later before](golden-before.jpg) | ![Later after](golden.jpg) |

For finish comparison, reused original Afterlight controls [H1](../middle-pool-770/H1.jpg) and [H9](../middle-pool-770/H9.jpg) for physical projection and recess, [H2](../middle-pool-770/H2.jpg) and [H11](../middle-pool-770/H11.jpg) for the missing grade and drain continuity, [H12](../middle-pool-770/H12.jpg) and [H6](../middle-pool-770/H6.jpg) for the missing planting depth. This local prop does not achieve those area standards.

## Contact and access checks

Run `node docs/reviews/big-gate-shower/check.mjs http://localhost:4681 http://localhost:4682` with candidate and main Vite servers respectively. The browser functions ran in the capture sessions. The 0.125 m grid over x −11…1 and z 123…139 matched main at all 12,513 locations for ground height, walkability and aerial selection. Visible mesh rays at 34 points per state found 2.71–2.93 mm of panel backing into the same wing. At 17 points per state the panel sits 34–70 mm below the visible surface with aerial on and 19–57 mm with aerial off. Cap Y −0.011 m at the riser in both. The gate centre and shower wall reject entry in both.

Synthetic touch-stick and W-key runs with scripted heading each approached the closed leaf from the lawn, backed out to the original start, then did the same from the paseo with a separate spawn. No resets within a run. Each frame checked legal support and at least 439 mm clearance on the original side. Touch stopped near (−5.34,133.11) and (−4.73,133.74), keyboard near (−5.35,133.12) and (−4.72,133.73). Both returned within 170 mm of each start. Intermediate drawing was suspended during these control tests only. These are local gate tests, with no claim for the full inland route or physical phone hardware.
