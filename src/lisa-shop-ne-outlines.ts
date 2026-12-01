import * as THREE from "three";
import data from "../data/lisa_shop_ne_outlines.json";
import { centroid } from "./geom";
import { plasterMaterial, surfaceTexture } from "./materials";
import { refine, siteY } from "./terrain";
import type { Vec2 } from "./types";

/**
 * Stage-2 structural layout outlines for the north-east corner opposite Gregorio Restaurante:
 * Lisa Shop / Macdonald Villacana Reception (6268806UF1366N), red tennis court (OSM 47117799),
 * Macdonald Villacana Resort pools, clubhouse and hotel blocks (6268802-6268805UF1366N),
 * Calle Fragata, Calle Mesana, Calle Trinquete, hotel east access road, the tall hotel north
 * garden, Playa del Sol north bungalows (6367901, 6466301-06, 6466351-56) and west Albayalde
 * courtyards and diamond pools (6368301UF1366N).
 */
export const lisaShopNeOutlinesData = data;

const ZONE_LIFT = 0.22;
const SUBZONE_LIFT = 0.232;
const OUTLINE_LIFT = 0.242;
const WALK_LIFT = 0.248;
const COURT_LIFT = 0.255;
const COURT_LINE_LIFT = 0.26;
const ROAD_EDGE_LIFT = 0.263;
const ROAD_LIFT = 0.27;
const BUILDING_FOUNDATION = 2.0;
const POOL_SKIRT_DEPTH = 1.1;

type BuildingSpec = {
  id: string;
  name: string;
  parcelId: string;
  datumGroup: string;
  floors: number;
  height: number;
  roofColor: string;
  ring: number[][];
  holes?: number[][][];
};

/** Collision rings for the Catastro building outlines in the Lisa Shop / NE corner. */
export function lisaShopNeOutlinesRings(): Vec2[][] {
  return data.buildings.map((b) => b.ring as Vec2[]);
}

/** Rings where auto-generated backdrop trees should not spawn (tennis court, buildings, pools). */
export function lisaShopNeExcludedRings(): Vec2[][] {
  return [
    data.tennisCourt.ring as Vec2[],
    ...data.buildings.map((b) => b.ring as Vec2[]),
    ...data.pools.map((p) => p.copingRing as Vec2[]),
  ];
}

/** Road and walkway centrelines where auto-generated backdrop trees should not spawn. */
export function lisaShopNeRoadPolylines(): { points: Vec2[]; width: number }[] {
  return [
    ...data.roads.map((r) => ({ points: r.points as Vec2[], width: r.width })),
    ...data.walkways.map((w) => ({ points: w.points as Vec2[], width: w.width })),
  ];
}

function shapeOf(ring: Vec2[], holes?: Vec2[][]): THREE.Shape {
  const shape = new THREE.Shape(ring.map(([x, z]) => new THREE.Vector2(x, -z)));
  if (holes) {
    for (const h of holes) {
      shape.holes.push(new THREE.Path(h.map(([x, z]) => new THREE.Vector2(x, -z))));
    }
  }
  return shape;
}

/**
 * Flat horizontal polygon mesh with world-metre UVs, refined using `siteY` directly so `terrain.ts`
 * clips every surface along the exact 2 m survey grid diagonals, then shifted cleanly by `lift`.
 */
function drapedSurface(
  ring: Vec2[],
  lift: number,
  material: THREE.Material,
  name: string,
): THREE.Mesh {
  const raw = new THREE.ShapeGeometry(shapeOf(ring));
  raw.rotateX(-Math.PI / 2);
  const pos = raw.getAttribute("position");
  const uvs = new Float32Array(pos.count * 2);
  for (let i = 0; i < pos.count; i++) {
    uvs[i * 2] = pos.getX(i);
    uvs[i * 2 + 1] = pos.getZ(i);
  }
  raw.setAttribute("uv", new THREE.BufferAttribute(uvs, 2));
  const geo = refine(raw, siteY, new THREE.Matrix4());
  if (geo !== raw) raw.dispose();
  const mesh = new THREE.Mesh(geo, material);
  mesh.position.y = lift;
  mesh.name = name;
  mesh.receiveShadow = true;
  mesh.userData.noDrape = true;
  mesh.userData.structural = true;
  return mesh;
}

