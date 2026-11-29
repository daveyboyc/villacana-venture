import * as THREE from "three";
import data from "../data/loira_north_outlines.json";
import { centroid } from "./geom";
import { plasterMaterial, surfaceTexture } from "./materials";
import { refine, siteY } from "./terrain";
import type { Vec2 } from "./types";

/**
 * Structural layout outlines for the areas north of Calle Loira and west of Gregorio Restaurante:
 * Gregorio Beach Camper Park (6267301UF1366N), Marbella Horses / Pony Club Villacana (6167905UF1366N
 * and OSM sand arenas 625813538-625813540), BV House (6167904UF1366N), the open fields along
 * Calle Nilo, Calle Támesis and Calle de la Luz, and the west corner villa (6166305UF1366N).
 * Built as clean Stage-2 Layout outlines so this area can be completed in later passes.
 */
export const loiraNorthOutlinesData = data;

const ZONE_LIFT = 0.22;
const SUBZONE_LIFT = 0.235;
const PITCH_LINE_LIFT = 0.245;
const ARENA_LIFT = 0.255;
const ROAD_EDGE_LIFT = 0.262;
const ROAD_LIFT = 0.27;
const BUILDING_FOUNDATION = 1.6;

/** Collision rings for the Catastro/aerial building outlines north of Calle Loira. */
export function loiraNorthOutlinesRings(): Vec2[][] {
  return data.buildings.map((b) => b.ring as Vec2[]);
}

/** Rings where auto-generated backdrop trees should not spawn (arenas, buildings, pools). */
export function loiraNorthExcludedRings(): Vec2[][] {
  return [
    ...data.arenas.map((a) => a.ring as Vec2[]),
    ...data.buildings.map((b) => b.ring as Vec2[]),
    ...data.pools.map((p) => p.ring as Vec2[]),
  ];
}

/** Road/track centrelines where auto-generated backdrop trees should not spawn. */
export function loiraNorthRoadPolylines(): { points: Vec2[]; width: number }[] {
  return data.roads.map((r) => ({ points: r.points as Vec2[], width: r.width }));
}

function shapeOf(ring: Vec2[]): THREE.Shape {
  return new THREE.Shape(ring.map(([x, z]) => new THREE.Vector2(x, -z)));
}

