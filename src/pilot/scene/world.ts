import walkway from "../../../data/elena_walkway.json";
import * as THREE from "three";
import type { QualityPreset } from "../config";
import { G } from "../render/globals";
import { groundMaterial, type GroundUniforms } from "../render/materials/surfaces";
import { MeshBuilder } from "../util/mesh";
import { toLocal, toWorld, type Frame } from "../util/geom";
import { buildArchitecture, onPaving, type Architecture } from "./architecture";
import { buildFoliage } from "./foliage";
import { makeMats, type Mats } from "./materials";
import { buildPool } from "./pool";
import { buildProps } from "./props";
import {
  RAMP, RUN, RISE, RISERS, GATE, DECK, FENCE, LANES, MIGUEL, MIGUEL_CEIL, MIGUEL_HW, MIGUEL_LEN, POOL_C, POOL_CIRCLES, RECTS, WALK, WALK_CEIL, WALK_COURT, WALK_FLOOR, WALK_GARDEN, WALK_HW, WALK_LEN,
  groundY, inEntrance, inPool, inRect, laneProject,
} from "./site";
import type { AirBox } from "../render/post/shafts";
import { buildMotes } from "./motes";

export type Surface = "tile" | "glaze" | "pebble" | "deck" | "rubber";

export interface World {
  group: THREE.Group;
  mats: Mats;
  arch: Architecture;
  /** can the player stand here (centre point, metres)? */
  walkable: (x: number, z: number) => boolean;
  groundY: (x: number, z: number) => number;
  surfaceAt: (x: number, z: number) => Surface;
  /** 0 outdoors, 1 inside a covered passage */
  coverAt: (x: number, z: number) => number;
  airs: AirBox[];
  lights: THREE.PointLight[];
  emitters: { x: number; z: number; kind: string }[];
  poolCentre: [number, number];
  motes: ReturnType<typeof buildMotes>;
}

const PEBBLE_MATS: [number, number, number, number][] = [];

