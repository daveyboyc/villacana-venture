import { Box3, Group, InstancedMesh, Mesh, Object3D, PlaneGeometry, Texture, type Material, MeshStandardMaterial, type Scene, Vector3 } from "three";
import backdrop from "../../../data/backdrop.json";
import { loadCatalogGlb } from "../../assets/catalog";
import front from "../../../data/dali_frontages.json";
import { addDaliCars } from "../../dali-car-park-details";
import { addDaliDoors, addDaliFrontages, addDaliPlanterPlants, addDaliStripPlants, daliFrontageRings } from "../../dali-frontages";
import layout from "../../../data/dali_cervantes.json";
import street from "../../../data/dali_street.json";
import { addBoundaryFences, barrierRings } from "../../boundaries";
import { addDaliHedge, addDaliPlinth, daliDressedFence, daliOutward } from "../../dali-street";
import { surfaceTexture } from "../../materials";
import { batchStatic } from "../../static-batch";
import { siteY } from "../../terrain";
import type { Boundary } from "../../types";
import { daliWalk, grade, local, road, street as atStreet, stripSurface } from "../areas/D2/plan";
import type { P2 } from "../util/geom";

// The Base asphalt sits 0.272 m above its terrain. Match D2 at the kerb,
// falling back to the lawn beyond the ends of the authored asphalt.
function ground(x: number, z: number) {
  const [s] = local(x, z);
  const blend = Math.max(0, Math.min(1, (s + 73) / 3, (108 - s) / 3));
  return -0.12 + (grade(s) - 0.272 + 0.12) * blend;
}

export function buildDaliFence(stage: Scene, solids: P2[][], shared: Set<object>) {
  const fence = layout.barriers.find(b => b.id === street.fence.barrierId) as Boundary;
  if (!fence?.solid) throw Error("Missing solid Dalí boundary");
  const points = daliDressedFence();
  const line = new Group();
  line.name = fence.id;
  line.userData = { sourceId: fence.id, source: "data/dali_cervantes.json",
    evidence: street.fence.evidence, confidence: "estimated", access: "restricted" };
  stage.add(line);
  addBoundaryFences(stage, [fence], ground);
  for (const mesh of [...stage.children]) {
    if (!(mesh instanceof Mesh)) continue;
    mesh.name = fence.id + (mesh.geometry.type === "PlaneGeometry" ? "-wire" : "-post");
    line.add(mesh);
  }
  const base = new Group();
  line.add(base);
  addDaliPlinth(base, points);
  for (const mesh of base.children as Mesh[]) {
    const pos = mesh.geometry.getAttribute("position");
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i), z = pos.getZ(i);
      const lift = pos.getY(i) - siteY(x, z);
      // Close the exposed edge where D2 ends over its lower backing.
      pos.setY(i, lift < 0.25 ? -0.3 : ground(x, z) + lift);
    }
    mesh.geometry.computeVertexNormals();
  }
  addDaliHedge(line, points, (x, z) => !daliWalk(x, z));
  const hedge = line.getObjectByName(street.hedge.id)!;
  for (const piece of hedge.children) {
    const { x, z } = piece.position;
    const top = ground(x, z) + street.hedge.base + street.hedge.height;
    piece.scale.y = (top + 0.3) / street.hedge.height;
    piece.position.y = (top - 0.3) / 2;
  }
  light(line, shared);
  const thickness = street.fence.plinthThickness;
  solids.push(...barrierRings([{ ...fence, thickness }]));
  // #791 makes the outside accessible too. Block the planted side through
  // the back of the hedge, without widening the fence into the public aisle.
  const depth = street.hedge.outward + street.hedge.depth / 2;
  for (let i = 1; i < points.length; i++) {
    const a = points[i - 1], b = points[i];
    const [ox, oz] = daliOutward(a, b);
    const back = ([x, z]: P2): P2 => [x + ox * depth, z + oz * depth];
    solids.push([a, b, back(b), back(a)]);
  }
  // Segment rectangles alone exclude their end lines and leave wedges at turns.
  closeJoints(solids, points, thickness);
  batchStatic(line);
}

function closeJoints(solids: P2[][], points: number[][], thickness: number) {
  const r = thickness / 2;
  for (const [x, z] of points) {
    solids.push([[x-r,z-r],[x+r,z-r],[x+r,z+r],[x-r,z+r]]);
  }
}

// The pilot shader wrapper mutates materials. Isolate borrowed Base materials
// and keep the catalog's cached textures and geometries across region changes.
function light(root: Object3D, shared: Set<object>, borrowed = false) {
  const materials = new Map<Material, Material>();
  function lit(mat: Material) {
    if (materials.has(mat)) return materials.get(mat)!;
    const copy = borrowed ? mat.clone() : mat;
    for (const value of Object.values(copy)) if (value instanceof Texture) shared.add(value);
    if (copy instanceof MeshStandardMaterial) copy.onBeforeCompile = shader => {
      shader.fragmentShader = shader.fragmentShader.replace("#include <lights_fragment_end>",
        "#include <lights_fragment_end>\nreflectedLight.indirectDiffuse += diffuseColor.rgb * vec3(0.36,0.38,0.42);");
    };
    materials.set(mat, copy);
    return copy;
  }
  root.traverse(o => {
    if (!(o instanceof Mesh)) return;
    if (o instanceof InstancedMesh || (borrowed && o.geometry.type === "BufferGeometry")) shared.add(o.geometry);
    o.material = Array.isArray(o.material) ? o.material.map(lit) : lit(o.material);
  });
}

