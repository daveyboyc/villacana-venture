import * as THREE from "three";
import carPark from "../data/picasso_car_park.json";
import data from "../data/picasso_car_park_details.json";
import { barrierBollard } from "./car-park-barrier";
import { carParkCar, type CarStyle } from "./car-park-cars";
import { seeded } from "./clipped-plants";
import { plasterMaterial } from "./materials";
import { picassoWestLawnSections } from "./picasso-west-lawn";
import { tallPalm } from "./spiky-trees";
import { addSprites, type SpriteKind, type SpritePlacement } from "./sprites";
import { siteY } from "./terrain";
import type { Vec2 } from "./types";

/**
 * Show-details layer for the main (Picasso) car park (data/picasso_car_park_details.json):
 * round-island clipped hedge ring, tall palm, candelabra euphorbia and fan-palm clump;
 * six central-row palms in white concrete pits; raised west-lawn trees; south accessible-bay
 * wheelchair markings, sign post, bollard and bed planting; east roadside trees; and 12 parked
 * cars as scale references. Kept off Layout (queued in detailSteps in src/slice.ts).
 */
const PAVING = 0.27;
const ISLAND_BED_LIFT = 0.16; // matches picasso-car-park.ts: kerbHeight (0.18) - 0.02

type RowId = "west0" | "west1" | "centreWest" | "centreEast" | "south";
type RowFrame = { a: Vec2; ux: number; uz: number; nx: number; nz: number; length: number };

const NOSES: Record<string, Vec2> = { east: [1, 0], west: [-1, 0], north: [0, -1], south: [0, 1] };

/** Same per-row perpendicular normal math as src/boundaries.ts (lines 145-158). */
function rowFrame(points: Vec2[], nose: string): RowFrame {
  const [a, b] = points;
  const length = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
  const ux = (b[0] - a[0]) / length, uz = (b[1] - a[1]) / length;
  const [hx, hz] = NOSES[nose];
  let nx = uz, nz = -ux;
  if (nx * hx + nz * hz < 0) { nx = -nx; nz = -nz; }
  return { a, ux, uz, nx, nz, length };
}

function allRowFrames(): Record<RowId, RowFrame> {
  return {
    west0: rowFrame(carPark.westRows[0].points as Vec2[], carPark.westRows[0].nose),
    west1: rowFrame(carPark.westRows[1].points as Vec2[], carPark.westRows[1].nose),
    centreWest: rowFrame(carPark.centreRow.points as Vec2[], "west"),
    centreEast: rowFrame(carPark.centreRow.points as Vec2[], "east"),
    south: rowFrame(carPark.southRow.points as Vec2[], carPark.southRow.nose),
  };
}

function canvasTexture(w: number, h: number, paint: (g: CanvasRenderingContext2D) => void): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  paint(c.getContext("2d")!);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

/** International blue-and-white accessible parking symbol (asphalt decal and upright sign face). */
function wheelchairTexture(withBorder = true): THREE.CanvasTexture {
  return canvasTexture(256, 256, (g) => {
    g.fillStyle = "#1d5ba8";
    g.fillRect(0, 0, 256, 256);
    if (withBorder) {
      g.strokeStyle = "#f4f6f8";
      g.lineWidth = 14;
      g.strokeRect(12, 12, 232, 232);
    }
    g.strokeStyle = "#ffffff";
    g.fillStyle = "#ffffff";
    g.lineCap = "round";
    g.lineJoin = "round";
    // Head
    g.beginPath();
    g.arc(118, 66, 17, 0, Math.PI * 2);
    g.fill();
    // Torso, seat, leg and foot
    g.lineWidth = 16;
    g.beginPath();
    g.moveTo(118, 90);
    g.lineTo(122, 142);
    g.lineTo(166, 142);
    g.lineTo(182, 188);
    g.lineTo(198, 184);
    g.stroke();
    // Arm
    g.lineWidth = 13;
    g.beginPath();
    g.moveTo(120, 114);
    g.lineTo(156, 114);
    g.stroke();
    // Wheel arc
    g.lineWidth = 15;
    g.beginPath();
    g.arc(112, 162, 42, Math.PI * 0.2, Math.PI * 1.48);
    g.stroke();
  });
}

