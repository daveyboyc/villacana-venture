import { Group, InstancedMesh, Raycaster, Vector3, type Scene } from "three";
import backdrop from "../../../data/backdrop.json";
import { centroid } from "../../geom";
import { scatterPoint } from "../../mesh-kit";
import { addSprites, type SpriteKind, type SpritePlacement } from "../../sprites";
import type { Skeleton } from "../../types";

// Only these data/backdrop.json anchors belong to the two beach areas in
// gaps.csv. CSV centres describe model bounds, not the feet of the trees.
const barraka = [
  [-291.8, 313.1], [-289.8, 278.1], [-292.8, 321.1], [-284.8, 320.1],
  [-277.8, 280.1], [-283.8, 280.1], [-296.8, 328.1], [-295.8, 307.1], [-278.8, 317.1],
];
const paseo = [[88.2, 30.1], [73.2, 48.1], [69.2, 53.1], [93.2, 21.1]];

// Use actual loaded triangles, including P2's lifted hinterland. No new
// ground or access. Keep the instanced GLTF and cached textures across visits.
function planting(stage: Scene, shared: Set<object>, group: Group, names: string[]) {
  group.updateMatrixWorld(true);
  const surfaces = names.map(name => group.getObjectByName(name)!);
  const ray = new Raycaster(new Vector3(), new Vector3(0, -1, 0));
  const pending: Promise<void>[] = [];
  return {
    height(x: number, z: number) {
      ray.ray.origin.set(x, 25, z);
      return ray.intersectObjects(surfaces, false)[0]?.point.y;
    },
    add(kind: SpriteKind, places: SpritePlacement[], far = false) {
      addSprites(stage, kind, places, { far, pending });
    },
    async finish(source: string) {
      await Promise.all(pending);
      const trees = new Group();
      trees.name = source;
      trees.userData.confidence = "inferred";
      // E2 is rotated into lane coordinates. Base emits world coordinates.
      trees.applyMatrix4(group.matrix.clone().invert());
      for (const mesh of stage.children.slice()) {
        if (!(mesh instanceof InstancedMesh)) continue;
        if (mesh.name) {
          shared.add(mesh.geometry);
          shared.add(mesh.material);
        } else if (mesh.material.map) shared.add(mesh.material.map);
        trees.add(mesh);
      }
      if (trees.children.length) stage.add(trees);
    },
  };
}

export async function backdropTrees(stage: Scene, shared: Set<object>, group: Group, seaY: number, pools: Skeleton["pools"]) {
  const plants = planting(stage, shared, group, ["paseo-inland-ground", "coastal-land-backdrop", "barraka-beach-sand"]);
  const courts = pools.map(p => centroid(p.ring));
  const batches = new Map<string, { kind: SpriteKind; far: boolean; places: SpritePlacement[] }>();
  for (const [x, z] of [...barraka, ...paseo]) {
    const tree = backdrop.trees.find(t => t[1] === x && t[2] === z);
    if (!tree) throw Error("Missing Base tree " + [x, z]);
    const y = plants.height(x, z);
    // Five western positions currently hit submerged sand. Leave those
    // unresolved rather than put trunks in open water or move the shoreline.
    if (y === undefined || y <= seaY) continue;
    const kind = tree[0] as SpriteKind;
    const far = kind === "palm" || !courts.some(c => Math.hypot(c.x - x, c.z - z) < 85);
    const key = kind + far;
    if (!batches.has(key)) batches.set(key, { kind, far, places: [] });
    batches.get(key)!.places.push({ x, y, z, scale: Number(tree[3]) });
  }
  for (const { kind, far, places } of batches.values()) plants.add(kind, places, far);
  await plants.finish("coast-backdrop-trees");
}

export async function laneTrees(stage: Scene, shared: Set<object>, group: Group, ground: string, pools: Skeleton["pools"]) {
  const plants = planting(stage, shared, group, [ground]);
  // Four selected cells of the whole-resort scatter in slice-ground.ts.
  // Preserve the repeated additions used by Base before hashing each cell.
  const courts = pools.map(p => centroid(p.ring));
  const centre = centroid(courts.map(c => [c.x, c.z]));
  const radius = 95 + Math.max(...courts.map(c => Math.hypot(c.x - centre.x, c.z - centre.z)));
  function cell(origin: number, i: number) {
    let value = origin - radius;
    for (let j = 0; j < i; j++) value += 3.6;
    return value;
  }
  const places = [];
  for (const [i, j] of [[58, 67], [62, 64], [59, 58], [59, 67]]) {
    const p = scatterPoint(cell(centre.x, i), cell(centre.z, j), 3.6);
    const y = plants.height(p.x, p.z);
    if (y !== undefined) places.push({ ...p, y });
  }
  plants.add("tree", places);
  await plants.finish("seaward-lane-trees");
}
