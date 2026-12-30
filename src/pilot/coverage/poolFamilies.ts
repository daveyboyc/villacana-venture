import { treadFloor } from "../areas/P2/flight";
import north from "../../../data/north_pool_frontages.json";
import { smooth } from "../util/geom";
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

export const poolSteps: BaseFamily = {
  id: "enrique-steps", standardMaterials: true, floor: treadFloor,
  async build(...args) {
    const { steps } = await import("../areas/P2/steps");
    await steps(...args);
  },
};

export const clubhouse: BaseFamily = {
  id: "main-pool-clubhouse", standardMaterials: true,
  async build(...args) {
    const { poolFront } = await import("../areas/P2/clubhouse");
    await poolFront(...args);
  },
};

export const poolPine: BaseFamily = {
  id: "main-pool-pine", standardMaterials: true,
  async build(...args) {
    const { pine } = await import("./poolObjects");
    await pine(...args);
  },
};

export const mainFittings: BaseFamily = {
  id: "main-pool-fittings",
  async build(...args) {
    const { mainPool } = await import("./poolEdge");
    await mainPool(...args);
  },
};

export const shopFront = (world: Group): BaseFamily => ({
  id: "enrique-shop-front", standardMaterials: true,
  async build(...args) {
    const { enrique } = await import("./poolEdge");
    enrique(world, ...args);
  },
});

export const diningD = north.furniture.find(p => p.id === "np-porch-dining-d")!;

export const poolFamilies = (world: Group): BaseFamily[] => [
  evaTrees(), poolPine, mainFittings, clubhouse, poolSteps, shopFront(world),
  {
    id: "middle-pool-east-gate-detail", standardMaterials: true,
    async build(...args) {
      const { eastGate } = await import("../areas/MP2/eastGate");
      await eastGate(...args);
    },
  },
  {
    id: "north-pool-porch", standardMaterials: true,
    // The fallback patch is 35 mm below foot level. Its unadjusted survey
    // datum buries this set and the bottom of the door behind it by 1.3 m.
    floor(x, z, y) {
      const [u, v] = diningD.at;
      const t = smooth(2.6, 7, Math.hypot(x - u, z - v));
      return t === 1 ? y : 0.035 + (y - 0.035) * t;
    },
    async build(...args) {
      const { northPorch } = await import("./poolObjects");
      await northPorch(...args);
    },
  },
];