/**
 * Circular clipped hedge ring for the round island (IMG_3100): a continuous dark-green core
 * surrounded by slightly jittered foliage blocks and cylinders in the clipped-plants.ts palette.
 */
function islandHedgeRing(radius: number, thickness: number, height: number, seed: number): THREE.Group {
  const rng = seeded(seed);
  const g = new THREE.Group();
  g.name = "picasso-island-hedge-ring";
  const palette = ["#24391f", "#2f5327", "#385b2d", "#2b4a24"];
  const mats = palette.map((color) => new THREE.MeshStandardMaterial({ color, roughness: 0.92 }));

  // Inner continuous dark-green ring so no gaps show between clipped blocks.
  const shape = new THREE.Shape();
  shape.absarc(0, 0, radius + thickness * 0.42, 0, Math.PI * 2, false);
  const hole = new THREE.Path();
  hole.absarc(0, 0, Math.max(0.2, radius - thickness * 0.42), 0, Math.PI * 2, true);
  shape.holes.push(hole);
  const core = new THREE.Mesh(
    new THREE.ExtrudeGeometry(shape, { depth: height * 0.92, bevelEnabled: false, curveSegments: 36 }).rotateX(-Math.PI / 2),
    mats[0],
  );
  core.castShadow = core.receiveShadow = true;
  g.add(core);

  // Jittered clipped foliage blocks & rounded caps around the ring for organic silhouette.
  const segments = 32;
  const arcLen = (2 * Math.PI * radius) / segments;
  for (let i = 0; i < segments; i++) {
    const a = (i / segments) * Math.PI * 2;
    const rJit = radius + (rng() - 0.5) * 0.1;
    const h = height * (0.94 + rng() * 0.14);
    const w = thickness * (0.92 + rng() * 0.18);
    const len = arcLen * (1.08 + rng() * 0.14);
    const block = new THREE.Mesh(new THREE.BoxGeometry(w, h, len), mats[1 + (i % 3)]);
    block.position.set(Math.cos(a) * rJit, h / 2, Math.sin(a) * rJit);
    block.rotation.y = -a + (rng() - 0.5) * 0.08;
    block.castShadow = block.receiveShadow = true;
    g.add(block);

    // Rounded foliage tuft on top/outer shoulder
    const tuftR = thickness * (0.34 + rng() * 0.12);
    const tuft = new THREE.Mesh(new THREE.CylinderGeometry(tuftR * 0.88, tuftR, h * 0.96, 7), mats[1 + ((i + 1) % 3)]);
    const a2 = a + (0.5 / segments) * Math.PI * 2;
    tuft.position.set(Math.cos(a2) * (radius + (rng() - 0.5) * 0.14), (h * 0.96) / 2, Math.sin(a2) * (radius + (rng() - 0.5) * 0.14));
    tuft.castShadow = tuft.receiveShadow = true;
    g.add(tuft);
  }
  return g;
}

/**
 * Procedural candelabra euphorbia (Euphorbia candelabrum / ingens, prominent in IMG_3100):
 * central ribbed green stem with 7 upward-curving ribbed arms, standing on y = 0.
 */
