# North Pool from Calle Elena

[Draft #530](https://github.com/daveyboyc/villacana-venture/pull/530) · [North patios](https://daveyboyc.github.io/villacana-venture/pr-530/afterlight?cam=NP1&t=golden) · [West stair](https://daveyboyc.github.io/villacana-venture/pr-530/afterlight?cam=NP4&t=midday)

## Gateway integration

The integrated scene at `194680d6` incorporates the gallery and terrace from [#523](../afterlight-gateway-patio/README.md) after they landed on main at 786105c9. The earlier comparison pictures below predate that integration. The current build keeps the patio facade exclusions, west planter return, canopy and hedge collision pins, along with the #528 garden and #534 middle pool fittings. A local combination with the same geometry matched the normal and slow route traces. The branch orders two planting exclusions differently. The soil check reported no exposed gaps and the gallery, dining boards, handrail and canopy checks passed.

[Final planting and shade review](pass25-follow-up.md) covers both lighting presets and sampled walking views before the gateway integration. It grants no approval for the entire area.

## Passes 23 to 25

The [full-size courtyard photograph](../../../reference/photos/07-north-pool-whole-courtyard-looking-north.jpg) shows two pale lanterns under the blue shade, two overlapping yellow-green crowns on the left, a taller one beside the alley and distinct flowering branches. IMG_2206 gives a second view of the terrace. IMG_3167 shows the two shower heads diverging above the fixed posts.

Each row holds the camera and light fixed. The detail has a 29° field of view from the west return station. The last column shows the finer stripes, curved hem and revised planting. The showers retain the pass 23 geometry.

| View | Reference | 22 | 23 | 24 | 25 |
|---|---|---|---|---|---|
| Striped bay · golden | ![IMG 2204](../../../public/photos-ref/IMG_2204.jpg) | ![stripeDetail golden](before23-stripeDetail-golden.jpg) | ![stripeDetail golden](trial23-stripeDetail-golden.jpg) | ![stripeDetail golden](trial24-stripeDetail-golden.jpg) | ![stripeDetail golden](trial25-stripeDetail-golden.jpg) |
| West return · golden | ![IMG 2204](../../../public/photos-ref/IMG_2204.jpg) | ![westReturn golden](trial22-westReturn-golden.jpg) | ![westReturn golden](trial23-westReturn-golden.jpg) | ![westReturn golden](trial24-westReturn-golden.jpg) | ![westReturn golden](trial25-westReturn-golden.jpg) |
| Balcony edge · golden | ![IMG 2206](../../../public/photos-ref/IMG_2206.jpg) | ![westPanDetail golden](trial22-westPanDetail-golden.jpg) | ![westPanDetail golden](trial23-westPanDetail-golden.jpg) | ![westPanDetail golden](trial24-westPanDetail-golden.jpg) | ![westPanDetail golden](trial25-westPanDetail-golden.jpg) |
| Shower fittings · golden | ![IMG 3167](../../../public/photos-ref/IMG_3167.jpg) | ![showerPair golden](trial22-showerPair-golden.jpg) | ![showerPair golden](trial23-showerPair-golden.jpg) | ![showerPair golden](trial24-showerPair-golden.jpg) | ![showerPair golden](trial25-showerPair-golden.jpg) |

### What changed

- **23, 7fd909a6.** The lanterns attach to the jambs and the upper sill has a closed underside. The 220 mm projection and metal sections are provisional. Three spiky crowns use 306 blades on the traced terrace. The leaf tips clear the extended shade. The stainless fittings swivel 27° to either side of their recorded headings above the unchanged taps. The bell, spout and button profile are estimates. All 128 flange samples touched dry apron.
- **24, planting trial.** Independent review identified dark spherical clumps and straight spokes under the flowers. Replacing the upper cores with forked canes and individual leaves preserves the asymmetric silhouettes. The lowest sampled branch and foliage geometry is at 3.708 m above the pool datum, clear of the 3.63 m cassette.
- **25, 73dd0d53.** Along the blue valance in photograph 07 the green channel shows about 37 repeats in a 239-pixel strip. The lower edge has about 15 scallops across the front. The model estimates an 87 mm repeat, 16% pale thread coverage and 30 mm vertical variation within the old hem depth. Filtering over the pixel footprint keeps the stripes from alternating sharply at a distance.

The local test combining pass 23 with the separate #523 patio at 57d60c23 passed TypeScript and matched both route traces. Those renders preceded the gateway integration above. The shade and planting changes use the existing terrace and introduce no new obstacles. The western threshold, wall junction, depth of the alley and eastern shower remain unverified. The glass barrier is excluded by the handover.

### Independent verdict

The [first review](pass23-review.md) covered 21 views at golden hour and midday. Only the two H1 controls passed the full threshold. The [second review](pass24-25-review.md) accepted the revised branches and fabric against the photos. It scored the golden west return and striped bay at 7.4 each, and the side view at 6.6. All three scored 6 for lighting and shadows. The gate requires at least 8 on average and at least 7 in each category.

Hold the draft. The next lighting comparison should show how the branches and awning shade the wall and where the continuous dark band meets the path. Compare the same west cameras in both lights. Keep the hidden landing and wall end parked under the existing north-pool-west-stair and north-pool-west-wall-end requests. Do not extend the wall into the lane without a second view.

## How to compare

Each row uses the same camera, 360 × 480 performance settings and time of day. The photographs are elevated inventory references. Their perspective differs from the walking views. The baseline is `19d7c191` with the gateway and ring fixes from #526. Pass 21 is the scoped port at `a44b6f73`. Pass 22 is `171df44a`, including the [gateway garden from #528](../afterlight-north-garden/README.md). The gate row shows that separate change too. The old west-south station failed the baseline walkability check, so the comparison there begins with pass 21. The #523 raised patio was still separate at pass 22.

## Golden

| View | Photo | Baseline | Pass 21 | Pass 22 |
|---|---|---|---|---|
| Pollard and porch | ![IMG 2205](../../../public/photos-ref/IMG_2205.jpg) | ![Pollard and porch before21 golden](before21-northRow-golden.jpg) | ![Pollard and porch trial21 golden](trial21-northRow-golden.jpg) | ![Pollard and porch trial22 golden](trial22-northRow-golden.jpg) |
| Alley and parasol | ![IMG 2204](../../../public/photos-ref/IMG_2204.jpg) | ![Alley and parasol before21 golden](before21-northPier-golden.jpg) | ![Alley and parasol trial21 golden](trial21-northPier-golden.jpg) | ![Alley and parasol trial22 golden](trial22-northPier-golden.jpg) |
| Striped bay | ![IMG 2204](../../../public/photos-ref/IMG_2204.jpg) | ![Striped bay before21 golden](before21-westReturn-golden.jpg) | ![Striped bay trial21 golden](trial21-westReturn-golden.jpg) | ![Striped bay trial22 golden](trial22-westReturn-golden.jpg) |
| Tiled stair | ![IMG 2206](../../../public/photos-ref/IMG_2206.jpg) | ![Tiled stair before21 golden](before21-westSteps-golden.jpg) | ![Tiled stair trial21 golden](trial21-westSteps-golden.jpg) | ![Tiled stair trial22 golden](trial22-westSteps-golden.jpg) |
| Wall end | ![IMG 2206](../../../public/photos-ref/IMG_2206.jpg) | Outside baseline walkable area | ![Wall end trial21 golden](trial21-westSouth-golden.jpg) | ![Wall end trial22 golden](trial22-westSouth-golden.jpg) |
| Elena garden | ![IMG 3169](../../../public/photos-ref/IMG_3169.jpg) | ![Elena garden before21 golden](before21-gateReturn-golden.jpg) | ![Elena garden trial21 golden](trial21-gateReturn-golden.jpg) | ![Elena garden trial22 golden](trial22-gateReturn-golden.jpg) |
| Pool entry | ![IMG 2204](../../../public/photos-ref/IMG_2204.jpg) | ![Pool entry before21 golden](before21-H17-golden.jpg) | ![Pool entry trial21 golden](trial21-H17-golden.jpg) | ![Pool entry trial22 golden](trial22-H17-golden.jpg) |
| Twin showers | ![IMG 3167](../../../public/photos-ref/IMG_3167.jpg) | ![Twin showers before21 golden](before21-showerPair-golden.jpg) | ![Twin showers trial21 golden](trial21-showerPair-golden.jpg) | ![Twin showers trial22 golden](trial22-showerPair-golden.jpg) |
| Vented enclosure and hatch | ![IMG 2205](../../../public/photos-ref/IMG_2205.jpg) | ![Vented enclosure and hatch before21 golden](before21-pumpHatch-golden.jpg) | ![Vented enclosure and hatch trial21 golden](trial21-pumpHatch-golden.jpg) | ![Vented enclosure and hatch trial22 golden](trial22-pumpHatch-golden.jpg) |
| East handrails | ![IMG 2204](../../../public/photos-ref/IMG_2204.jpg) | ![East handrails before21 golden](before21-ladderEast-golden.jpg) | ![East handrails trial21 golden](trial21-ladderEast-golden.jpg) | ![East handrails trial22 golden](trial22-ladderEast-golden.jpg) |

## Midday

| View | Photo | Baseline | Pass 21 | Pass 22 |
|---|---|---|---|---|
| Pollard and porch | ![IMG 2205](../../../public/photos-ref/IMG_2205.jpg) | ![Pollard and porch before21 midday](before21-northRow-midday.jpg) | ![Pollard and porch trial21 midday](trial21-northRow-midday.jpg) | ![Pollard and porch trial22 midday](trial22-northRow-midday.jpg) |
| Alley and parasol | ![IMG 2204](../../../public/photos-ref/IMG_2204.jpg) | ![Alley and parasol before21 midday](before21-northPier-midday.jpg) | ![Alley and parasol trial21 midday](trial21-northPier-midday.jpg) | ![Alley and parasol trial22 midday](trial22-northPier-midday.jpg) |
| Striped bay | ![IMG 2204](../../../public/photos-ref/IMG_2204.jpg) | ![Striped bay before21 midday](before21-westReturn-midday.jpg) | ![Striped bay trial21 midday](trial21-westReturn-midday.jpg) | ![Striped bay trial22 midday](trial22-westReturn-midday.jpg) |
| Tiled stair | ![IMG 2206](../../../public/photos-ref/IMG_2206.jpg) | ![Tiled stair before21 midday](before21-westSteps-midday.jpg) | ![Tiled stair trial21 midday](trial21-westSteps-midday.jpg) | ![Tiled stair trial22 midday](trial22-westSteps-midday.jpg) |
| Wall end | ![IMG 2206](../../../public/photos-ref/IMG_2206.jpg) | Outside baseline walkable area | ![Wall end trial21 midday](trial21-westSouth-midday.jpg) | ![Wall end trial22 midday](trial22-westSouth-midday.jpg) |
| Elena garden | ![IMG 3169](../../../public/photos-ref/IMG_3169.jpg) | ![Elena garden before21 midday](before21-gateReturn-midday.jpg) | ![Elena garden trial21 midday](trial21-gateReturn-midday.jpg) | ![Elena garden trial22 midday](trial22-gateReturn-midday.jpg) |
| Pool entry | ![IMG 2204](../../../public/photos-ref/IMG_2204.jpg) | ![Pool entry before21 midday](before21-H17-midday.jpg) | ![Pool entry trial21 midday](trial21-H17-midday.jpg) | ![Pool entry trial22 midday](trial22-H17-midday.jpg) |
| Twin showers | ![IMG 3167](../../../public/photos-ref/IMG_3167.jpg) | ![Twin showers before21 midday](before21-showerPair-midday.jpg) | ![Twin showers trial21 midday](trial21-showerPair-midday.jpg) | ![Twin showers trial22 midday](trial22-showerPair-midday.jpg) |
| Vented enclosure and hatch | ![IMG 2205](../../../public/photos-ref/IMG_2205.jpg) | ![Vented enclosure and hatch before21 midday](before21-pumpHatch-midday.jpg) | ![Vented enclosure and hatch trial21 midday](trial21-pumpHatch-midday.jpg) | ![Vented enclosure and hatch trial22 midday](trial22-pumpHatch-midday.jpg) |
| East handrails | ![IMG 2204](../../../public/photos-ref/IMG_2204.jpg) | ![East handrails before21 midday](before21-ladderEast-midday.jpg) | ![East handrails trial21 midday](trial21-ladderEast-midday.jpg) | ![East handrails trial22 midday](trial22-ladderEast-midday.jpg) |

## Inventory and estimates

- IMG_2204 and IMG_2205 show the parasol, shutter banks, pollard and table, grey cassette, three tall lights behind a timber balcony and a cream shade. The pass 21 iron guard on this last bay was wrong. The revised porch follows the wall ending at the recorded white cassette. The 3.35 m floor, 1.18 m projection, tile repeat of 210 mm and post sections are estimates. The shade stops at its recorded end. The two rooftop photographs share a station, so they cannot settle depth. The shaded dining screen is provisional.
- IMG_2204 and IMG_2206 show the twin tanks, striped bay, terracotta trim, white stair sides, handrail, patterned risers and planting on the return. The terrace and hedge follow the recorded outlines. The unseen wall end, branch paths and individual flowers are estimates. The base of o12 stays inside its 300 mm obstacle and the grey awning is limited to 1.85 m to clear its forks. The o9 crown is lighter and lower.
- IMG_3167, IMG_3169 and IMG_3170 establish the approach, paired showers and private boundary. Keep the ring clearance from #526 and the current bin, bollard, planting and public walking line from #528. The alley continuation and western threshold remain unresolved.
- The golden-hour light is an estimate. The photographs establish surfaces and relative shade in daylight. The added sky return falls off under the tiled hood and increases from 1.4 at the recessed timber to 3.8 on the exposed rail. The fabric projection reduces indirect light below the cream shade. The broader pool contribution fades before the gateway.

## Eastern shower held separately

The old recorded point lies inside the pump lid. In IMG_2204 the flange appears at (1297, 933) and in IMG_2205 at (653, 900). Projecting to deck level +0.82 m gives a provisional mean of (−170.89, 22.32) m. The two casts have a 106 mm RMS spread. The rose and tap checks give 123 and 126 mm respectively. In a separate experiment 64 flange rays met the dry deck and the nearest route centre was 796 mm away. The placement gate rejected the new point because it lacks a verified placement packet. The experiment is excluded from the scene. A second camera station showing the flange, the enclosure and nearby glass feet would distinguish the two positions.

## Review decision

The first independent review rejected the full perimeter. It identified the incorrect balcony, smooth pollard, and abrupt planting edge. Its additional request for a pool enclosure conflicted with the [handover](https://github.com/daveyboyc/villacana-venture/issues/451#issuecomment-7992548367). IMG_3167 shows the frosted panels attached to the safety fence, which is intentionally omitted. The second reviewer accepted the northern gallery, tree and flowering return changes and low-sun lighting in the inspected views. The complete area still falls short of the Calle Elena standard. No measured placement approval was given.

Keep the draft open. The wall end and hidden patio geometry are parked pending overlapping views. The west tree still needs its leaning silhouette and the alley needs its visible continuation. [Photo requests](../../../data/photo_requests.json) include the western wall, north row, stair, shower, gateway patio and Dalí approach.

The separate #523 patio was tested locally with its updated source at d361b20d and its terrace data. After reconciling the facade and planting conditions, TypeScript passed and both simulated traces matched the candidate. This early test did not establish the patio’s appearance.

## Repeat the route

Run the dev server locally on port 4731. Use an empty output directory for each run. These captures sample one image per simulated second, so they cannot settle fine flicker or real-device frame rate.

```sh
ROUTE=north FPS=1 LIGHT=golden node scripts/pilot_tourist.cjs /tmp/np-golden
ROUTE=north FPS=1 LIGHT=midday node scripts/pilot_tourist.cjs /tmp/np-midday
node scripts/pilot_tourist_test.cjs
```

## Checks on the scene revision

The production build and eight active GitHub checks passed at `171df44a`. The normal route covered 142.38 m across 4,769 poses. The slow route covered 140.87 m across 8,669 poses. Neither snagged. The second reviewer retained the revision after comparing the midday views. The local layout test exceeded its 90-second wait for the coastal gate reference pins on two runs. Keep that separate from the successful CI walks.

In the golden-hour NP1 image the mean grayscale level in the upper shutter crop (x 192–215, y 140–171) rose from 28.01 in pass 21 to 29.83 in pass 22. The corresponding NP3 sample stayed at 31.52. These samples describe output pixels and include automatic exposure. They are not measurements of sunlight on site.
