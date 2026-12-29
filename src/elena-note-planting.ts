import { portalHedge, portalShoot } from "./elena-portal-profile";
import * as THREE from "three";
import north from "../data/elena_north.json";
import { Foliage, looseShrub, seeded } from "./clipped-plants";
import { pointInRing } from "./geom";
import { frameFrom, toLocal, toWorld } from "./pilot/util/geom";
import { siteY } from "./terrain";
import type { Vec2 } from "./types";

type Planter = { id: string; ring: Vec2[]; height: number };
const { from, to } = north.lane;
const lane = frameFrom(from as Vec2, [to[0] - from[0], to[1] - from[1]]);
const angle = -Math.atan2(lane.az, lane.ax);
const centre = (box: Planter) => box.ring.reduce<Vec2>((a, p) =>
  [a[0] + p[0] / box.ring.length, a[1] + p[1] / box.ring.length], [0, 0]);

function place(scene: THREE.Scene, plant: THREE.Object3D, name: string, [x, z]: Vec2, y: number) {
  plant.name = name;
  plant.position.set(x, siteY(x, z) + y, z);
  plant.rotation.y = angle;
  plant.traverse(child => { child.userData.noDrape = true; });
  scene.add(plant);
}

function shrub(seed: number, width: number, depth: number, height: number) {
  return looseShrub({ width, depth, height, seed, leaf: "glossy", leafSize: [0.058, 0.042], stems: 4,
    greens: seed % 3 ? ["#38562a", "#4a6a31", "#638448"] : ["#5c7840", "#8d9844", "#c9c56a"] });
}

// IMG_2198 and IMG_2201. Keep the two mapped boxes. A recessed soil surface
// and real foliage replace the solid white tops and flat oleander sprites.
export function addWhitePlanters(scene: THREE.Scene, boxes: Planter[], plaster: THREE.Material, soil: THREE.Material) {
  boxes.forEach((box, i) => {
    const at = centre(box);
    const polygon = (scale: number) => box.ring.map(([x, z]) => new THREE.Vector2(
      at[0] + (x - at[0]) * scale, -at[1] - (z - at[1]) * scale));
    const shape = new THREE.Shape(polygon(1));
    const opening = polygon(0.76);
    shape.holes.push(new THREE.Path(opening));
    const body = new THREE.Mesh(new THREE.ExtrudeGeometry(shape, { depth: box.height, bevelEnabled: false }).rotateX(-Math.PI / 2), plaster);
    const earth = new THREE.Mesh(new THREE.ShapeGeometry(new THREE.Shape(opening)).rotateX(-Math.PI / 2), soil);
    body.name = box.id;
    earth.name = box.id + "-soil";
    body.position.y = siteY(...at);
    earth.position.y = body.position.y + box.height - 0.045;
    body.userData.noDrape = earth.userData.noDrape = true;
    body.castShadow = body.receiveShadow = earth.receiveShadow = true;
    scene.add(body, earth);
    if (!scene.userData.layoutOnly) place(scene, shrub(2198 + i, 0.57, 0.5, 0.39), box.id + "-plant", at, box.height - 0.05);
  });
}

// Match the trained cane at station 28.28 in Afterlight's addElenaGrilleClimber.
// IMG_2461 and IMG_2971 show wood branching alongside the grille. The exact
// height and spread are provisional. The lower fork stays beside the jamb.
function trainedCane(seed: number) {
  const random = seeded(seed), plant = new Foliage(random);
  const bark = new THREE.MeshStandardMaterial({ color: "#665440", roughness: 1 });
  const fork = new THREE.Vector3(0.05, 0.805, 0.045);
  const branch = (points: THREE.Vector3[], radius: number, shoots: boolean) => {
    const path = new THREE.CatmullRomCurve3(points);
    const stem = new THREE.Mesh(new THREE.TubeGeometry(path, 18, radius, 6), bark);
    stem.castShadow = true;
    plant.add(stem);
    if (shoots) for (let i = 0; i < 50; i++) {
      const p = path.getPoint(0.15 + random() * 0.85);
      const dir = new THREE.Vector3(random() - 0.5, random() - 0.3, -random());
      plant.leafAlong("glossy", p, dir, new THREE.Vector3(0, 1, 0), [0.072, 0.047],
        new THREE.Color(random() > 0.5 ? "#416229" : "#668242"));
    }
  };
  const v = (s: number, h: number, c: number) => new THREE.Vector3(s, h, c);
  branch([v(0, -0.05, 0), v(0.01, 0.3, 0.04), v(0.03, 0.63, 0.06), fork], 0.043, false);
  branch([fork, v(0.15, 1.01, 0.01), v(0.18, 1.36, -0.05), v(0.07, 1.87, 0.02)], 0.024, true);
  branch([fork, v(-0.08, 1.02, 0.04), v(-0.28, 1.08, 0.02), v(-0.49, 1.21, -0.04)], 0.02, true);
  branch([v(0.18, 1.36, -0.05), v(-0.08, 1.76, 0.02), v(-0.47, 2.21, -0.02)], 0.015, true);
  return plant.build("trained-cane");
}

