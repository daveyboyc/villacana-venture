import { aggregate, coursedBox, glazing, grain, stoneFinish } from "./gregorio-finishes";
import { Details, chairFrame, pierLantern, roofTrim } from "./gregorio-detail";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import data from "../data/gregorio_restaurant.json";
import { centroid } from "./geom";
import { photoMetres, photoTexture, plasterMaterial, standardMaterial } from "./materials";
import { hash2d as hash, shapeOf } from "./mesh-kit";
import { addSprites, type SpritePlacement } from "./sprites";
import { siteY } from "./terrain";
import type { Vec2 } from "./types";

const mainRing = data.mainBuilding.ring as Vec2[];
const terraceRing = data.terrace.ring as Vec2[];
const outbuildingRing = data.outbuilding.ring as Vec2[];

/** Collision rings for the roofed restaurant hall and the rear Catastro part1 outbuilding. */
export const gregorioRestaurantRings = (): Vec2[][] => [mainRing, outbuildingRing];

/** Building local frame anchored at the SW corner of the SE terrace:
 *  +u runs SW -> NE along the terrace front; +v runs SE -> NW into the restaurant. */
function buildingFrame() {
  const origin = terraceRing[0];
  const seCorner = terraceRing[1];
  const mainCenter = centroid(mainRing);
  const dx = seCorner[0] - origin[0], dz = seCorner[1] - origin[1];
  const frontWidth = Math.hypot(dx, dz) || 1;
  const ux = dx / frontWidth, uz = dz / frontWidth;
  let vx = -uz, vz = ux;
  if (vx * (mainCenter.x - origin[0]) + vz * (mainCenter.z - origin[1]) < 0) {
    vx = -vx;
    vz = -vz;
  }
  const yaw = Math.atan2(-uz, ux);
  const toWorld = (u: number, v: number): Vec2 => [origin[0] + ux * u + vx * v, origin[1] + uz * u + vz * v];
  const toUV = ([x, z]: Vec2): Vec2 => {
    const rx = x - origin[0], rz = z - origin[1];
    return [rx * ux + rz * uz, rx * vx + rz * vz];
  };
  return { origin, frontWidth, ux, uz, vx, vz, yaw, toWorld, toUV };
}

/** Rustic reddish-brown brick texture for pilasters, arch surrounds and terrace piers. */
function brickTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const g = canvas.getContext("2d")!;
  g.fillStyle = "#c8b9a3";
  g.fillRect(0, 0, size, size);
  const tones = [data.colors.brick, "#a85f44", "#8a4a35", "#9e5a40", "#7d422f"];
  const rows = 12, cols = 4;
  const rh = size / rows, cw = size / cols;
  for (let r = 0; r < rows; r++) {
    const off = (r % 2) * (cw * 0.5);
    for (let c = -1; c <= cols; c++) {
      g.fillStyle = tones[Math.floor(hash(r * 11 + c, c * 5) * tones.length)];
      g.fillRect(c * cw + off + 2, r * rh + 2, cw - 4, rh - 4);
    }
  }
  grain(g, 28);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.setScalar(1 / 1.1);
  tex.anisotropy = 8;
  return tex;
}

/** Terracotta square terrace tiles with small white diamond corner insets (site_terraza.jpg). */
function terraceTileTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const g = canvas.getContext("2d")!;
  g.fillStyle = "#8d7c6a";
  g.fillRect(0, 0, size, size);
  const unit = size / 4;
  const tones = ["#b37152", "#aa6a4c", "#ba7757", "#a36547"];
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 4; c++) {
      g.fillStyle = tones[(r * 3 + c * 5) % tones.length];
      g.fillRect(c * unit + 1, r * unit + 1, unit - 2, unit - 2);
      g.fillStyle = "#ffe4bf48";
      g.fillRect(c * unit + 2, r * unit + 1, unit - 4, 1);
      g.fillStyle = "#481d183f";
      g.fillRect(c * unit + 2, (r+1) * unit - 2, unit - 4, 1);
    }
  }
  // Small white square diamond insets at tile corners (site_terraza.jpg).
  g.fillStyle = "#efeae0";
  const d = 8;
  for (let r = 0; r <= 4; r++) {
    for (let c = 0; c <= 4; c++) {
      const cx = c * unit, cy = r * unit;
      g.beginPath();
      g.moveTo(cx, cy - d);
      g.lineTo(cx + d, cy);
      g.lineTo(cx, cy + d);
      g.lineTo(cx - d, cy);
      g.closePath();
      g.fill();
    }
  }
  grain(g, 28);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.setScalar(1 / 1.6);
  tex.anisotropy = 8;
  return tex;
}

/** Rooftop turret frieze sign band: RESTAURANTE GREGORIO (site_secundaria.jpg, site_banner.jpg). */
function signBandTexture(text: string): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 128;
  const g = canvas.getContext("2d")!;
  g.fillStyle = data.colors.signBg;
  g.fillRect(0, 0, 1024, 128);
  g.strokeStyle = "#6c7a89";
  g.lineWidth = 6;
  g.strokeRect(8, 8, 1008, 112);
  g.fillStyle = data.colors.signText;
  g.font = "700 82px Georgia, serif";
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.fillText(text, 512, 66, 968);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

/** Four-sided sloped roof frustum (either a perimeter mansard skirt or a full hipped roof)
 *  with UVs in real metres so `roof-tiles` tiles at true scale down each slope. */
