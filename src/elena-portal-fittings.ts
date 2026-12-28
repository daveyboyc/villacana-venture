import fittings from "../data/elena_portal_fittings.json";
import * as THREE from "three";
import north from "../data/elena_north.json";
import { frameFrom, toLocal, type P2 } from "./pilot/util/geom";

const { from, to } = north.lane;
const lane = frameFrom(from as P2, [to[0] - from[0], to[1] - from[1]]);
const { lantern, grilleStation, shoulderStations } = fittings;

// The two street-facing ground openings flanking the arch are drawn below.
// Only take over these centres. The upstairs openings and return remain intact.
export function portalWindow(x: number, z: number) {
  const [s, c] = toLocal(lane, x, z);
  return c > 1.95 && c < 2.46 && shoulderStations.some(t => Math.abs(t - s) < 0.12);
}

interface Batch {
  add(geo: THREE.BufferGeometry, mat: THREE.Material, name: string): void;
}

/** Street frontage in the same lane frame as Afterlight. The walkway batch
 * already carries the portal's terrain datum, so add only the lane surface lift. */
export function addPortalFittings(kit: Batch, root: THREE.Group, lift: number, plaster: THREE.Material,
  iron: THREE.Material, wood: THREE.Material, clay: THREE.Material, black: THREE.Material) {
  root.updateMatrix();
  const intoPortal = root.matrix.clone().invert().multiply(
    new THREE.Matrix4().makeRotationY(-Math.atan2(lane.az, lane.ax)).setPosition(lane.ox, lift, lane.oz));
  const attach = (geo: THREE.BufferGeometry, mat: THREE.Material, name: string) =>
    kit.add(geo.applyMatrix4(intoPortal), mat, name);
  const box = (name: string, mat: THREE.Material, s: number, width: number, front: number, back: number, low: number, high: number) =>
    attach(new THREE.BoxGeometry(width, high - low, back - front).translate(s, (low + high) / 2, (front + back) / 2), mat, name);

  // IMG_2971 and 2461. Projecting iron cages, forged eyes, twin louvred
  // shutters, white cornice and red-tiled sill. Returns overlap the registry wall.
  for (const s of [...shoulderStations, grilleStation]) {
    const name = "elena-window-grille-" + s;
    const slab = (mat: THREE.Material, width: number, c0: number, c1: number, low: number, high: number, at = 0) =>
      box(name, mat, s + at, width, c0, c1, low, high);
    slab(plaster, 1.13, 1.925, 2.475, 0.34, 2.485);
    slab(plaster, 1.26, 1.57, 2.475, 0.045, 0.37);
    slab(clay, 1.314, 1.546, 2.475, 0.37, 0.405);
    slab(clay, 0.95, 1.805, 1.95, 1.365, 1.404);
    slab(plaster, 1.18, 1.59, 2.475, 2.405, 2.485);
    slab(plaster, 1.28, 1.54, 2.475, 2.485, 2.585);
    for (const side of [-1, 1]) {
      slab(wood, 0.436, 1.892, 1.94, 1.404, 2.405, side * 0.22);
      for (const edge of [-1, 1]) slab(wood, 0.041, 1.85, 1.91, 1.404, 2.405, side * 0.22 + edge * 0.194);
      for (let i = 0; i < 22; i++) {
        const y = 1.434 + i * 0.042;
        slab(wood, 0.35, 1.858, 1.90, y, y + 0.033, side * 0.22);
      }
    }
    for (const y of [0.46, 1.14, 1.98, 2.39]) {
      slab(iron, 1.114, 1.605, 1.627, y, y + 0.018);
      for (const h of [-0.548, 0.548]) slab(iron, 0.02, 1.615, 1.938, y, y + 0.018, h);
    }
    for (let i = -5; i <= 5; i++) {
      const u = i * 0.109;
      if (i % 2) slab(iron, 0.019, 1.599, 1.618, 0.40, 2.414, u);
      else {
        slab(iron, 0.019, 1.599, 1.618, 0.40, 1.53, u);
        slab(iron, 0.019, 1.599, 1.618, 1.65, 2.414, u);
        attach(new THREE.TorusGeometry(0.045, 0.009, 5, 14).scale(1, 1.52, 1).translate(s + u, 1.59, 1.608), iron, name);
      }
    }
  }

  // IMG_2806 and 2974. The black bracket reaches the north pier from
  // the tapered light. This is separate from the pendant over the pebble mat.
  const { station: s, offset: c } = lantern;
  const name = "elena-portal-wall-lantern";
  box(name, black, s, 0.1, 1.36, 1.46, 2.12, 2.435);
  box(name, black, s + 0.34, 0.72, 1.37, 1.424, 2.364, 2.394);
  box(name, black, s + 0.67, 0.10, 1.37, 1.50, 2.31, 2.432);
  box(name, black, s, 0.04, c, 1.39, 2.364, 2.395);
  box(name, black, s, 0.162, c - 0.081, c + 0.081, 2.04, 2.066);
  box(name, black, s, 0.258, c - 0.129, c + 0.129, 2.292, 2.316);
  const taper = (bottom: number, top: number, y: number, h: number, mat: THREE.Material) =>
    attach(new THREE.CylinderGeometry(top * Math.SQRT2, bottom * Math.SQRT2, h, 4).rotateY(Math.PI / 4)
      .translate(s, y + h / 2, c), mat, name);
  taper(0.072, 0.112, 2.065, 0.229, new THREE.MeshStandardMaterial({ color: "#e2dfcf", roughness: 0.34 }));
  taper(0.121, 0.03, 2.315, 0.054, black);
  attach(new THREE.CylinderGeometry(0.022, 0.032, 0.07, 10).translate(s, 2.396, c), black, name);
  for (const u of [-1, 1]) for (const v of [-1, 1]) {
    const path = new THREE.LineCurve3(new THREE.Vector3(s + u * 0.072, 2.064, c + v * 0.072),
      new THREE.Vector3(s + u * 0.112, 2.296, c + v * 0.112));
    attach(new THREE.TubeGeometry(path, 1, 0.009, 5), black, name);
  }
}
