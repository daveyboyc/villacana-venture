# Where the Alberto turn stops

[Face up Alberto](https://daveyboyc.github.io/villacana-venture/afterlight?cam=E1R&pose=-112.5865,33.3246,329.2,-25&t=midday&q=performance) from Cervantes station 95.5. Hold forward until stopped, then reverse. To continue along Cervantes use the [steps](https://daveyboyc.github.io/villacana-venture/afterlight?cam=E1R) or the [parallel ramp](https://daveyboyc.github.io/villacana-venture/afterlight?cam=E1). The lane north to Juan Gris remains unresolved in [#652](https://github.com/daveyboyc/villacana-venture/issues/652).

This is a record of a failed connection. The permitted strip ends 1.76 m into the turn. The Afterlight landing ends at 2 m. Removing that first stop would only gain 24 cm of supported ground. The south side stays closed to travel. No continuous south wall is visible from the turn. Keep the Alberto 22–40 porch on Eva separate.

## What the evidence supports

| Source | Visible detail and limit |
|---|---|
| [IMG_2448](../../../public/photos-ref/IMG_2448.jpg) and [IMG_2449](../../../public/photos-ref/IMG_2449.jpg) | Both look west along Cervantes. On the right are two white risers with grey nosings, on the left a tiled incline. The clipped hedge, crossing covers, wall plaques and change in paving locate the turn. Neither view follows the lane north. |
| [Flight survey](../../../data/cervantes_alberto_steps.json) | A rise of 0.27 m along Cervantes. The flight position is approximate to 1 m. Height evidence alone cannot fix a path edge. |
| [IMG_3143](../../../public/photos-ref/IMG_3143.jpg) and [IMG_3144](../../../public/photos-ref/IMG_3144.jpg) | The CALLE DE ALBERTO plaque, clipped hedge, grille and paving at the Juan Gris end do not show how the lane connects to the steps. |
| [Street map](../../../data/street_layout.json) and [north-lanes inventory](../../coverage/areas/north-lanes/README.md) | The 89.6 m axis has an estimated width of 1.2 m and reference precision of 1–2 m. The mapped axis crosses the Juan Gris paving centre near (−156.717, −39.281), 4.63 m from its nominal north endpoint. Do not extend paving beyond the junction on this evidence. |

The independent placement reviewer withheld clearance for new ground. The lane inventory (#133) and edge registration (#156) are still open. Carry these limits into #397, #557 and #560. The wall audit identifies unphotographed spans NE 42–46 and SW 28–32 m from the north. NE 8–40 and 52–84 and SW 44–86 m are still estimates.

### Two views to collect

1. **At Cervantes** · From the public side of the Alberto mouth, look back at both step corners, ramp, hedge foot, signs and paving seams in the same frame.
2. **Between the endpoints** · Photograph both margins in overlapping frames in each direction, including the signed corner at Juan Gris and what lies beyond. Stop at restrictions and show them from the public side.

[Field pins](../../../data/photo_requests.json) and [evidence links](../../../data/evidence_requests.json) use `alberto-cervantes-reverse` and the existing `alberto` request. The pins are search locations. No new route or grade is approved.

## Reproduce the measurement

Run this from the repo root with dependencies installed.

```sh
node docs/reviews/alberto-652/trace.mjs | diff - docs/reviews/alberto-652/trace.txt
```

[Trace](trace.txt) · [Probe](trace.mjs). The probe samples E1 every centimetre starting a half centimetre from the origin. Its two margin lines are the nominal map offsets of ±0.6 m. Only a walkable sample with support can be a starting candidate.

| From Cervantes | First blocked sample | First missing E1 height |
|---|---:|---:|
| Station 95.5 straight north | 1.765 m | 2.005 m |
| Mapped SW margin | 1.775 m | 2.015 m |
| Mapped centre | 1.765 m | 2.005 m |
| Mapped NE margin | 0.605 m | 1.995 m |

The NE start is at station 96.444, outside the inset for the turn. Both through lines on Cervantes stay available over stations 89–97. The largest sampled height changes per centimetre are 0.135 m on the steps and 0.0011 m on the ramp. The [historical failed directions](../../coverage/areas/cervantes/README.md) remain valid. This local test cannot refresh the whole-resort audit.

## Matched views

[Poses, camera positions, field of view, tier, light, file hashes and errors](views.json). The same captures cover before and after because the game code and geometry are unchanged from 523ffb5a.

| Original | Layout | Details | Inspect lighting | Midday | Golden |
|---|---|---|---|---|---|
| [E1 · IMG_2449](../../../public/photos-ref/IMG_2449.jpg) | [layout](captures/E1-layout.jpg) | [details](captures/E1-details.jpg) | [lighting](captures/E1-lighting.jpg) | [midday](captures/E1-midday.jpg) | [golden](captures/E1-golden.jpg) |
| [E1R · IMG_2448](../../../public/photos-ref/IMG_2448.jpg) | [layout](captures/E1R-layout.jpg) | [details](captures/E1R-details.jpg) | [lighting](captures/E1R-lighting.jpg) | [midday](captures/E1R-midday.jpg) | [golden](captures/E1R-golden.jpg) |
| [H1 · IMG_2520](../../../public/photos-ref/IMG_2520.jpg) | — | — | — | [midday](captures/H1-midday.jpg) | — |
| [H9 · IMG_2537](../../../public/photos-ref/IMG_2537.jpg) | — | — | — | [midday](captures/H9-midday.jpg) | — |
| [H2 · IMG_2459](../../../public/photos-ref/IMG_2459.jpg) | — | — | — | [midday](captures/H2-midday.jpg) | — |
| [H12 · IMG_2800](../../../public/photos-ref/IMG_2800.jpg) | — | — | — | [midday](captures/H12-midday.jpg) | — |
| [H11 · IMG_2286](../../../public/photos-ref/IMG_2286.jpg) | — | — | — | [midday](captures/H11-midday.jpg) | — |
| [H6 · IMG_2974](../../../public/photos-ref/IMG_2974.jpg) | — | — | — | [midday](captures/H6-midday.jpg) | — |

The E1R view faces west like IMG_2448. E1 looks back east along the ramp, so IMG_2449 supports the ramp detail only. Base Layout shows paving extending across the junction. Details adds the hedge, garden frontage and doors. Afterlight retains the two white risers, parallel incline and clipped hedge. At the side approaches it shows bare terrain where Base draws more paving. The missing continuation remains a Base coverage gap. At golden hour the ramp falls into deeper shadow. Elena retains the arch, tile changes, mats, doors, steps, lamp, hedges and palms. No Elena finish claim for this crossing.

## Real player

Local Chromium at 45e9707e, Performance, midday. Start (−112.5865, 33.3246) facing 329.2°, pitch −25°. Hold W, then S. For touch, drag the visible stick up and then down. Each row is one continuous run with no reset. The reverse point 5 m north is unavailable. Do not spawn on the bare terrain or count a retreat as a successful return from Juan Gris.

| Input and trace | Start | Stop (X, Z) | Back (X, Z) |
|---|---|---|---|
| [Keyboard](baseline-keys-turn.json) | [720 × 405](baseline-keys-turn-start.jpg) | [−113.531, 31.839](baseline-keys-turn-out.jpg) | [−112.705, 33.224](baseline-keys-turn-back.jpg) |
| [Emulated touch](baseline-touch-turn.json) | [390 × 754](baseline-touch-turn-start.jpg) | [−113.487, 31.814](baseline-touch-turn-out.jpg) | [−112.432, 33.583](baseline-touch-turn-back.jpg) |

Both runs stayed on walkable samples. No page errors. No physical handset was used. The reverse and south checks in these two traces are point samples. Separate independent runs test the south approach and ground support.

## Independent verification

Scoped pass for the trace and requests at 00041552. Detached 523ffb5a produced the same trace byte for byte. The reviewer corrected the plaque name at Juan Gris and verified the change in 6a0ce75a. The only intervening scene change was #724 at the Elena north planter. The reviewer checked [all ten refreshed views](after-724/views.json) and [the images](after-724/captures) again. No effect on E1, ground or movement.

| Trial | Keyboard (X, Z) | Emulated touch (X, Z) | Result |
|---|---|---|---|
| North from 95.5 | [−113.504, 31.826](independent/keys-north-out.jpg) | [−113.517, 31.830](independent/touch-north-out.jpg) | Stops and retreats |
| South restriction | [−112.222, 33.817](independent/keys-south-out.jpg) | [−112.182, 33.794](independent/touch-south-out.jpg) | Stops and retreats |
| Mapped lane from (−112.29, 33.15) | [−113.255, 31.676](independent/keys-lane-out.jpg) | [−113.246, 31.669](independent/touch-lane-out.jpg) | Stops and retreats |
| Steps to E1 | [−118.335, 36.378](independent/keys-steps-out.jpg) | [−119.175, 36.879](independent/touch-steps-out.jpg) | Out and back |
| Ramp to E1 | [−117.970, 36.906](independent/keys-ramp-out.jpg) | [−118.847, 37.429](independent/touch-ramp-out.jpg) | Out and back |

[Keyboard](independent/keys.json) and [stick](independent/touch.json) · [frames](independent/) · [low view](independent/keys-low-midday.jpg). The 5 m reverse point at (−115.1465, 29.0297) is blocked, with a surface 0.284 m below the ground reference. The mapped northern end at (−159.14, −43.23) is blocked and returned no hit in the scan range. Neither is a valid start.

All 210 keyboard and 165 touch samples on the five out-and-back trials had ground support. Max vertical changes per frame were 0.135 m on the steps and 0.0236 m (keyboard) or 0.0427 m (touch) on the ramp. Full stick overshot the starts by 0.61–0.80 m on return. No reset or page or HTTP errors. The first keyboard renderer ran out of memory. The complete rerun used 336 × 189 for keyboard and 320 × 180 for touch in an 800 × 450 viewport.

Captures contain a trace row, light and tier. Trace fields are frame, player XYZ, camera XYZ, yaw, pitch, vertical field of view in degrees, ground Y and walkability. Support records contain X, Z, walkability, ground Y and ray hits as height above ground, mesh and parent.
