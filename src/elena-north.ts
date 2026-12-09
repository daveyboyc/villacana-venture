import * as THREE from "three";
import layout from "../data/elena_north.json";
import skeleton from "../public/map/skeleton.json";
import {elenaPavingTexture,applyElenaPavingUv} from "./elena-lane-paving";
import {groundElenaWall} from "./elena-wall-ground";
import { pointInRing } from "./geom";
import { looseShrub, wallClimber } from "./clipped-plants";
import cornerAxis from "../data/elena_north_corner.json";
import { plasterMaterial, surfaceTexture } from "./materials";
import { addSprites, type SpritePlacement } from "./sprites";
import type { Vec2 } from "./types";

/** Calle Elena north, traced from the 14 October roof photos (data/elena_north.json). */
const gateway = layout.gateway;
const walls = layout.walls.map((w) => ({ ...w, points: w.points as Vec2[], doors: w.doors.map((d) => ({ ...d, at: d.at as Vec2 })) }));
export const elenaNorthBeds = layout.beds.map((b) => ({ ...b, ring: b.ring as Vec2[] }));
export const elenaNorthPlanters = layout.planters.map((p) => ({ ...p, ring: p.ring as Vec2[] }));
export const elenaGardenPath = layout.gardenPath;
export const elenaVisiblePatioFloor = layout.frontPatioFloor;
export const elenaNorthReview = layout.review.ring as Vec2[];

export const inElenaNorthReview = (x: number, z: number): boolean => pointInRing(x, z, elenaNorthReview);

/** The two solid parts of the gateway wall, either side of the opening on the lane. */
export function gatewayParts(): { west: Vec2[]; east: Vec2[]; cross: Vec2; along: Vec2 } {
  const [a, b] = gateway.points as Vec2[], [la, lb] = [layout.lane.from, layout.lane.to] as Vec2[];
  const length = Math.hypot(b[0] - a[0], b[1] - a[1]), ux = (b[0] - a[0]) / length, uz = (b[1] - a[1]) / length;
  const t = ((a[0] - la[0]) * uz - (a[1] - la[1]) * ux) / ((lb[0] - la[0]) * uz - (lb[1] - la[1]) * ux);
  const cross: Vec2 = [la[0] + (lb[0] - la[0]) * t, la[1] + (lb[1] - la[1]) * t];
  const at = (o: number): Vec2 => [cross[0] + ux * o, cross[1] + uz * o];
  return { west: [a, at(gateway.opening[0])], east: [at(gateway.opening[1]), b], cross, along: [ux, uz] };
}

const strip = ([a, b]: Vec2[], thickness: number): Vec2[] => {
  const length = Math.hypot(b[0] - a[0], b[1] - a[1]), nx = ((b[1] - a[1]) / length) * thickness / 2, nz = (-(b[0] - a[0]) / length) * thickness / 2;
  return [[a[0] + nx, a[1] + nz], [b[0] + nx, b[1] + nz], [b[0] - nx, b[1] - nz], [a[0] - nx, a[1] - nz]];
};

/** Collision: the gateway either side of its opening, the patio wall and the raised beds. */
export function elenaNorthRings(): Vec2[][] {
  const { west, east } = gatewayParts();
  return [
    strip(west, gateway.thickness),
    strip(east, gateway.thickness),
    ...walls.flatMap((w) => w.points.slice(1).map((b, i) => strip([w.points[i], b], w.thickness))),
    ...elenaNorthBeds.map((b) => b.ring),
    ...elenaNorthPlanters.map((p) => p.ring),
  ];
}

/** A straight box between two plan points, standing on the ground. */
function slab(a: Vec2, b: Vec2, height: number, thickness: number, material: THREE.Material, y = 0): THREE.Mesh {
  const length = Math.hypot(b[0] - a[0], b[1] - a[1]);
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(length, height, thickness), material);
  mesh.position.set((a[0] + b[0]) / 2, y + height / 2, (a[1] + b[1]) / 2);
  mesh.rotation.y = -Math.atan2(b[1] - a[1], b[0] - a[0]);
  mesh.castShadow = mesh.receiveShadow = true;
  return mesh;
}

/** A plain wall with a slightly wider white coping, as on the photographed garden walls. */
function wall(scene: THREE.Scene, a: Vec2, b: Vec2, height: number, thickness: number, plaster: THREE.Material, name: string): void {
  const body = slab(a, b, height - 0.05, thickness, plaster);
  const cap = slab(a, b, 0.05, thickness + 0.06, plaster, height - 0.05);
  body.name = cap.name = name;
  scene.add(groundElenaWall(body), groundElenaWall(cap));
}

