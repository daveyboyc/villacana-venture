import { Solids } from "./geom";
import * as THREE from "three";
import data from "../data/coastal_gate.json";
import { barrierRings } from "./boundaries";
import { photoTexture, plasterMaterial } from "./materials";
import { refine, siteY } from "./terrain";
import type { Boundary, Vec2 } from "./types";

type CoastalGateData = typeof data & {
  concreteApronRing?: number[][];
  outerApronRing?: number[][];
  wallFootLedge?: {
    from: number[];
    to: number[];
    tileWidth: number;
    kerbWidth: number;
    height: number;
  };
};
const cg = data as CoastalGateData;

export const coastalParkingEnd = data.parkingEndRing as Vec2[];
export const coastalConcreteApron = cg.concreteApronRing as Vec2[] | undefined;
export const coastalOuterApron = cg.outerApronRing as Vec2[] | undefined;
export const coastalWalls = data.walls.map((w) => ({
  ...w,
  points: w.points as Vec2[],
}));
export const coastalGate = { ...data.gate, points: data.gate.points as Vec2[] };
export const coastalAccess = {
  ...data.route,
  points: data.route.points as Vec2[],
};
export const coastalWallRings = () => barrierRings(coastalWalls as Boundary[]);
export const coastalClosedGateRings = () =>
  barrierRings([
    { ...coastalGate, solid: true, trust: data.trust },
  ] as Boundary[]);

