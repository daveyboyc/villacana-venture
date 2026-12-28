# Two crossings on the unchanged scene · #568

Builder spot checks started at `3c1557bf` from main `e7864e8d`. The branch advanced to `8f9b709d` during capture with only the device budget document added. The same captures represent baseline and candidate. No geometry, materials, movement, confidence or access rules changed. These checks sample two of the five public region joins. They do not certify area parity, finish, physical placement or performance on a phone.

**Both routes are passable with defects.** All eight approaches reached the opposite region without a user reset. None was continuous. Each triggered the loading veil, a change in scenery and a step in ground height. These findings predate the audit.

| Route and input | Ground change out / back (m) | Veil active out / back (ms) |
|---|---|---|
| Promenade · keyboard | +0.5935 / −0.5782 | 13,300 / 212 |
| Promenade · touch | +0.5927 / −0.5765 | 13,553 / 230 |
| Lawn · keyboard | −0.2859 / +0.3646 | 10,194 / 217 |
| Lawn · touch | −0.2897 / +0.3682 | 13,443 / 327 |

Subtract the last ground sample in the departing region from the first in the arriving region. The times measure the veil's active class on this shared software renderer. All sampled points were walkable. Both profiles rejected the Picasso bollard centre (26.90, 96.25) from the lane side and the south pool water point (−89.74, 188.06) from the coast side. These are point checks. See the [Picasso](../areas/picasso/README.md) and [south pool](../areas/south-pool/README.md) audits for approaches and retreat. No camera fallback, page exception, HTTP error, failed image request or lost context was detected.

**Selection.** Count nearby path segments as a proxy for route density, without claiming visitor traffic. See [register.json](register.json) under `spotChecks`. Within 10 m of the join midpoint, seven segments have an endpoint near `walk:promenade`, alongside 13 ground phone pins. The same radius at `walk:lawn` contains zero ground phone camera pins. A pin locates a photographer. It cannot settle what was visible from the crossing.

## Reproduce

Run from the same checkout in separate shells after installing dependencies and Playwright Chromium.

~~~bash
npm run dev -- --port 4568 --strictPort
~~~

~~~bash
REVIEW_OUT=/tmp/review-568 node docs/coverage/whole-resort/review.cjs
~~~

[review.cjs](review.cjs) reads [the B replays](../walk/report.json). Set `PILOT_BASE` for a different server or `PLAYWRIGHT_CHROMIUM_EXECUTABLE` for system Chromium. Here Chromium 156.0.8078.79 ran with Mesa software rendering and extended timeouts. Each trip starts at the B approach, checks the requested pose, holds W or the upper stick until transfer, then backs through with S or the lower stick. No reset or camera menu. For a reverse still at each arrival the script rotates the stationary player's heading 180° and restores it before movement. The visitor inputs drive all translation. The touch profile uses Chromium touch events at 390 × 844, desktop 800 × 450, both DPR 1. Midday Performance rendered a 62° field on desktop and 78° on touch. The separate low checks open the coast-side B endpoints and press C to crouch. Logs include actual eye XYZ, bearing, pitch, lens, light, quality, per-frame player XZ and ground, and loading veil events. Heights use the local scene datum in metres. The movement samples cover the region switches. B walks the longer chords to their target points.

## Support and controls

The [B browser traces](../walk/report.json) on `a3943f8c` cover the same scene. Check with `git diff a3943f8c e7864e8d -- src data public pilot.html`. Across the promenade (226 + 20 samples) and lawn (91 + 20), B found upward-facing supports throughout. Worst absolute difference from collision ground was 0.005 m and 0.055 m respectively. The floor itself changes abruptly. B's largest steps out and back were 0.5946 / 0.5745 m at the promenade and 0.2832 / 0.3616 m at the lawn. Keep the MP2 private threshold blocked. B could not start from inside. The Dalí gate still jumps through a closed leaf in both directions.

I opened the refreshed [Elena controls](../../reviews/coverage-605/README.md) as a finish reference. [H1](../../reviews/coverage-605/captures/H1-midday.jpg) and [H9](../../reviews/coverage-605/captures/H9-midday.jpg) distinguish individual thresholds and mats. [H2](../../reviews/coverage-605/captures/H2-midday.jpg) and [H11](../../reviews/coverage-605/captures/H11-midday.jpg) separate steps and ramp, with a drain at H11. [H12](../../reviews/coverage-605/captures/H12-midday.jpg) and [H6](../../reviews/coverage-605/captures/H6-midday.jpg) carry the planted kerbs, lamp and marked openings along the lane. The two crossings below lose their adjoining scenery when the active region changes. Neither reaches this standard.

## Picasso beach lane ↔ paseo

