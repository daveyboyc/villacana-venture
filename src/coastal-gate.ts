import { Solids } from "./geom";
import * as THREE from "three";
import data from "../data/coastal_gate.json";
import { barrierRings } from "./boundaries";
import { plasterMaterial } from "./materials";
import { refine, siteY } from "./terrain";
import type { Boundary, Vec2 } from "./types";
export const coastalParkingEnd = data.parkingEndRing as Vec2[];
export const coastalConcreteApron = (data as { concreteApronRing?: number[][] }).concreteApronRing as Vec2[] | undefined;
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
  const flatGroundSurface = (ring: Vec2[], yOffset: number, color: string, name: string, offsetOrder = 0) => {
    const shape = new THREE.Shape(ring.map(([x, z]) => new THREE.Vector2(x, -z)));
    const raw = new THREE.ShapeGeometry(shape).rotateX(-Math.PI / 2);
    raw.translate(0, yOffset, 0);
    // Cut along the 2 m survey grid diagonals via siteY so the turning apron sits flush with Dalí road/bays with zero z-fighting.
    const geometry = refine(raw, siteY, new THREE.Matrix4());
    if (geometry !== raw) raw.dispose();
    const mesh = new THREE.Mesh(
      geometry,
      new THREE.MeshStandardMaterial({
        color,
        roughness: 1,
        side: THREE.DoubleSide,
        ...(offsetOrder ? { polygonOffset: true, polygonOffsetFactor: -offsetOrder, polygonOffsetUnits: -offsetOrder } : {}),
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
  const white = plasterMaterial("#fffdf3"),
    steel = new THREE.MeshStandardMaterial({
      color: "#34423b",
      roughness: 0.85,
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
    scene.add(mesh);
    return mesh;
  };
  for (const wall of coastalWalls) {
    for (let seg = 0; seg < wall.points.length - 1; seg++) {
      const a = wall.points[seg],
        b = wall.points[seg + 1],
        base = height((a[0] + b[0]) / 2, (a[1] + b[1]) / 2) + 0.26,
        lowBase = Math.min(height(...a), height(...b)) + 0.2,
        wallH = base + wall.height - lowBase;
      const mesh = bar(a, b, lowBase, wallH, wall.thickness, white);
      mesh.name = wall.id;
      const meshHeight = "meshHeight" in wall ? wall.meshHeight : 0;
      if (meshHeight) {
        const n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 0.14);
        for (let i = 0; i <= n; i++) {
          const x = a[0] + ((b[0] - a[0]) * i) / n,
            z = a[1] + ((b[1] - a[1]) * i) / n;
          bar(
            [x - 0.009, z],
            [x + 0.009, z],
            base + wall.height,
            meshHeight,
            0.018,
            steel,
          );
        }
        for (let y = 0.2; y < meshHeight; y += 0.2)
          bar(a, b, base + wall.height + y, 0.016, 0.018, steel);
      }
    }
  }
  const [a, b] = coastalGate.points,
    width = Math.hypot(b[0] - a[0], b[1] - a[1]),
    gateAngle = -Math.atan2(b[1] - a[1], b[0] - a[0]),
    base = height(...a) + 0.26;
  const pivot = new THREE.Group();
  pivot.name = coastalGate.id;
  pivot.position.set(a[0], base, a[1]);
  pivot.rotation.y = gateAngle;
  pivot.userData.noDrape = true;
  pivot.userData.dynamic = true; // swings open: never merged into a static batch
  const leaf = (x: number, y: number, w: number, h: number) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.05), steel);
    m.position.set(x, y, 0);
    m.castShadow = true;
    pivot.add(m);
  };
  for (const x of [0.025, width - 0.025])
    leaf(x, coastalGate.height / 2, 0.05, coastalGate.height);
  for (const y of [0.025, 0.65, 1.25, coastalGate.height - 0.025])
    leaf(width / 2, y, width, 0.05);
  for (let x = 0.15; x < width; x += 0.14)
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
