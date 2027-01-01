import { addGregorio } from "./gregorio";
import backdrop from "../../../data/backdrop.json";
import gregorio from "../../../data/gregorio_surroundings.json";
import { addLisaOutdoorDetails, lisaShopDetailsData as lisa } from "../../lisa-shop-details";
import { plantModel, plantYaw, type SpriteKind } from "../../sprites";
import { batchStatic } from "../../static-batch";
import { Raycaster, type Object3D, Group, InstancedMesh, Matrix4, Mesh, MeshStandardMaterial, Texture, Vector3, type Material, type Scene } from "three";
import { drapedPolygon } from "../areas/X3/ground";
import { MeshBuilder } from "../util/mesh";
import { siteY } from "../../terrain";
import { B0_OFFSET } from "../areas/X3/plan";
import { distToPolyline, type P2 } from "../util/geom";
import { buildHouses, pathFree } from "./houseBlock";

// These single-storey houses carry the four generated openings. Neither is in
// the pilot registry or X3's extrusion box. #789 already owns the patio side.
export function buildNorthHouses(stage: Scene, solids: P2[][], shared: Set<object>) {
  return buildHouses({
    id: "north-lanes",
    shells: ["6165502UF1366N_part1", "6265501UF1366N_part1"],
  }, stage, solids, shared);
}

// Follow X3's notched north edge and meet the flat B0 horizon west of it.
// Only the shoulder behind Juan Gris rises above the old plane. No new access.
export function buildNorthGround(stage: Scene, terrain: Material) {
  // Clip adjacent triangles to the same grid, including the steep court bank.
  const grid = new MeshBuilder();
  drapedPolygon(grid, ring, 1, northY);
  // X3's coarser road skirt drops below this bank. Close the four straight
  // returns at the exact metre vertices of the north grid, facing the road.
  for (let i = 1; i < x3Edge.length; i++) {
    const [ax, az] = x3Edge[i - 1], [bx, bz] = x3Edge[i];
    const steps = Math.hypot(bx - ax, bz - az);
    const dx = (bx - ax) / steps, dz = (bz - az) / steps;
    for (let j = 0; j < steps; j++) {
      const x = ax + j * dx, z = az + j * dz;
      const y = northY(x, z), next = northY(x + dx, z + dz);
      grid.quad([x, y, z], [x + dx, next, z + dz],
        [x + dx, next - 0.45, z + dz], [x, y - 0.45, z]);
    }
  }
  const surface = new Mesh(grid.build(), pathFree(terrain));
  surface.name = "north-lanes-ground";
  surface.receiveShadow = true;
  stage.add(surface);
}

const shoulder: P2[] = [[-145, -30], [-185, -30], [-191, -16], [-201, -11.5], [-220, -17], [-245, -12], [-250, -35]];
const x3Edge: P2[] = [[-49, -86], [-115, -86], [-115, -95], [-145, -95], [-145, -35]];
const ring: P2[] = [
  [-250, -35], [-250, -76], [-156, -76], [-156, -165], [-49, -165],
  ...x3Edge, ...shoulder.slice(0, -1),
];

function northY(x: number, z: number) {
  // Blend into the raised Base court beyond the existing X3 terrain.
  const lift = Math.min(1, Math.max(0, (-z - 95) / 2)) * 0.32;
  const y = siteY(x, z) - 0.1 + lift;
  if (z <= -35) return y;
  const t = Math.min(1, distToPolyline(x, z, shoulder) / 2);
  return t * y - (1 - t) * B0_OFFSET;
}

type Plant = { kind: SpriteKind; at: number[]; scale: number; source: string };

