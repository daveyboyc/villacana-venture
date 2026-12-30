import * as THREE from "three";
import mainPoolLayout from "../../../../data/main_pool.json";
import { addFacadeKit, facadeKitWalls } from "../../../facade-kit";
import { pointInRing } from "../../../geom";
import { plainForOpenings } from "../../../plain-fronts";
import { PLAIN_LAWN_BUILDINGS } from "../../../main-pool-lawn";
import { protectedRoutes } from "../../../route-clearance";
import { SILVIA_CANOPY } from "../../../silvia-map";
import { addPorches } from "../../../slice-buildings";
import { frontWalls } from "../L3/fronts";
import type { Skeleton, SkeletonBuilding } from "../../../types";

/**
 * House fronts from the 3D model on context blocks that have no Afterlight finish yet: its doors,
 * shutters, balconies and porch roofs, placed by the same code and data (src/facade-kit.ts,
 * addPorches). Most are the model's generated openings; only walls in data/facade_kit.json are read
 * from photos. `datum` is the ground-floor level the block stands on here.
 */
export async function dressHouses(
  group: THREE.Group,
  map: Skeleton,
  blocks: SkeletonBuilding[],
  datum: (b: SkeletonBuilding) => number,
  authored?: ReadonlySet<string>,
  plainPorches = authored,
): Promise<void> {
  const houses = map.buildings.filter(
    (b) =>
      !b.passage &&
      b.id !== SILVIA_CANOPY &&
      !mainPoolLayout.terraceBuildingIds.includes(b.id) &&
      b.id !== map.seafront?.restaurant.buildingId,
  );
  // The same buildings the 3D model leaves plain stay plain here.
  const dress = blocks.filter((b) => houses.includes(b) && !PLAIN_LAWN_BUILDINGS.has(b.id));
  const walls = facadeKitWalls(dress, false);
  authored?.forEach(edge => walls.delete(edge));
  // IMG_2764/65. The pool-facing strip between part 7 and the east
  // corner carries the clubhouse glazing, not generated house shutters.
  if (group.name === "J2") walls.delete("6364501UF1366S_part5:19");
  for (const wall of frontWalls) walls.delete(wall); // photographed fronts, built in L3/fronts.ts
  for (const b of dress)
    b.ring.forEach(([ax, az], i) => {
      const [bx, bz] = b.ring[(i + 1) % b.ring.length];
      const length = Math.hypot(bx - ax, bz - az) || 1;
      const x = (ax + bx) / 2,
        z = (az + bz) / 2;
      let nx = (bz - az) / length,
        nz = -(bx - ax) / length;
      if (pointInRing(x + nx * 0.3, z + nz * 0.3, b.ring)) [nx, nz] = [-nx, -nz];
      if (plainForOpenings(x, z, nx, nz)) walls.delete(`${b.id}:${i}`);
    });

  // The kit asks the scene how high each house stands.
  const kit = new THREE.Scene();
  for (const b of dress) {
    const stand = new THREE.Object3D();
    stand.name = `building:${b.id}`;
    stand.position.y = datum(b);
    kit.add(stand);
  }
  await addFacadeKit(kit, houses, walls, map.floorHeight);

  // Porches are built at level zero, one house at a time, then joined into one mesh per material.
  const routes = map.boundaryReference ? protectedRoutes(map.boundaryReference) : [];
  const parts: { mesh: THREE.InstancedMesh; matrices: THREE.Matrix4[] }[] = [];
  for (const b of dress) {
    const stage = new THREE.Scene();
    stage.userData = { protectedRoutes: routes, layoutOnly: true }; // no climbers: planting is Afterlight's own
    addPorches(stage, houses, map.floorHeight, [b], plainPorches);
    const lift = new THREE.Matrix4().makeTranslation(0, datum(b), 0);
    stage.children.forEach((o, i) => {
      const mesh = o as THREE.InstancedMesh;
      const part = (parts[i] ??= { mesh, matrices: [] });
      for (let n = 0; n < mesh.count; n++) {
        const m = new THREE.Matrix4();
        mesh.getMatrixAt(n, m);
        part.matrices.push(m.premultiply(lift));
      }
    });
  }
  const fronts = new THREE.Group();
  fronts.name = "model-house-fronts";
  for (const { mesh, matrices } of parts) {
    if (!matrices.length) continue;
    const all = new THREE.InstancedMesh(mesh.geometry, mesh.material, matrices.length);
    matrices.forEach((m, n) => all.setMatrixAt(n, m));
    all.castShadow = mesh.castShadow;
    all.receiveShadow = true;
    all.name = "model-porch";
    fronts.add(all);
  }
  fronts.add(...kit.children.filter((o) => o.name === "facade-kit"));
  // The kit works in map coordinates; Eva's group is turned to its lane.
  group.updateMatrix();
  fronts.applyMatrix4(group.matrix.clone().invert());
  group.add(fronts);
}