function candelabraEuphorbia(height: number, seed: number): THREE.Group {
  const rng = seeded(seed);
  const g = new THREE.Group();
  g.name = "picasso-island-euphorbia";
  const stemMat = new THREE.MeshStandardMaterial({ color: "#4a6c3a", roughness: 0.78 });
  const armMat = new THREE.MeshStandardMaterial({ color: "#567a42", roughness: 0.75 });
  const tipMat = new THREE.MeshStandardMaterial({ color: "#688c4e", roughness: 0.72 });

  // Central ribbed trunk (6-sided for fluted cactus-like ribs)
  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.15, height, 6), stemMat);
  trunk.position.y = height / 2;
  trunk.castShadow = trunk.receiveShadow = true;
  g.add(trunk);
  const cap = new THREE.Mesh(new THREE.SphereGeometry(0.11, 6, 5), tipMat);
  cap.position.y = height;
  cap.castShadow = true;
  g.add(cap);

  const armCount = 7;
  for (let i = 0; i < armCount; i++) {
    const az = i * 2.39996 + rng() * 0.35;
    const baseY = height * (0.24 + (i / armCount) * 0.32);
    const reach = 0.34 + rng() * 0.24;
    const topY = height * (0.72 + rng() * 0.26);
    const dx = Math.cos(az), dz = Math.sin(az);

    // Outward elbow segment
    const p0 = new THREE.Vector3(dx * 0.08, baseY, dz * 0.08);
    const p1 = new THREE.Vector3(dx * reach, baseY + 0.14 + rng() * 0.08, dz * reach);
    const elbowLen = p0.distanceTo(p1);
    const elbow = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.085, elbowLen, 5), armMat);
    elbow.position.copy(p0).add(p1).multiplyScalar(0.5);
    elbow.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), p1.clone().sub(p0).normalize());
    elbow.castShadow = elbow.receiveShadow = true;
    g.add(elbow);

    // Upright vertical arm rising from elbow
    const rise = Math.max(0.4, topY - p1.y);
    const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.08, rise, 5), armMat);
    arm.position.set(p1.x, p1.y + rise / 2, p1.z);
    arm.castShadow = arm.receiveShadow = true;
    g.add(arm);

    const tip = new THREE.Mesh(new THREE.SphereGeometry(0.068, 6, 4), tipMat);
    tip.position.set(p1.x, p1.y + rise, p1.z);
    tip.castShadow = true;
    g.add(tip);
  }
  return g;
}

/** 1.0x1.0 m white concrete kerb and dark soil pad for a central-row palm. */
function palmPit(x: number, z: number, yaw: number, white: THREE.Material, soil: THREE.Material): THREE.Group {
  const g = new THREE.Group();
  const y0 = siteY(x, z) + PAVING;
  const size = 1.0, kerbW = 0.1, kerbH = 0.14;
  // Four kerb sides
  const sideA = new THREE.BoxGeometry(size, kerbH, kerbW);
  const sideB = new THREE.BoxGeometry(kerbW, kerbH, size - kerbW * 2);
  const parts: [THREE.BufferGeometry, number, number][] = [
    [sideA, 0, (size - kerbW) / 2],
    [sideA, 0, -(size - kerbW) / 2],
    [sideB, (size - kerbW) / 2, 0],
    [sideB, -(size - kerbW) / 2, 0],
  ];
  for (const [geo, ox, oz] of parts) {
    const m = new THREE.Mesh(geo, white);
    m.position.set(ox, kerbH / 2, oz);
    m.castShadow = m.receiveShadow = true;
    g.add(m);
  }
  const pad = new THREE.Mesh(new THREE.BoxGeometry(size - kerbW * 2, kerbH - 0.03, size - kerbW * 2), soil);
  pad.position.y = (kerbH - 0.03) / 2;
  pad.receiveShadow = true;
  g.add(pad);
  g.position.set(x, y0, z);
  g.rotation.y = yaw;
  return g;
}

/** Ground height on the raised west grass strip if (x, z) lies near it, else paving height. */
function westLawnGroundY(x: number, z: number, sections: ReturnType<typeof picassoWestLawnSections>): number {
  let bestD2 = Infinity;
  let bestY = siteY(x, z) + PAVING;
  for (const row of sections) {
    for (const s of row) {
      const mx = (s.inner[0] + s.edge[0]) / 2;
      const mz = (s.inner[1] + s.edge[1]) / 2;
      const d2 = (x - mx) ** 2 + (z - mz) ** 2;
      if (d2 < bestD2) {
        bestD2 = d2;
        if (d2 < 3.0 * 3.0) bestY = s.lawn;
      }
    }
  }
  return bestY;
}