export async function buildDaliFront(stage: Scene, solids: P2[][], shared: Set<object>) {
  addDaliFrontages(stage);
  const walls = stage.getObjectByName(front.id) as Group;
  const cars = new Group();
  stage.add(cars);
  // Ring 1 is the paved Cervantes–Eva row. Other Base rows fall on D2 lawn.
  const pending: Promise<void>[] = [];
  addDaliCars(cars, 1, (x,z) => grade(local(x,z)[0]), pending);
  const models = [...addDaliDoors(walls), ...addDaliPlanterPlants(walls),
    ...addDaliStripPlants(walls, (x,z) => !daliWalk(x,z), stripSurface)];
  const loaded = await Promise.all([...models, ...pending]);
  light(stage, shared, true);
  if (loaded.includes(false)) throw Error("Missing Dalí garden model");
  for (const car of cars.children) {
    // Use the car's own axes for a tight footprint, not its diagonal world box.
    const yaw = car.rotation.y, center = car.position.clone();
    car.rotation.y = 0;
    car.position.set(0,0,0);
    const { min, max } = new Box3().setFromObject(car);
    car.position.copy(center);
    car.rotation.y = yaw;
    car.updateMatrix();
    solids.push([[min.x,min.z],[max.x,min.z],[max.x,max.z],[min.x,max.z]].map(([x,z]) => {
      const p = min.clone().set(x,0,z).applyMatrix4(car.matrix);
      return [p.x,p.z] as P2;
    }));
  }
  // Keep the stepped Base tops. Only extend the hidden foot to the flat D2
  // backing, so sightlines from the ends cannot see under a wall or planter.
  walls.traverse(o => {
    if (!(o instanceof Mesh) || !(o.name.endsWith("-box") || front.walls.some(w => o.name === w.id))) return;
    const height = o.geometry.parameters.height;
    const top = o.position.y + height / 2;
    o.scale.y = (top + 0.3) / height;
    o.position.y = (top - 0.3) / 2;
  });
  solids.push(...daliFrontageRings());
  for (const wall of front.walls) if (wall.solid) closeJoints(solids, wall.points, wall.thickness);
  // Private leaves fill only the four documented gaps. The shutter already
  // has a solid wall behind it. Never span the public Patricia opening.
  for (const door of front.details.wallDoors) {
    if (!door.modelPath.endsWith("/garden-wall-door.glb")) continue;
    const [x,z] = door.at, [nx,nz] = door.out;
    solids.push([[-1,-1],[1,-1],[1,1],[-1,1]].map(([u,v]) =>
      [x + u*nz*0.68 + v*nx*0.11, z - u*nx*0.68 + v*nz*0.11] as P2));
  }
  batchStatic(stage);
}

// Indices in data/backdrop.json, grouped by the Base far model. The probe
// checks these against the 102 exact Dalí anchors, independent of array order.
const screen = [
  ["umbrella_pine", "umbrella-pine", [10,32,35,46,78,180,206,212,268,357,372,418,455,467,526,553,584,695,746]],
  ["eucalyptus", "eucalyptus", [19,31,49,73,120,143,184,234,243,252,274,291,303,307,329,330,337,340,342,367,483,564,578,615,633,686,719]],
  ["tree", "broadleaf", [45,81,136,139,176,216,247,317,378,386,401,406,425,450,457,488,522,557,563,571,583,587,589,629,662,694,701,711,778]],
  ["palm", "palm", [133,157,170,221,238,284,385,395,439,452,458,495,550,558,559,565,605,676,697,704,714,726,777,786,792,803,809]],
] as const;

export async function buildDaliTrees(stage: Scene, _solids: P2[][], shared: Set<object>) {
  // Beyond D2's finite lawn some trunks would stand over the sky. Back just
  // the outer planting at a lower datum without adding a walkable surface.
  const lawn = new PlaneGeometry(256, 104).rotateX(-Math.PI / 2);
  const uv = lawn.getAttribute("uv");
  for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i)*32, uv.getY(i)*13);
  const ground = new Mesh(lawn, new MeshStandardMaterial({ color: "#829357", map: surfaceTexture("turf") }));
  const [x,z] = atStreet(39,-54);
  ground.position.set(x,-0.16,z);
  ground.rotation.y = -Math.atan2(road.az,road.ax);
  ground.receiveShadow = true;
  stage.add(ground);
  const models = await Promise.all(screen.map(([,name]) => loadCatalogGlb("/models/trees/" + name + "-far.glb")));
  screen.forEach(([kind, , indices], i) => {
    const model = models[i];
    if (!model) throw Error("Missing Base tree " + kind);
    const anchors = indices.map(index => {
      const [type, x, z, scale] = backdrop.trees[index] as [string, number, number, number, string];
      if (type !== kind) throw Error("Dalí backdrop changed at " + index);
      const tree = new Object3D();
      tree.position.set(x, -0.18, z);
      tree.scale.setScalar(scale);
      tree.updateMatrix();
      return tree.matrix;
    });
    model.traverse(o => {
      if (!(o instanceof Mesh)) return;
      const trees = new InstancedMesh(o.geometry, o.material, anchors.length);
      trees.name = "dali-backdrop-" + kind;
      trees.userData = { source: "data/backdrop.json", indices, confidence: "inferred" };
      // At aisle distance the far broadleaf's 2.96 m trunk ends below
      // its 3.34 m crown. Extend only the local bark to 4 m, before placing it.
      const part = o.matrixWorld.clone();
      if (kind === "tree" && o.material.name === "tree-bark") part.scale(new Vector3(1, 1.35, 1));
      anchors.forEach((matrix, j) => trees.setMatrixAt(j, matrix.clone().multiply(part)));
      stage.add(trees);
    });
  });
  light(stage, shared, true);
}
