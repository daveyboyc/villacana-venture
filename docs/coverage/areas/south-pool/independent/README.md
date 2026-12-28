# South pool · independent review of #563

Detached review of `a26341447397b2625f4ba9038387ee2cce243529` on port 4663. The diff from `887b0b19a7525c8add2d1f790d7bdfcdfeee1fbe` is confined to the area documentation. One unchanged runtime supplies both sides of the comparison. The submitted Base, golden and Inspect images are the builder's. All JPEGs here are separate Chromium captures of actual `/afterlight`.

## What the sources show

I opened the [six Elena controls](../../../../reviews/elena-standard/standard.jpg), the [reference index](../../../../../refs/areas/south-pool.md), and full-size 2349, 2645, 2188, 3033, 3034, 2642, 2977–84 and 2294 before reading the conclusions. I also checked the remaining [source pack](../photos.md), including Apple Maps 03 and 04. The oblique view shows the curved borders flanking an apron that widens at the lawn. The overhead view separates the clover by the promenade from the inland pools. Neither establishes a public route through the buildings.

| Independent view | Original and comparison |
|---|---|
| [Dalí](L3.jpg), [court](L3C.jpg), [return](L3R.jpg) | IMG_2294 and 2984 face opposite ways along white kerbs and flags. The rendered green gate, lamps and through view are recognisable. Compare 2639–41, 2978–80 and 2983 for the absent patterned inserts, pebble panels, planted edges and recessed side doors. IMG_2640 is a closer directional match to L3C than 2980, which faces back. |
| [Side lane](desktop-branch.jpg) | IMG_2981/82 show a drain and tiled walk between 57 and 55. The model shows grass between bare walls beyond the tiles. Keep the continuation unverified. The signed rectangular gate in 2576/77 and 2650 is distinct from the arched lawn gate. |
| [Gate outward](L3G.jpg), [west](L3W.jpg), [oblique](L3H.jpg) | In 2642 the flags turn between curved kerbs. Here they end square on grass. The arch, grille, chimney and covered balcony survive. The left-hand curved flower border, bollards and step in 2645, 3033 and 2977 do not read across this lawn. The [Base hedge](../captures/L3G-details.jpg) would obscure the photographed exit. |
| [East](L3E.jpg), [north](L3N.jpg), [paseo](L3S.jpg) | IMG_2642–44 and 3034 support the cactus, outside stair, columned bays and turret. Lower planting and shutter variation are sparse. The distant row in 2349 supports the long balcony. The mesh and retaining wall visible in 2349 and 2635 are in L3S even though L3N looks over clear grass. Height and framing matter. |
| [Deck](L3D.jpg), [sea](L3P.jpg) | IMG_2188, 3033 and web 01–03 support a pale deck with rings and rails. The clover and fittings remain visible here, but the dark irregular paving differs and the louvred box in [Base Details](../captures/L3D-details.jpg) is missing. The open deck is a recorded project choice. |

## Inventory check

I reran `npm run audit:coverage -- --base /tmp/base551.json --area south-pool` against the pinned export and `node docs/coverage/areas/south-pool/probe.cjs --check`. Both passed. The 983 records, fingerprint, summaries and walk data match the submitted inventory generated at the empty claim. D still reports 902 findings, 0/88 verified, 0/2 directions credited and one unknown destination. No Base source, confidence, access rule or existing Afterlight implementation changed. Full parity remains unproven.

## Replaying the checks

Use `/afterlight?cam=L3&q=performance&t=midday`, HUD on, 62° field of view. [Observations](observations.json) records the URL and emulation flag, then each image stem followed by region, actual camera X/Y/Z (metres), player yaw/pitch (degrees), lens, walkability and frame. Movement rows contain device, input direction and two such readings. At a new test pose, the camera can still show the previous frame until the first update. Use the player traces for movement. Each trace row gives frame, region, player east, south and ground Y. Jumps *between* tests are deliberate repositioning. Each outbound and return pair stays on one page without a reset.

| Test | Starting pose (east, south, bearing, pitch) | Check |
|---|---|---|
| Branch | −105.69, 207.12, 328, −25 | Approach gap between houses then withdraw |
| Gate | −98.92, 202.856, 57.79, −29 | Go out onto flags and back through the ironwork |
| East boundary | −75.14, 194.04, 15.8, −12 | Push toward the east terrace then back onto lawn |
| Pool | −83, 189, 278, −26 | Approach water from dry deck then retreat |
| Initial approach | −103.01, 177.32, 149.92816, −12 | Back across into Jorge |
| Station 39 | −104.65949, 174.46767, 150, −15 | Inspect the sea-facing view against [Layout](../captures/jorge-join-layout.jpg) |
| Crossing | −104.20851, 175.24653, 149.92816, −12 | From Jorge go forward to coast and back to Jorge |

**[Desktop trace](desktop.json), 844 × 480.** Shift with W/S. The side attempt stopped near (−105.99, 206.70), then backed out. The [gate exit](desktop-exit.jpg) cleared both ways. The east approach stopped at (−74.73, 192.66), then retreated. Movement toward water slowed and slid along the dry edge, still at +0.12 m on frame 139. This shorter run did not isolate the blocking object. It did not enter the water.

From [station 39](desktop-station.jpg) and [the start](desktop-join.jpg), the grass and blank buildings replace the pool and fronts. The [coast](desktop-across.jpg) shows the missing subjects clearly, then the [return](desktop-back.jpg) loses them again. Frames 169–170 drop 0.2562 m and 180–181 rise 0.3643 m. These are consecutive ground samples at running speed, so the positions differ slightly from the builder's walk.

**[Emulated touch trace](touch.json), 720 × 384.** Chromium mobile context with touch events near the top and bottom of the visible joystick. The w/s labels denote stick directions here. This tests input and rendering, with no physical phone performance claim. The [side lane](touch-branch.jpg) stopped near (−106.02, 206.73). The [gate](touch-exit.jpg) passed both ways. The terrace approach stopped near (−74.66, 192.68), and the deck approach remained dry near (−85.15, 188.50). Both allowed retreat.

[Station 39](touch-station.jpg), [start](touch-join.jpg), [coast](touch-across.jpg) and [return](touch-back.jpg) reproduce the visual discontinuity. Frames 120–121 drop 0.2608 m and 137–138 rise 0.3690 m. Both devices crossed both ways without resetting between directions. No page exceptions or HTTP error responses were recorded.

**Surface and negative controls.** [Downward ray samples](support.json) list build, east, south, ground, walkability and mesh hits with elevation. I checked both loaded worlds, excluding instanced meshes. At (−89.74, 188.06) the coast ray hits south water, Jorge hits lawn. Only the coast is expected to permit walking on the adjacent deck at (−83, 189), where the ray hits deck at +0.12 m. Keep the basin and the private target (−74, 190) blocked. Near the crossing at (−103.68, 176.157), both worlds allow walking, with grass at +0.357 m versus +0.662 m. The gate apron and court tiles have support. An approach check should flag the missing pool and changing grade while leaving the open gate and visible L3D pool clear.

**Verdict · pass the documentary audit.** The reported defects are reproducible. The scene falls short of Elena finish, especially in the court and on the Jorge approach. Retain the open findings. This grants no placement, full access or area completion approval.
