# North garden at the Calle Elena fork

[Afterlight #528](https://github.com/daveyboyc/villacana-venture/pull/528) · [View from the lawn](https://daveyboyc.github.io/villacana-venture/afterlight?cam=H1&t=midday&pose=-168.15,20.10,120,-6) · [View along the path](https://daveyboyc.github.io/villacana-venture/afterlight?cam=H1&t=midday&pose=-162.58,21.48,130,-23)

These three pairs use the same eye-level camera, midday light and Performance settings before and after the work. The baseline is main at `19d7c191`, which includes the earlier gate and lifebuoy fixes. The photos look down from higher viewpoints. Use them to check the features and their relative positions.

| View | Reference | Before | After |
|---|---|---|---|
| C · Lawn east of the path | ![Lamp and paving](../../../public/photos-ref/IMG_2363.jpg) | ![Bare verge](post-before.jpg) | ![Bollard with grass around the foot](post-after.jpg) |
| D · From the pool | ![Bin and planting](../../../public/photos-ref/IMG_3169.jpg) | ![Open lawn](lawn-before.jpg) | ![Open slatted bin and flowering bed](lawn-after.jpg) |
| Looking out from the gate | ![Fork and lawn](../../../public/photos-ref/IMG_3170.jpg) | ![Path before](gate-before.jpg) | ![Path between the two fittings](gate-after.jpg) |

## C · Garden light

[IMG_2207](../../../public/photos-ref/IMG_2207.jpg) shows grass separating the short dark post from the paving. The first pass placed the post at the model's estimated `np-bollard-east` anchor. The reviewer found that the foot crossed onto the wider stone visible in Afterlight by 6 cm. Moving the fitting and its collider 19 cm east of the anchor leaves 10 cm of visible grass. The estimated height is 54 cm. The pale rounded cap reflects daylight. It adds no light source.

## D · Bin and yucca bed

[IMG_2205](../../../public/photos-ref/IMG_2205.jpg) and the pool-side views show the branched yuccas at the fork. The trunks start at `o13`. The open timber bin stands on the pool side, about 57 cm west and 83 cm north of the trunk anchor. The bin height of 78 cm, canopy spread of 4.5 m, stem arrangement, two agaves and flowering ground cover are estimates. The lowest sampled leaf over the central 1.5 m of path is 2.32 m above the ground.

## Verification

The Elena regression checks the cap and rim with vertical rays, looks for a single solid fitting at each location and checks the yucca leaves and trunk. It tests the path centre and both shoulders 55 cm either side every 10 cm between stations 1.8 and 7.8 m. The baseline failed the three missing-feature checks.

The nearby square utility cover in IMG_2363 remains a separate detail. The Base planting gap, raised patio, showers and robot light meter are outside this change.

The local 10 cm grid spanned 56,000 positions from x −184 to −156 and z 12 to 32, excluding the upper bounds. All 19,042 previously open positions stayed open. No blocked position opened up. Ten standing and crouched returns and forty short lifebuoy approaches recorded zero crossings.

To repeat the checks, run `npm run test:afterlight -- elena` and use [the same two robot routes as #526](../afterlight-elena-return/README.md#repeat). Set the offsets to +20 cm at midday and −20 cm at golden hour. The robot walks at 60 Hz and saves four frames per second. These captures cannot establish full-rate performance.