/** A closed brown timber door drawn on one face of a wall. */
function door(scene: THREE.Scene, at: Vec2, along: Vec2, side: number, thickness: number, width: number, height: number, material: THREE.Material): void {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(width, height, 0.04), material);
  mesh.position.set(at[0] - along[1] * side * (thickness / 2 + 0.02), height / 2 + 0.02, at[1] + along[0] * side * (thickness / 2 + 0.02));
  mesh.rotation.y = -Math.atan2(along[1], along[0]);
  mesh.name = "elena-timber-door";
  scene.add(groundElenaWall(mesh,at));
}

/** The door heads rise above the ordinary wall with a shallow curved coping. */
function doorHead(scene:THREE.Scene,at:Vec2,along:Vec2,width:number,height:number,thickness:number,plaster:THREE.Material,name:string):void {
  const half=width/2+.10,spring=height+.08,rise=.14;
  const shape=new THREE.Shape();shape.moveTo(-half,0);shape.lineTo(-half,spring);
  shape.quadraticCurveTo(0,spring+rise*2,half,spring);shape.lineTo(half,0);shape.closePath();
  const cap=new THREE.Shape();cap.moveTo(-half-.04,spring);cap.quadraticCurveTo(0,spring+rise*2,half+.04,spring);
  cap.lineTo(half+.04,spring+.055);cap.quadraticCurveTo(0,spring+rise*2+.055,-half-.04,spring+.055);cap.closePath();
  for(const [profile,depth]of [[shape,thickness],[cap,thickness+.06]] as const){
    const mesh=new THREE.Mesh(new THREE.ExtrudeGeometry(profile,{depth,bevelEnabled:false,curveSegments:16}).translate(0,0,-depth/2),plaster);
    mesh.position.set(at[0],0,at[1]);mesh.rotation.y=-Math.atan2(along[1],along[0]);mesh.name=name;
    mesh.castShadow=mesh.receiveShadow=true;scene.add(groundElenaWall(mesh));
  }
}