/** Ribbon polygon of `width` metres along a polyline. */
function ribbon(points: Vec2[], width: number): Vec2[] {
  const half = width / 2;
  const left: Vec2[] = [];
  const right: Vec2[] = [];
  for (let i = 0; i < points.length; i++) {
    const prev = points[Math.max(0, i - 1)];
    const next = points[Math.min(points.length - 1, i + 1)];
    const dx = next[0] - prev[0];
    const dz = next[1] - prev[1];
    const len = Math.hypot(dx, dz) || 1;
    const nx = (-dz / len) * half;
    const nz = (dx / len) * half;
    left.push([points[i][0] + nx, points[i][1] + nz]);
    right.push([points[i][0] - nx, points[i][1] - nz]);
  }
  return [...left, ...right.reverse()];
}

/** Post-to-post slim tennis court perimeter fence (~3 m spans) following `siteY`. */
function addCourtFence(
  parent: THREE.Object3D,
  ring: Vec2[],
  fenceHeight: number,
  material: THREE.Material,
  name: string,
): void {
  const n = ring.length;
  const postW = 0.08;
  const railH = 0.05;
  const railT = 0.04;
  const postGeo = new THREE.BoxGeometry(postW, fenceHeight + 0.3, postW);
  const railLevels = [0.18, fenceHeight * 0.52, fenceHeight - 0.04];

  for (let i = 0; i < n; i++) {
    const a = ring[i];
    const b = ring[(i + 1) % n];
    const edgeLen = Math.hypot(b[0] - a[0], b[1] - a[1]);
    if (edgeLen < 0.08) continue;
    const dx = (b[0] - a[0]) / edgeLen;
    const dz = (b[1] - a[1]) / edgeLen;

    const steps = Math.max(1, Math.round(edgeLen / 3.2));
    const spanLen = edgeLen / steps;
    for (let s = 0; s < steps; s++) {
      const t0 = s / steps;
      const t1 = (s + 1) / steps;
      const p0x = a[0] + (b[0] - a[0]) * t0;
      const p0z = a[1] + (b[1] - a[1]) * t0;
      const p1x = a[0] + (b[0] - a[0]) * t1;
      const p1z = a[1] + (b[1] - a[1]) * t1;
      const y0 = siteY(p0x, p0z) + COURT_LIFT;
      const y1 = siteY(p1x, p1z) + COURT_LIFT;

      const post = new THREE.Mesh(postGeo, material);
      post.position.set(p0x, y0 + (fenceHeight - 0.3) / 2, p0z);
      post.castShadow = post.receiveShadow = true;
      post.name = `${name}-post`;
      parent.add(post);

      for (const level of railLevels) {
        const shape = new THREE.Shape();
        shape.moveTo(0, y0 + level - railH / 2);
        shape.lineTo(spanLen, y1 + level - railH / 2);
        shape.lineTo(spanLen, y1 + level + railH / 2);
        shape.lineTo(0, y0 + level + railH / 2);
        shape.closePath();
        const geo = new THREE.ExtrudeGeometry(shape, { depth: railT, bevelEnabled: false });
        const coords = geo.getAttribute("position");
        for (let k = 0; k < coords.count; k++) {
          const along = coords.getX(k);
          const across = coords.getZ(k) - railT / 2;
          coords.setXYZ(k, p0x + dx * along - dz * across, coords.getY(k), p0z + dz * along + dx * across);
        }
        geo.computeVertexNormals();
        const rail = new THREE.Mesh(geo, material);
        rail.castShadow = rail.receiveShadow = true;
        rail.name = `${name}-rail`;
        parent.add(rail);
      }
    }
  }
}