export function addLowerBedPlants(scene: THREE.Scene, bed: { id: string; ring: Vec2[]; kerb: number }, boxes: Planter[]) {
  const guard = scene.userData.decorationClearance as ((x: number, z: number, r: number) => boolean) | undefined;
  const soil = bed.kerb - 0.04;
  const obstacles = boxes.map(box => toLocal(lane, ...centre(box))[0]);
  const stations = bed.ring.map(p => toLocal(lane, ...p)[0]);
  const lo = Math.min(...stations), hi = Math.max(...stations);
  // IMG_2686 and IMG_2201. The shrub line breaks at both white boxes.
  const count = Math.round((hi - lo) / 0.75);
  for (let i = 0; i < count; i++) {
    const s = lo + (i + 0.5) * (hi - lo) / count;
    if (obstacles.some(p => Math.abs(p - s) < 0.63)) continue;
    const p = toWorld(lane, s, 1.29 + 0.035 * Math.sin(i * 2));
    if (!pointInRing(...p, bed.ring) || (guard && !guard(...p, 0.45))) continue;
    place(scene, shrub(2686 + i, 0.79, 0.56, 0.46 + 0.06 * Math.cos(i * 2)), bed.id + "-shrub-" + i, p, soil);
  }
  const root = toWorld(lane, 28.28, 1.83);
  if (!guard || guard(...root, 0.52)) place(scene, trainedCane(2461), bed.id + "-cane", root, soil);
}

// IMG_2974. Keep the first shrub leading into the return. The tapered
// section shares Afterlight's roots and spray profile, with cheaper Base
// leaf cards and one instanced bark batch. Density and colour estimated.
export function addPortalReturn(scene: THREE.Scene, soil: number) {
  const guard = scene.userData.decorationClearance as ((x: number, z: number, r: number) => boolean) | undefined;
  const lead = toWorld(lane, 18.19, 1.32 - .34 * (18.19 - 18.55));
  if (!guard || guard(...lead, .35)) place(scene, shrub(2974, .59, .44, .4), "elena-north-portal-shrub-0", lead, soil);

  const roots = portalHedge.filter(({ s, c }) => !guard || guard(...toWorld(lane, s, c), .24));
  if (!roots.length) return;
  const origin = roots[0];
  const pos = (s: number, c: number, y: number) => new THREE.Vector3(s - origin.s, y - soil, c - origin.c);
  const random = seeded(2974), hedge = new Foliage(random);
  const wood = new THREE.InstancedMesh(new THREE.CylinderGeometry(.5, 1, 1, 5, 1, true),
    new THREE.MeshStandardMaterial({ color: "#5b4a38", roughness: 1 }), roots.length * 12);
  const up = new THREE.Vector3(0, 1, 0);
  let index = 0;
  function stem(a: THREE.Vector3, b: THREE.Vector3, radius: number) {
    const axis = b.clone().sub(a);
    const scale = new THREE.Vector3(radius, axis.length(), radius);
    const turn = new THREE.Quaternion().setFromUnitVectors(up, axis.normalize());
    wood.setMatrixAt(index++, new THREE.Matrix4().compose(a.clone().lerp(b, .5), turn, scale));
  }
  for (const { s, c } of roots) {
    const root = pos(s, c, soil - .025), fork = pos(s, c, .35 + random() * .09);
    stem(root, fork, .016);
    for (let j = 0; j < 11; j++) {
      const start = root.clone().lerp(fork, .35 + .065 * j);
      const end = pos(...portalShoot(s, c, j, random));
      stem(start, end, .007);
      for (let k = 0; k < 7; k++) {
        const bud = start.clone().lerp(end, .16 + .14 * k);
        const angle = k * 2.4 + random() * .5;
        const normal = new THREE.Vector3(Math.cos(angle), random() - .24, Math.sin(angle));
        const length = .068 + .038 * random();
        const tint = new THREE.Color(.066, .147, .031).multiplyScalar(.58 + random() * .83);
        hedge.leaf("glossy", bud, normal, [length, length * .75], tint);
      }
    }
  }
  wood.castShadow = true;
  hedge.add(wood);
  place(scene, hedge.build("portal-hedge"), "elena-north-portal-shrub-return", toWorld(lane, origin.s, origin.c), soil);
}
