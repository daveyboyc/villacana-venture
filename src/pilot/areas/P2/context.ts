import { LOWER_POOL_Y, POOL_TERRACE_ID, poolTerraceRing } from "../../../pool-levels";
import * as THREE from "three";
import plan from "../../../../data/ground_plan_main_pool.json";
import { centroid } from "../../../geom";
import { outlineRing, surfaceGeometry } from "../../../smooth-path";
import { FRONT_BUILDINGS, frontGround, frontMassing, massingGeometry } from "../L3/fronts";
import { SOUTH_POOL_HOST } from "../../../south-pool-passage";
import type { Skeleton, Vec2 } from "../../../types";

export function addContext(
  stage: THREE.Scene,
  map: Skeleton,
  height: (x: number, z: number) => number,
) {
  // The reference hinterland is submerged for transparent shallows. Lift only
  // that inland backing above the opaque water to close distant sightlines.
  const land = stage.getObjectByName("coastal-land-backdrop") as THREE.Mesh;
  land.position.y = 0.85;
  land.material = new THREE.MeshStandardMaterial({
    color: 0x938668,
    side: THREE.DoubleSide,
  });
  const plaster = new THREE.MeshStandardMaterial({ color: 0xf7f1df });
  const frontPlaster = new THREE.MeshStandardMaterial({ color: 0xfff9ef, roughness: 0.94 }); // as the fronts themselves
  for (const b of map.buildings) {
    const { x, z } = centroid(b.ring);
    if (b.id === map.seafront?.restaurant.buildingId) continue; // B3 owns this shell
    if (!b.floors || x < -160 || x > 58 || z < 64 || z > 232) continue;
    const ring = (pts: Vec2[]) => pts.map(([u, v]) => new THREE.Vector2(u, -v));
    // Base cuts Enrique's flight out of the terrace. Extruding the full
    // registry block would put a house wall across the stairs (IMG_2777).
    const terrace = b.id === POOL_TERRACE_ID;
    const shape = new THREE.Shape(ring(terrace ? poolTerraceRing : b.ring));
    for (const hole of b.holes ?? [])
      shape.holes.push(new THREE.Path(ring(hole)));
    const block: THREE.Mesh = new THREE.Mesh(
      new THREE.ExtrudeGeometry(shape, {
        depth: map.floorHeight * b.floors + (terrace ? 0 : 2),
        bevelEnabled: false,
      }).rotateX(-Math.PI / 2),
      plaster,
    );
    block.name = b.id;
    block.position.y = terrace ? LOWER_POOL_Y : height(x, z) - 2;
    // Round the south pool the block follows the photographed roofs; its fronts are built in L3.
    if (FRONT_BUILDINGS.includes(b.id) && b.id !== SOUTH_POOL_HOST) {
      block.geometry = massingGeometry(frontMassing(b).solids, frontGround(b.id) - block.position.y);
      block.material = frontPlaster;
    }
    block.castShadow = block.receiveShadow = true;
    stage.add(block);
  }
  const patch = (id: string, ring: Vec2[], colour: number, lift: number) => {
    const mesh = new THREE.Mesh(
      surfaceGeometry([[ring]], height, lift, 4),
      new THREE.MeshStandardMaterial({ color: colour, roughness: 0.94 }),
    );
    mesh.name = id;
    mesh.receiveShadow = true;
    stage.add(mesh);
  };
  for (const id of [
    "lawn-pink-paths",
    "lawn-inner-path",
    "lawn-flagstone-apron",
  ]) {
    const s = plan.surfaces.find((s) => s.id === id)!;
    if (s.outline) patch(id, s.outline as Vec2[], 0xd7bba2, 0.024);
    else
      patch(
        id,
        outlineRing(s.lines![0].slice(0, 4) as Vec2[], s.width! / 2),
        0xb47863,
        0.01,
      );
  }
  const lane = map.streets.find((s) => s.id === "picasso-beach-lane")!;
  patch(
    "picasso-mouth",
    outlineRing(lane.points!.slice(-3), lane.width! / 2),
    0xb39c88,
    0.015,
  );
}
