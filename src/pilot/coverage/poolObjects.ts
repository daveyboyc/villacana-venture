import { Box3, Group, Mesh, MeshStandardMaterial, Texture, type Object3D, type Scene } from "three";
import backdrop from "../../../data/backdrop.json";
import { diningD } from "./poolFamilies";
import { skyFill } from "./picasso";
import { hash2d } from "../../mesh-kit";
import { frontageFurniture } from "../../north-pool-frontages";
import { plantModel, type SpriteKind } from "../../sprites";
import { batchStatic } from "../../static-batch";
import { siteY } from "../../terrain";
import type { P2 } from "../util/geom";
import type { BaseFamily } from "./baseLoader";

export function trunk(x: number, z: number, radius: number): P2[] {
  return Array.from({ length: 12 }, (_, i) =>
    [x + Math.cos(i * Math.PI / 6) * radius, z + Math.sin(i * Math.PI / 6) * radius]);
}

// Keep cached buffers and textures. Light a private material per region so
// binding a second render target never mutates a model in another scene.
export function place(parent: Object3D, shared: Set<object>, model: Object3D | null, id: string,
  x: number, y: number, z: number, turn: number, scale = 1) {
  if (!model) throw Error("Missing Base model for " + id);
  const root = model.clone();
  root.name = id;
  root.position.set(x, y, z);
  root.rotation.y = turn;
  root.scale.setScalar(scale);
  root.traverse(o => {
    if (!(o instanceof Mesh)) return;
    o.castShadow = o.receiveShadow = true;
    shared.add(o.geometry);
    const light = (mat: MeshStandardMaterial) => {
      const copy = mat.clone();
      if (copy instanceof MeshStandardMaterial) copy.onBeforeCompile = skyFill;
      for (const v of Object.values(copy)) if (v instanceof Texture) shared.add(v);
      return copy;
    };
    o.material = Array.isArray(o.material) ? o.material.map(light) : light(o.material);
  });
  parent.add(root);
}

export async function plant(parent: Object3D, shared: Set<object>, kind: SpriteKind, id: string,
  x: number, y: number, z: number, scale = 1, far = false) {
  const yaw = hash2d(x * 3.3, z * 1.9) * Math.PI;
  place(parent, shared, await plantModel(kind, far), id, x, y, z, yaw, scale);
}

export async function plantEva(lane: Group | undefined, stage: Scene, solids: P2[][], shared: Set<object>) {
  const trees = new Group();
  if (lane) {
    lane.updateMatrix();
    trees.applyMatrix4(lane.matrix.clone().invert());
  }
  stage.add(trees);
  // Base cover cells (62,51) and (63,51). Read back the planted feet and
  // scale, not the canopy bounds from the gap cameras. E2 grass is at -0.17.
  const cells = [
    [-73.77908697952229, 64.73080612735517, 0.993187],
    [-72.66434055233931, 64.7623330713842, 0.876864],
  ];
  for (const [i, [x, z, scale]] of cells.entries()) {
    await plant(trees, shared, "tree", "eva-tree-" + i, x, siteY(x, z), z, scale);
    solids.push(trunk(x, z, 0.36));
  }
}

function treeAt(kind: string, east: number, south: number) {
  const row = backdrop.trees.find(([k, x, z]) => k === kind && x === east && z === south);
  if (!row) throw Error("Missing " + kind + " anchor");
  return row.slice(1, 4) as number[];
}

export const pine: BaseFamily["build"] = async (stage, solids, shared) => {
  const [x, z, scale] = treeAt("umbrella_pine", 34.2, 32.1);
  await plant(stage, shared, "umbrella_pine", "main-pool-pine", x, siteY(x, z), z, scale);
  solids.push(trunk(x, z, 0.44));
};

export const northPorch: BaseFamily["build"] = async (stage, solids, shared) => {
  const dining = frontageFurniture(diningD);
  dining.position.y = 0; // NP1's level ground
  dining.updateMatrix();
  const bounds = new Box3().setFromObject(dining).expandByScalar(0.2);
  const { min, max } = bounds;
  solids.push([[min.x, min.z], [max.x, min.z], [max.x, max.z], [min.x, max.z]]);
  batchStatic(dining);
  dining.traverse(o => {
    if (o instanceof Mesh) o.material.onBeforeCompile = skyFill;
  });
  stage.add(dining);

  // The other IMG_2205 marker (-163.6,-13.6) is inside 6266601UF1366N_part4.
  const [x, z, scale] = treeAt("palm", -169.6, -10.4);
  await plant(stage, shared, "palm", "north-pool-palm", x, 0, z, scale, true);
  solids.push(trunk(x, z, 0.38));
};