[Open MP2R at the lane mouth](https://daveyboyc.github.io/villacana-venture/afterlight?cam=MP2R&pose=27.54970,95.03938,140.31455,-12.00000&hud=1&autostart=1&q=performance&t=midday). Stay on 140.31° to cross from Picasso into the coast build.

| Camera log | Out | Coast | Looking inland | Back on lane | Inland again |
|---|---|---|---|---|---|
| [Keyboard](captures/promenade-desktop.json) | [1](captures/promenade-desktop-out.jpg) | [2](captures/promenade-desktop-across.jpg) | [3](captures/promenade-desktop-back.jpg) | [4](captures/promenade-desktop-home.jpg) | [5](captures/promenade-desktop-returned.jpg) |
| [Touch](captures/promenade-touch.json) | [1](captures/promenade-touch-out.jpg) | [2](captures/promenade-touch-across.jpg) | [3](captures/promenade-touch-back.jpg) | [4](captures/promenade-touch-home.jpg) | [5](captures/promenade-touch-returned.jpg) |

I reviewed the full repository JPEGs (1200 × 1600). Facing seaward, [IMG_2346](../../../public/photos-ref/IMG_2346.jpg) and [2347](../../../public/photos-ref/IMG_2347.jpg) place a densely planted sign left of the green boardwalk. The approach shows a bare block beside a brown triangle. Only after the switch do the upper windows, boardwalk and two tiers of the planter appear. The planting is sparse, with no visible thatch or boat from this spot. Seasonal furnishings and exact sightlines remain uncertain.

Looking inland, [IMG_3067](../../../public/photos-ref/IMG_3067.jpg) and [2613](../../../public/photos-ref/IMG_2613.jpg) show the blue and white bollard, patterned grate, asphalt, doors, narrow kerb and raised opposite terrace together. From the coast the striped post survives at the left of the desktop view, but the lane ends in grass between blank masses. Compare P2F [Layout](../areas/paseo/captures/P2F-layout.jpg), [Details](../areas/paseo/captures/P2F-details.jpg) and [Afterlight](../areas/paseo/captures/P2F-midday.jpg). The Base road and footway extend inland. Both profiles recover the tower, footway, eaves and asphalt patch strip on return. The touch crop omits the post. The [crouched view](captures/promenade-low-coast.jpg) at [293°](captures/promenade-low.json) shows the two bands and dark drain but lacks the clear grate pattern and paving grain.

Keep [2612](../../../public/photos-ref/IMG_2612.jpg)'s chain-link corner separate from [3069](../../../public/photos-ref/IMG_3069.jpg)'s dark bars. [3071](../../../public/photos-ref/IMG_3071.jpg) shows a narrow slot drain by a rounded stone return on stamped paving. It cannot establish the height of the wider lane grate. Survey both pavement lips, kerbs and bollard in one level traverse before reconciling support.

## Jorge ↔ south pool lawn

[Open J2A by station 39](https://daveyboyc.github.io/villacana-venture/afterlight?cam=J2A&pose=-104.20851,175.24653,149.92816,-12.00000&hud=1&autostart=1&q=performance&t=midday). Face 149.93° from the lane towards the pool.

| Camera log | Out | Lawn | Looking inland | Back on lane | Inland again |
|---|---|---|---|---|---|
| [Keyboard](captures/lawn-desktop.json) | [1](captures/lawn-desktop-out.jpg) | [2](captures/lawn-desktop-across.jpg) | [3](captures/lawn-desktop-back.jpg) | [4](captures/lawn-desktop-home.jpg) | [5](captures/lawn-desktop-returned.jpg) |
| [Touch](captures/lawn-touch.json) | [1](captures/lawn-touch-out.jpg) | [2](captures/lawn-touch-across.jpg) | [3](captures/lawn-touch-back.jpg) | [4](captures/lawn-touch-home.jpg) | [5](captures/lawn-touch-returned.jpg) |

The closest directional reference I reviewed is the [north-west lawn view](../../../reference/web/south-pool-03-lawn-from-north-west.jpg) (600 × 400). It shows a curved white bed with small lights, the pool and two flanking rows. [IMG_2188](../../../public/photos-ref/IMG_2188.jpg) (1200 × 1600) looks from a patio across open lawn to the glass enclosure, rings, palm and sea. [IMG_3033](../../../public/photos-ref/IMG_3033.jpg) (1200 × 1600) looks back from the coast and shows the raised bed, hedges, lanterns and balcony rails. The patio furniture and seasonal loungers do not fix the public route.

Compare the north row at the earlier [Layout](../areas/south-pool/captures/coast-join-layout.jpg), [Details](../areas/south-pool/captures/coast-join-details.jpg) and [Afterlight](../areas/south-pool/captures/coast-join-midday.jpg) cameras. Base has a continuous red strip and a rounded tree. The coast build has flags, flower beds, individual balcony openings and a partial strip. Preserve the richer fronts while checking the tree and paving against evidence.

From Jorge, the grass runs to the horizon between blank masses. The clover pool, rings, curved bed, hedges and shuttered balconies appear together after the switch. The portrait crop shows just part of the pool. Glass continuity is hard to resolve from here. Looking inland before and after the return reveals the reverse loss. The planted bed and individual doors disappear, leaving a plain wall, lawn and red path.

The [crouched view](captures/lawn-low-coast.jpg) at [330°](captures/lawn-low.json) shows a flat green band between textured grass and flagstones and red patches at the bed. Check overlap before treating these as intentional transitions.

**Missing evidence.** Request a continuous eye-level sequence from Jorge station 39 across the lane edge and lawn to the curved flower bed, then back to the same house fronts. Include both margins, a low view of the paving lip and level readings tied to the deck. No reviewed photo registers the crossing itself. The precise grade and the first point where the pool should be visible remain unresolved.
