# Independent review · #565 Barraka and beach

Reviewed detached `4b69d10c15a920541c66494a594ee783d5fb62f9` on port 4665. The change relative to the main fork is documentary. The same runtime serves as before and after. No scene, access or placement edits.

I opened H1, H9, H2, H12, H11 and H6 together in the [Elena control sheet](../../../../reviews/elena-standard/standard.jpg) and the following original 1200 × 1600 photographs before consulting the submitted conclusions. The standard includes individual openings, varied planting, continuous floor edges and small fittings. The beach views below are directional comparisons with unsolved photographs. They cannot establish distances or authorise placement.

| Comparison | Original evidence | Desktop | Touch emulation |
|---|---|---|---|
| Aisle entrance | [2616](../../../../../public/photos-ref/IMG_2616.jpg), [2347](../../../../../public/photos-ref/IMG_2347.jpg) | [B3](desktop-B3.jpg) | [B3](touch-B3.jpg) |
| Planter and boat | [2346](../../../../../public/photos-ref/IMG_2346.jpg), [2223](../../../../../public/photos-ref/IMG_2223.jpg) | [B3A](desktop-B3A.jpg) | [B3A](touch-B3A.jpg) |
| Reverse and wall | [2615](../../../../../public/photos-ref/IMG_2615.jpg), [2618](../../../../../public/photos-ref/IMG_2618.jpg) | [B3B](desktop-B3B.jpg), [side](desktop-side.jpg) | [B3B](touch-B3B.jpg), [side](touch-side.jpg) |
| Beach and dining deck context | [2225](../../../../../public/photos-ref/IMG_2225.jpg), [2606](../../../../../public/photos-ref/IMG_2606.jpg) | [B3C](desktop-B3C.jpg) | [B3C](touch-B3C.jpg) |
| Front and roped seating | [2604](../../../../../public/photos-ref/IMG_2604.jpg), [2631](../../../../../public/photos-ref/IMG_2631.jpg) | [B3D](desktop-B3D.jpg) | [B3D](touch-B3D.jpg) |
| Adjoining mouth and low board edge | Route diagnostics | [P2F](desktop-P2F.jpg), [bend](desktop-bend.jpg) | [P2F](touch-P2F.jpg), [bend](touch-bend.jpg) |

I ran `npm run audit:coverage -- --base /workspace/scratch/zones/base594.json --area barraka-beach`. D validated its inputs with fingerprint `5fb3abc98cb2c67a606530bb61d252312539b07206569fa39e2ba299b7d709f6`. It credits 0/367 IDs, no exclusions, four unknown access records and two untested edges. Public direction and destination fractions are unassessed. This measures credited matches, so an object visible in a screenshot can still be uncredited.

## What the views show

- B3 and B3A get the main order right looking seaward. The white planter and the separate log boat are left of the green planks. Foliage reads as two clipped masses, and only BARRAKA is legible from these angles. The full originals show spilling plants around two readable words, a thatched hut behind and pots opposite. Keep those differences open.
- The empty view past the timber end at B3C misses the busy sightline in 2347 and 2616. The blue and white loungers in 2223 differ from 2225’s cream cushions on timber beds. A few representative parasols elsewhere cannot settle either row. Photo 2606 shows a chair behind a white deck rail with blue boards beyond. B3B shows a blank end wall. No reverse from the sand is established by 2615, which looks seaward. Keep the missing reverse request and #452 hold.
- B3D retains red scalloped awnings, lettering and a green fence. I count eight high windows and two main awning spans against eleven and three in 2604. The roped lounge with a folded parasol in 2631 is absent on approach. This is a repeatable visual failure even when travel succeeds. The northeast windows serve as a control against marking every elevation deficient in count. Photo 2618 clearly shows three triplets and Afterlight contains nine northeast window groups.

## Reproduction

I compared the [submitted captures](../views/) after making the independent desktop comparisons above. Base B3B and B3C put a white rail alongside the timber end. Both Afterlight lighting passes omit it. B3D Details has a furnished verge where the coast view leaves open ground. The dark strip and striped bollard at P2F survive while the inland view loses detail. The bend close-up shows a bare lower wall across the edge. The northeast angle lacks the stacked blue loungers, pots and raised threshold detail of 2615. `node docs/coverage/areas/barraka-beach/capture.cjs --check` passed. The submitted fingerprint, summary, 367 feature rows, 149 authored rows and 10,206 components projected through the supplied column list all matched my D run.

I opened `/afterlight?cam=B3&t=midday&q=performance` in Chromium on Mesa. [Desktop](desktop.json) is 880 × 500 with HUD hidden for stills and [touch](touch.json) is 640 × 360 mobile emulation with HUD visible, both DPR 1. Each shots row gives actual region, camera X/Y/Z, heading, pitch and vertical field in degrees. I used the named coast cameras and two additional poses, bend `36,107,230,-39` and side `30.45,99.8,184,6`, holding B3 exposure. These are eye-level diagnostics with a 62° lens.

On both devices I drove the live player from B3 with 40 ms forward updates, steering through (31,101), (36,107), (43,115) to (45,117.25), back along the same boards to (28.87,96.28) and then to B3, without resetting. Each stops row gives intended X/Z, reached X/Z and surface. Each run took 644 updates with every stop within 8.5 cm. Rays down onto the apron, header, paving, backing, planks and sand agreed with the ground within 1 mm on every step. The planter, boat and shell points rejected movement while the bend and B3B stayed open. This checks the corridor restriction only. It cannot attribute the block to an individual object's collider.

The visible touch stick moved the camera 1.01 m forward and back to within 1 mm in plan. The initial desktop W/S test held still because `hud=0` freezes named cameras. Repeating with the HUD visible at B3B moved the camera 0.98 m forward then 0.77 m back. These are separate short input checks. Both capture passes logged no page or console errors. No physical phone was tested.

[Limit probes](limits.json) used the actual player again at 35 ms per update on a 510 × 300 B3B page, then repeated with touch events enabled on that page. Both stalled near (47.48,119.92) towards (52,125) and near (42.81,116.83) towards the table at (36.4,116.8). At each stop the rendered sand agreed with ground. Each return reached B3B within 7 cm without resetting. B3B remained open while the trace and offshore samples rejected movement. The block happens too early to test the actual water edge. The table is a diagnostic direction only.

## Verdict

**Pass the documentary audit.** The submitted visual and access gaps reproduce. The change preserves the runtime and Base content. Existing Afterlight coverage falls short of Base at the deck and frontage and falls short of Elena finish. Keep the broader beach approach red and the open evidence requests active for #568. No placement approval or release of #452. A useful future check is to pair the first blocked step with the rendered sand height, so a collision limit and a missing surface can be distinguished.
