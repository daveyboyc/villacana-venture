import { Group, InstancedMesh, Line, Matrix4, Mesh, Raycaster, Scene, Texture, Vector3, type Object3D } from "three";
import { addGregorioRestaurant } from "../../gregorio-restaurant";
import { addGregorioSurroundings } from "../../gregorio-surroundings";
import { plantModel, plantYaw, type SpriteKind, type SpritePlacement } from "../../sprites";
import { batchStatic } from "../../static-batch";
import data from "../../../data/gregorio_surroundings.json";
import { B0_OFFSET } from "../areas/X3/plan";

// Exterior context across Loira. Stay in Base metres until north-lanes-outdoors
// applies its offset. No new walking floor, entry point or access exception.
export async function addGregorio(stage: Scene, shared: Set<object>, terrain: Object3D[], existing: number[][]) {
  const site = new Scene();
  const plants = new Map<SpriteKind, SpritePlacement[]>();
  function collect(_: Scene, kind: SpriteKind, rows: SpritePlacement[]) {
    // Keep the five already inherited stems. The new lawns cover their roots.
    const extra = rows.filter(p => !existing.some(([x,z]) => x === p.x && z === p.z));
    plants.set(kind, [...plants.get(kind) ?? [], ...extra]);
  }
  addGregorioRestaurant(site, collect);
  addGregorioSurroundings(site, collect);
  const group = new Group();
  group.name = "gregorio-exterior";
  group.add(...site.children);
  group.updateMatrixWorld(true);
  const floors = [data.drivewayForecourt, data.swRaisedLawn, data.neLawnIsland, data.calleDeLaLuz]
    .map(f => group.getObjectByName(f.id)!);
  const ray = new Raycaster();
  ray.ray.direction.set(0, -1, 0);
  const models = await Promise.all([...plants.keys()].map(kind => plantModel(kind, kind !== "tree")));
  let i = 0;
  for (const [kind, rows] of plants) {
    const model = models[i++];
    if (!model) throw Error("Missing Gregorio model " + kind);
    const poses = rows.map(({x,z,scale = 1}) => {
      ray.ray.origin.set(x, 40, z);
      const floor = ray.intersectObjects(floors, false)[0];
      const ground = ray.intersectObjects(terrain, false)[0];
      const y = Math.max(floor?.point.y ?? -Infinity, (ground?.point.y ?? -Infinity) - B0_OFFSET);
      if (!isFinite(y)) throw Error("Missing Gregorio support " + [x,z]);
      return new Matrix4().makeRotationY(plantYaw(x,z)).scale(new Vector3(scale,scale,scale)).setPosition(x,y,z);
    });
    model.traverse(o => {
      if (!(o instanceof Mesh)) return;
      shared.add(o.geometry);
      const mesh = new InstancedMesh(o.geometry, o.material, rows.length);
      mesh.name = "gregorio-" + kind;
      poses.forEach((m,j) => mesh.setMatrixAt(j, new Matrix4().multiplyMatrices(m,o.matrixWorld)));
      group.add(mesh);
    });
  }

  // Skip the Inspect outline. Preserve extrusion groups intact (a partial
  // material batch would double-draw shared stone walls alongside the roofs).
  const outlines: Line[] = [];
  group.traverse(o => {
    if (o instanceof Line) outlines.push(o);
    if (o instanceof Mesh && Array.isArray(o.material)) o.userData.noBatch = true;
  });
  for (const line of outlines) line.removeFromParent();
  batchStatic(group);
  // Base and GLTF caches outlive region transitions. Bind MRT only on copies.
  const copies = new Map();
  group.traverse(o => {
    if (!(o instanceof Mesh)) return;
    const materials = [o.material].flat().map(m => {
      if (!copies.has(m)) {
        for (const value of Object.values(m)) if (value instanceof Texture) shared.add(value);
        copies.set(m, m.clone());
      }
      return copies.get(m);
    });
    o.material = Array.isArray(o.material) ? materials : materials[0];
  });
  stage.add(group);
}