export function addElenaNorth(scene: THREE.Scene): void {
  const plaster = plasterMaterial("#fffdf5");
  const timber = new THREE.MeshStandardMaterial({ color: "#6b4126", roughness: 0.85 });
  // Gateway: two wall pieces and an arched head over the opening (IMG_2363).
  const { west, east, cross, along } = gatewayParts();
  wall(scene, west[0], west[1], gateway.height, gateway.thickness, plaster, gateway.id);
  wall(scene, east[0], east[1], gateway.height, gateway.thickness, plaster, gateway.id);
  const half = (gateway.opening[1] - gateway.opening[0]) / 2, pier = 0.12;
  const head = new THREE.Shape();
  head.moveTo(-half - pier, gateway.archSpring);
  head.absellipse(0, gateway.archSpring, half, gateway.archCrown - gateway.archSpring, Math.PI, 0, true);
  head.lineTo(half + pier, gateway.archSpring);
  head.lineTo(half + pier, gateway.top);
  head.quadraticCurveTo(0, gateway.top + 0.18, -half - pier, gateway.top);
  head.closePath();
  const arch = new THREE.Mesh(new THREE.ExtrudeGeometry(head, { depth: gateway.thickness, bevelEnabled: false, curveSegments: 16 }).translate(0, 0, -gateway.thickness / 2), plaster);
  arch.position.set(cross[0], 0, cross[1]);
  arch.rotation.y = -Math.atan2(along[1], along[0]);
  arch.castShadow = arch.receiveShadow = true;
  arch.name = gateway.id;
  scene.add(groundElenaWall(arch));
  // The garden door in the gateway wall faces the private patio (south side).
  const doorAt: Vec2 = [cross[0] + along[0] * 1.9, cross[1] + along[1] * 1.9];
  door(scene, doorAt, along, 1, gateway.thickness, 0.9, 1.85, timber);

  for (const w of walls) {
    for (let i = 0; i < w.points.length - 1; i++) wall(scene, w.points[i], w.points[i + 1], w.height, w.thickness, plaster, w.id);
    const [a, b] = w.points, length = Math.hypot(b[0] - a[0], b[1] - a[1]), dir: Vec2 = [(b[0] - a[0]) / length, (b[1] - a[1]) / length];
    // Doors open onto the lane, on the wall's west face.
    for (const d of w.doors) {
      doorHead(scene,d.at,dir,d.width,d.height,w.thickness,plaster,w.id);
      door(scene, d.at, dir, 1, w.thickness, d.width, d.height, timber);
    }
  }

  // The north-facing return has a recessed dark window and projecting iron grille.
  // It remains solid: this small barred opening is not a pedestrian passage.
  const win = layout.gardenWindow, returnWall = walls.find(w => w.id === win.wall)!;
  const [wa, wb] = returnWall.points, wl = Math.hypot(wb[0] - wa[0], wb[1] - wa[1]);
  const wu: Vec2 = [(wb[0] - wa[0]) / wl, (wb[1] - wa[1]) / wl];
  const dark = new THREE.MeshStandardMaterial({ color: "#302924", roughness: 0.9 });
  const iron = new THREE.MeshStandardMaterial({ color: "#28332b", roughness: 0.8 });
  const windowFace = (offset: number, bottom: number, width: number, height: number, mat: THREE.Material, depth: number) => {
    const at: Vec2 = [win.at[0] + wu[0] * offset - wu[1] * depth, win.at[1] + wu[1] * offset + wu[0] * depth];
    const m = slab([at[0] - wu[0] * width / 2, at[1] - wu[1] * width / 2], [at[0] + wu[0] * width / 2, at[1] + wu[1] * width / 2], height, 0.025, mat, bottom);
    m.name = "elena-north-barred-window"; scene.add(groundElenaWall(m,win.at as Vec2));
  };
  windowFace(0, win.sill, win.width, win.height, dark, returnWall.thickness / 2 + 0.02);
  for (let i = 0; i <= 5; i++) windowFace(-win.width / 2 + win.width * i / 5, win.sill, 0.025, win.height, iron, returnWall.thickness / 2 + 0.12);
  for (const y of [win.sill, win.sill + 0.15, win.sill + win.height]) windowFace(0, y, win.width + 0.08, 0.025, iron, returnWall.thickness / 2 + 0.12);
  // Paving is a ground surface, not a collision ring. The terminal closed door
  // is solid with its wall; the two existing beds define the approach edges.
  const pathShape = new THREE.Shape(elenaGardenPath.ring.map(([x, z]) => new THREE.Vector2(x, -z)));
  const paving = new THREE.Mesh(new THREE.ShapeGeometry(pathShape).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ color: "#ffffff", map: elenaPavingTexture(), roughness: 1 }));
  const lane=skeleton.boundaryReference.roads.find(r=>r.id==="elena-north")!;
  applyElenaPavingUv(paving.geometry,{...lane,points:lane.points as Vec2[]});
  paving.position.y = 0.025; paving.receiveShadow = true; paving.name = elenaGardenPath.id; paving.userData.referenceSurface = true; scene.add(paving);

  // Only the bounded first patio exposed in IMG_2363. Its tile phase is independent
  // of the public lane; concealed patios behind the magnolia have no floor patch.
  const patio=elenaVisiblePatioFloor,patioShape=new THREE.Shape(patio.ring.map(([x,z])=>new THREE.Vector2(x,-z)));
  const patioMesh=new THREE.Mesh(new THREE.ShapeGeometry(patioShape).rotateX(-Math.PI/2),paving.material);
  const origin=patio.ring[0],a=lane.points[0],b=lane.points[1],length=Math.hypot(b[0]-a[0],b[1]-a[1]);
  applyElenaPavingUv(patioMesh.geometry,{width:lane.width,points:[origin as Vec2,[origin[0]+(b[0]-a[0])/length*20,origin[1]+(b[1]-a[1])/length*20]]});
  patioMesh.position.y=.035;patioMesh.name=patio.id;patioMesh.receiveShadow=true;
  scene.add(groundElenaWall(patioMesh));

  // Raised beds: a low white kerb all round, dark soil inside.
  const soil = new THREE.MeshStandardMaterial({ color: "#5a4433", roughness: 1 });
  const hedge = new THREE.MeshStandardMaterial({ color: "#3d6a34", map: surfaceTexture("turf"), roughness: 1 });
  for (const bed of elenaNorthBeds) {
    const shape = new THREE.Shape(bed.ring.map(([x, z]) => new THREE.Vector2(x, -z)));
    const top = new THREE.Mesh(new THREE.ShapeGeometry(shape).rotateX(-Math.PI / 2), soil);
    top.position.y = bed.kerb - 0.04;
    top.receiveShadow = true;
    top.name = bed.id;
    scene.add(top);
    bed.ring.forEach((a, i) => {
      const b = bed.ring[(i + 1) % bed.ring.length];
      const kerb = slab(a, b, bed.kerb, 0.14, plaster);
      kerb.name = bed.id;
      scene.add(kerb);
      // Clipped box hedge just inside the kerb (IMG_2199-2201); a detail, not a layout element.
      if (bed.hedgeBorder && !scene.userData.layoutOnly) {
        const c = bed.ring.reduce((s, p) => [s[0] + p[0] / bed.ring.length, s[1] + p[1] / bed.ring.length], [0, 0]);
        const inset = (p: Vec2): Vec2 => { const dx = c[0] - p[0], dz = c[1] - p[1], d = Math.hypot(dx, dz); return [p[0] + (dx / d) * 0.32, p[1] + (dz / d) * 0.32]; };
        scene.add(slab(inset(a), inset(b), bed.hedgeBorder, 0.38, hedge, bed.kerb - 0.04));
      }
    });
  }
  // Small white planter boxes against the west house front (IMG_2201).
  for (const box of elenaNorthPlanters) {
    const shape = new THREE.Shape(box.ring.map(([x, z]) => new THREE.Vector2(x, -z)));
    const mesh = new THREE.Mesh(new THREE.ExtrudeGeometry(shape, { depth: box.height, bevelEnabled: false }).rotateX(-Math.PI / 2), plaster);
    mesh.castShadow = mesh.receiveShadow = true;
    mesh.name = box.id;
    scene.add(mesh);
  }
  addElenaNorthPlanting(scene, west, east);
  addWestLowerBedDetail(scene);
}

