import * as THREE from "three";
import { MeshBuilder } from "../util/mesh";
import { FENCE, POOL_C, POOL_WATER_Y, poolRadius } from "./site";
import type { Mats } from "./materials";
import { mergeGeoms } from "./foliage";

export interface PoolBuild {
  group: THREE.Group;
  /** fence runs as collision segments */
  fence: [number, number, number, number][];
  obstacles: { x: number; z: number; r: number }[];
}

/** North pool: clover basin, cream coping, refracting water, steel ladders, frameless glass fence, loungers, life rings. */
export function buildPool(M: Mats): PoolBuild {
  const group = new THREE.Group();
  group.name = "north-pool";
  const N = 160;
  const cop = new MeshBuilder();
  const wall = new MeshBuilder();
  const [cx, cz] = POOL_C;
  const ring: { x: number; z: number; nx: number; nz: number; r: number }[] = [];
  for (let i = 0; i <= N; i++) {
    const t = (i / N) * Math.PI * 2;
    const r = poolRadius(t);
    ring.push({ x: Math.cos(t), z: Math.sin(t), nx: Math.cos(t), nz: Math.sin(t), r });
  }
  // smooth radial normals for the lobes (approximate with finite differences)
  let arc = 0;
  const yTop = 0.065;
  const lipIn = -0.04;
  for (let i = 0; i < N; i++) {
    const a = ring[i];
    const b = ring[i + 1];
    const ax = cx + a.x * a.r;
    const az = cz + a.z * a.r;
    const bx = cx + b.x * b.r;
    const bz = cz + b.z * b.r;
    const seg = Math.hypot(bx - ax, bz - az);
    // outward horizontal normal of the boundary segment
    const nx = (bz - az) / seg;
    const nz = -(bx - ax) / seg;
    const sgn = nx * a.x + nz * a.z > 0 ? 1 : -1;
    const ox = nx * sgn;
    const oz = nz * sgn;
    const w = 0.38;
    const A0: [number, number, number] = [ax + ox * lipIn, yTop, az + oz * lipIn];
    const B0: [number, number, number] = [bx + ox * lipIn, yTop, bz + oz * lipIn];
    const A1: [number, number, number] = [ax + ox * w, yTop, az + oz * w];
    const B1: [number, number, number] = [bx + ox * w, yTop, bz + oz * w];
    // top (facing up): order so the normal points +y
    cop.quadUV(A0, A1, B1, B0, [arc, 0], [arc, w], [arc + seg, w], [arc + seg, 0]);
    // outer riser
    cop.quad([B1[0], 0, B1[2]], [A1[0], 0, A1[2]], [A1[0], yTop, A1[2]], [B1[0], yTop, B1[2]]);
    // inner bullnose (two facets) and basin wall
    const Am: [number, number, number] = [ax + ox * (lipIn + 0.02), yTop - 0.05, az + oz * (lipIn + 0.02)];
    const Bm: [number, number, number] = [bx + ox * (lipIn + 0.02), yTop - 0.05, bz + oz * (lipIn + 0.02)];
    cop.quad(Am, Bm, B0, A0);
    const Ab: [number, number, number] = [ax, yTop - 0.06, az];
    const Bb: [number, number, number] = [bx, yTop - 0.06, bz];
    cop.quad(Ab, Bb, Bm, Am);
    wall.quadUV([ax, POOL_WATER_Y - 0.4, az], [bx, POOL_WATER_Y - 0.4, bz], Bb, Ab, [arc, POOL_WATER_Y - 0.4], [arc + seg, POOL_WATER_Y - 0.4], [arc + seg, yTop - 0.06], [arc, yTop - 0.06]);
    arc += seg;
  }
  const copMesh = new THREE.Mesh(cop.build(), M.coping);
  copMesh.receiveShadow = true;
  copMesh.castShadow = true;
  group.add(copMesh);
  const wallMesh = new THREE.Mesh(wall.build(), M.poolTile);
  wallMesh.receiveShadow = true;
  group.add(wallMesh);
  // water surface: fan
  {
    const pos: number[] = [cx, POOL_WATER_Y, cz];
    const uv: number[] = [0, 0];
    const idx: number[] = [];
    for (let i = 0; i <= N; i++) {
      const a = ring[i];
      pos.push(cx + a.x * (a.r + 0.01), POOL_WATER_Y, cz + a.z * (a.r + 0.01));
      uv.push(a.x, a.z);
    }
    for (let i = 1; i <= N; i++) idx.push(0, i + 1, i);
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
    g.setIndex(idx);
    g.computeVertexNormals();
    const nrm = g.getAttribute("normal");
    for (let i = 0; i < nrm.count; i++) nrm.setXYZ(i, 0, 1, 0);
    const water = new THREE.Mesh(g, M.water);
    water.receiveShadow = true;
    water.name = "water";
    group.add(water);
  }

  // ladders (registry props): two curved steel rails and two treads, facing into the pool
  const tubes: THREE.BufferGeometry[] = [];
  for (const [lx, lz] of [[-177.88, 22.53], [-172.62, 16.88]] as const) {
    const t = Math.atan2(lz - cz, lx - cx);
    const r = poolRadius(t);
    const ox = Math.cos(t);
    const oz = Math.sin(t);
    const ex = cx + ox * r;
    const ez = cz + oz * r;
    const sx = -oz;
    const sz = ox;
    for (const side of [-0.25, 0.25]) {
      const bx = ex + sx * side;
      const bz = ez + sz * side;
      const curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(bx + ox * 0.42, 0.06, bz + oz * 0.42),
        new THREE.Vector3(bx + ox * 0.4, 0.75, bz + oz * 0.4),
        new THREE.Vector3(bx + ox * 0.18, 0.95, bz + oz * 0.18),
        new THREE.Vector3(bx - ox * 0.08, 0.7, bz - oz * 0.08),
        new THREE.Vector3(bx - ox * 0.14, -0.1, bz - oz * 0.14),
        new THREE.Vector3(bx - ox * 0.14, -1.0, bz - oz * 0.14),
      ]);
      tubes.push(new THREE.TubeGeometry(curve, 40, 0.021, 8, false));
    }
    for (const y of [-0.45, -0.75]) {
      const g = new THREE.BoxGeometry(0.5, 0.025, 0.08);
      g.rotateY(-Math.atan2(sz, sx));
      g.translate(ex - ox * 0.16, y, ez - oz * 0.16);
      tubes.push(g);
    }
  }
  // glass fence with spigot posts and a gate gap on the east side
  const fence: PoolBuild["fence"] = [];
  const fg = new MeshBuilder();
  const posts: THREE.BufferGeometry[] = [];
  const F = FENCE;
  const runs: [number, number, number, number][] = [
    [F.x0, F.z0, F.x1, F.z0],
    [F.x1, F.z0, F.x1, F.gate[0]],
    [F.x1, F.gate[1], F.x1, F.z1],
    [F.x1, F.z1, F.x0, F.z1],
    [F.x0, F.z1, F.x0, F.z0],
  ];
  for (const [x0, z0, x1, z1] of runs) {
    fence.push([x0, z0, x1, z1]);
    const len = Math.hypot(x1 - x0, z1 - z0);
    const n = Math.max(1, Math.round(len / 1.2));
    for (let k = 0; k < n; k++) {
      const t0 = k / n + 0.006;
      const t1 = (k + 1) / n - 0.006;
      const ax = x0 + (x1 - x0) * t0;
      const az = z0 + (z1 - z0) * t0;
      const bx = x0 + (x1 - x0) * t1;
      const bz = z0 + (z1 - z0) * t1;
      fg.quadUV([ax, 0.06, az], [bx, 0.06, bz], [bx, 1.08, bz], [ax, 1.08, az], [0, 0], [1, 0], [1, 1], [0, 1]);
      // brushed-steel spigot posts with two glass clamps each
      const ux = (bx - ax) / Math.hypot(bx - ax, bz - az);
      const uz = (bz - az) / Math.hypot(bx - ax, bz - az);
      for (const [px, pz, s] of [[ax, az, -1], [bx, bz, 1]] as const) {
        const g = new THREE.CylinderGeometry(0.022, 0.026, 1.12, 10);
        g.translate(px + ux * s * 0.012, 0.56, pz + uz * s * 0.012);
        posts.push(g);
        const base = new THREE.CylinderGeometry(0.045, 0.05, 0.03, 12);
        base.translate(px + ux * s * 0.012, 0.015, pz + uz * s * 0.012);
        posts.push(base);
        for (const y of [0.25, 0.85]) {
          const c = new THREE.BoxGeometry(0.06, 0.07, 0.035);
          c.rotateY(-Math.atan2(uz, ux));
          c.translate(px - ux * s * 0.01, y, pz - uz * s * 0.01);
          posts.push(c);
        }
      }
    }
  }
  const glassMesh = new THREE.Mesh(fg.build(), M.fenceGlass);
  glassMesh.renderOrder = 10;
  group.add(glassMesh);
  const steelMesh = new THREE.Mesh(mergeGeoms([...tubes, ...posts]), M.steel);
  steelMesh.castShadow = true;
  steelMesh.receiveShadow = true;
  group.add(steelMesh);

  // loungers on the south deck, outside the fence
  const obstacles: PoolBuild["obstacles"] = [];
  const frame = new MeshBuilder();
  const cush = new MeshBuilder();
  for (const x of [-183.0, -180.6, -178.2, -175.8]) {
    const z = 27.35;
    for (const [dx, dz] of [[-0.3, -0.9], [0.3, -0.9], [-0.3, 0.9], [0.3, 0.9]]) frame.box(x + dx - 0.02, 0, z + dz - 0.02, x + dx + 0.02, 0.3, z + dz + 0.02);
    frame.box(x - 0.34, 0.3, z - 0.95, x + 0.34, 0.34, z + 0.95);
    cush.box(x - 0.31, 0.34, z - 0.35, x + 0.31, 0.4, z + 0.92);
    // raised back rest toward the pool (north)
    const g = new MeshBuilder();
    g.box(-0.31, 0, -0.03, 0.31, 0.62, 0.03);
    const geo = g.build();
    geo.rotateX(-0.75);
    geo.translate(x, 0.36, z - 0.4);
    const m = new THREE.Mesh(geo, M.cushion);
    m.castShadow = true;
    m.receiveShadow = true;
    group.add(m);
    obstacles.push({ x, z: z - 0.5, r: 0.45 }, { x, z: z + 0.5, r: 0.45 });
  }
  const fm = new THREE.Mesh(frame.build(), M.lounger);
  fm.castShadow = true;
  fm.receiveShadow = true;
  group.add(fm);
  const cm = new THREE.Mesh(cush.build(), M.cushion);
  cm.castShadow = true;
  cm.receiveShadow = true;
  group.add(cm);

  // life rings hung on the fence (registry life_ring positions, snapped to the fence)
  for (const [x, z, rotY] of [[-181.36, F.z0 - 0.04, 0], [F.x1 + 0.04, 16.4, Math.PI / 2], [-178.35, F.z1 + 0.04, 0]] as const) {
    for (let k = 0; k < 8; k++) {
      const g = new THREE.TorusGeometry(0.28, 0.055, 8, 8, Math.PI / 4);
      g.rotateZ((k * Math.PI) / 4);
      g.rotateY(rotY);
      g.translate(x, 0.78, z);
      const m = new THREE.Mesh(g, k % 2 ? M.lifeRing : M.lifeRingWhite);
      m.castShadow = true;
      group.add(m);
    }
  }
  // parasols with white tables on the lawn beyond the fence (IMG_2204)
  {
    const canopy: THREE.BufferGeometry[] = [];
    const poles: THREE.BufferGeometry[] = [];
    for (const [x, z, r] of [[-169.4, 14.2, 1.25], [-169.2, 24.6, 1.35]] as const) {
      const c = new THREE.ConeGeometry(r, 0.42, 8, 1, true);
      c.translate(x, 2.38, z);
      canopy.push(c);
      const v = new THREE.CylinderGeometry(r * 0.98, r, 0.12, 8, 1, true);
      v.translate(x, 2.12, z);
      canopy.push(v);
      const p = new THREE.CylinderGeometry(0.025, 0.025, 2.6, 8);
      p.translate(x, 1.3, z);
      poles.push(p);
      const t = new THREE.CylinderGeometry(0.42, 0.42, 0.04, 20);
      t.translate(x, 0.72, z);
      poles.push(t);
      const l = new THREE.CylinderGeometry(0.035, 0.05, 0.7, 8);
      l.translate(x, 0.35, z);
      poles.push(l);
      obstacles.push({ x, z, r: 0.5 });
    }
    const cm2 = new THREE.Mesh(mergeGeoms(canopy), M.cushion);
    (cm2.material as THREE.Material).side = THREE.DoubleSide;
    cm2.castShadow = true;
    cm2.receiveShadow = true;
    group.add(cm2);
    const pm = new THREE.Mesh(mergeGeoms(poles), M.lounger);
    pm.castShadow = true;
    pm.receiveShadow = true;
    group.add(pm);
  }
  // pump / skimmer box (registry pump_box)
  {
    const b = new MeshBuilder();
    b.box(-184.55, 0, 27.2, -184.05, 0.55, 27.9);
    const m = new THREE.Mesh(b.build(), M.painted);
    m.castShadow = true;
    m.receiveShadow = true;
    group.add(m);
    obstacles.push({ x: -184.3, z: 27.55, r: 0.45 });
  }
  return { group, fence, obstacles };
}
