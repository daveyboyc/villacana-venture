import * as THREE from "three";
import cervantes from "../data/cervantes_elena_steps.json";
import alberto from "../data/cervantes_alberto_steps.json";
import middlePool from "../data/middle_pool_steps.json";
import middlePoolNorth from "../data/middle_pool_north.json";
import picassoPath from "../data/picasso_path_steps.json";
import { roadHeight } from "./boundaries";
import { photoTexture, surfaceTexture, plasterMaterial } from "./materials";
import { siteY } from "./terrain";
import type { BoundaryReference, Vec2 } from "./types";

type FlightData = typeof cervantes;

/** Steps beside a lane ramp: photographed in data/cervantes_elena_steps.json, data/cervantes_alberto_steps.json, data/middle_pool_steps.json;
 * inferred from the laser survey on Calle de Picasso (data/picasso_path_steps.json). */
export const flights = [cervantes, alberto, middlePool, middlePoolNorth.steps, ...(picassoPath.flights as unknown as FlightData[])].map((steps: FlightData) => {
  const foot = steps.foot as Vec2, toward = steps.toward as Vec2;
  const length = Math.hypot(toward[0] - foot[0], toward[1] - foot[1]);
  const up: Vec2 = [(toward[0] - foot[0]) / length, (toward[1] - foot[1]) / length];
  // A quarter turn from the uphill direction: the north (or north-west) half of the lane.
  const side: Vec2 = [-up[1], up[0]];
  return { steps, foot, up, side };
});
type Flight = (typeof flights)[number];

const rise = (f: Flight) => siteY(f.foot[0] + f.up[0] * f.steps.end, f.foot[1] + f.up[1] * f.steps.end) - siteY(...f.foot);

/** Where a point falls on the flight: distance uphill from the foot and across from the lane centreline. */
function onFlight(f: Flight, x: number, z: number): { along: number; across: number } {
  const dx = x - f.foot[0], dz = z - f.foot[1];
  return { along: dx * f.up[0] + dz * f.up[1], across: dx * f.side[0] + dz * f.side[1] };
}

/** The height of the tread at this distance up the flight, above the foot. */
function treadHeight(f: Flight, along: number): number {
  const passed = f.steps.risers.filter((r) => along >= r).length;
  return (rise(f) * passed) / f.steps.risers.length;
}

/** Extra ground height on the steps, over the smooth slope the terrain already gives. */
export function stepsGroundOffset(x: number, z: number): number {
  for (const f of flights) {
    const { along, across } = onFlight(f, x, z);
    if (along < 0 || along > f.steps.end || across < f.steps.across[0] || across > f.steps.across[1]) continue;
    // Before the first riser, and wherever the ramp has caught up, the slope itself is the ground.
    return Math.max(0, siteY(...f.foot) + treadHeight(f, along) - siteY(x, z));
  }
  return 0;
}