/** Painted plants for the Details view, inside the beds and over the gateway. */
function addElenaNorthPlanting(scene: THREE.Scene, west: Vec2[], east: Vec2[]): void {
  const [la, lb] = [layout.lane.from, layout.lane.to] as Vec2[];
  const length = Math.hypot(lb[0] - la[0], lb[1] - la[1]), u: Vec2 = [(lb[0] - la[0]) / length, (lb[1] - la[1]) / length], n: Vec2 = [u[1], -u[0]];
  const lane = (s: number, o: number, y = 0, scale = 1): SpritePlacement => ({ x: la[0] + u[0] * s + n[0] * o, y, z: la[1] + u[1] * s + n[1] * o, scale });
  const span = (bed: (typeof elenaNorthBeds)[number]) => {
    const s = bed.ring.map(([x, z]) => (x - la[0]) * u[0] + (z - la[1]) * u[1]), o = bed.ring.map(([x, z]) => (x - la[0]) * n[0] + (z - la[1]) * n[1]);
    return { s0: Math.min(...s), s1: Math.max(...s), o0: Math.min(...o), o1: Math.max(...o) };
  };
  const magnolia: SpritePlacement[] = [], pollarded: SpritePlacement[] = [], strap: SpritePlacement[] = [], shrubs: SpritePlacement[] = [];
  for (const bed of elenaNorthBeds) {
    const { s0, s1, o0, o1 } = span(bed), y = bed.kerb - 0.04;
    if (bed.planting === "magnolia") {
      for (let s = s0 + 1.1; s < s1 - 0.6; s += 2.1) magnolia.push(lane(s, (o0 + o1) / 2 + 0.15, y, 0.85));
      for (let s = s0 + 0.35; s < s1 - 0.2; s += 0.55) strap.push(lane(s, o0 + 0.33, y, 0.9));
    } else if (bed.planting === "pollarded") {
      pollarded.push(lane((s0 + s1) / 2, (o0 + o1) / 2, y, 0.8));
      // Spider-plant-like strap leaves fill the hedged beds (IMG_2201).
      for (let s = s0 + 0.75; s < s1 - 0.6; s += 0.6) for (const o of [o0 + 0.75, o1 - 0.75]) strap.push(lane(s, o, y, 1.1));
    }
    // The west lower bed is loose shrubs and a trained climber, not the clipped hedge used on the east beds.
    else if (bed.planting !== "low") for (let s = s0 + 0.8; s < s1 - 0.4; s += 1.6) shrubs.push(lane(s, (o0 + o1) / 2 - 0.1, y, 0.6));
  }
  addSprites(scene, "magnolia", magnolia);
  addSprites(scene, "pollarded_tree", pollarded);
  addSprites(scene, "grass", strap);
  addSprites(scene, "hedge", shrubs);
  addSprites(scene, "oleander", elenaNorthPlanters.map((box) => {
    const c = box.ring.reduce((a, q) => [a[0] + q[0] / box.ring.length, a[1] + q[1] / box.ring.length], [0, 0]);
    return { x: c[0], y: box.height - 0.05, z: c[1], scale: 0.45 };
  }));
  // Bougainvillea spills over the gateway wall either side of the arch (IMG_2363).
  const over = (part: Vec2[], t: number): SpritePlacement => ({ x: part[0][0] + (part[1][0] - part[0][0]) * t, y: gateway.height - 0.5, z: part[0][1] + (part[1][1] - part[0][1]) * t, scale: 0.7 });
  addSprites(scene, "bougainvillea", [over(west, 0.3), over(east, 0.55)]);
}

