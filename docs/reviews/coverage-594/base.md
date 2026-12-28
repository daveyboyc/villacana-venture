# Base inventory after #593

The [summary](../../coverage/base/summary.json) comes from a fresh Chromium capture of Layout and Details at `6a0ca7f9`, an empty claim on production `4c5d650c`. The [export instructions](../../coverage/base/README.md) reproduce the scan. Use the Vite port of the same checkout. Run without a previous report so that the hash covers only the current scene.

The capture found 892 source features, 1,385 named records and 16,804 components. The 7,183 Layout and 1,008,360 Details instances agree with the original crossed-card capture. Comparing the complete exports after removing only timestamps and revision headers showed identical components, levels, bounds, authored records, gaps, findings and controls. The dependency digest changed. Four feature records now include [surfaces.ts](../../../src/pilot/render/materials/surfaces.ts), which imports [cervantes_garden_door.json](../../../data/cervantes_garden_door.json).

- `cervantes-garden-door`
- `cervantes-junction-east-planter`
- `cervantes-junction-north-bed`
- `cervantes-junction-north-patio`

## Checking both loader states

The [manifest](../../coverage/report/inventories.json) retains the two known banana loader states. Each key covers the full inventory, including the dependency digest. For the alternate 16,808-component state we calculated the expected key from the previously captured loaded models. This second key is a prediction from the reviewed geometry. No new observation of those models is implied.

1. Start with each original full capture. Remove `revision`, `base` and `timestamp`. Confirm the SHA-256 of the UTF-8 output of `JSON.stringify` matches its exact [old manifest key](https://github.com/daveyboyc/villacana-venture/blob/887b0b19/docs/coverage/report/inventories.json).
2. Compare the four `sourceInputs` lists against the fresh export. Each adds exactly `src/pilot/render/materials/surfaces.ts` in sorted order. Every other list must match. Substitute these lists and the fresh `inputDigest` only.
3. Hash the complete object again. For the 16,804-component state, the result must equal the independently captured fresh inventory key. For the loaded model state, retain both complete models, their component IDs and the original 1,008,364 Details instances. Verify the expected key against that state when observed again.

The validator still requires one exact inventory hash, matching counts, the current source inventory and current dependencies. An unknown variant requires investigation even if the totals agree. This review grants no physical matches or placement decisions.