export async function buildWorld(scene: THREE.Scene, progress: (p: number, t: string) => void, q: QualityPreset): Promise<World> {
  const group = new THREE.Group();
  group.name = "world";
  const M = makeMats();
  const tick = () => new Promise<void>((r) => setTimeout(r, 0));

  // Ground: one plane, the shader picks each floor from the lane / rect tables.
  progress(0.05, "Laying the terracotta");
  const v4 = () => new THREE.Vector4();
  const gu: GroundUniforms = {
    uGateway: { value: new THREE.Vector4(GATE.ox,GATE.oz,GATE.ax,GATE.az) },
    uLaneA: { value: Array.from({ length: 12 }, v4) },
    uLaneB: { value: Array.from({ length: 12 }, v4) },
    uRectA: { value: Array.from({ length: 8 }, v4) },
    uRectB: { value: Array.from({ length: 8 }, v4) },
    uRectC: { value: Array.from({ length: 8 }, v4) },
    uMatA: { value: Array.from({ length: 4 }, v4) },
    uPool: { value: Array.from({ length: 5 }, v4) },
    uDeck: { value: new THREE.Vector4(DECK.x0, DECK.x1, DECK.z0, DECK.z1) },
    uFence: { value: new THREE.Vector4(FENCE.x0, FENCE.x1, FENCE.z0, FENCE.z1) },
  };
  let li = 0;
  for (const l of LANES) {
    let acc = 0;
    for (let i = 0; i + 1 < l.pts.length && li < gu.uLaneA.value.length; i++) {
      const a = l.pts[i];
      const b = l.pts[i + 1];
      gu.uLaneA.value[li].set(a[0], a[1], b[0], b[1]);
      gu.uLaneB.value[li].set(l.hw, l.front, acc, l.kind);
      acc += Math.hypot(b[0] - a[0], b[1] - a[1]);
      li++;
    }
  }
  RECTS.forEach((r, i) => {
    gu.uRectA.value[i].set(r.f.ox, r.f.oz, r.f.ax, r.f.az);
    gu.uRectB.value[i].set(r.a0, r.a1, r.c0, r.c1);
    gu.uRectC.value[i].set(r.kind, r.y, 0, 0);
  });
  PEBBLE_MATS.length = 0;
  {
    const { along, across } = walkway.pebbleMat;
    const [x1, z1] = toWorld(WALK, (along[0] + along[1]) / 2, (across[0] + across[1]) / 2);
    PEBBLE_MATS.push([x1, z1, (along[1] - along[0]) / 2, Math.atan2(WALK.az, WALK.ax)]);
    const [x2, z2] = toWorld(MIGUEL, 4.9, 0);
    PEBBLE_MATS.push([x2, z2, 0.8, Math.atan2(MIGUEL.az, MIGUEL.ax)]);
  }
  PEBBLE_MATS.forEach((m, i) => gu.uMatA.value[i].set(m[0], m[1], m[2], m[3]));
  POOL_CIRCLES.forEach(([cx, cz, r], i) => gu.uPool.value[i].set(POOL_C[0] + cx, POOL_C[1] + cz, r, 0));
  const gmat = groundMaterial(gu);
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(170, 170).rotateX(-Math.PI / 2), gmat);
  ground.position.set(-160, 0, 50);
  ground.receiveShadow = true;
  ground.name = "ground";
  group.add(ground);
  // raised floors (walkway and its court) use the same material
  {
    const g = new THREE.BufferGeometry();
    const pts: [number, number, number, number][] = [
      [1.0, WALK_LEN, -WALK_HW, 0.12],
      [walkway.level.rampLength, WALK_LEN, 0.12, WALK_HW],
      [WALK_LEN, WALK_COURT.a1, -WALK_COURT.hw, WALK_COURT.hw],
      [WALK_GARDEN.a0, WALK_GARDEN.a1 + 0.3, -WALK_GARDEN.hw, WALK_GARDEN.hw],
    ];
    const pos: number[] = [];
    const idx: number[] = [];
    for (const [a0, a1, c0, c1] of pts) {
      const b = pos.length / 3;
      for (const [a, c] of [[a0, c0], [a1, c0], [a1, c1], [a0, c1]]) {
        const [x, z] = toWorld(WALK, a, c);
        pos.push(x, WALK_FLOOR, z);
      }
      idx.push(b, b + 2, b + 1, b, b + 3, b + 2);
    }
    g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute("normal", new THREE.Float32BufferAttribute(pos.map((_, i) => (i % 3 === 1 ? 1 : 0)), 3));
    g.setAttribute("uv", new THREE.Float32BufferAttribute(new Array((pos.length / 3) * 2).fill(0), 2));
    g.setIndex(idx);
    // make sure the faces point up whatever the frame handedness
    g.computeVertexNormals();
    const n = g.getAttribute("normal");
    if (n.getY(0) < 0) {
      for (let i = 0; i < idx.length; i += 3) [idx[i + 1], idx[i + 2]] = [idx[i + 2], idx[i + 1]];
      g.setIndex(idx);
      g.computeVertexNormals();
    }
    const m = new THREE.Mesh(g, gmat);
    m.receiveShadow = true;
    group.add(m);
  }
  await tick();

  // IMG_2286. Keep the tile shader in world space across all the treads.
  const upper = new MeshBuilder();
  const strip = (f: Frame, a: number, b: number, l: number, r: number, y: number, end = y) => {
    const at = (s: number, c: number, h: number): [number, number, number] => {
      const [x, z] = toWorld(f, s, c);
      return [x, h, z];
    };
    upper.quad(at(a,l,y), at(a,r,y), at(b,r,end), at(b,l,end));
  };
  strip(RAMP, 0, RUN, -0.77, 0.02, 0, RISE);
  RISERS.forEach((a,i) => strip(RAMP, a, RISERS[i+1] ?? RUN, 0.02, 0.77, RISE * (i+1) / RISERS.length));
  strip(RAMP, RUN, 39.4, -1.12, 1.12, RISE);
  strip(MIGUEL, -0.9, MIGUEL_LEN, -MIGUEL_HW, MIGUEL_HW, RISE + 0.001);
  const inner = LANES.find(l => l.id === "miguel-inner")!;
  const [first, last] = [inner.pts[0], inner.pts[2]];
  upper.box(first[0]-1.8, 0, first[1]-0.65, last[0]+1.8, RISE, last[1]+1);
  const raised = new THREE.Mesh(upper.build(), gmat);
  raised.receiveShadow = true;
  raised.name = "cervantes-upper-lane";
  group.add(raised);
  progress(0.2, "Raising the walls");
  const arch = buildArchitecture(M);
  group.add(arch.group);
  await tick();

  progress(0.45, "Filling the north pool");
  const pool = buildPool(M);
  group.add(pool.group);
  const props = buildProps(M, arch);
  group.add(props.group);
  await tick();

  const obstacles = [...pool.obstacles, ...props.obstacles];
  const walkable = (x: number, z: number): boolean => {
    // One continuous route across the apron, ramp and arch. Insetting
    // neighbouring rectangles separately leaves invisible gaps at the seams.
    const [a, c] = toLocal(WALK, x, z);
    if (a >= WALK_COURT.a1 - 0.34 && a <= WALK_GARDEN.a1 && Math.abs(c) < WALK_GARDEN.hw) return false;
    const width = a > WALK_LEN - 0.55 ? 1.15 : WALK_HW;
    let ok = a >= -1.38 && a < WALK_COURT.a1 - 0.34 && Math.abs(c) < width - 0.22;
    if (inEntrance(a, c, 0.22)) ok = true;
    if (a >= 0 && a < WALK_COURT.a1 && Math.abs(c) < WALK_HW && !ok) return false;
    for (const l of LANES) {
      const pr = laneProject(l, x, z);
      if (pr.d <= l.hw - 0.05 && pr.s >= l.walk[0] && pr.s <= l.walk[1]) ok = true;
    }
    if (!ok) for (const r of RECTS) if (inRect(r, x, z, -0.22)) ok = true;
    if (!ok && x > DECK.x0 + 0.25 && x < DECK.x1 && z > DECK.z0 + 0.25 && z < DECK.z1 - 0.25) ok = true;
    if (!ok) return false;
    const [gateA, gateC] = toLocal(GATE,x,z);
    if (gateA > -1 && gateA < 0.4 && Math.abs(gateC) > 0.51 && Math.abs(gateC) < 3.9) return false;
    const [ma, mc] = toLocal(MIGUEL,x,z);
    if (Math.abs(ma - MIGUEL_LEN + 0.15) < 0.36 && Math.abs(mc) > 0.9 && Math.abs(mc) < MIGUEL_HW + 0.3) return false;
    if (inPool(x, z, 0.45)) return false;
    for (const o of obstacles) if (Math.hypot(x - o.x, z - o.z) < o.r + 0.2) return false;
    for (const [x0, z0, x1, z1] of pool.fence) {
      const dx = x1 - x0;
      const dz = z1 - z0;
      const l2 = dx * dx + dz * dz;
      const t = Math.max(0, Math.min(1, ((x - x0) * dx + (z - z0) * dz) / l2));
      if (Math.hypot(x - (x0 + dx * t), z - (z0 + dz * t)) < 0.28) return false;
    }
    return true;
  };

  progress(0.6, "Training the bougainvillea");
  const foliage = buildFoliage(M, arch, q.foliageDensity, (x, z, m) => onPaving(x, z, m), props.balls);
  group.add(foliage.group);
  for (const o of foliage.obstacles) obstacles.push(o);
  await tick();

  // lantern light: only lit pendants carry real point lights
  const lights: THREE.PointLight[] = [];
  for (const l of arch.lanterns.filter((s) => s.hanging)) {
    const p = new THREE.PointLight(0xffc489, 1.3, 6.5, 2);
    // below the lantern body: lights the floor and walls, never the iron bars a centimetre from the bulb
    p.position.set(l.x, l.y - 0.9, l.z);
    p.castShadow = false;
    group.add(p);
    lights.push(p);
  }

  // covered passages for the bounce / sky-occlusion model and the shaft air boxes
  const covers: [number, number, number, number, number, number, number, number][] = [];
  {
    const [wx, wz] = toWorld(WALK, WALK_LEN / 2, 0);
    covers.push([wx, wz, WALK.ax, WALK.az, WALK_LEN / 2, WALK_HW, WALK_CEIL, 2.4]);
    const [mx, mz] = toWorld(MIGUEL, MIGUEL_LEN / 2, 0);
    covers.push([mx, mz, MIGUEL.ax, MIGUEL.az, MIGUEL_LEN / 2, MIGUEL_HW, MIGUEL_CEIL, 2.2]);
  }
  covers.forEach((c, i) => {
    G.uCoverA.value[i].set(c[0], c[1], c[2], c[3]);
    G.uCoverB.value[i].set(c[4], c[5], c[6], c[7]);
  });
  const airs: AirBox[] = covers.map((c) => ({ cx: c[0], cz: c[1], ax: c[2], az: c[3], halfLen: c[4] + 1.2, halfWidth: c[5] + 0.2, height: c[6] + 0.2, density: 0.2 }));
  {
    // dusty air in the court and garden, where the low sun comes in
    const a0 = WALK_COURT.a0;
    const a1 = WALK_GARDEN.a1;
    const [gx, gz] = toWorld(WALK, (a0 + a1) / 2, 0);
    airs.push({ cx: gx, cz: gz, ax: WALK.ax, az: WALK.az, halfLen: (a1 - a0) / 2, halfWidth: WALK_COURT.hw + 0.2, height: 3.6, density: 0.18 });
  }
  const coverAt = (x: number, z: number): number => {
    for (const c of covers) {
      const dx = x - c[0];
      const dz = z - c[1];
      const a = dx * c[2] + dz * c[3];
      const cc = -dx * c[3] + dz * c[2];
      if (Math.abs(a) < c[4] && Math.abs(cc) < c[5] + 0.1) return Math.min(1, (c[4] - Math.abs(a)) / 2);
    }
    return 0;
  };
  const surfaceAt = (x: number, z: number): Surface => {
    for (const m of PEBBLE_MATS) {
      const dx = x - m[0];
      const dz = z - m[1];
      const ca = Math.cos(m[3]);
      const sa = Math.sin(m[3]);
      if (Math.abs(ca * dx + sa * dz) < m[2] && Math.abs(-sa * dx + ca * dz) < (m === PEBBLE_MATS[0] ? 0.6 : m[2] * 0.86)) return "pebble";
    }
    const [a, c] = toLocal(WALK, x, z);
    if (inEntrance(a, c) && Math.abs(c) > WALK_HW) return "tile";
    if (a > 0 && a < 1.65 && c > 0.12 && c < WALK_HW) return "rubber";
    for (const r of RECTS) if (inRect(r, x, z) && r.kind === 2) return "glaze";
    if (x > DECK.x0 && x < DECK.x1 && z > DECK.z0 && z < DECK.z1) return "deck";
    for (const l of LANES) if (laneProject(l, x, z).d < l.hw && l.kind === 2) return "glaze";
    return "tile";
  };
  void FENCE;
  const motes = buildMotes([
    { f: WALK, a0: 0.2, a1: WALK_LEN, c0: -WALK_HW + 0.05, c1: WALK_HW - 0.05, y0: WALK_FLOOR + 0.1, y1: WALK_CEIL - 0.1, n: 1400 },
    { f: WALK, a0: WALK_LEN, a1: WALK_GARDEN.a1, c0: -WALK_GARDEN.hw, c1: WALK_GARDEN.hw, y0: WALK_FLOOR + 0.1, y1: 3.3, n: 1600 },
  ]);
  group.add(motes.group);
  scene.add(group);
  progress(1, "Ready");
  const emitters = [...foliage.emitters, { x: POOL_C[0], z: POOL_C[1], kind: "pool" }];
  return { group, mats: M, arch, walkable, groundY, surfaceAt, coverAt, airs, lights, emitters, poolCentre: POOL_C, motes };
}