function slopedRoofGeometry(
  outerMinX: number, outerMaxX: number, outerMinZ: number, outerMaxZ: number, yLow: number,
  innerMinX: number, innerMaxX: number, innerMinZ: number, innerMaxZ: number, yHigh: number,
): THREE.BufferGeometry {
  const positions: number[] = [];
  const uvs: number[] = [];
  const addQuad = (a: [number, number, number], b: [number, number, number], c: [number, number, number], d: [number, number, number]) => {
    const along = Math.hypot(b[0] - a[0], b[2] - a[2]);
    const slope = Math.hypot((d[0] + c[0] - a[0] - b[0]) / 2, yHigh - yLow, (d[2] + c[2] - a[2] - b[2]) / 2);
    const topAlong = Math.hypot(c[0] - d[0], c[2] - d[2]);
    const inset = (along - topAlong) / 2;
    const tri = (p: [number, number, number], q: [number, number, number], r: [number, number, number], up: [number, number], uq: [number, number], ur: [number, number]) => {
      positions.push(...p, ...q, ...r);
      uvs.push(...up, ...uq, ...ur);
    };
    tri(a, b, c, [0, 0], [along, 0], [along - inset, slope]);
    tri(a, c, d, [0, 0], [along - inset, slope], [inset, slope]);
  };
  // Four outer slopes, wound counter-clockwise when viewed from outside (+normal outward/upward).
  // South-east (+Z face)
  addQuad([outerMinX, yLow, outerMaxZ], [outerMaxX, yLow, outerMaxZ], [innerMaxX, yHigh, innerMaxZ], [innerMinX, yHigh, innerMaxZ]);
  // North-east (+X face)
  addQuad([outerMaxX, yLow, outerMaxZ], [outerMaxX, yLow, outerMinZ], [innerMaxX, yHigh, innerMinZ], [innerMaxX, yHigh, innerMaxZ]);
  // North-west (-Z face)
  addQuad([outerMaxX, yLow, outerMinZ], [outerMinX, yLow, outerMinZ], [innerMinX, yHigh, innerMinZ], [innerMaxX, yHigh, innerMinZ]);
  // South-west (-X face)
  addQuad([outerMinX, yLow, outerMinZ], [outerMinX, yLow, outerMaxZ], [innerMinX, yHigh, innerMaxZ], [innerMinX, yHigh, innerMinZ]);

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geo.computeVertexNormals();
  return geo;
}

/** Arched window assembly with rustic brick surround, dark recessed frame and opaque glazing. */
function archedWindow(
  width: number, height: number, brickMat: THREE.Material, frameMat: THREE.Material, glassMat: THREE.Material,
): THREE.Group {
  const g = new THREE.Group();
  const radius = width / 2;
  const straight = Math.max(0.1, height - radius);
  const archShape = (halfW: number, rise: number, bottom: number) => {
    const s = new THREE.Shape();
    s.moveTo(-halfW, bottom);
    s.lineTo(halfW, bottom);
    s.lineTo(halfW, straight);
    s.absellipse(0, straight, halfW, rise, 0, Math.PI, false);
    s.closePath();
    return s;
  };
  const border = 0.16;
  const surround = archShape(radius + border, radius + border, 0);
  const cutout = new THREE.Path();
  cutout.moveTo(-radius, 0.04);
  cutout.lineTo(radius, 0.04);
  cutout.lineTo(radius, straight);
  cutout.absellipse(0, straight, radius, radius, 0, Math.PI, false);
  cutout.closePath();
  surround.holes.push(cutout);

  const brickMesh = new THREE.Mesh(new THREE.ExtrudeGeometry(surround, { depth: 0.255, bevelEnabled: false, curveSegments: 16 }), brickMat);
  brickMesh.castShadow = brickMesh.receiveShadow = true;
  g.add(brickMesh);

  const sill = new THREE.Mesh(coursedBox(width + border * 2 + 0.08, 0.085, 0.37), brickMat);
  sill.position.set(0, 0.02, 0.135);
  sill.castShadow = sill.receiveShadow = true;
  g.add(sill);

  const frameMesh = new THREE.Mesh(new THREE.ExtrudeGeometry(archShape(radius, radius, 0.04), { depth: 0.07, bevelEnabled: false, curveSegments: 16 }), frameMat);
  g.add(frameMesh);

  const innerR = Math.max(0.12, radius - 0.07);
  const glassMesh = new THREE.Mesh(new THREE.ExtrudeGeometry(archShape(innerR, innerR, 0.11), { depth: 0.02, bevelEnabled: false, curveSegments: 16 }), glassMat);
  const { uv, position } = glassMesh.geometry.attributes;
  for (let i = 0; i < uv.count; i++)
    uv.setXY(i, 0.5 + position.getX(i) / (2 * innerR), (position.getY(i) - 0.11) / (straight + innerR - 0.11));
  glassMesh.position.z = 0.065;
  g.add(glassMesh);

  // Timber transom, separate opening lights and a fan above the spring.
  const d = new Details(), wood = 0x503422;
  d.box([width, 0.066, 0.064], [0, straight, 0.104], wood);
  const leaves = width > 1 ? 4 : 2;
  for (let i = 1; i < leaves; i++)
    d.box([0.044, straight - 0.075, 0.053], [width * i / leaves - radius, (straight + 0.075) / 2, 0.1], wood);
  for (let i = 1; i < leaves; i++) {
    const a = Math.PI * i / leaves;
    d.rod([0, straight, 0.103], [innerR * Math.cos(a), straight + innerR * Math.sin(a), 0.103], 0.019, wood);
  }
  // Radiating bricks, rather than horizontal courses across the head.
  const count = Math.ceil(Math.PI * (radius + border / 2) / 0.12);
  for (let i = 0; i < count; i++) {
    const a = Math.PI * (i + 0.5) / count;
    const brick = new THREE.BoxGeometry(border, radius * Math.PI / count - 0.006, 0.046);
    d.put(brick.translate(radius + border / 2, 0, 0.24).rotateZ(a).translate(0, straight, 0),
      [0x91432e, 0xaf593a, 0x9f5033][i % 3]);
  }
  d.finish(g, "gregorio-fanlight");
  return g;
}

function putBox(parent: THREE.Object3D, w: number, h: number, d: number, x: number, y: number, z: number, mat: THREE.Material, name?: string): THREE.Mesh {
  const courses = mat instanceof THREE.MeshStandardMaterial && mat.map && mat.map.repeat.x < 1;
  const mesh = new THREE.Mesh(courses ? coursedBox(w, h, d) : new THREE.BoxGeometry(w, h, d), mat);
  if (name) mesh.name = name;
  mesh.position.set(x, y, z);
  mesh.castShadow = mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}

