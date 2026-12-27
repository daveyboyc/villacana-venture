# Independent review · #556

**Pass the audit. Keep the area open.** Detached candidate `d768cbeb86196e7ddeb3dd1c992b2e54f11adc2b`, Vite 4656. No changes under src, data or public since starting main `27537010`. Base content survives. The missing Afterlight pools and access gaps predate the audit. No placement approval or change in confidence.

## Comparison

I opened the [six Elena controls](../../../../reviews/elena-standard/standard.jpg), the six pool and gate photographs below and Apple 05 at original resolution before reading the builder's findings. I also checked 2613 for the adjoining lane. I captured the coast scene in Chromium on [Afterlight](https://daveyboyc.github.io/villacana-venture/afterlight?cam=P2D&t=midday&q=performance), 800 × 450, 62° vertical, midday, performance. [Poses](poses.json) record camera XYZ and player X,Z,bearing,pitch. I used the recorded P2 starts in one loaded region. Where walkability is false, I placed the camera directly for inspection. These are subject comparisons, without calibrated photo alignment.

| Local original | Existing baseline | Independent capture and finding |
|---|---|---|
| [2764](../../../../../public/photos-ref/IMG_2764.jpg), [3076](../../../../../public/photos-ref/IMG_3076.jpg), [3077](../../../../../public/photos-ref/IMG_3077.jpg) | [Layout](../layout-lawn.jpg), [Details](../details-lawn.jpg), [lighting](../details-golden.jpg), [coast](../midday-lawn.jpg) | [Lawn](lawn.jpg) shows grass and blank walls where the path, lamps, palm and two tiers of glazing should appear. |
| [Apple 05](../../../../../reference/apple-maps/05-top-down-main-pool-and-lawn.png) | [Details](../details-deck.jpg), [coast](../midday-deck.jpg) | [Deck](deck.jpg) lacks both distinct waters, coping and visible ladders. A general block on walking conceals the lack of a demonstrable water boundary. |
| [2777](../../../../../public/photos-ref/IMG_2777.jpg) | [Details](../details-stairs.jpg), [coast](../midday-stairs.jpg) | [Descent](stairs.jpg) lacks the landing, tiled riser, white returns and handrail. The Base parapet obscures the treads from here. Step count remains open. |
| [2766](../../../../../public/photos-ref/IMG_2766.jpg), [2602](../../../../../public/photos-ref/IMG_2602.jpg) | [Outside](../midday-P2D.jpg), [inside](../midday-fallback.jpg) | [P2D](P2D.jpg) and [P2E](P2E.jpg) retain the striped crossing, curved cap, bars and circular motifs. Blue flowering shrubs and the inside signs and keypad are missing. |
| [2613](../../../../../public/photos-ref/IMG_2613.jpg) | [Lane](../midday-P2F.jpg) | [P2F](P2F.jpg) retains the striped post and drain. The abbreviated paving gives no evidence of a route into the pool complex. |

The audit describes the photographs accurately. Elena finish fails here. Compare the recessed fronts in H1/H9, actual changes of level in H2/H11, continuous paving and planting in H12 and detailed boundaries in H6. The photographed glass fence remains an intentional omission.

## Ledger

I ran `node scripts/coverage/report-cli.cjs --base /tmp/base551.json --area main-pool`. Validation passed. The fingerprint, inputs, summary and every original field on 2,188 records match [the ledger](../inventory.json) exported at the claim revision. All 44 [source hashes](../photos.json) checked out. D still has 0/111 reviewed matches, two unknown access records, 1,985 findings and no assessed local public routes. This does not establish 111 missing physical features.

## Movement

I started outside the leaf at (−4.100,134.320), bearing 314.6°, pitch −30°. [Desktop W/S](keyboard-limit.jpg) stopped at (−4.655,133.833) and backed to (−4.104,134.376). [Emulated phone](phone-limit.jpg) used touchStart, touchMove and touchEnd on the visible stick. It stopped at (−4.633,133.804) and backed to (−3.754,134.671). Neither crossed or needed a reset. No page errors. Both low views show the pink strip ending in grass.

For the longer [movement checks](movement.json) I stepped the loaded browser's Player at 50 ms per sample. Each row gives X, Z, ground Y and permission. The final probes omit Y.

* **Negative control** — 58 steps from (−5.884,136.779) at 44.6° along the paseo reached (−1.745,132.582). Reversing for 60 returned to (−5.895,136.790). Every sample was allowed, with adjacent ground changes below 0.022 m. The public crossing must stay usable even with the gate closed.
* **Known gap** — From a separate inside start (−6.447,132.010), 30 forward steps at 314.6° stalled at (−7.729,130.746). The further lawn point (−9.295,129.201) cannot start the reverse trip. Backing up 45 steps stopped at the inside of the gate (−5.329,133.073). Another 17 forward steps returned near the start without reset. Pool centres and the gate centre were denied. This distinguishes a missing inland connection from the intended gate stop.