export function addPicassoCarParkDetails(scene: THREE.Scene): void {
  if (scene.userData.layoutOnly) return;
  const root = new THREE.Group();
  root.name = data.id;
  root.userData.noDrape = true;

  const white = plasterMaterial("#f4f1e8");
  const soil = new THREE.MeshStandardMaterial({ color: "#5d4a35", roughness: 1 });
  const steel = new THREE.MeshStandardMaterial({ color: "#a9aeb1", roughness: 0.4, metalness: 0.7 });
  const frames = allRowFrames();

  const sprites: Partial<Record<SpriteKind, SpritePlacement[]>> = {};
  const addPlant = (kind: SpriteKind, x: number, y: number, z: number, scale: number) => {
    (sprites[kind] ??= []).push({ x, y, z, scale, clearance: 0.3 });
  };

  // 1. Round island planting: circular clipped hedge ring, tall palm, candelabra euphorbia, fan palm + secondary palm.
  const isl = data.island;
  const [icx, icz] = isl.hedgeRing.centre as Vec2;
  const islandY = siteY(icx, icz) + PAVING + ISLAND_BED_LIFT;

  const hedge = islandHedgeRing(isl.hedgeRing.radius, isl.hedgeRing.thickness, isl.hedgeRing.height, 3102);
  hedge.position.set(icx, islandY, icz);
  root.add(hedge);

  const palm = tallPalm({ height: isl.tallPalm.height, seed: isl.tallPalm.seed });
  palm.position.set(isl.tallPalm.x, islandY, isl.tallPalm.z);
  root.add(palm);

  const euphorbia = candelabraEuphorbia(isl.euphorbia.height, isl.euphorbia.seed);
  euphorbia.position.set(isl.euphorbia.x, islandY, isl.euphorbia.z);
  root.add(euphorbia);

  for (const p of isl.plants) {
    const [px, pz] = p.at as Vec2;
    addPlant(p.kind as SpriteKind, px, islandY, pz, p.scale);
  }

  // 2. Central-row palms and their 1.0x1.0 m white concrete kerb & soil pads.
  const centreYaw = Math.atan2(-frames.centreEast.nz, frames.centreEast.nx);
  for (const p of data.centreRowPalms.items) {
    const [px, pz] = p.at as Vec2;
    if (p.pit) {
      const pit = palmPit(px, pz, centreYaw, white, soil);
      pit.name = `picasso-centre-palm-pit@${px},${pz}`;
      root.add(pit);
    }
    addPlant(p.kind as SpriteKind, px, siteY(px, pz) + PAVING + 0.08, pz, p.scale);
  }

  // 3. West-strip trees on the raised west grass strip behind the retaining wall.
  const westSections = picassoWestLawnSections();
  for (const t of data.westStripTrees.items) {
    const [tx, tz] = t.at as Vec2;
    addPlant(t.kind as SpriteKind, tx, westLawnGroundY(tx, tz, westSections), tz, t.scale);
  }

  // 4. South end: accessible bay markings, sign post, red-white bollard, and south bed planting.
  const sr = frames.south;
  const decalTex = wheelchairTexture(true);
  const decalMat = new THREE.MeshStandardMaterial({
    map: decalTex,
    roughness: 0.85,
    polygonOffset: true,
    polygonOffsetFactor: -2,
    polygonOffsetUnits: -2,
  });
  const decalYaw = Math.atan2(sr.nx, sr.nz);
  for (const bay of data.southEnd.accessibleBays) {
    const at = (bay + 0.5) * 2.5;
    const dx = sr.a[0] + sr.ux * at + sr.nx * 2.75;
    const dz = sr.a[1] + sr.uz * at + sr.nz * 2.75;
    const decal = new THREE.Mesh(new THREE.PlaneGeometry(1.25, 1.25), decalMat);
    decal.rotation.order = "YXZ";
    decal.rotation.x = -Math.PI / 2;
    decal.rotation.y = decalYaw;
    decal.position.set(dx, siteY(dx, dz) + PAVING + 0.025, dz);
    decal.receiveShadow = true;
    decal.name = `picasso-south-accessible-decal-${bay}`;
    root.add(decal);
  }

  // Galvanized sign post + blue wheelchair sign at the south end of the divider between bay 0 and bay 1.
  {
    const sx = sr.a[0] + sr.ux * 2.5 - sr.nx * 0.35;
    const sz = sr.a[1] + sr.uz * 2.5 - sr.nz * 0.35;
    const signGroup = new THREE.Group();
    signGroup.name = "picasso-south-accessible-sign";
    const postH = 2.15;
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, postH + 0.1, 8), steel);
    post.position.y = (postH + 0.1) / 2 - 0.1;
    signGroup.add(post);

    const signSize = 0.48;
    const faceMat = new THREE.MeshStandardMaterial({ map: wheelchairTexture(true), roughness: 0.55 });
    const face = new THREE.Mesh(new THREE.PlaneGeometry(signSize, signSize), faceMat);
    face.position.set(0, postH - signSize / 2, 0.032);
    signGroup.add(face);

    const back = new THREE.Mesh(new THREE.BoxGeometry(signSize, signSize, 0.012), steel);
    back.position.set(0, postH - signSize / 2, 0.024);
    signGroup.add(back);

    signGroup.position.set(sx, siteY(sx, sz) + PAVING, sz);
    signGroup.rotation.y = Math.atan2(sr.nx, sr.nz);
    signGroup.traverse((o) => { o.castShadow = true; });
    root.add(signGroup);
  }

  // Red-and-white bollard at the west edge of bay 0 (IMG_3189).
  {
    const bx = sr.a[0] + sr.nx * 0.4;
    const bz = sr.a[1] + sr.nz * 0.4;
    const bollard = barrierBollard("picasso-south-accessible-bollard");
    bollard.position.set(bx, siteY(bx, bz) + PAVING, bz);
    root.add(bollard);
  }

  // South-end bed planting and Norfolk pine behind the office.
  for (const p of data.southEnd.plants) {
    const [px, pz] = p.at as Vec2;
    addPlant(p.kind as SpriteKind, px, siteY(px, pz) + PAVING, pz, p.scale);
  }

  // 5. East roadside trees opposite the long wall (well clear of the 6 m Calle Pintor Picasso roadway).
  for (const t of data.eastRoadTrees.items) {
    const [tx, tz] = t.at as Vec2;
    addPlant(t.kind as SpriteKind, tx, siteY(tx, tz), tz, t.scale);
  }

  // Emit all sprite/GLB plants inside `root` (noDrape = true) so runDetail's drapeScene does not add siteY twice,
  // while forwarding decorationClearance so the route guard keeps trunk-only clearance (0.3 m).
  root.userData.decorationClearance = scene.userData.decorationClearance;
  for (const [kind, places] of Object.entries(sprites)) {
    addSprites(root as unknown as THREE.Scene, kind as SpriteKind, places!);
  }

  // 6. Parked cars as scale references in Show details only.
  for (const spec of data.parkedCars.items) {
    const f = frames[spec.row as RowId];
    if (!f) continue;
    const at = (spec.bay + 0.5) * 2.5;
    const cx = f.a[0] + f.ux * at + f.nx * 2.5;
    const cz = f.a[1] + f.uz * at + f.nz * 2.5;
    // Nose along -n (facing into bay/wall/midline) unless reversed (backed in, nose along +n).
    const dirX = spec.reversed ? f.nx : -f.nx;
    const dirZ = spec.reversed ? f.nz : -f.nz;
    const car = carParkCar({
      style: spec.style as CarStyle,
      color: spec.color,
      name: `picasso-car-${spec.row}-${spec.bay}`,
    });
    car.position.set(cx, siteY(cx, cz) + PAVING, cz);
    car.rotation.y = Math.atan2(-dirZ, dirX);
    root.add(car);
  }

  scene.add(root);
}