/** Add structural layout outlines for Lisa Shop, Macdonald Villacana Resort & Calle Fragata NE corner. */
export function addLisaShopNeOutlines(scene: THREE.Scene): void {
  const group = new THREE.Group();
  group.name = data.id;
  group.userData.noDrape = true;
  group.userData.structural = true;
  scene.add(group);

  const turfTex = surfaceTexture("turf");
  const wallMat = plasterMaterial("#f2eee6");
  const copingMat = new THREE.MeshStandardMaterial({ color: "#e8e3d6", roughness: 0.9 });
  const copingSideMat = new THREE.MeshStandardMaterial({ color: "#d5cfc0", roughness: 0.94 });
  const poolWaterMat = new THREE.MeshStandardMaterial({ color: "#4ec0d4", roughness: 0.32, metalness: 0.05 });
  const roadEdgeMat = new THREE.MeshStandardMaterial({ color: "#e5dfd2", roughness: 0.94 });
  const walkMat = new THREE.MeshStandardMaterial({ color: "#d4cbb9", roughness: 0.94 });
  const courtLineMat = new THREE.MeshStandardMaterial({ color: "#f6f4ee", roughness: 0.85 });
  const courtFenceMat = new THREE.MeshStandardMaterial({ color: "#354b3c", roughness: 0.82 });
  const outlineLineMat = new THREE.LineBasicMaterial({ color: "#59564e" });

  // 1. Landscaped base zones draped on the exact 2 m survey grid.
  for (const zone of data.zones) {
    const mat = new THREE.MeshStandardMaterial({ color: zone.color, map: turfTex, roughness: 0.96 });
    group.add(drapedSurface(zone.ring as Vec2[], ZONE_LIFT, mat, zone.id));
  }

  // 2. Subzones (manicured Macdonald front lawns along C. de la Luz and Lisa Shop forecourt apron).
  for (const sz of data.subzones) {
    const mat = new THREE.MeshStandardMaterial({
      color: sz.color,
      map: sz.kind === "lawn" ? turfTex : undefined,
      roughness: 0.95,
    });
    group.add(drapedSurface(sz.ring as Vec2[], SUBZONE_LIFT, mat, sz.id));
  }

  // 3. Non-duplicated outer parcel boundary outline strips.
  const outlineMats = new Map<string, THREE.MeshStandardMaterial>();
  for (const line of data.outlineLines) {
    let mat = outlineMats.get(line.color);
    if (!mat) {
      mat = new THREE.MeshStandardMaterial({ color: line.color, roughness: 0.95 });
      outlineMats.set(line.color, mat);
    }
    group.add(drapedSurface(ribbon(line.points as Vec2[], 0.42), OUTLINE_LIFT, mat, line.id));
  }

  // 4. Internal Macdonald Villacana Resort pedestrian walkways.
  for (const walk of data.walkways) {
    group.add(drapedSurface(ribbon(walk.points as Vec2[], walk.width), WALK_LIFT, walkMat, walk.id));
  }

  // 5. Two-tone tennis court behind Lisa Shop (sage-green outer surround + terracotta-red inner playing court).
  const tc = data.tennisCourt;
  const courtMat = new THREE.MeshStandardMaterial({ color: tc.color, roughness: 0.92 });
  group.add(drapedSurface(tc.ring as Vec2[], COURT_LIFT, courtMat, tc.id));
  const innerCourtMat = new THREE.MeshStandardMaterial({ color: tc.innerColor, roughness: 0.92 });
  group.add(drapedSurface(tc.innerRing as Vec2[], COURT_LIFT + 0.0025, innerCourtMat, `${tc.id}-inner`));
  for (let i = 0; i < tc.lines.length; i++) {
    group.add(
      drapedSurface(ribbon(tc.lines[i] as Vec2[], 0.09), COURT_LINE_LIFT, courtLineMat, `${tc.id}-line-${i + 1}`),
    );
  }
  addCourtFence(group, tc.ring as Vec2[], tc.fenceHeight, courtFenceMat, `${tc.id}-fence`);

  // 6. Asphalt roads (Calle Fragata, Calle de la Luz north tip, hotel access road, Calle Mesana, Calle Trinquete).
  for (const road of data.roads) {
    const pts = road.points as Vec2[];
    if (road.id !== "calle-de-la-luz-top") {
      group.add(drapedSurface(ribbon(pts, road.width + 0.34), ROAD_EDGE_LIFT, roadEdgeMat, `${road.id}-edge`));
    }
    const roadMat = new THREE.MeshStandardMaterial({ color: road.color, roughness: 0.94 });
    group.add(drapedSurface(ribbon(pts, road.width), ROAD_LIFT, roadMat, road.id));
  }

  // 7. Swimming pools (Macdonald south & north, Albayalde south & north) with extruded coping plinths.
  for (const pool of data.pools) {
    const ring = pool.ring as Vec2[];
    const copingRing = pool.copingRing as Vec2[];
    let maxGroundY = -Infinity;
    for (const [x, z] of ring) maxGroundY = Math.max(maxGroundY, siteY(x, z));
    for (const [x, z] of copingRing) maxGroundY = Math.max(maxGroundY, siteY(x, z));
    const topY = maxGroundY + COURT_LIFT + 0.04;

    const copingGeo = new THREE.ExtrudeGeometry(shapeOf(copingRing), { depth: POOL_SKIRT_DEPTH, bevelEnabled: false });
    copingGeo.rotateX(-Math.PI / 2);
    const coping = new THREE.Mesh(copingGeo, [copingMat, copingSideMat]);
    coping.position.y = topY - POOL_SKIRT_DEPTH;
    coping.castShadow = coping.receiveShadow = true;
    coping.name = `${pool.id}-coping`;
    group.add(coping);

    const waterGeo = new THREE.ShapeGeometry(shapeOf(ring));
    waterGeo.rotateX(-Math.PI / 2);
    const water = new THREE.Mesh(waterGeo, poolWaterMat);
    water.position.y = topY + 0.015;
    water.receiveShadow = true;
    water.name = pool.id;
    group.add(water);
  }

  // 8. Structural building outline masses sharing one level datum per building group (preserving interior holes).
  // Lisa's Shop / Reception (6268806UF1366N) is rendered in full architectural detail by src/lisa-shop-details.ts.
  const buildings = (data.buildings as BuildingSpec[]).filter((b) => !b.id.startsWith("lisa-shop-"));
  const groupCentroids = new Map<string, { sx: number; sz: number; count: number }>();
  for (const b of buildings) {
    const c = centroid(b.ring as Vec2[]);
    const acc = groupCentroids.get(b.datumGroup) ?? { sx: 0, sz: 0, count: 0 };
    acc.sx += c.x;
    acc.sz += c.z;
    acc.count += 1;
    groupCentroids.set(b.datumGroup, acc);
  }
  const groupDatumY = new Map<string, number>();
  for (const [key, acc] of groupCentroids) {
    groupDatumY.set(key, siteY(acc.sx / acc.count, acc.sz / acc.count) + ZONE_LIFT);
  }

  const roofMats = new Map<string, THREE.MeshStandardMaterial>();
  for (const b of buildings) {
    const ring = b.ring as Vec2[];
    const holes = b.holes ? (b.holes as Vec2[][]) : undefined;
    const datumY = groupDatumY.get(b.datumGroup) ?? siteY(centroid(ring).x, centroid(ring).z) + ZONE_LIFT;
    let roofMat = roofMats.get(b.roofColor);
    if (!roofMat) {
      roofMat = new THREE.MeshStandardMaterial({ color: b.roofColor, roughness: 0.92 });
      roofMats.set(b.roofColor, roofMat);
    }
    const totalDepth = b.height + BUILDING_FOUNDATION;
    const geo = new THREE.ExtrudeGeometry(shapeOf(ring, holes), { depth: totalDepth, bevelEnabled: false });
    geo.rotateX(-Math.PI / 2);
    const mesh = new THREE.Mesh(geo, [roofMat, wallMat]);
    mesh.position.y = datumY - BUILDING_FOUNDATION;
    mesh.castShadow = mesh.receiveShadow = true;
    mesh.name = b.id;
    mesh.userData.structural = true;
    group.add(mesh);

    const outlineY = datumY + b.height + 0.02;
    const outline = new THREE.LineLoop(
      new THREE.BufferGeometry().setFromPoints(ring.map(([x, z]) => new THREE.Vector3(x, outlineY, z))),
      outlineLineMat,
    );
    outline.name = `${b.id}-outline`;
    group.add(outline);

    if (holes) {
      for (let hi = 0; hi < holes.length; hi++) {
        const holeOutline = new THREE.LineLoop(
          new THREE.BufferGeometry().setFromPoints(holes[hi].map(([x, z]) => new THREE.Vector3(x, outlineY, z))),
          outlineLineMat,
        );
        holeOutline.name = `${b.id}-hole-${hi + 1}-outline`;
        group.add(holeOutline);
      }
    }
  }
}
