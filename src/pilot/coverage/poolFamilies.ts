import type { Group } from "three";
import type { BaseFamily } from "./baseLoader";

// Eva's lawn straddles the E2/Elena handover. Keep the same two trunks and
// collision on both sides. Only E2 uses a rotated local frame.
export const evaTrees = (lane?: Group): BaseFamily => ({
  id: "eva-lawn-trees", standardMaterials: true,
  async build(...args) {
    const { plantEva } = await import("./poolObjects");
    await plantEva(lane, ...args);
  },
});

export const poolPine: BaseFamily = {
  id: "main-pool-pine", standardMaterials: true,
  async build(...args) {
    const { pine } = await import("./poolObjects");
    await pine(...args);
  },
};

export const poolFamilies: BaseFamily[] = [
  evaTrees(), poolPine,
  {
    id: "north-pool-porch", standardMaterials: true,
    async build(...args) {
      const { northPorch } = await import("./poolObjects");
      await northPorch(...args);
    },
  },
];
