import * as THREE from "three";
import { inCervantesWallReview } from "../../../cervantes-walls";
import { inDaliThreshold } from "../../../dali-threshold";
import { pointInRing } from "../../../geom";
import { inJorgePlainFront, inJorgePlainWall } from "../../../jorge-lane";
import { inLawnPlainFront, PLAIN_LAWN_BUILDINGS } from "../../../main-pool-lawn";
import { photoMetres, photoTexture } from "../../../materials";
import { inLaneFrontageBand } from "../../../middle-pool-lane-frontages";
import { inPhotographedFrontage } from "../../../north-pool-frontages";
import { inNorthWestCanopy } from "../../../north-west-canopies";
import { plainForPorches } from "../../../plain-fronts";
import { type ProtectedRoute, routeClearance } from "../../../route-clearance";
import { SILVIA_HOST, silviaCloseCamera } from "../../../silvia-map";
import { inSouthPoolPassage } from "../../../south-pool-passage";
import { addSprites, type SpritePlacement } from "../../../sprites";
import type { SkeletonBuilding } from "../../../types";

/* A copy of addPorches from src/slice.ts, which is a page script and cannot be imported. On main it is
 * exported by src/slice-buildings.ts: use that, and delete this file, when main is merged here. */

const WALL = "#ffffff";
const SHUTTER = "#7a4a2a";

function hash(x: number, z: number): number {
  const s = Math.sin(x * 127.1 + z * 311.7) * 43758.5453;
  return s - Math.floor(s);
}

/** Photo barrel tiles on a unit box scaled to width by depth, the columns running down the slope. */
function porchTiles(width: number, depth: number): THREE.MeshStandardMaterial {
  const scaled = (t: THREE.Texture) => { const c = t.clone(); c.repeat.set(width / photoMetres("roof-tiles"), depth / photoMetres("roof-tiles")); return c; };
  return new THREE.MeshStandardMaterial({ map: scaled(photoTexture("roof-tiles")), normalMap: scaled(photoTexture("roof-tiles", true)), roughness: 0.9 });
}

/**
 * Front porches on walls that face open ground: a clay-tiled
 * lean-to roof, and on two-storey houses a balcony: wooden under that roof,
 * or a plain wrought-iron one. `dress` limits which houses get them; `buildings` still says what is in the way.
 */