// Frozen source rows, not the centres of the canopy boxes in gaps.csv.
function northPlants(): Plant[] {
  const plants: Plant[] = [];
  for (const i of [42, 62, 74, 141, 249, 327, 365, 381, 426, 484, 527, 613, 670, 706, 756, 802]) {
    const [kind, x, z, scale] = backdrop.trees[i] as [SpriteKind, number, number, number, string];
    plants.push({ kind, at: [x, z], scale, source: "backdrop.json:trees/" + i });
  }
  for (const i of [0, 1, 9, 10, 11, 13, 14, 17, 18, 19, 20, 21, 22, 23, 24]) {
    const { kind, at, scale } = lisa.planting[i];
    // The estimated shop palm would intersect the west parapet of the X3 villa.
    const anchor = i === 0 ? [at[0] - 2.8, at[1]] : at;
    plants.push({ kind: kind as SpriteKind, at: anchor, scale, source: "lisa_shop_details.json:planting/" + i });
  }
  const { trees, palms } = gregorio.planting;
  for (const i of [0, 2]) plants.push({ ...trees[i], kind: "tree", source: "gregorio_surroundings.json:trees/" + i });
  for (const i of [1, 2, 3]) plants.push({ ...palms[i], kind: "palm", source: "gregorio_surroundings.json:palms/" + i });
  return plants;
}

export async function buildNorthOutdoors(stage: Scene, solids: P2[][], shared: Set<object>, x3: Object3D, terrain: Material, terrainY: (x: number, z: number) => number) {
  // X3 already has the photographed Bolivia villa (IMG_3125/3129). Its arch,
  // balcony and wall overlap the Base storefront. Keep its frontage intact.
  const garden = new Group();
  garden.name = "north-lanes-outdoors";
  garden.userData = { sourceId: lisa.id, confidence: lisa.trust, evidence: lisa.evidence };
  stage.add(garden);
  addLisaOutdoorDetails(garden);
  batchStatic(garden);

  // Resolve the actual Base models before binding the two-target shaders.
  // An asynchronous sprite swap after mount would bypass the material binder.
  // X3 drops its ground beside roads. Seat each instance once on its actual
  // triangle, converting the hit back to Base metres before the family offset.
  const surfaces = x3.children.filter(o => o instanceof Mesh && o.material === terrain);
  const ground = x3.getObjectByName("north-lanes-ground");
  if (ground) surfaces.push(ground);
  for (const mesh of surfaces) mesh.updateWorldMatrix(true, false);
  const ray = new Raycaster();
  ray.ray.direction.set(0, -1, 0);
  const plants = northPlants().map(p => {
    const [x, z] = p.at;
    ray.ray.origin.set(x, 40, z);
    const hit = ray.intersectObjects(surfaces, false)[0];
    return { ...p, y: hit ? hit.point.y - B0_OFFSET : northY(x, z) };
  });
  const kinds = [...new Set(plants.map(p => p.kind))];
  const models = await Promise.all(kinds.map(kind => plantModel(kind, kind !== "tree")));
  for (const [i, kind] of kinds.entries()) {
    const model = models[i];
    if (!model) throw Error("Missing north-lanes model " + kind);
    const rows = plants.filter(p => p.kind === kind);
    model.traverse(o => {
      if (!(o instanceof Mesh)) return;
      shared.add(o.geometry);
      const mesh = new InstancedMesh(o.geometry, o.material, rows.length);
      mesh.name = "plant:" + kind;
      mesh.userData = { sources: rows.map(p => p.source), confidence: "estimated" };
      rows.forEach(({ at: [x, z], scale, y }, index) => {
        const m = new Matrix4().makeRotationY(plantYaw(x, z)).scale(new Vector3(scale, scale, scale));
        m.setPosition(x, y, z);
        mesh.setMatrixAt(index, m.multiply(o.matrixWorld));
      });
      stage.add(mesh);
    });
  }

  // Both renderers cache their materials. Only bind and dispose local copies.
  const copies = new Map<MeshStandardMaterial, MeshStandardMaterial>();
  stage.traverse(o => {
    if (!(o instanceof Mesh)) return;
    const original = o.material;
    if (!(original instanceof MeshStandardMaterial)) throw Error("Unexpected outdoor material");
    if (!copies.has(original)) {
      const local = original.clone();
      for (const value of Object.values(local)) if (value instanceof Texture) shared.add(value);
      local.onBeforeCompile = shader => {
        shader.fragmentShader = shader.fragmentShader.replace("#include <lights_fragment_end>",
          "#include <lights_fragment_end>\nreflectedLight.indirectDiffuse += diffuseColor.rgb * vec3(0.36,0.38,0.42);");
      };
      copies.set(original, local);
    }
    o.material = copies.get(original)!;
  });
  await addGregorio(stage, shared, surfaces, plants.filter(p => p.source.startsWith("gregorio_")).map(p => p.at), solids, terrainY);
}
