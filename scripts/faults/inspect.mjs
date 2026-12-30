import { collect, contacts, clashes } from "./objects.mjs";
import { collision } from "./collision.mjs";
import { occupiedCells, survey } from "./grid.mjs";

export async function inspect(region, modern, full) {
  const T = await import("/node_modules/.vite/deps/three.js");
  const { Player } = await import("/src/pilot/camera/player.ts");
  let world, player;
  if (modern) {
    ({ world, player } = await (await import("/scripts/boundary_world.ts")).measureWorld(region));
  } else {
    // Historical Dalí builds predate #791 and its boundary fixture.
    if (full || !["elena", "coast"].includes(region)) throw Error("Missing boundary fixture");
    if (region === "coast") {
      const { buildCoast } = await import("/src/pilot/areas/P2/index.ts");
      world = await buildCoast(new T.Scene());
    } else {
      const { buildWorld } = await import("/src/pilot/scene/world.ts");
      const { PRESETS } = await import("/src/pilot/config.ts");
      world = await buildWorld(new T.Scene(), () => {}, PRESETS.performance);
    }
  }
  await world.base.mount();
  const faults = {};
  const fail = (rule, id, why) => {
    faults[region + " " + rule + " " + id] = why;
  };
  const { default: map } = await import("/public/map/skeleton.json");
  const data = collect(world.group, T, fail, map.buildings);
  if (!data.objects.length || !data.surfaces.length) throw Error("Empty object or floor inventory");
  const feet = contacts(data, T, fail);
  clashes(data.objects, fail);
  const { checks, ...stats } = await collision(world, Player, data.objects, fail);
  Object.assign(stats, { unload: checks.length, feet, trees: data.trees, objects: data.objects.length });
  console.log(region + " " + JSON.stringify(stats));
  const grid = full ? await survey(world, region, player) : undefined;
  if (grid) grid.occupied = occupiedCells(data.objects, world.terrainY ?? world.groundY);
  return { faults, stats, grid, checks, uncovered: data.uncovered };
}
