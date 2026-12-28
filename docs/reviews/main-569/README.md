# Main and toddler pools · #569

[PR #694](https://github.com/daveyboyc/villacana-venture/pull/694) resumes the [Z02 audit](../../coverage/areas/main-pool/README.md). P2M is an isolated diagnostic pose. The gate stays shut and the lawn and street approaches remain unverified. Keep the inland approach in #611, lawn in #612, east steps in #613 and restaurant interiors in #614. No change to the Barraka hold, North Pool restrictions or #626.

## Evidence at intake

Initial main b26eeff8 and draft 243d45d1. The next draft revisions refreshed generated references and disabled the mismatched lawn overlay on P2M at 49484b0e. The diagnostic camera stayed at X −4.85, Z 87.3, yaw 273°, pitch −12°. A direct request for the unwalkable lawn at X −13, Z 119.2 on main fell back to X −7.3, Z 131.3, yaw 133°, pitch −4°, FOV 62°. Retain this failed approach.

[Estimated deck and Base points](plan.png) · [Ground plan](../../../data/ground_plan_main_pool.json) · [Apple 05](../../../reference/apple-maps/05-top-down-main-pool-and-lawn.png)

* [IMG_2764](../../../public/photos-ref/IMG_2764.jpg) gives lawn context, pale surround and clubhouse. It does not match P2M or locate the deck perimeter precisely.
* [IMG_2777](../../../public/photos-ref/IMG_2777.jpg) shows the stair finish, terracotta squares, green mat and a ring. The original Base routine rejected every paving segment before drawing. The stair foot, patch extent and mat ends are estimates. Keep the glass fence omitted per the ground plan decision.
* [IMG_3077](../../../public/photos-ref/IMG_3077.jpg) and the aerial give context for the separate small basin. Preserve both registry outlines. A visible neck does not establish safe passage between them.
* [IMG_2602](../../../public/photos-ref/IMG_2602.jpg), [IMG_2766](../../../public/photos-ref/IMG_2766.jpg) and [IMG_2613](../../../public/photos-ref/IMG_2613.jpg) locate the gate faces and lane. The gate is a protected boundary.

The main-pool photo loop on b26eeff8 found 0 solved cameras and 39 needing a solution or recorded limitation. Wall triage found one enclosure, two setback runs and four recorded gaps, all estimate-only. Obtain the step return from below, last lawn path and palm foot together, east deck edge and Picasso wall, kiosk returns and Calle Guillermo junction. No measured placement or Elena finish approval follows from a walk.

## Regression method

From a clean checkout with Vite running, use the project Chromium installation or set PLAYWRIGHT_CHROMIUM_EXECUTABLE. Run these commands from the repository root.

```sh
node scripts/check_main_deck.mjs http://localhost:5178
node docs/reviews/main-569/shared.cjs http://localhost:5178
node docs/reviews/main-569/plan.cjs http://localhost:5178
```

The browser comparison intercepts the same skeleton response for each consumer and shifts vertex 3 of both water rings 1 cm east in memory. It checks the water geometry for exactly one match per basin before and after and requires both old vertices to disappear. The control never edits the published registry. For future slices keep one authority for each ring, support, finish and obstacle. Exercise actual consumer geometry, preserve authored replacements, and keep public access and visual review separate.

## Independent review

[First review of 243d45d1](round1/ROUND1.md) rejected the plain deck, stepped raster perimeter and missing rings. [P2M](round1/P2M.jpg) and [Enrique](round1/stairs.jpg) preserve the rejected views. The original Base one-metre snap limit also left two ladder anchors off the lip. The reviewer identified both from their original pins. The existing web photo notes for main-pool-15 to 17 specify steel rails at the pool edge. Project only those estimated Main ladders to the nearest wall. Keep the raw source coordinates for comparison and the unresolved longitudinal positions under `main-deck-fittings-and-finish`.

For the matched stills run `node docs/reviews/main-569/match.cjs http://127.0.0.1:5180 /path/to/output` against each checkout. This diagnostic uses the normal renderer once for each still and records the camera, permission and light. It cannot measure performance or continuity. Diagnostic moves to unsupported positions confer no access.

## Second review and disposition

**Parked after two visual rejections.** The [independent review](round2/VERDICT.md) of `e371fdb2` rejected the grass break at the stair-side paving. Compare the [original IMG_2777](../../../public/photos-ref/IMG_2777.jpg), [initial unsolved lens](round2/IMG_2777.jpg) and [low close-up](round2/mat.jpg). The mat ends in turf. A post meets the ground but its mounting plate is buried under the 25 mm surface layer. Do not accept the patch as a faithful restoration. The standing positions along the wall and the two outer ring posts remain estimates.

| Diagnostic | b26eeff8 before | Repairs after | Result |
|---|---|---|---|
| Deck | [Midday](before/midday-deck.jpg) · [Golden](before/golden-deck.jpg) | [Midday](after/midday-deck.jpg) · [Golden](after/golden-deck.jpg) | Both waters and slab joints visible, diagnostic start allowed |
| Enrique | [Midday](before/midday-stairs.jpg) · [Golden](before/golden-stairs.jpg) | [Midday](after/midday-stairs.jpg) · [Golden](after/golden-stairs.jpg) | Paving detached, approach not walkable |
| Lawn | [Midday](before/midday-lawn.jpg) · [Golden](before/golden-lawn.jpg) | [Midday](after/midday-lawn.jpg) · [Golden](after/golden-lawn.jpg) | Paths and frontage incomplete |
| Reverse | [Midday](before/midday-reverse.jpg) · [Golden](before/golden-reverse.jpg) | [Midday](after/midday-reverse.jpg) · [Golden](after/golden-reverse.jpg) | Outside dry support |
| Gate | [Fallback](before/midday-fallback.jpg) · [Low](before/midday-low.jpg) | [Fallback](after/midday-fallback.jpg) · [Low](after/midday-low.jpg) | Closed |

All 12 [original positions](before/travel.json) match the [candidate positions](after/travel.json). The six lower-level sockets passed the [support and collision check](socket-result.txt). The northwest diagonal strikes a rail. The original endpoints and negative sample remain in the test, with a detour around the actual ladder. [Browser source comparison](shared.jsonl) reproduced both shifted vertices in both pages. This test spanned edits to fitting placement, so repeat on the release revision. No physical device certification.

The loaded Base comparison of b26eeff8 with 01e68708 kept 892 features and moved from 16,808 to 16,810 components. The [complete component delta](loaded-model-delta.txt) shows two ladder signatures replaced and two finishes added. The candidate’s other loader state, route and view exports were stopped on rejection. Keep the committed register as the main baseline. Rerun all inputs and reconcile changes before claiming parity.

[Whole resort patrol](https://github.com/daveyboyc/villacana-venture/actions/runs/52361405843/job/161954046161) failed on 01e68708. The flood reached all four regions but found P2M outside the walk alongside the known private P2E. The public camera list currently includes P2M. Preserve the exact diagnostic link, keep unconfirmed approaches closed and resolve camera registration before acceptance. The patrol remains unchanged.

Resume after the requested landing and reverse photographs in `main-deck-enrique-landing` and `main-deck-enrique-reverse`. Establish a common edge for the two finishes in Base and P2, check the mat and ring plate against that surface, repeat the original failing cameras and get fresh independent review.

## Preview check

The [preview capture](visit.jpg) and [keyboard trace](visit.json) came from PR #694 at 01e68708. In Performance at midday with HUD enabled the player started in coast at (−4.85, 87.3), yaw 273°, pitch −12°, camera FOV 62°, ground Y −2.83 m. The A/D return finished within 9 cm of the start without a reset. Both water centres rejected standing. This is an isolated spawn on a temporary review build. The first capture used the frozen HUD-off mode and was discarded for movement.

## Open Base comparison

The [Layout overview](round2/Layout.jpg) and [matched P2M view](round2/Layout-P2M.jpg) show the deep blue toddler water and broader pale coping joints. The [Afterlight view](round2/P2M.jpg) still reads as a lighter blue basin with a thin lip. Preserve the animated water and check its tint and coping against Base before granting material parity. The two-tier clubhouse and lawn connection in Layout remain separate missing coverage. Neither supports a public route claim.

## Verification record

The 01e68708 [GitHub run](https://github.com/daveyboyc/villacana-venture/actions/runs/52361405843) failed the whole-resort patrol. Preview deployment, validation, placement, source, scene, Elena and Eva-to-beach checks passed on that revision. Locally, typecheck and production build passed. Source reported six known failures and no new failure. Scene reported no new or worse faults. The layout browser test timed out while taking the closed-gate screenshot with the bundled shell. With system Chromium it passed 21 routes in both directions over 482 segments. The placement change gate passed again after adding the photo requests. That gate explicitly requires renderer review. Neither these results nor the preview establish final acceptance.

The current source stays parked. Do not reuse the incomplete runtime evidence as a fresh combined report. The remaining patrols, all protected Elena comparisons, matched performance measurements, final CI, production deployment and live walk still need a release candidate.

[Base Details](round2/Details.jpg) · [P2M with foreground leaf](round2/Details-P2M.jpg) · [Enrique parapet](round2/Details-stairs.jpg) · [Base mat](round2/Details-mat.jpg) · [Afterlight mat](round2/mat.jpg). At the same low camera the Base terracotta meets cream paving directly. Afterlight inserts grass at the boundary. Original failing and obstructed frames are retained.

## Reconciliation with main

#700 advanced main to 76dd5a67 during verification. The restored planting, its tests and both coordinator records were retained at ddfc0121. Reference regeneration and validation, placement change gate, typecheck, bed fit and the isolated deck regression passed there. The independent verdict is for e371fdb2. The later merge does not resolve the two release blockers.

The 19,319-record reproduction was on b26eeff8. Base, walk and view input fingerprints all changed on 76dd5a67. Treat the register as historical until the inputs are regenerated and the components reconciled. Do not promote these observations to current evidence.

The verifier also captured [Inspect lighting](round2/Lighting.jpg) and [P2M lighting](round2/Lighting-P2M.jpg). The full Balanced pair and six fresh live Elena captures remain incomplete. See the [verifier’s scope and limitations](round2/VERDICT.md).