/**
 * Gregorio Restaurante (Calle Loira 2, Catastro parcel 6267302UF1366N):
 * - Single-storey fieldstone-and-brick restaurant hall with pitched terracotta barrel-tile skirt,
 *   flat roof deck and post-2016 rooftop turret carrying the RESTAURANTE GREGORIO sign.
 * - Open-air raised terracotta terrace on the SE half of Catastro part2, with white balustrade,
 *   brick piers, two ramps and three cream retractable awnings.
 * - Detached flat-roofed rear outbuilding (Catastro part1).
 * Visible in Inspect (Layout and Show details); outdoor furniture, pier lanterns, flower beds
 * and front palms appear with Show details.
 */
export function addGregorioRestaurant(scene: THREE.Scene, plant = addSprites): void {
  const group = new THREE.Group();
  group.name = data.id;
  group.userData.noDrape = true;
  group.userData.structural = true;
  scene.add(group);

  const frame = buildingFrame();
  const mainCenter = centroid(mainRing);
  const mainDatumY = siteY(mainCenter.x, mainCenter.z) + data.mainBuilding.floorOffset;

  // Materials (all opaque, reusing src/materials.ts where appropriate).
  const stoneTex = stoneFinish(true);
  const stoneWallMat = new THREE.MeshStandardMaterial({ map: stoneTex, roughness: 0.94 });
  const brickTex = brickTexture();
  const brickMat = new THREE.MeshStandardMaterial({ map: brickTex, roughness: 0.9 });
  const brickCapMat = standardMaterial({ color: data.colors.brickCap, roughness: 0.86 });
  const flatRoofMat = standardMaterial({ color: data.colors.flatRoof, roughness: 0.94 });
  const awningMat = standardMaterial({ color: data.colors.awning, roughness: 0.85 });
  const balustradeMat = plasterMaterial(data.colors.balustrade);
  const frameMat = standardMaterial({ color: data.colors.frame, roughness: 0.65 });
  const glassMat = new THREE.MeshStandardMaterial({ map: glazing(), roughness: 0.24, metalness: 0.08 });
  const rampMat = new THREE.MeshStandardMaterial({
    color: data.colors.ramp, map: aggregate(), roughness: 0.92,
  });
  const terraceTileMat = new THREE.MeshStandardMaterial({ map: terraceTileTexture(), roughness: 0.88 });

  const tileMap = photoTexture("roof-tiles").clone();
  const tileNorm = photoTexture("roof-tiles", true).clone();
  for (const t of [tileMap, tileNorm]) {
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(1 / photoMetres("roof-tiles"), 1 / photoMetres("roof-tiles"));
    t.needsUpdate = true;
  }
  const roofTileMat = new THREE.MeshStandardMaterial({
    color: "#ebb89e",
    map: tileMap,
    normalMap: tileNorm,
    roughness: 0.9,
  });

  // 1. Extruded main restaurant body on exact Catastro mainRing (part2 NW + part3), level datum.
  const mainTotalH = data.mainBuilding.flatRoofHeight + data.mainBuilding.foundationDepth;
  const mainGeo = new THREE.ExtrudeGeometry(shapeOf(mainRing), { depth: mainTotalH, bevelEnabled: false });
  mainGeo.rotateX(-Math.PI / 2);
  const mainMesh = new THREE.Mesh(mainGeo, [flatRoofMat, stoneWallMat]);
  mainMesh.name = "gregorio-main-body";
  mainMesh.position.y = mainDatumY - data.mainBuilding.foundationDepth;
  mainMesh.castShadow = mainMesh.receiveShadow = true;
  mainMesh.userData.structural = true;
  group.add(mainMesh);

  // 2. Extruded open-air raised terrace slab on exact Catastro SE terraceRing, flush with mainDatumY.
  const terraceGeo = new THREE.ExtrudeGeometry(shapeOf(terraceRing), { depth: data.terrace.slabThickness, bevelEnabled: false });
  terraceGeo.rotateX(-Math.PI / 2);
  // Align the tile grid to the straight dining edge. Never rotate the
  // retaining face UVs or change the slab or its extrusion groups.
  const { position: pos, normal, uv } = terraceGeo.attributes;
  for (let i = 0; i < pos.count; i++) {
    if (normal.getY(i) < 0.99) continue;
    const [u, v] = frame.toUV([pos.getX(i), pos.getZ(i)]);
    uv.setXY(i, u, v);
  }
  const terraceMesh = new THREE.Mesh(terraceGeo, [terraceTileMat, stoneWallMat]);
  terraceMesh.name = "gregorio-terrace-slab";
  terraceMesh.position.y = mainDatumY - data.terrace.slabThickness;
  terraceMesh.castShadow = terraceMesh.receiveShadow = true;
  terraceMesh.userData.structural = true;
  group.add(terraceMesh);

  // 3. Local-aligned architectural group: local +X = +u (SW->NE), local -Z = +v (SE->NW), local +Z = outward SE.
  const local = new THREE.Group();
  local.name = "gregorio-architecture";
  local.position.set(frame.origin[0], mainDatumY, frame.origin[1]);
  local.rotation.y = frame.yaw;
  group.add(local);

  // Measure exact UV bounds of mainRing so roof skirt, pilasters and facades sit tightly on the Catastro walls.
  const mainUVs = mainRing.map(frame.toUV);
  const uMin = Math.min(...mainUVs.map((p) => p[0]));
  const uMax = Math.max(...mainUVs.map((p) => p[0]));
  const vFront = Math.min(...mainUVs.map((p) => p[1])); // ~8.93 m (SE facade wall)
  const vBack = Math.max(...mainUVs.map((p) => p[1]));  // ~21.9 m (NW rear wall)
  const zFront = -vFront;
  const zBack = -vBack;

  // 3a. Pitched terracotta Spanish barrel-tile roof skirt around all four walls of main building.
  const ov = data.mainBuilding.eaveOverhang;
  const sd = data.mainBuilding.skirtDepth;
  const skirtGeo = slopedRoofGeometry(
    uMin - ov, uMax + ov, zBack - ov, zFront + ov, data.mainBuilding.eaveHeight,
    uMin + sd, uMax - sd, zBack + sd, zFront - sd, data.mainBuilding.skirtRidgeHeight,
  );
  const skirtMesh = new THREE.Mesh(skirtGeo, roofTileMat);
  skirtMesh.name = "gregorio-roof-skirt";
  skirtMesh.castShadow = skirtMesh.receiveShadow = true;
  local.add(skirtMesh);
  roofTrim(local, skirtGeo);

  // Under-eave soffit fascia & inner parapet wall closing the top of the skirt down to the flat roof.
  const parapetH = data.mainBuilding.skirtRidgeHeight - data.mainBuilding.flatRoofHeight;
  const innerW = (uMax - sd) - (uMin + sd);
  const innerD = (zFront - sd) - (zBack + sd);
  const innerCx = (uMin + uMax) / 2, innerCz = (zFront + zBack) / 2;
  const rimThick = 0.24;
  putBox(local, innerW + rimThick * 2, parapetH, rimThick, innerCx, data.mainBuilding.flatRoofHeight + parapetH / 2, zFront - sd, flatRoofMat);
  putBox(local, innerW + rimThick * 2, parapetH, rimThick, innerCx, data.mainBuilding.flatRoofHeight + parapetH / 2, zBack + sd, flatRoofMat);
  putBox(local, rimThick, parapetH, innerD, uMin + sd, data.mainBuilding.flatRoofHeight + parapetH / 2, innerCz, flatRoofMat);
  putBox(local, rimThick, parapetH, innerD, uMax - sd, data.mainBuilding.flatRoofHeight + parapetH / 2, innerCz, flatRoofMat);
  // White fascia strip directly beneath the terracotta eave tiles (site_secundaria.jpg).
  const fasciaW = (uMax - uMin) + ov * 2, fasciaD = (zFront - zBack) + ov * 2;
  putBox(local, fasciaW, 0.14, 0.12, (uMin + uMax) / 2, data.mainBuilding.eaveHeight - 0.05, zFront + ov - 0.06, balustradeMat);
  putBox(local, 0.12, 0.14, fasciaD, uMax + ov - 0.06, data.mainBuilding.eaveHeight - 0.05, (zFront + zBack) / 2, balustradeMat);

  // 3b. Stone-clad rooftop turret with RESTAURANTE GREGORIO sign band & hipped terracotta roof.
  const [tu0, tu1] = data.turret.uRange;
  const [tv0, tv1] = data.turret.vRange;
  const tw = tu1 - tu0, td = tv1 - tv0;
  const tcx = (tu0 + tu1) / 2, tcz = -(tv0 + tv1) / 2;
  const th = data.turret.eaveHeight - data.turret.baseHeight;
  putBox(local, tw, th, td, tcx, data.turret.baseHeight + th / 2, tcz, stoneWallMat, "gregorio-turret-body");
  // Brick corner quoins on the turret.
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      putBox(local, 0.26, th, 0.26, tcx + sx * (tw / 2 - 0.08), data.turret.baseHeight + th / 2, tcz + sz * (td / 2 - 0.08), brickMat);
    }
  }
  // RESTAURANTE GREGORIO sign band on SE (+Z) and NE (+X) turret faces, matching band on SW/NW.
  const signTex = signBandTexture(data.turret.signText);
  const signMat = new THREE.MeshStandardMaterial({ map: signTex, roughness: 0.55 });
  const signBackMat = standardMaterial({ color: data.colors.signBg, roughness: 0.65 });
  const sbH = data.turret.signBandHeight;
  const sbY = data.turret.eaveHeight - sbH / 2 - 0.04;
  // SE front sign (+Z face)
  const seSign = new THREE.Mesh(new THREE.PlaneGeometry(tw - 0.16, sbH), signMat);
  seSign.name = "gregorio-sign-se";
  seSign.position.set(tcx, sbY, tcz + td / 2 + 0.045);
  local.add(seSign);
  // NE side sign (+X face, visible in site_banner.jpg)
  const neSign = new THREE.Mesh(new THREE.PlaneGeometry(td - 0.16, sbH), signMat);
  neSign.name = "gregorio-sign-ne";
  neSign.position.set(tcx + tw / 2 + 0.045, sbY, tcz);
  neSign.rotation.y = Math.PI / 2;
  local.add(neSign);
  // Subtle white frieze backing band wrapping the turret top.
  putBox(local, tw + 0.04, sbH + 0.04, td + 0.04, tcx, sbY, tcz, signBackMat);

  // Hipped terracotta roof on the turret.
  const tov = data.turret.overhang;
  const ridgeHalfW = Math.max(0.25, (tw - td) / 2 + 0.35);
  const turretRoofGeo = slopedRoofGeometry(
    tu0 - tov, tu1 + tov, -tv1 - tov, -tv0 + tov, data.turret.eaveHeight,
    tcx - ridgeHalfW, tcx + ridgeHalfW, tcz - 0.08, tcz + 0.08, data.turret.peakHeight,
  );
  const turretRoofMesh = new THREE.Mesh(turretRoofGeo, roofTileMat);
  turretRoofMesh.name = "gregorio-turret-roof";
  turretRoofMesh.castShadow = turretRoofMesh.receiveShadow = true;
  local.add(turretRoofMesh);
  roofTrim(local, turretRoofGeo);

  // 3c. SE Front Facade along the exact Catastro SE wall edge mainRing[0] -> mainRing[1].
  const seA = frame.toUV(mainRing[0]); // (~0.03, 8.93)
  const seB = frame.toUV(mainRing[1]); // (~11.45, 9.37)
  const seLen = Math.hypot(seB[0] - seA[0], seB[1] - seA[1]);
  const seYaw = Math.atan2(seB[1] - seA[1], seB[0] - seA[0]);
  const seWall = new THREE.Group();
  seWall.name = "gregorio-se-facade";
  seWall.position.set(seA[0], 0, -seA[1]);
  seWall.rotation.y = seYaw;
  local.add(seWall);

  // Brick corner pilasters on all four corners of main building.
  for (const corner of [mainRing[0], mainRing[1], mainRing[6], mainRing[8]]) {
    const [cu, cv] = frame.toUV(corner);
    putBox(local, 0.42, data.mainBuilding.eaveHeight, 0.42, cu, data.mainBuilding.eaveHeight / 2, -cv, brickMat);
  }
  // Stop the plinth at the reveal. The doors close against the existing
  // opaque shell, behind the two brick returns and lintel.
  const door = data.frontFacade.door;
  const left = door.u - door.width / 2, right = door.u + door.width / 2;
  for (const [a, b] of [[0.05, left], [right, seLen - 0.05]])
    putBox(seWall, b - a, 0.42, 0.14, (a + b) / 2, 0.21, 0.04, brickMat);
  for (const x of [left - 0.08, right + 0.08])
    putBox(seWall, 0.16, door.height, 0.32, x, door.height / 2, 0.15, brickMat);
  putBox(seWall, door.width + 0.32, 0.16, 0.32, door.u, door.height + 0.08, 0.15, brickMat, "gregorio-door-surround");
  putBox(seWall, door.width, door.height, 0.08, door.u, door.height / 2, 0.04, frameMat, "gregorio-door-frame");
  putBox(seWall, door.width, 0.072, 0.41, door.u, 0.036, 0.205, rampMat);
  const tread = new Details();
  tread.box([door.width, 0.018, 0.042], [door.u, 0.069, 0.391], 0xd9bd99);
  for (const z of [0.275, 0.312, 0.349])
    tread.box([door.width, 0.006, 0.014], [door.u, 0.073, z], 0x816951);
  tread.finish(seWall, "gregorio-sill");
  for (const sign of [-1, 1]) {
    const x = door.u + sign * door.width / 4;
    putBox(seWall, door.width / 2 - 0.13, door.height - 0.35, 0.024, x, door.height / 2 + 0.09, 0.084, glassMat, "gregorio-door-glass");
    for (const y of [0.37, 1.93]) putBox(seWall, door.width / 2, 0.064, 0.055, x, y, 0.103, frameMat);
    const pulls = new Details(), stile = door.u + sign * 0.085;
    for (const y of [0.925, 1.215]) {
      pulls.box([0.052, 0.078, 0.02], [stile, y, 0.10], 0x644831);
      pulls.rod([stile, y, 0.10], [stile, y, 0.19], 0.018, 0xc8a072);
    }
    pulls.rod([stile, 0.88, 0.19], [stile, 1.26, 0.19], 0.019, 0xc39a63);
    pulls.box([door.width / 2 - 0.13, 0.21, 0.04], [x, 0.22, 0.096], 0x503628);
    pulls.box([door.width / 2 - 0.20, 0.13, 0.02], [x, 0.22, 0.12], 0x674633);
    // Small rebates, corner fixings and the bead between timber and glass.
    for (const hand of [-1,1]) {
      const edge = x + hand*(door.width/4-0.064);
      pulls.box([0.017,1.51,0.019], [edge,1.15,0.101], 0x76573c);
      for (const y of [0.925,1.215])
        pulls.rod([stile,y+hand*0.029,0.108], [stile,y+hand*0.029,0.114], 0.005, 0xe4c380);
    }
    for (const y of [0.396,1.905])
      pulls.box([door.width/2-0.12,0.015,0.014], [x,y,0.104], 0x806041);
    pulls.finish(seWall, "gregorio-door-hardware");
  }

  // Inferred coir runner on the tile in front of the closed timber doors.
  // Keep the sill itself clear. The weave, binding and proportions are
  // estimates, as in the Elena threshold references, without a house motif.
  const mat = document.createElement("canvas");
  mat.width = 512;
  mat.height = 192;
  const ctx = mat.getContext("2d")!;
  ctx.fillStyle = "#43362d";
  ctx.fillRect(0,0,512,192);
  ctx.fillStyle = "#b38a5d";
  ctx.fillRect(8,8,496,176);
  for (let row = 0; row < 43; row++) {
    for (let col = 0; col < 98; col++) {
      ctx.fillStyle = hash(row,col) > 0.5 ? "#775438" : "#d3b383";
      ctx.fillRect(10+col*5+(row%2)*2,10+row*4,3,2);
    }
  }
  ctx.strokeStyle = "#553b29";
  ctx.lineWidth = 5;
  ctx.strokeRect(24,24,464,144);
  grain(ctx,70);
  const weave = new THREE.CanvasTexture(mat);
  weave.anisotropy = 8;
  weave.colorSpace = THREE.SRGBColorSpace;
  // Show the binding on all four sides. The 14 mm pile rests directly
  // on the slab and stays well below the existing 72 mm stone threshold.
  const binding = standardMaterial({ color: 0x43362d, roughness: 1 });
  const pile = new THREE.MeshStandardMaterial({ map: weave, roughness: 1 });
  const runner = new THREE.Mesh(new THREE.BoxGeometry(1.77, 0.014, 0.665),
    [binding, binding, pile, binding, binding, binding]);
  runner.name = "gregorio-door-mat";
  runner.position.set(door.u, 0.007, 0.755);
  runner.userData.confidence = "inferred";
  runner.receiveShadow = true;
  seWall.add(runner);

  // Symmetrical flanking narrow and wide arched windows.
  for (const w of [...data.frontFacade.narrowArches, ...data.frontFacade.wideArches]) {
    const win = archedWindow(w.width, w.height, brickMat, frameMat, glassMat);
    win.name = "gregorio-front-arch-window";
    win.position.set(w.u, w.sill, 0.03);
    seWall.add(win);
  }

  // Three cream retractable roll-out awnings across the SE front eave.
  for (const aw of data.terrace.awnings) {
    const awW = aw.to - aw.from;
    const awX = (aw.from + aw.to) / 2;
    const ag = new THREE.Group();
    ag.name = "gregorio-awning";
    ag.position.set(awX, data.terrace.awningY, 0.08);
    seWall.add(ag);
    // Roller housing bar
    putBox(ag, awW, 0.13, 0.14, 0, 0.02, 0.06, awningMat);
    // Sloped awning canvas panel
    const panel = putBox(ag, awW, 0.05, data.terrace.awningDepth, 0, -0.14, data.terrace.awningDepth / 2 + 0.04, awningMat);
    panel.rotation.x = 0.22;
    const ribs = new Details();
    for (let j = 1; j < 5; j++)
      ribs.box([0.018, 0.056, data.terrace.awningDepth], [(j / 5 - 0.5) * awW, -0.14, 0.765], 0xd5c7a8, 0.22);
    for (const side of [-1, 1]) {
      const x = side * (awW / 2 - 0.12);
      ribs.box([0.09, 0.23, 0.16], [x, -0.04, 0], 0x756756);
      ribs.rod([x, -0.09, 0.06], [x - side * 0.38, -0.22, 0.75], 0.035, 0x897f71);
      ribs.rod([x - side * 0.38, -0.22, 0.75], [x, -0.33, 1.46], 0.033, 0xc6bda8);
    }
    ribs.rod([-awW / 2, -0.32, 1.45], [awW / 2, -0.32, 1.45], 0.042, 0x9f978b);
    ribs.box([awW, 0.026, 0.05], [0, -0.54, 1.47], 0xc8b790);
    // Continuous hem, roller ends, and pinned knee joints viewed from
    // under the canvas. The metal fittings are an inferred mechanism.
    ribs.rod([-awW / 2, -0.004, 0.09], [awW / 2, -0.004, 0.09], 0.079, 0xc8bfae);
    for (const side of [-1, 1]) {
      const elbow = side * (awW / 2 - 0.5);
      ribs.rod([elbow, -0.263, 0.75], [elbow, -0.183, 0.75], 0.048, 0x6a6258);
      ribs.box([0.054, 0.096, 0.079], [side * (awW / 2 - 0.12), -0.327, 1.45], 0x736655);
      ribs.box([0.04, 0.072, data.terrace.awningDepth], [side * (awW / 2 - 0.02), -0.148, 0.765], 0xd8cbb4, 0.22);
    }
    // Stitched valance follows the five panels above. The projecting
    // welt hides the joint between fabric and the lower roller.
    for (const y of [-0.346,-0.51])
      ribs.rod([-awW/2,y,1.49], [awW/2,y,1.49], 0.009, 0xb0956e);
    for (let i=1; i<5; i++)
      ribs.box([0.009,0.18,0.006], [awW*(i/5-0.5),-0.43,1.49], 0xd9cdb7);
    ribs.finish(ag, "gregorio-awning-arms");
    // Straight hanging front valance
    putBox(ag, awW, 0.26, 0.04, 0, -0.42, data.terrace.awningDepth + 0.02, awningMat);
  }

  // 3d. NE Side Facade along the exact Catastro NE wall line mainRing[2] -> mainRing[6].
  const neA = frame.toUV(mainRing[2]); // (~11.74, 9.38)
  const neB = frame.toUV(mainRing[6]); // (~11.27, 21.91)
  const neWallU = (v: number) => neA[0] + ((v - neA[1]) / (neB[1] - neA[1])) * (neB[0] - neA[0]);
  const neYaw = Math.PI / 2 - Math.atan2(neB[0] - neA[0], neB[1] - neA[1]);
  for (const nw of data.neWindows) {
    const wg = new THREE.Group();
    wg.name = "gregorio-ne-window";
    wg.position.set(neWallU(nw.v) + 0.04, nw.sill + nw.height / 2, -nw.v);
    wg.rotation.y = neYaw;
    local.add(wg);
    for (const side of [-1, 1]) {
      putBox(wg, 0.14, nw.height, 0.27, side * (nw.width / 2 + 0.07), 0, 0.09, brickMat);
      putBox(wg, nw.width + 0.32, 0.12, 0.33, 0, side * (nw.height / 2 + 0.06), 0.105, brickMat);
      putBox(wg, nw.width / 2 - 0.1, nw.height - 0.16, 0.042, side * nw.width / 4, 0, 0.056, glassMat);
    }
    putBox(wg, nw.width, nw.height, 0.1, 0, 0, 0.003, frameMat);
    putBox(wg, nw.width, 0.05, 0.06, 0, 0.22, 0.077, frameMat);
  }
  // Intermediate brick pilasters along the NE side wall.
  for (const pv of [13.25, 16.55, 19.9]) {
    putBox(local, 0.18, data.mainBuilding.eaveHeight, 0.36, neWallU(pv) + 0.04, data.mainBuilding.eaveHeight / 2, -pv, brickMat);
  }

  // 3e. Open-Air Raised Terrace: white classical balustrade, red-brick piers & two SE ramps.
  const bH = data.terrace.balustradeHeight;
  const pW = data.terrace.pierWidth, pH = data.terrace.pierHeight;
  const pierPositions: [number, number][] = [];

  const addPier = (u: number, v: number) => {
    pierPositions.push([u, v]);
    putBox(local, pW, pH, pW, u, pH / 2, -v, brickMat, "gregorio-terrace-pier");
    putBox(local, pW + 0.08, 0.08, pW + 0.08, u, pH + 0.04, -v, brickCapMat);
  };

  const addBalustradeRun = (u0: number, v0: number, u1: number, v1: number) => {
    const len = Math.hypot(u1 - u0, v1 - v0);
    if (len < 0.3) return;
    const rg = new THREE.Group();
    rg.name = "gregorio-balustrade";
    rg.position.set((u0 + u1) / 2, 0, -(v0 + v1) / 2);
    rg.rotation.y = Math.atan2(v1 - v0, u1 - u0);
    local.add(rg);
    // Low base rail & moulded top handrail
    putBox(rg, len, 0.12, 0.18, 0, 0.06, 0, balustradeMat);
    putBox(rg, len, 0.10, 0.22, 0, bH - 0.05, 0, balustradeMat);
    putBox(rg, len, 0.038, 0.25, 0, bH - 0.018, 0, balustradeMat);
    const count = Math.max(2, Math.floor(len / 0.215));
    const d = new Details();
    const profile = [[0.067, 0.115], [0.067, 0.19], [0.043, 0.21], [0.074, 0.33],
      [0.071, 0.39], [0.035, 0.65], [0.067, 0.71], [0.067, bH - 0.095]];
    for (let i = 0; i < count; i++) {
      const x = -len / 2 + ((i + 0.5) / count) * len;
      d.put(new THREE.LatheGeometry(profile.map(([r, y]) => new THREE.Vector2(r, y)), 8).translate(x, 0, 0), 0xf8f6ef);
    }
    d.finish(rg, "gregorio-turned-stone");
  };

  // SE front terrace edge (v = 0.22), broken by the two access ramps.
  const vEdge = 0.22;
  const fw = frame.frontWidth;
  const [rampA, rampB] = data.terrace.frontRamps;
  const frontPierUs = [0.22, rampA.from, rampA.to, rampB.from, rampB.to, fw - 0.22];
  for (const u of frontPierUs) addPier(u, vEdge);
  addBalustradeRun(0.22 + pW / 2, vEdge, rampA.from - pW / 2, vEdge);
  addBalustradeRun(rampA.to + pW / 2, vEdge, rampB.from - pW / 2, vEdge);
  addBalustradeRun(rampB.to + pW / 2, vEdge, fw - 0.22 - pW / 2, vEdge);

  // The dining slab tapers towards the hall. Interpolate the two
  // actual sides and return the handrails into the corner pilasters.
  for (const [side, corner] of [[1, seA], [-1, seB]] as const) {
    const [endU, endV] = corner, edgeU = side > 0 ? 0 : fw;
    const offset = side * pW / 2;
    const along = (v: number) => edgeU + (endU - edgeU) * v / endV + offset;
    const mid = endV * 0.52;
    addPier(along(mid), mid);
    addBalustradeRun(edgeU + offset, vEdge + pW / 2, along(mid), mid - pW / 2);
    addBalustradeRun(along(mid), mid + pW / 2, along(endV), endV - 0.14);
  }

  // Two concrete/stone ramps leading up from the SE grey-sett forecourt (siteY + 0.275) to the terrace openings.
  for (const r of data.terrace.frontRamps) {
    const rw = r.to - r.from - pW * 0.4;
    const rc = (r.from + r.to) / 2;
    // Start flush at the slab face. Starting behind it left a vertical
    // lip at both heads. Keep the original toes and bed into the crossfall.
    const run = 1.85 - vEdge;
    const toe = (u: number) => siteY(...frame.toWorld(u, -run)) + 0.275;
    const drop = mainDatumY - Math.min(toe(rc-rw/2), toe(rc), toe(rc+rw/2)) + 0.01;
    const rampShape = new THREE.Shape();
    rampShape.moveTo(0, 0);
    rampShape.lineTo(run, -drop);
    rampShape.lineTo(run, -drop - 0.35);
    rampShape.lineTo(0, -drop - 0.35);
    rampShape.closePath();
    const rGeo = new THREE.ExtrudeGeometry(rampShape, { depth: rw, bevelEnabled: false });
    rGeo.translate(0, 0, -rw / 2);
    rGeo.rotateY(-Math.PI / 2);
    const rMesh = new THREE.Mesh(rGeo, rampMat);
    rMesh.name = "gregorio-terrace-ramp";
    rMesh.position.set(rc, 0, 0);
    rMesh.castShadow = rMesh.receiveShadow = true;
    local.add(rMesh);
    const lips = new Details();
    const pitch = Math.atan2(drop, run);
    for (const side of [-1, 1]) {
      const x = rc + side * (rw / 2 - 0.055);
      lips.box([0.11, 0.15, Math.hypot(run, drop)], [x, -drop / 2 - 0.012, run / 2], 0xf7eee0, pitch);
      lips.box([0.12, 0.16, 0.14], [x, -drop - 0.04, run], 0xe1d2bb);
    }
    for (let i = 1; i <= 8; i++)
      lips.box([rw - 0.22, 0.009, 0.033], [rc, -drop * i / 9 + 0.002, run * i / 9], 0x938776, pitch);
    lips.box([rw - 0.22, 0.045, 0.12], [rc, -0.017, 0.035], 0xf2e4cf);
    lips.finish(local, "gregorio-ramp-nosing");
  }

  // 4. Rear Catastro part1 outbuilding (flat-roofed white/light-grey service block).
  const p1Center = centroid(outbuildingRing);
  const p1DatumY = siteY(p1Center.x, p1Center.z) + 0.22;
  const outWallMat = plasterMaterial(data.colors.outbuildingWall);
  const outRoofMat = standardMaterial({ color: data.colors.outbuildingRoof, roughness: 0.94 });
  const p1TotalH = data.outbuilding.height + data.outbuilding.foundationDepth;
  const p1Geo = new THREE.ExtrudeGeometry(shapeOf(outbuildingRing), { depth: p1TotalH, bevelEnabled: false });
  p1Geo.rotateX(-Math.PI / 2);
  const p1Mesh = new THREE.Mesh(p1Geo, [outRoofMat, outWallMat]);
  p1Mesh.name = data.outbuilding.id;
  p1Mesh.position.y = p1DatumY - data.outbuilding.foundationDepth;
  p1Mesh.castShadow = p1Mesh.receiveShadow = true;
  p1Mesh.userData.structural = true;
  group.add(p1Mesh);

  const p1Outline = new THREE.LineLoop(
    new THREE.BufferGeometry().setFromPoints(outbuildingRing.map(([x, z]) => new THREE.Vector3(x, p1DatumY + data.outbuilding.height + 0.015, z))),
    new THREE.LineBasicMaterial({ color: "#59564e" }),
  );
  p1Outline.name = `${data.outbuilding.id}-outline`;
  group.add(p1Outline);

  // 5. Show details only: pier lanterns, terrace dining sets, low flowering beds & front palms.
  if (scene.userData.layoutOnly) return;

  for (const [pu, pv] of pierPositions) {
    pierLantern(local, "gregorio-pier-lantern", [pu, pH + 0.08, -pv]);
  }

  // Outdoor terrace dining tables and cream chairs (site_terraza.jpg, aerial_raw.png).
  const tableMat = standardMaterial({ color: "#f5f1e6", roughness: 0.72 });
  const tableTop = new RoundedBoxGeometry(0.92, 0.034, 0.92, 1, 0.014);
  const legMat = standardMaterial({ color: "#3c3935", roughness: 0.5, metalness: 0.35 });
  for (const [tu, tv] of data.details.tables as Vec2[]) {
    const tg = new THREE.Group();
    tg.name = "gregorio-terrace-table";
    tg.position.set(tu, 0, -tv);
    local.add(tg);
    const top = new THREE.Mesh(tableTop, tableMat);
    top.position.y = 0.75;
    top.castShadow = top.receiveShadow = true;
    tg.add(top);
    const rim = new Details();
    for (const side of [-1, 1]) {
      rim.box([0.89, 0.022, 0.022], [0, 0.729, side * 0.436], 0xc9bda9);
      rim.box([0.022, 0.022, 0.85], [side * 0.436, 0.729, 0], 0xc9bda9);
    }
    rim.finish(tg, "gregorio-rim");
    putBox(tg, 0.86, 0.052, 0.86, 0, 0.71, 0, legMat);
    for (const [lx, lz] of [[-0.36, -0.36], [0.36, -0.36], [-0.36, 0.36], [0.36, 0.36]] as const) {
      putBox(tg, 0.04, 0.72, 0.04, lx, 0.36, lz, legMat);
    }
    for (const [cx, cz, rot] of [[-0.74, 0, Math.PI / 2], [0.74, 0, -Math.PI / 2], [0, 0.74, Math.PI], [0, -0.74, 0]] as const) {
      const cg = new THREE.Group();
      cg.position.set(cx, 0, cz);
      cg.rotation.y = rot;
      tg.add(cg);
      chairFrame(cg);
    }
  }

  // Low rock-bordered shrub/flower beds along the outside foot of the SE terrace balustrade.
  const foliageMat = standardMaterial({ color: "#3d6634", roughness: 0.92 });
  const foliageLightMat = standardMaterial({ color: "#4f7c40", roughness: 0.9 });
  const rockMat = standardMaterial({ color: "#bdb29d", roughness: 0.94 });
  const flowers = new Details();
  const shrubGeo = new THREE.DodecahedronGeometry(0.36, 1);
  const rockGeo = new THREE.DodecahedronGeometry(0.16, 0);
  const bedSpans: [number, number][] = [
    [0.2, rampA.from - 0.25],
    [rampA.to + 0.25, rampB.from - 0.25],
    [rampB.to + 0.25, fw - 0.2],
  ];
  for (const [bu0, bu1] of bedSpans) {
    const bw = bu1 - bu0;
    const count = Math.max(2, Math.round(bw / 0.52));
    for (let k = 0; k < count; k++) {
      const u = bu0 + ((k + 0.5) / count) * bw;
      const [wx, wz] = frame.toWorld(u, -0.65);
      const y0 = siteY(wx, wz) + 0.26 - mainDatumY;
      const bush = new THREE.Mesh(shrubGeo, k % 2 ? foliageLightMat : foliageMat);
      bush.name = "gregorio-front-bed";
      bush.position.set(u, y0 + 0.34, 0.44 + (hash(u, k) - 0.5) * 0.14);
      bush.scale.set(1.0 + hash(k, u) * 0.35, 0.78 + hash(u, k + 3) * 0.35, 0.92);
      bush.castShadow = bush.receiveShadow = true;
      local.add(bush);
      // Small yellow and crimson sprays at different heights. Each
      // stem begins inside its mound. The five petals share a throat.
      const palette = k % 3 ? [0xc33437, 0xeb4747, 0xb8243a] : [0xeaa328, 0xffd24c, 0xfbbb22];
      const countFlowers = 10 + Math.floor(8 * hash(u, 4));
      for (let j = 0; j < countFlowers; j++) {
        const a = j * 2.4 + u, r = 0.26 * Math.sqrt((j + 0.5) / countFlowers);
        const x = u + r * Math.cos(a), z = bush.position.z + 0.082 + r * Math.sin(a);
        const y = bush.position.y + (0.436 - 1.53 * r * r + 0.095 * hash(j, u)) * bush.scale.y;
        flowers.rod([u, bush.position.y, bush.position.z], [x, y, z], 0.009, 0x567535, 0.005);
        const tilt = 0.3 + hash(j + 8, u);
        for (let n = 0; n < 5; n++) {
          const petal = new THREE.CircleGeometry(0.023, 5).scale(0.78, 1.3, 1);
          petal.rotateX(-1.23).translate(0, 0.006, -0.024).rotateY(n * 2 * Math.PI / 5);
          petal.rotateX(tilt).rotateY(Math.cos(a)).translate(x, y, z);
          flowers.put(petal, palette[(n + j) % 3]);
        }
        flowers.put(new THREE.IcosahedronGeometry(0.014).translate(x, y, z), 0xffca4d);
      }
      const rock = new THREE.Mesh(rockGeo, rockMat);
      rock.position.set(u, y0 + 0.08, 0.88 + (hash(u + 2, k) - 0.5) * 0.08);
      rock.scale.set(1.13 + hash(k, u) * 0.22, 0.74 + hash(u, k) * 0.4, 0.93);
      rock.rotation.set(0.24 * Math.sin(u), 0.55 * k, hash(k + 9, u) * 0.36);
      if (k > 0) {
        const inset = rock.clone();
        inset.position.x -= bw / count / 2;
        inset.scale.set(0.94, 0.72, 0.83);
        inset.rotation.y = u;
        local.add(inset);
      }
      rock.receiveShadow = true;
      local.add(rock);
    }
  }

  flowers.finish(local, "gregorio-blooms");

  // Four queen palms immediately in front of the SE terrace edge (site_banner.jpg, LiDAR).
  // Added directly to `scene` at y = 0.26 so `drapeScene` lifts them onto the forecourt paving.
  const palmPlaces: SpritePlacement[] = data.details.frontPalms.map((p) => {
    const [x, z] = frame.toWorld(p.u, p.v);
    return { x, y: 0.26, z, scale: p.scale, clearance: 0.3 };
  });
  plant(scene, "palm", palmPlaces);
}