/**
 * Show-details planting in the lower west bed: loose jade and euonymus in the soil, and a sparse
 * trained climber on the house wall under the barred windows. The kerb itself is Layout.
 * The stone shelf beside one window is photographed (IMG_2969, IMG_2970) and not placed.
 */
function addWestLowerBedDetail(scene: THREE.Scene): void {
  if (scene.userData.layoutOnly) return;
  const bed = elenaNorthBeds.find((b) => b.id === "elena-north-west-lower-bed");
  if (!bed) return;
  const guard = scene.userData.decorationClearance as ((x: number, z: number, r: number) => boolean) | undefined;
  const clear = (x: number, z: number, r: number) => !guard || guard(x, z, r);
  const axis = cornerAxis.axis;
  const origin = axis.origin as Vec2, along = axis.along as Vec2, right = axis.right as Vec2;
  const at = (s: number, o: number): Vec2 => [origin[0] + along[0] * s + right[0] * o, origin[1] + along[1] * s + right[1] * o];
  const frameOf = (p: Vec2): Vec2 => [(p[0] - origin[0]) * along[0] + (p[1] - origin[1]) * along[1], (p[0] - origin[0]) * right[0] + (p[1] - origin[1]) * right[1]];
  const y = bed.kerb - 0.04;
  const boxS = elenaNorthPlanters.map((box) => frameOf(box.ring.reduce((a, q) => [a[0] + q[0] / box.ring.length, a[1] + q[1] / box.ring.length] as Vec2, [0, 0] as Vec2))[0]);
  let seed = 2686;
  for (let s = 6.55; s < 15.0; s += 1.15) {
    if (boxS.some((b) => Math.abs(b - s) < 0.7)) continue;
    let o0 = Infinity, o1 = -Infinity;
    for (let o = -2.45; o <= -0.7; o += 0.04) {
      const p = at(s, o);
      if (pointInRing(p[0], p[1], bed.ring)) { o0 = Math.min(o0, o); o1 = Math.max(o1, o); }
    }
    if (!(o1 - o0 > 0.4)) continue;
    const p = at(s, (o0 + o1) / 2);
    if (!clear(p[0], p[1], 0.35)) continue;
    const pale = seed % 2 === 0;
    const shrub = looseShrub({
      width: 0.72, depth: 0.5, height: 0.55, seed: seed++, leaf: "glossy", leafSize: [0.06, 0.042], stems: 4,
      greens: pale ? ["#5c7840", "#8d9844", "#c9c56a"] : ["#3f5c30", "#4d6e36", "#5d7f40"],
    });
    shrub.position.set(p[0], y, p[1]);
    shrub.rotation.y = seed * 0.7;
    shrub.name = bed.id;
    shrub.traverse((o) => { o.userData.noDrape = true; });
    scene.add(shrub);
  }
  bed.ring.forEach((a, i) => {
    const b = bed.ring[(i + 1) % bed.ring.length];
    const fa = frameOf(a), fb = frameOf(b);
    if (fa[1] > -1.5 || fb[1] > -1.5) return;
    const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
    if (len < 0.8) return;
    const pieces = Math.max(1, Math.round(len / 1.3)), step = len / pieces;
    const ux = (b[0] - a[0]) / len, uz = (b[1] - a[1]) / len;
    for (let k = 0; k < pieces; k++) {
      let xx = ux, xz = uz, zx = -uz, zz = ux;
      if (zx * right[0] + zz * right[1] < 0) { xx = -xx; xz = -xz; zx = -zx; zz = -zz; }
      const start = xx === ux ? k : k + 1;
      const originPt: Vec2 = [a[0] + ux * step * start, a[1] + uz * step * start];
      const mid: Vec2 = [a[0] + ux * (step * k + step / 2), a[1] + uz * (step * k + step / 2)];
      if (!clear(mid[0], mid[1], Math.hypot(step, 0.28) / 2)) continue;
      const piece = wallClimber({ length: step, height: 2.05, depth: 0.28, seed: seed++, flowers: Math.round(step * 3), flowerColour: "#c46b8a", sparse: true });
      piece.position.set(originPt[0], y, originPt[1]);
      piece.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(new THREE.Vector3(xx, 0, xz), new THREE.Vector3(0, 1, 0), new THREE.Vector3(zx, 0, zz)));
      piece.name = bed.id + "-climber";
      piece.traverse((o) => { o.userData.noDrape = true; });
      scene.add(piece);
    }
  });
}