export function addPorches(scene: THREE.Scene, buildings: SkeletonBuilding[], floorHeight: number, dress = buildings): void {
  const protectedRoutesForPorches=(scene.userData.protectedRoutes??[]) as ProtectedRoute[];
  const houses = buildings.filter((b) => b.floors > 0);
  const blocked = (x: number, z: number) => houses.some((o) => pointInRing(x, z, o.ring));
  const up = new THREE.Vector3(0, 1, 0);
  const side = new THREE.Vector3(1, 0, 0);
  const parts: Record<"white" | "tile" | "wood" | "iron" | "canvas", THREE.Matrix4[]> = { white: [], tile: [], wood: [], iron: [], canvas: [] };
  const climbers: SpritePlacement[] = [];
  const WIDTH = 3.4;
  const DEPTH = 1.5;

  for (const b of dress) {
    if (b.floors <= 0 || PLAIN_LAWN_BUILDINGS.has(b.id)) continue; // the plain kiosk on the main-pool lawn
    const ring = b.ring;
    for (let i = 0; i < ring.length; i++) {
      const [ax, az] = ring[i];
      const [bx, bz] = ring[(i + 1) % ring.length];
      const length = Math.hypot(bx - ax, bz - az);
      if (length < WIDTH + 0.6) continue;
      if(inCervantesWallReview((ax+bx)/2,(az+bz)/2)||inDaliThreshold((ax+bx)/2,(az+bz)/2))continue;
      const tx = (bx - ax) / length;
      const tz = (bz - az) / length;
      let nx = tz;
      let nz = -tx;
      if (pointInRing((ax + bx) / 2 + nx * 0.3, (az + bz) / 2 + nz * 0.3, ring)) {
        nx = -nx;
        nz = -nz;
      }
      const turn = new THREE.Quaternion().setFromAxisAngle(up, Math.atan2(nx, nz));
      const count = Math.floor(length / (WIDTH + 1.6)) || 1;
      for (let k = 0; k < count; k++) {
        const t = (k + 0.5) / count;
        const x = ax + (bx - ax) * t;
        const z = az + (bz - az) * t;
        if(b.id===SILVIA_HOST && silviaCloseCamera(x,z))continue;
        if(inSouthPoolPassage(x,z))continue;
        if(inJorgePlainFront(x,z)||inJorgePlainWall(x,z))continue;
        if(inLaneFrontageBand(x,z))continue;
        if(inLawnPlainFront(x,z,nz))continue;
        if(plainForPorches(x,z,nx,nz))continue; // photo-plain faces (data/plain_fronts.json)
        if(inNorthWestCanopy(x+nx*1.3,z+nz*1.3,WIDTH/2))continue;
        if(!routeClearance(protectedRoutesForPorches,x+nx*1.3,z+nz*1.3,WIDTH/2))continue;
        // Only where the house looks out over a lane or garden.
        if ([1, 2.5, 4.5].some((d) => blocked(x + nx * d, z + nz * d))) continue;
        // A box given in porch space: across the wall, up, and out from it.
        const box = (list: THREE.Matrix4[], across: number, y: number, out: number, sx: number, sy: number, sz: number, tilt = 0) => {
          const q = tilt ? turn.clone().multiply(new THREE.Quaternion().setFromAxisAngle(side, tilt)) : turn;
          const p = new THREE.Vector3(x + tx * across + nx * out, y, z + tz * across + nz * out);
          list.push(new THREE.Matrix4().compose(p, q, new THREE.Vector3(sx, sy, sz)));
        };
        const top = Math.min(b.floors, 2) * floorHeight - 0.35;
        // Half the balconies are wooden with a little tiled roof; the rest are plain iron.
        const wooden = b.floors < 2 || hash(x * 3.1, z * 1.7) < 0.5;
        if (wooden) {
          box(parts.tile, 0, top - 0.22, DEPTH / 2 + 0.1, WIDTH + 0.3, 0.12, DEPTH + 0.5, 0.3);
        }
        if (!wooden) {
          // Plain fronts get a patio: sometimes an awning and a climber.
          const pick = hash(x * 0.7, z * 2.3), photographed = inPhotographedFrontage(x, z, nx, nz);
          if (pick < 0.45 && !photographed) box(parts.canvas, 0, 2.55, 1.0, WIDTH, 0.05, 2.1, 0.32);
          if (pick > 0.6 && !photographed) climbers.push({ x: x + tx * (WIDTH / 2) + nx * 0.25, y: 1.2, z: z + tz * (WIDTH / 2) + nz * 0.25 });
        }
        if (b.floors >= 2) {
          const rail = wooden ? parts.wood : parts.iron;
          const bar = wooden ? 0.07 : 0.03;
          const depth = wooden ? DEPTH : 0.7;
          box(parts.white, 0, floorHeight - 0.08, depth / 2, WIDTH, 0.16, depth);
          box(rail, 0, floorHeight + 0.95, depth - 0.05, WIDTH, bar + 0.02, bar + 0.02);
          for (let r = -6; r <= 6; r++) box(rail, (r * WIDTH) / 13, floorHeight + 0.5, depth - 0.05, bar, 0.9, bar);
          if (wooden) {
            for (const edge of [-WIDTH / 2 + 0.1, WIDTH / 2 - 0.1]) {
              box(parts.wood, edge, floorHeight + (top - floorHeight - 0.5) / 2, DEPTH - 0.1, 0.12, top - floorHeight - 0.5, 0.12);
            }
          }
        }
      }
    }
  }
  addSprites(scene, "bougainvillea", climbers);
  const colours = { white: WALL, tile: "#b9663f", wood: SHUTTER, iron: "#1d1b1a", canvas: "#efe6d2" };
  const unit = new THREE.BoxGeometry(1, 1, 1);
  for (const key of ["white", "tile", "wood", "iron", "canvas"] as const) {
    const mesh = new THREE.InstancedMesh(unit, key === "tile" ? porchTiles(WIDTH + 0.3, DEPTH + 0.5) : new THREE.MeshStandardMaterial({ color: colours[key], roughness: 0.9 }), parts[key].length);
    parts[key].forEach((matrix, i) => mesh.setMatrixAt(i, matrix));
    mesh.castShadow = key === "white" || key === "tile" || key === "canvas";
    mesh.receiveShadow = true;
    scene.add(mesh);
  }
}