/** Flat horizontal polygon mesh with world-metre UVs, refined cleanly over `heightAt(x, z)`. */
function drapedSurface(
  ring: Vec2[],
  heightAt: (x: number, z: number) => number,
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
  const geo = refine(raw, heightAt, new THREE.Matrix4());
  if (geo !== raw) raw.dispose();
  const mesh = new THREE.Mesh(geo, material);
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

/** Low boundary curb/outline strip along a closed ring, following `siteY`. */
function addBoundaryCurb(
  parent: THREE.Object3D,
  ring: Vec2[],
  baseLift: number,
  height: number,
  thickness: number,
  material: THREE.Material,
  name: string,
): void {
  const n = ring.length;
  for (let i = 0; i < n; i++) {
    const a = ring[i];
    const b = ring[(i + 1) % n];
    const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
    if (len < 0.08) continue;
    const dx = (b[0] - a[0]) / len;
    const dz = (b[1] - a[1]) / len;
    const y0 = siteY(a[0], a[1]) + baseLift;
    const y1 = siteY(b[0], b[1]) + baseLift;
    const shape = new THREE.Shape();
    shape.moveTo(-thickness / 2, y0 - 0.35);
    shape.lineTo(len + thickness / 2, y1 - 0.35);
    shape.lineTo(len + thickness / 2, y1 + height);
    shape.lineTo(-thickness / 2, y0 + height);
    shape.closePath();
    const geo = new THREE.ExtrudeGeometry(shape, { depth: thickness, bevelEnabled: false });
    const coords = geo.getAttribute("position");
    for (let k = 0; k < coords.count; k++) {
      const along = coords.getX(k);
      const across = coords.getZ(k) - thickness / 2;
      coords.setXYZ(k, a[0] + dx * along - dz * across, coords.getY(k), a[1] + dz * along + dx * across);
    }
    geo.computeVertexNormals();
    const mesh = new THREE.Mesh(geo, material);
    mesh.name = name;
    mesh.castShadow = mesh.receiveShadow = true;
    parent.add(mesh);
  }
}

/** Post-and-rail equestrian fence around a sand paddock, riding arena or round lunge ring. */
function addArenaFence(
  parent: THREE.Object3D,
  ring: Vec2[],
  fenceHeight: number,
  material: THREE.Material,
  name: string,
): void {
  const n = ring.length;
  const postW = 0.11;
  const railH = 0.08;
  const railT = 0.06;
  const postGeo = new THREE.BoxGeometry(postW, fenceHeight + 0.25, postW);
  const railLevels = [fenceHeight * 0.48, fenceHeight * 0.92];

  for (let i = 0; i < n; i++) {
    const a = ring[i];
    const b = ring[(i + 1) % n];
    const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
    if (len < 0.08) continue;
    const dx = (b[0] - a[0]) / len;
    const dz = (b[1] - a[1]) / len;

    // Fence posts spaced roughly every 3 m along each edge (skip final endpoint: placed by next edge).
    const steps = Math.max(1, Math.round(len / 3.0));
    for (let s = 0; s < steps; s++) {
      const t = s / steps;
      const px = a[0] + (b[0] - a[0]) * t;
      const pz = a[1] + (b[1] - a[1]) * t;
      const py = siteY(px, pz) + ARENA_LIFT;
      const post = new THREE.Mesh(postGeo, material);
      post.position.set(px, py + (fenceHeight - 0.25) / 2, pz);
      post.castShadow = post.receiveShadow = true;
      post.name = `${name}-post`;
      parent.add(post);
    }

    // Two sloped horizontal rails connecting consecutive vertices.
    const y0 = siteY(a[0], a[1]) + ARENA_LIFT;
    const y1 = siteY(b[0], b[1]) + ARENA_LIFT;
    for (const level of railLevels) {
      const shape = new THREE.Shape();
      shape.moveTo(0, y0 + level - railH / 2);
      shape.lineTo(len, y1 + level - railH / 2);
      shape.lineTo(len, y1 + level + railH / 2);
      shape.lineTo(0, y0 + level + railH / 2);
      shape.closePath();
      const geo = new THREE.ExtrudeGeometry(shape, { depth: railT, bevelEnabled: false });
      const coords = geo.getAttribute("position");
      for (let k = 0; k < coords.count; k++) {
        const along = coords.getX(k);
        const across = coords.getZ(k) - railT / 2;
        coords.setXYZ(k, a[0] + dx * along - dz * across, coords.getY(k), a[1] + dz * along + dx * across);
      }
      geo.computeVertexNormals();
      const rail = new THREE.Mesh(geo, material);
      rail.castShadow = rail.receiveShadow = true;
      rail.name = `${name}-rail`;
      parent.add(rail);
    }
  }
}

/** Add structural layout outlines for the areas north of Calle Loira and west of Gregorio Restaurante. */
export function addLoiraNorthOutlines(scene: THREE.Scene): void {
  const group = new THREE.Group();
  group.name = data.id;
  group.userData.noDrape = true;
  group.userData.structural = true;
  scene.add(group);

  const turfTex = surfaceTexture("turf");
  const wallMat = plasterMaterial("#efeae0");
  const copingMat = new THREE.MeshStandardMaterial({ color: "#e8e3d6", roughness: 0.9 });
  const poolWaterMat = new THREE.MeshStandardMaterial({ color: "#58bfd1", roughness: 0.35, metalness: 0.05 });
  const roadEdgeMat = new THREE.MeshStandardMaterial({ color: "#e5dfd2", roughness: 0.94 });
  const pitchLineMat = new THREE.MeshStandardMaterial({ color: "#dad4c6", roughness: 0.95 });
  const whiteFenceMat = new THREE.MeshStandardMaterial({ color: "#e9e3d7", roughness: 0.88 });
  const timberFenceMat = new THREE.MeshStandardMaterial({ color: "#9c856b", roughness: 0.92 });
  const outlineLineMat = new THREE.LineBasicMaterial({ color: "#59564e" });

  // 1. Parcel and field ground zones draped over surveyed terrain.
  for (const zone of data.zones) {
    const ring = zone.ring as Vec2[];
    const lift = zone.id === "marbella-horses-north-garden" ? SUBZONE_LIFT : ZONE_LIFT;
    const isVegetated = zone.kind === "meadow" || zone.kind === "lawn" || zone.kind === "garden";
    const mat = new THREE.MeshStandardMaterial({
      color: zone.color,
      map: isVegetated ? turfTex : undefined,
      roughness: 0.96,
    });
    group.add(drapedSurface(ring, (x, z) => siteY(x, z) + lift, mat, zone.id));

    const curbMat = new THREE.MeshStandardMaterial({ color: zone.edgeColor, roughness: 0.94 });
    addBoundaryCurb(group, ring, lift, 0.24, 0.22, curbMat, `${zone.id}-outline`);
  }

  // 2. Camper Park schematic pitch-bay dividers along both sides of the central track.
  for (let i = 0; i < data.pitchLines.length; i++) {
    const seg = data.pitchLines[i] as Vec2[];
    group.add(
      drapedSurface(
        ribbon(seg, 0.24),
        (x, z) => siteY(x, z) + PITCH_LINE_LIFT,
        pitchLineMat,
        `camper-park-pitch-line-${i + 1}`,
      ),
    );
  }

  // 3. Equestrian sand paddock, main riding arena and round lunge ring with post-and-rail fences.
  for (const arena of data.arenas) {
    const ring = arena.ring as Vec2[];
    const sandMat = new THREE.MeshStandardMaterial({ color: arena.color, roughness: 0.97 });
    group.add(drapedSurface(ring, (x, z) => siteY(x, z) + ARENA_LIFT, sandMat, arena.id));
    const fenceMat = arena.id === "marbella-horses-south-paddock" ? timberFenceMat : whiteFenceMat;
    addArenaFence(group, ring, arena.fenceHeight, fenceMat, `${arena.id}-fence`);
  }

  // 4. Roads and tracks (Calle Nilo, Calle Támesis, north cross-track, C. de la Luz north, Camper Park track).
  for (const road of data.roads) {
    const pts = road.points as Vec2[];
    if (road.id !== "calle-de-la-luz-north") {
      group.add(
        drapedSurface(
          ribbon(pts, road.width + 0.36),
          (x, z) => siteY(x, z) + ROAD_EDGE_LIFT,
          roadEdgeMat,
          `${road.id}-edge`,
        ),
      );
    }
    const roadMat = new THREE.MeshStandardMaterial({ color: road.color, roughness: 0.94 });
    group.add(drapedSurface(ribbon(pts, road.width), (x, z) => siteY(x, z) + ROAD_LIFT, roadMat, road.id));
  }

  // 5. Swimming pool outlines (BV House and west corner villa) on level pool datums.
  for (const pool of data.pools) {
    const ring = pool.ring as Vec2[];
    const c = centroid(ring);
    const y = siteY(c.x, c.z) + ARENA_LIFT + 0.04;
    // Pale coping band slightly larger than water ring.
    const copingRing: Vec2[] = ring.map(([x, z]) => {
      const dx = x - c.x;
      const dz = z - c.z;
      const len = Math.hypot(dx, dz) || 1;
      return [x + (dx / len) * 0.55, z + (dz / len) * 0.55];
    });
    const copingGeo = new THREE.ShapeGeometry(shapeOf(copingRing));
    copingGeo.rotateX(-Math.PI / 2);
    const coping = new THREE.Mesh(copingGeo, copingMat);
    coping.position.y = y - 0.02;
    coping.receiveShadow = true;
    coping.name = `${pool.id}-coping`;
    group.add(coping);

    const waterGeo = new THREE.ShapeGeometry(shapeOf(ring));
    waterGeo.rotateX(-Math.PI / 2);
    const water = new THREE.Mesh(waterGeo, poolWaterMat);
    water.position.y = y + 0.01;
    water.receiveShadow = true;
    water.name = pool.id;
    group.add(water);
  }

  // 6. Structural building outline masses on level datums with opaque materials and extrusion groups.
  const roofMats = new Map<string, THREE.MeshStandardMaterial>();
  for (const b of data.buildings) {
    const ring = b.ring as Vec2[];
    const c = centroid(ring);
    const datumY = siteY(c.x, c.z) + ZONE_LIFT;
    let roofMat = roofMats.get(b.roofColor);
    if (!roofMat) {
      roofMat = new THREE.MeshStandardMaterial({ color: b.roofColor, roughness: 0.92 });
      roofMats.set(b.roofColor, roofMat);
    }
    const totalDepth = b.height + BUILDING_FOUNDATION;
    const geo = new THREE.ExtrudeGeometry(shapeOf(ring), { depth: totalDepth, bevelEnabled: false });
    geo.rotateX(-Math.PI / 2);
    const mesh = new THREE.Mesh(geo, [roofMat, wallMat]);
    mesh.position.y = datumY - BUILDING_FOUNDATION;
    mesh.castShadow = mesh.receiveShadow = true;
    mesh.name = b.id;
    mesh.userData.structural = true;
    group.add(mesh);

    const outline = new THREE.LineLoop(
      new THREE.BufferGeometry().setFromPoints(
        ring.map(([x, z]) => new THREE.Vector3(x, datumY + b.height + 0.02, z)),
      ),
      outlineLineMat,
    );
    outline.name = `${b.id}-outline`;
    group.add(outline);
  }
}