export function addCoastalGate(
  scene: THREE.Scene,
  height: (x: number, z: number) => number,
) {
  const flatGroundSurface = (
    ring: Vec2[],
    yOffset: number,
    color: string,
    name: string,
    offsetOrder = 0,
    surfaceFn: (x: number, z: number) => number = siteY,
  ) => {
    const shape = new THREE.Shape(ring.map(([x, z]) => new THREE.Vector2(x, -z)));
    const raw = new THREE.ShapeGeometry(shape).rotateX(-Math.PI / 2);
    raw.translate(0, yOffset, 0);
    // Cut along the 2 m survey grid diagonals so surfaces sit flush with Dalí road/bays with zero z-fighting.
    const geometry = refine(raw, surfaceFn, new THREE.Matrix4());
    if (geometry !== raw) raw.dispose();
    const mesh = new THREE.Mesh(
      geometry,
      new THREE.MeshStandardMaterial({
        color,
        roughness: 1,
        side: THREE.DoubleSide,
        ...(offsetOrder
          ? { polygonOffset: true, polygonOffsetFactor: -offsetOrder, polygonOffsetUnits: -offsetOrder }
          : {}),
      }),
    );
    mesh.name = name;
    mesh.userData.noDrape = true;
    mesh.receiveShadow = true;
    scene.add(mesh);
  };

  flatGroundSurface(coastalParkingEnd, 0.274, "#7f8384", "dali-coastal-parking-end");
  if (coastalConcreteApron?.length) {
    flatGroundSurface(coastalConcreteApron, 0.284, "#cfc8ba", "dali-coastal-concrete-apron", 2);
  }
  if (coastalOuterApron?.length) {
    // Smooth ramp from the gate/wall asphalt threshold (+0.24) down to the paseo edge (+0.03) with no vertical drop at the gate or paseo corner.
    const [ga, gb] = coastalGate.points;
    const gx = (ga[0] + gb[0]) / 2, gz = (ga[1] + gb[1]) / 2;
    const outerY = (x: number, z: number) => {
      const dGate = Math.hypot(x - gx, z - gz);
      const t = Math.min(1, Math.max(0, (dGate - 0.6) / 6.5));
      const smooth = t * t * (3 - 2 * t);
      const gateLevel = siteY(gx, gz) + 0.24;
      const paseoLevel = Math.max(0, siteY(x, z)) + 0.03;
      return gateLevel + (paseoLevel - gateLevel) * smooth;
    };
    flatGroundSurface(coastalOuterApron, 0, "#cfc7b6", "dali-coastal-outer-apron", 1, outerY);
  }

  const white = plasterMaterial("#fffdf3"),
    steel = new THREE.MeshStandardMaterial({
      color: "#22332a",
      roughness: 0.78,
      metalness: 0.25,
    }),
    postSteel = new THREE.MeshStandardMaterial({
      color: "#1b2821",
      roughness: 0.68,
      metalness: 0.3,
    });

  const bar = (
    a: Vec2,
    b: Vec2,
    base: number,
    h: number,
    width: number,
    material: THREE.Material,
  ) => {
    const length = Math.hypot(b[0] - a[0], b[1] - a[1]);
    const mesh = new THREE.Mesh(
      new THREE.BoxGeometry(length, h, width),
      material,
    );
    mesh.position.set((a[0] + b[0]) / 2, base + h / 2, (a[1] + b[1]) / 2);
    mesh.rotation.y = -Math.atan2(b[1] - a[1], b[0] - a[0]);
    mesh.userData.noDrape = true;
    mesh.castShadow = mesh.receiveShadow = true;
    mesh.userData.walkSolid = true;
    scene.add(mesh);
    return mesh;
  };

  // Level datum at the SW coastal gate jamb so solid wall, pedestrian gate, gate pier and mesh top share one clean continuous coping line (IMG_2284, IMG_2297).
  const [ga0, gb0] = coastalGate.points;
  const gateBaseY = siteY((ga0[0] + gb0[0]) / 2, (ga0[1] + gb0[1]) / 2) + 0.27;
  const uniformTopY = gateBaseY + coastalGate.height;

  for (const wall of coastalWalls) {
    for (let seg = 0; seg < wall.points.length - 1; seg++) {
      const a = wall.points[seg],
        b = wall.points[seg + 1],
        segLen = Math.hypot(b[0] - a[0], b[1] - a[1]),
        lowBase = Math.min(height(...a), height(...b), siteY(...a), siteY(...b)) - 0.14;
      const meshHeight = "meshHeight" in wall ? wall.meshHeight : 0;
      const wallTopY = meshHeight ? uniformTopY - meshHeight : uniformTopY;
      const wallH = wallTopY - lowBase;
      const mesh = bar(a, b, lowBase, wallH, wall.thickness, white);
      mesh.name = wall.id;
      if (meshHeight) {
        // Bold square structural posts every ~2.0 m (IMG_2281, IMG_2282, IMG_2284, IMG_2297, IMG_2989).
        const panels = Math.max(1, Math.round(segLen / 2.0));
        for (let p = 0; p <= panels; p++) {
          const x = a[0] + ((b[0] - a[0]) * p) / panels,
            z = a[1] + ((b[1] - a[1]) * p) / panels;
          const post = new THREE.Mesh(
            new THREE.BoxGeometry(0.055, meshHeight + 0.03, 0.055),
            postSteel,
          );
          post.position.set(x, wallTopY + (meshHeight + 0.03) / 2, z);
          post.rotation.y = -Math.atan2(b[1] - a[1], b[0] - a[0]);
          post.userData.noDrape = true;
          post.userData.walkSolid = true;
          post.castShadow = post.receiveShadow = true;
          post.name = `${wall.id}-post`;
          scene.add(post);
        }
        // Fine rigid mesh verticals and horizontals.
        const n = Math.ceil(segLen / 0.14);
        for (let i = 0; i <= n; i++) {
          const x = a[0] + ((b[0] - a[0]) * i) / n,
            z = a[1] + ((b[1] - a[1]) * i) / n;
          bar(
            [x - 0.007, z],
            [x + 0.007, z],
            wallTopY,
            meshHeight,
            0.014,
            steel,
          );
        }
        for (let y = 0.2; y <= meshHeight + 0.001; y += 0.2) {
          bar(a, b, wallTopY + Math.min(y, meshHeight), 0.014, 0.014, steel);
        }
      }
    }
  }

  // Terrain-following terracotta tile ledge + yellow-painted concrete kerb along the inside foot of the tall west wall (IMG_2284, IMG_2297).
  if (cg.wallFootLedge) {
    const fl = cg.wallFootLedge;
    const a = fl.from as Vec2, b = fl.to as Vec2;
    const dx = b[0] - a[0], dz = b[1] - a[1], len = Math.hypot(dx, dz) || 1;
    let nx = dz / len, nz = -dx / len;
    if (nx < 0) { nx = -nx; nz = -nz; }
    const tileMat = new THREE.MeshStandardMaterial({
      color: "#c98566",
      map: photoTexture("terracotta"),
      roughness: 0.9,
    });
    const kerbMat = new THREE.MeshStandardMaterial({ color: "#dfd391", roughness: 0.9 });
    const tileOff = 0.11 + fl.tileWidth / 2;
    const kerbOff = 0.11 + fl.tileWidth + fl.kerbWidth / 2;
    const steps = Math.max(4, Math.ceil(len / 0.8));
    for (let k = 0; k < steps; k++) {
      const t0 = k / steps, t1 = (k + 1) / steps;
      const p0: Vec2 = [a[0] + dx * t0, a[1] + dz * t0];
      const p1: Vec2 = [a[0] + dx * t1, a[1] + dz * t1];
      const segBase = siteY((p0[0] + p1[0]) / 2, (p0[1] + p1[1]) / 2) + 0.274;
      const tileBar = bar(
        [p0[0] + nx * tileOff, p0[1] + nz * tileOff],
        [p1[0] + nx * tileOff, p1[1] + nz * tileOff],
        segBase,
        fl.height,
        fl.tileWidth,
        tileMat,
      );
      tileBar.name = "dali-coastal-wall-tile-ledge";
      const kerbBar = bar(
        [p0[0] + nx * kerbOff, p0[1] + nz * kerbOff],
        [p1[0] + nx * kerbOff, p1[1] + nz * kerbOff],
        segBase,
        fl.height + 0.015,
        fl.kerbWidth,
        kerbMat,
      );
      kerbBar.name = "dali-coastal-wall-yellow-kerb";
    }
  }

  const [a, b] = coastalGate.points,
    width = Math.hypot(b[0] - a[0], b[1] - a[1]),
    gateAngle = -Math.atan2(b[1] - a[1], b[0] - a[0]);
  const pivot = new THREE.Group();
  pivot.name = coastalGate.id;
  pivot.position.set(a[0], gateBaseY, a[1]);
  pivot.rotation.y = gateAngle;
  pivot.userData.noDrape = true;
  pivot.userData.dynamic = true; // swings open: never merged into a static batch
  const leaf = (x: number, y: number, w: number, h: number) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.05), postSteel);
    m.position.set(x, y, 0);
    m.castShadow = true;
    pivot.add(m);
  };
  for (const x of [0.025, width - 0.025])
    leaf(x, coastalGate.height / 2, 0.05, coastalGate.height);
  for (const y of [0.025, 0.65, 1.25, coastalGate.height - 0.025])
    leaf(width / 2, y, width, 0.05);
  for (let x = 0.14; x < width - 0.05; x += 0.13)
    leaf(x, coastalGate.height / 2, 0.018, coastalGate.height - 0.1);
  scene.add(pivot);
  let open = false;
  return {
    get open() {
      return open;
    },
    setOpen(value: boolean) {
      open = value;
      pivot.rotation.y = gateAngle + (value ? -Math.PI / 2 : 0);
    },
    at: [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2] as Vec2,
  };
}

export class GatedSolids extends Solids {
  private readonly closed = new Solids(coastalClosedGateRings());
  constructor(
    private readonly base: Solids,
    private readonly isOpen: () => boolean,
  ) {
    super([]);
  }
  override resolve(x: number, z: number, radius: number, y?: number) {
    const p = this.base.resolve(x, z, radius, y);
    return this.isOpen() ? p : this.closed.resolve(p.x, p.z, radius, y);
  }
}
