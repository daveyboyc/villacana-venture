/** Vite browser fixture for CPU-only measurements. Build the actual collision
 * maps without compiling four sets of shaders on a software GPU. */
import { Scene } from "three";
import { extendGround } from "../src/pilot/baseGround";
import { PRESETS } from "../src/pilot/config";
import { HEROES } from "../src/pilot/area";
import { buildWorld } from "../src/pilot/scene/world";
import type { RegionId } from "../src/pilot/joins";

export async function measureWorld(region: RegionId) {
  const scene = new Scene();
  const world = await ({
    elena: () => buildWorld(scene, () => {}, PRESETS.performance),
    eva: async () => (await import("../src/pilot/areas/E2")).buildEva(scene),
    jorge: async () => (await import("../src/pilot/areas/J2")).buildJorge(scene),
    coast: async () => (await import("../src/pilot/areas/P2")).buildCoast(scene),
  })[region]();
  await extendGround(region, world);
  return { world, region, player: HEROES[0] };
}
