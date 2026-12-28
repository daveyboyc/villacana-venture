# Dalí sea gate · #675

[Inside](https://daveyboyc.github.io/villacana-venture/afterlight?cam=P2&pose=-122.60561,232.18811,-115.89365,-12&autostart=1) · [Outside](https://daveyboyc.github.io/villacana-venture/afterlight?cam=P2&pose=-125.39439,233.54189,64.10635,-12&autostart=1) · [PR and delivery record](https://github.com/daveyboyc/villacana-venture/pull/717) · [Original audit](../../coverage/areas/dali/README.md#coastal-gate)

Hold forward at either face. The closed leaf should stop the player. Back away without resetting. The camera must stay on its original side, without a loading veil.

## What changed

On production 15bfe3d, the inside approach produced a 1.706 m stride with the veil visible. The movement code already blocked the gate locally. A second check in the frame loop moved the player to the opposite side. The old patrol waited for that jump, then counted the same shortcut in its reachability search.

Runtime 89e63d5 removes the Dalí transfer only. The five ordinary joins keep their original transfer logic. The joins patrol checks both stops and retreats and searches from the tunnel without the shortcut. The coverage walk records the retreat on each approach. The Paseo probe retains its historical jump assertion for the saved audit and checks new recordings for a stop.

## Scope and evidence

- Affected routes are `walk:dali-gate` and the two approaches `walk:path-segment:dali-coastal-access:1` and `:2`. No change to `dali-coastal-gate`, terrain, mesh, footprint, materials, levels, local collision or Base. Generated reference changes contain only the new context digest.
- [IMG_2282](../../../public/photos-ref/IMG_2282.jpg) and [IMG_2297](../../../public/photos-ref/IMG_2297.jpg) show the closed gate. [IMG_2637](../../../public/photos-ref/IMG_2637.jpg) and [IMG_2638](../../../public/photos-ref/IMG_2638.jpg) give promenade context. Existing estimates and access uncertainty remain. No new placement approval or finish grade.
- Before adding operation, confirm permission and obtain both approaches during operation, a close view of the latch and sill and the reverse view from the promenade. Preserve the separate mesh restriction. Shared loading and input remain with #572.

## Independent review

[Read the detached review](independent/README.md) · [Frame summary](independent/summary.json) · [Keyboard](independent/keys.json) · [Emulated touch](independent/touch.json)

| Approach | Original | Before | After with #714 | Stopped |
| --- | --- | --- | --- | --- |
| Turn | [IMG_2297](../../../public/photos-ref/IMG_2297.jpg) | [Midday](independent/before-wide-midday.jpg) | [Midday](independent/integrated-wide-midday.jpg) | [Inside](independent/keys-inside-front.jpg) |
| Promenade side | [IMG_2638](../../../public/photos-ref/IMG_2638.jpg) gives context only | [Golden](independent/before-outside-golden.jpg) | [Golden](independent/integrated-outside-golden.jpg) | [Outside](independent/touch-outside-front.jpg) |

The independent replay measured a 1.837 m jump both ways before the fix. The two gate approaches on 72b47c4 stayed within 0.21 m per frame. The verifier reached the mesh from both sides and returned along the apron. Touch was emulated. No physical phone timing claim.

## Regression checks

Run `npm run test:afterlight -- joins` and `node --test tests/coverage/walk.test.cjs`. Use `node docs/coverage/areas/paseo/probe.cjs --check` to validate the **historical** Paseo audit. [Walk run on 393e338](https://github.com/daveyboyc/villacana-venture/actions/runs/52391244997) covered ten directional joins and two gate returns. The tunnel search reached 87,812 Elena, 23,176 coast, 1,783 Eva and 3,598 Jorge samples. Only P2E behind the private Guillermo gate was excluded. This does not certify seamless travel across the other five joins.

Local typecheck, production build, placement, source and scene checks passed. Six known source failures remain, with no new or worse scene faults. The first local layout run timed out at the reference pin. Mesa with a longer timeout passed 21 two-way routes and 482 segments with no browser errors. A supplemental SwiftShader walk stopped before export. The independent captures above include the completed frame traces.

The independent verdict covers 72b47c4. Integrating #710 at f8f7d14 added Picasso X3 barrier and planting changes. The reviewed gate logic, coastal scene and patrol remained unchanged. See [#717](https://github.com/daveyboyc/villacana-venture/pull/717) for the final test revision and [#675](https://github.com/daveyboyc/villacana-venture/issues/675) for the production replay.