export function addRampSteps(scene: THREE.Scene, reference: BoundaryReference): void {
  const tread = new THREE.MeshStandardMaterial({ color: "#ffffff", map: surfaceTexture("paving"), roughness: 1 });
  const stone = new THREE.MeshStandardMaterial({ color: "#ffffff", map: photoTexture("crazy-paving"), roughness: 1 });
  const riser = plasterMaterial("#f6f2e8");
  /** Box tops in metres, so stone and tiles are the same size on every tread, on the ramp and on the paths they meet. */
  const metreTop = (geometry: THREE.BoxGeometry, width: number, run: number, from: number) => {
    const uv = geometry.getAttribute("uv");
    for (let i = 8; i < 12; i++) uv.setXY(i, uv.getX(i) * width, uv.getY(i) * run - from);
    return geometry;
  };
  const TREAD_LIFT = 0.015;
  const RAMP_LIFT = 0.014;
  const FOOT_SKIRT = 0.12;
  for (const f of flights) {
    const { steps, foot, up, side } = f;
    const road = reference.roads.find((r) => r.id === steps.road);
    if (!road) continue;
    const base = roadHeight(road, ...foot).height + siteY(...foot);
    // Lanes are drawn above their ground (roadHeight), open ground is not: a flight that ends on open ground
    // instead of a lane ("landing": "ground") finishes level with it.
    const top = [foot[0] + up[0] * steps.end, foot[1] + up[1] * steps.end] as const;
    const onGround = (steps as { landing?: string }).landing === "ground";
    const totalRise = (onGround ? siteY(...top) : roadHeight(road, ...top).height + siteY(...top)) - base;
    const bottom = (onGround ? siteY(...foot) : base) - FOOT_SKIRT;
    const width = steps.across[1] - steps.across[0], mid = (steps.across[0] + steps.across[1]) / 2;
    const yaw = Math.atan2(up[0], up[1]);
    const step = (steps as { treads?: string }).treads === "stone" ? stone : tread;
    if (onGround) {
      // Beside the lane, not on it: paving at the lane's height closes the strip between its edge and the first riser.
      const from = -0.6, to = steps.risers[0], sill = base - 0.02, at = (from + to) / 2;
      const block = new THREE.Mesh(metreTop(new THREE.BoxGeometry(width, sill - bottom, to - from), width, to - from, from), [riser, riser, step, riser, riser, riser]);
      block.position.set(foot[0] + up[0] * at + side[0] * mid, (sill + bottom) / 2, foot[1] + up[1] * at + side[1] * mid);
      block.rotation.y = yaw;
      block.receiveShadow = block.userData.noDrape = block.userData.structural = true;
      block.name = steps.id;
      scene.add(block);
    }
    // A landing slab of stone, then the lane's own tiles again ("landingSlab", metres).
    const slab = (steps as { landingSlab?: number }).landingSlab;
    steps.risers.forEach((start, i) => {
      // Non-overlapping step blocks rooted below the road datum so side faces never z-fight and treads clear terrain triangles.
      const stop = i < steps.risers.length - 1 ? steps.risers[i + 1] : steps.end;
      const top = base + (totalRise * (i + 1)) / steps.risers.length + TREAD_LIFT;
      const height = top - bottom;
      const parts = slab && i === steps.risers.length - 1 ? [[start, start + slab, step], [start + slab, stop, tread]] as const : [[start, stop, step]] as const;
      for (const [a, b, finish] of parts) {
        const geometry = new THREE.BoxGeometry(width, height, b - a);
        const block = new THREE.Mesh(finish === stone || slab ? metreTop(geometry, width, b - a, a) : geometry, [riser, riser, finish, riser, riser, riser]);
        const at = (a + b) / 2;
        block.position.set(foot[0] + up[0] * at + side[0] * mid, bottom + height / 2, foot[1] + up[1] * at + side[1] * mid);
        block.rotation.y = yaw;
        block.castShadow = block.receiveShadow = true;
        block.userData.noDrape = true;
        block.userData.structural = true;
        block.name = steps.id;
        scene.add(block);
      }
    });
    // Half-width step flights sit beside a smooth terracotta ramp: cap the ramp half cleanly above the draped road/terrain.
    if (steps.across[0] * steps.across[1] >= 0) {
      const halfRoad = road.width / 2;
      const r0 = steps.across[1] <= 0 ? steps.across[1] : -halfRoad;
      const r1 = steps.across[1] <= 0 ? halfRoad : steps.across[0];
      if (r1 - r0 > 0.1) {
        const a0 = -0.15, a1 = steps.end + 0.15;
        const sample = (along: number) => base + totalRise * Math.max(0, Math.min(1, along / steps.end)) + RAMP_LIFT;
        const pt = (along: number, across: number, y: number): [number, number, number] => [
          foot[0] + up[0] * along + side[0] * across,
          y,
          foot[1] + up[1] * along + side[1] * across,
        ];
        const segs = [a0, 0, steps.end, a1];
        const topPos: number[] = [], topUv: number[] = [], skirtPos: number[] = [];
        const pushQuad = (out: number[], a: [number, number, number], b: [number, number, number], c: [number, number, number], d: [number, number, number]) => {
          out.push(...a, ...b, ...c, ...a, ...c, ...d);
        };
        for (let k = 0; k < segs.length - 1; k++) {
          const sA = segs[k], sB = segs[k + 1], yA = sample(sA), yB = sample(sB);
          const p00 = pt(sA, r0, yA), p01 = pt(sA, r1, yA), p11 = pt(sB, r1, yB), p10 = pt(sB, r0, yB);
          pushQuad(topPos, p00, p01, p11, p10);
          topUv.push(r0, sA, r1, sA, r1, sB, r0, sA, r1, sB, r0, sB);
          // Outer and inner vertical skirts down to bottom so no terrain sliver shows beneath the ramp edge.
          pushQuad(skirtPos, pt(sA, r0, bottom), pt(sB, r0, bottom), p10, p00);
          pushQuad(skirtPos, pt(sB, r1, bottom), pt(sA, r1, bottom), p01, p11);
        }
        const rampGeom = new THREE.BufferGeometry();
        rampGeom.setAttribute("position", new THREE.Float32BufferAttribute(topPos, 3));
        rampGeom.setAttribute("uv", new THREE.Float32BufferAttribute(topUv, 2));
        rampGeom.computeVertexNormals();
        const rampMat = tread.clone();
        rampMat.side = THREE.DoubleSide;
        const rampMesh = new THREE.Mesh(rampGeom, rampMat);
        rampMesh.receiveShadow = true;
        rampMesh.userData.noDrape = true;
        rampMesh.userData.structural = true;
        rampMesh.name = `${steps.id}-ramp`;
        scene.add(rampMesh);

        const skirtGeom = new THREE.BufferGeometry();
        skirtGeom.setAttribute("position", new THREE.Float32BufferAttribute(skirtPos, 3));
        skirtGeom.computeVertexNormals();
        const skirtMat = riser.clone();
        skirtMat.side = THREE.DoubleSide;
        const skirtMesh = new THREE.Mesh(skirtGeom, skirtMat);
        skirtMesh.receiveShadow = true;
        skirtMesh.userData.noDrape = true;
        skirtMesh.userData.structural = true;
        skirtMesh.name = `${steps.id}-ramp-skirt`;
        scene.add(skirtMesh);
      }
    }
  }
}
