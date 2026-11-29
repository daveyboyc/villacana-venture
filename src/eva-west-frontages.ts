import * as THREE from "three";
import data from "../data/eva_west_frontages.json";
import evaData from "../data/eva_lane.json";
import { wallClimber } from "./clipped-plants";
import { plasterMaterial } from "./materials";
import { addSprites } from "./sprites";
import { siteY } from "./terrain";
import type { Vec2 } from "./types";

/**
 * Calle Eva west & Pintor Dalí corner frontages (data/eva_west_frontages.json):
 * - Structure (Layout + Show details, collision): SE white garden wall with brown door,
 *   step-back return & recess wall, and NW white corner garden wall with curved-top brown door.
 * - Details (Show details only): green/yellow bollard, two flush metal inspection hatches,
 *   lantern CCTV camera head, CALLE EVA and CALLE EVA 23 ceramic tile plaques, cypresses,
 *   bougainvillea, jasmine, plumbago and leaning loquat tree.
 */
type Guard = (x: number, z: number, radius: number) => boolean;

class WestAxis {
  readonly points: Vec2[];
  readonly at0: number[] = [0];
  constructor(points: number[][]) {
    this.points = points as Vec2[];
    for (let i = 1; i < points.length; i++) {
      this.at0.push(this.at0[i - 1] + Math.hypot(points[i][0] - points[i - 1][0], points[i][1] - points[i - 1][1]));
    }
  }
  private right(i: number): Vec2 {
    const a = this.points[i], b = this.points[i + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1]);
    return [-(b[1] - a[1]) / l, (b[0] - a[0]) / l];
  }
  at(s: number, c: number): Vec2 {
    const n = this.points.length;
    let i = 0;
    while (i < n - 2 && s > this.at0[i + 1]) i++;
    const a = this.points[i], b = this.points[i + 1], seg = this.at0[i + 1] - this.at0[i];
    const t = seg ? (s - this.at0[i]) / seg : 0;
    let r = this.right(i);
    const vertex = Math.abs(t - 1) < 1e-6 && i < n - 2 ? i + 1 : Math.abs(t) < 1e-6 && i > 0 ? i : -1;
    if (vertex > 0) {
      const p = this.right(vertex - 1), q = this.right(vertex), m: Vec2 = [p[0] + q[0], p[1] + q[1]], ml = Math.hypot(...m);
      const cos = (m[0] * q[0] + m[1] * q[1]) / ml;
      r = [m[0] / ml / cos, m[1] / ml / cos];
    }
    return [a[0] + (b[0] - a[0]) * t + r[0] * c, a[1] + (b[1] - a[1]) * t + r[1] * c];
  }
  /** Straight-section unit tangent (+s, NE) and right (+c, SE). */
  frame(): { u: Vec2; r: Vec2 } {
    const n = this.points.length;
    const a = this.points[n - 2], b = this.points[n - 1], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    const u: Vec2 = [(b[0] - a[0]) / l, (b[1] - a[1]) / l];
    return { u, r: [-u[1], u[0]] };
  }
}

const westRun = evaData.runs.find((r) => r.id === "eva-lane-west")!;
const axis = new WestAxis(westRun.axis);
const { u: AXIS_U, r: AXIS_R } = axis.frame();

function wallRing(a: Vec2, b: Vec2, thickness: number): Vec2[] {
  const dx = b[0] - a[0], dz = b[1] - a[1], len = Math.hypot(dx, dz) || 1;
  const nx = (-dz / len) * (thickness / 2), nz = (dx / len) * (thickness / 2);
  return [
    [a[0] + nx, a[1] + nz],
    [b[0] + nx, b[1] + nz],
    [b[0] - nx, b[1] - nz],
    [a[0] - nx, a[1] - nz],
  ];
}

/** Solid collision footprints for the Eva west structural garden walls. */
export function evaWestFrontageRings(): Vec2[][] {
  return data.walls.map((w) => wallRing(axis.at(w.from[0], w.from[1]), axis.at(w.to[0], w.to[1]), w.thickness));
}

function buildDoor(
  width: number,
  height: number,
  wallThickness: number,
  arched: boolean,
  white: THREE.Material,
  timber: THREE.Material,
  iron: THREE.Material,
  name: string,
): THREE.Group {
  const g = new THREE.Group();
  g.name = name;
  const leaf = new THREE.Mesh(new THREE.BoxGeometry(width, height, 0.055), timber);
  leaf.position.y = height / 2;
  g.add(leaf);

  // Vertical stiles and horizontal rails on both faces of the timber leaf.
  const railZ = 0.036;
  for (const sgn of [-1, 1]) {
    const stile = new THREE.Mesh(new THREE.BoxGeometry(0.065, height - 0.06, 0.025), timber);
    stile.position.set(sgn * (width / 2 - 0.045), height / 2, railZ);
    const stileB = stile.clone();
    stileB.position.z = -railZ;
    g.add(stile, stileB);
  }
  for (const ry of [0.1, 0.72, height - 0.1]) {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(width - 0.08, 0.07, 0.025), timber);
    rail.position.set(0, ry, railZ);
    const railB = rail.clone();
    railB.position.z = -railZ;
    g.add(rail, railB);
  }

  // Handle plate.
  const handle = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.16, 0.03), iron);
  handle.position.set(width / 2 - 0.11, 0.98, railZ + 0.015);
  g.add(handle);

  if (arched) {
    // White pilasters and curved white coping arch over the NW Dalí-facing garden door (IMG_2555).
    const pilW = 0.14;
    const pilD = wallThickness + 0.08;
    for (const sgn of [-1, 1]) {
      const pil = new THREE.Mesh(new THREE.BoxGeometry(pilW, height + 0.14, pilD), white);
      pil.position.set(sgn * (width / 2 + pilW / 2), (height + 0.14) / 2, 0);
      g.add(pil);
    }
    const half = width / 2 + pilW + 0.05;
    const archBase = height + 0.04;
    const shape = new THREE.Shape();
    shape.moveTo(-half, archBase);
    shape.quadraticCurveTo(0, archBase + 0.24, half, archBase);
    shape.lineTo(half, archBase + 0.11);
    shape.quadraticCurveTo(0, archBase + 0.35, -half, archBase + 0.11);
    shape.closePath();
    const coping = new THREE.Mesh(
      new THREE.ExtrudeGeometry(shape, { depth: pilD + 0.04, bevelEnabled: false, curveSegments: 16 }).translate(0, 0, -(pilD + 0.04) / 2),
      white,
    );
    g.add(coping);
  } else {
    // Simple recessed lintel coping above the SE garden door (IMG_2553).
    const lintel = new THREE.Mesh(new THREE.BoxGeometry(width + 0.16, 0.1, wallThickness + 0.04), white);
    lintel.position.set(0, height + 0.05, 0);
    g.add(lintel);
  }

  g.traverse((o) => {
    const m = o as THREE.Mesh;
    if (m.isMesh) {
      m.castShadow = true;
      m.receiveShadow = true;
      m.userData.noDrape = true;
      m.userData.structural = true;
    }
  });
  return g;
}

/** Structural Calle Eva west garden walls and doors (visible in Layout and Show details). */
export function addEvaWestFrontages(scene: THREE.Scene): void {
  const root = new THREE.Group();
  root.name = data.id;
  root.userData.noDrape = true;
  root.userData.structural = true;

  const white = plasterMaterial("#f7f4ec");
  const timber = new THREE.MeshStandardMaterial({ color: "#5d3b26", roughness: 0.88 });
  const iron = new THREE.MeshStandardMaterial({ color: "#2b2e30", roughness: 0.5, metalness: 0.55 });
  const copingH = 0.07;

  const addWallSpan = (a: Vec2, b: Vec2, height: number, thickness: number, name: string) => {
    const dx = b[0] - a[0], dz = b[1] - a[1], len = Math.hypot(dx, dz);
    if (len < 0.05) return;
    const mx = (a[0] + b[0]) / 2, mz = (a[1] + b[1]) / 2;
    const base = Math.min(siteY(...a), siteY(...b)) + data.datumOffset - 0.12;
    const top = siteY(mx, mz) + data.datumOffset + height;
    const h = Math.max(0.2, top - base);
    const rotY = -Math.atan2(dz, dx);

    const mesh = new THREE.Mesh(new THREE.BoxGeometry(len, h, thickness), white);
    mesh.position.set(mx, base + h / 2, mz);
    mesh.rotation.y = rotY;
    mesh.name = name;
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    mesh.userData.noDrape = true;
    mesh.userData.structural = true;
    root.add(mesh);

    const cap = new THREE.Mesh(new THREE.BoxGeometry(len + 0.04, copingH, thickness + 0.05), white);
    cap.position.set(mx, top + copingH / 2, mz);
    cap.rotation.y = rotY;
    cap.name = name + "-coping";
    cap.castShadow = true;
    cap.receiveShadow = true;
    cap.userData.noDrape = true;
    cap.userData.structural = true;
    root.add(cap);
  };

  for (const w of data.walls) {
    const a = axis.at(w.from[0], w.from[1]);
    const b = axis.at(w.to[0], w.to[1]);
    const dx = b[0] - a[0], dz = b[1] - a[1], len = Math.hypot(dx, dz) || 1;
    const ux = dx / len, uz = dz / len;

    if (!w.door) {
      addWallSpan(a, b, w.height, w.thickness, w.id);
      continue;
    }

    const d = w.door;
    const d0 = Math.max(0, d.at - d.width / 2);
    const d1 = Math.min(len, d.at + d.width / 2);
    const p0: Vec2 = [a[0] + ux * d0, a[1] + uz * d0];
    const p1: Vec2 = [a[0] + ux * d1, a[1] + uz * d1];
    const pm: Vec2 = [a[0] + ux * d.at, a[1] + uz * d.at];

    addWallSpan(a, p0, w.height, w.thickness, `${w.id}-a`);
    addWallSpan(p1, b, w.height, w.thickness, `${w.id}-b`);

    // Wall lintel strip above the door opening if wall is taller than door.
    if (w.height > d.height + 0.04) {
      const lintelH = w.height - d.height;
      const top = siteY(...pm) + data.datumOffset + w.height;
      const lintel = new THREE.Mesh(new THREE.BoxGeometry(d.width + 0.04, lintelH, w.thickness), white);
      lintel.position.set(pm[0], top - lintelH / 2, pm[1]);
      lintel.rotation.y = -Math.atan2(dz, dx);
      lintel.name = `${w.id}-lintel`;
      lintel.castShadow = lintel.receiveShadow = true;
      lintel.userData.noDrape = true;
      lintel.userData.structural = true;
      root.add(lintel);
    }

    const doorGroup = buildDoor(d.width, d.height, w.thickness, d.arched, white, timber, iron, d.id);
    doorGroup.position.set(pm[0], siteY(...pm) + data.datumOffset, pm[1]);
    doorGroup.rotation.y = -Math.atan2(dz, dx);
    root.add(doorGroup);
  }

  scene.add(root);
}

/** Ceramic letter-tile plaque: dark capitals in a dark border on white glaze (IMG_2549, IMG_2551). */
function letterTilesTexture(text: string, aspect: number): THREE.CanvasTexture {
  const tile = 64, high = Math.round(tile * aspect);
  const canvas = document.createElement("canvas");
  canvas.width = tile * text.length;
  canvas.height = high;
  const g = canvas.getContext("2d")!;
  [...text].forEach((ch, i) => {
    const x = i * tile;
    g.fillStyle = "#f5f2ea";
    g.fillRect(x, 0, tile, high);
    g.strokeStyle = "#1b2230";
    g.lineWidth = 5;
    g.strokeRect(x + 4, 4, tile - 8, high - 8);
    g.strokeStyle = "rgba(80,80,80,0.35)";
    g.lineWidth = 2;
    g.strokeRect(x + 1, 1, tile - 2, high - 2);
    g.fillStyle = "#141821";
    g.font = `bold ${Math.round(high * 0.62)}px Georgia, serif`;
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.fillText(ch, x + tile / 2, high / 2 + 3, tile - 12);
  });
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

/** Short green bollard with flanged collar and bright yellow domed top (IMG_2551, IMG_2553). */
function buildGreenYellowBollard(height: number, radius: number): THREE.Group {
  const g = new THREE.Group();
  const green = new THREE.MeshStandardMaterial({ color: "#2d5a42", roughness: 0.72, metalness: 0.15 });
  const yellow = new THREE.MeshStandardMaterial({ color: "#e5b828", roughness: 0.55 });
  const baseH = 0.05;
  const bodyH = height * 0.62;
  const topH = height - baseH - bodyH - radius * 0.75;

  const base = new THREE.Mesh(new THREE.CylinderGeometry(radius * 1.38, radius * 1.48, baseH, 14), green);
  base.position.y = baseH / 2;
  const collar = new THREE.Mesh(new THREE.CylinderGeometry(radius * 1.12, radius * 1.25, 0.06, 14), green);
  collar.position.y = baseH + 0.03;
  const body = new THREE.Mesh(new THREE.CylinderGeometry(radius * 0.92, radius * 1.04, bodyH, 14), green);
  body.position.y = baseH + bodyH / 2;
  const yellowBand = new THREE.Mesh(new THREE.CylinderGeometry(radius * 0.9, radius * 0.92, Math.max(0.06, topH), 14), yellow);
  yellowBand.position.y = baseH + bodyH + Math.max(0.06, topH) / 2;
  const dome = new THREE.Mesh(new THREE.SphereGeometry(radius * 0.9, 14, 10, 0, Math.PI * 2, 0, Math.PI / 2), yellow);
  dome.position.y = baseH + bodyH + Math.max(0.06, topH);

  for (const m of [base, collar, body, yellowBand, dome]) {
    m.castShadow = true;
    m.receiveShadow = true;
    m.userData.noDrape = true;
    g.add(m);
  }
  return g;
}

/** Flush dark-grey metal inspection hatch set into the lawn (IMG_2552, IMG_2555). */
function buildInspectionHatch(length: number, width: number): THREE.Group {
  const g = new THREE.Group();
  const frameMat = new THREE.MeshStandardMaterial({ color: "#3b4043", roughness: 0.75, metalness: 0.4 });
  const lidMat = new THREE.MeshStandardMaterial({ color: "#555a5e", roughness: 0.68, metalness: 0.45 });
  const keyMat = new THREE.MeshStandardMaterial({ color: "#1d2022", roughness: 0.85 });

  const frame = new THREE.Mesh(new THREE.BoxGeometry(length, 0.025, width), frameMat);
  frame.position.y = 0.012;
  const lid = new THREE.Mesh(new THREE.BoxGeometry(length - 0.06, 0.014, width - 0.06), lidMat);
  lid.position.y = 0.026;
  g.add(frame, lid);
  for (const sgn of [-1, 1]) {
    const key = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.008, 0.02), keyMat);
    key.position.set(sgn * (length * 0.34), 0.034, 0);
    g.add(key);
  }
  g.traverse((o) => {
    const m = o as THREE.Mesh;
    if (m.isMesh) {
      m.receiveShadow = true;
      m.userData.noDrape = true;
    }
  });
  return g;
}

/** Compact white bullet CCTV camera head mounted under the Eva corner lantern (IMG_2552). */
function buildLanternCctv(): THREE.Group {
  const g = new THREE.Group();
  const white = new THREE.MeshStandardMaterial({ color: "#ecebe6", roughness: 0.42 });
  const dark = new THREE.MeshStandardMaterial({ color: "#191c1f", roughness: 0.25, metalness: 0.4 });
  const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.045, 10), dark);
  const arm = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.032, 0.14), white);
  arm.position.set(0, 0, 0.07);
  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.055, 0.17, 12).rotateX(Math.PI / 2), white);
  body.position.set(0, -0.015, 0.16);
  body.rotation.x = 0.24;
  const lens = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.02, 10).rotateX(Math.PI / 2), dark);
  lens.position.set(0, -0.035, 0.245);
  lens.rotation.x = 0.24;
  for (const m of [collar, arm, body, lens]) {
    m.castShadow = true;
    m.userData.noDrape = true;
    g.add(m);
  }
  return g;
}

/** Narrow columnar Mediterranean cypress behind the SE rose bed (IMG_2553). */
function buildCypress(height: number, radius: number, seed: number): THREE.Group {
  const g = new THREE.Group();
  const trunkMat = new THREE.MeshStandardMaterial({ color: "#4e3e30", roughness: 0.95 });
  const greens = ["#243a22", "#2d4729", "#1d311c"];
  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(radius * 0.14, radius * 0.22, height * 0.35, 7), trunkMat);
  trunk.position.y = height * 0.175;
  g.add(trunk);

  const layers = 6;
  for (let i = 0; i < layers; i++) {
    const t = i / (layers - 1);
    const r = radius * (1.0 - t * 0.72) * (0.94 + ((seed * 17 + i * 13) % 9) * 0.015);
    const h = height * (0.28 - t * 0.05);
    const mat = new THREE.MeshStandardMaterial({ color: greens[i % greens.length], roughness: 0.92 });
    const cone = new THREE.Mesh(new THREE.ConeGeometry(r, h, 8), mat);
    cone.position.set(
      (((seed + i * 7) % 5) - 2) * 0.015,
      height * (0.22 + t * 0.68),
      (((seed + i * 11) % 5) - 2) * 0.015,
    );
    cone.rotation.y = i * 0.7;
    cone.castShadow = true;
    cone.receiveShadow = true;
    cone.userData.noDrape = true;
    g.add(cone);
  }
  return g;
}

function normalOf(dir: string): Vec2 {
  if (dir === "sw") return [-AXIS_U[0], -AXIS_U[1]];
  if (dir === "ne") return [AXIS_U[0], AXIS_U[1]];
  if (dir === "se") return [AXIS_R[0], AXIS_R[1]];
  return [-AXIS_R[0], -AXIS_R[1]]; // "nw"
}

/** Show-details pass for Calle Eva west & Pintor Dalí corner. */
export function addEvaWestFrontageDetails(scene: THREE.Scene): void {
  if (scene.userData.layoutOnly) return;

  const guard = scene.userData.decorationClearance as Guard | undefined;
  const clear = (p: Vec2, r: number) => !guard || guard(p[0], p[1], r);

  const root = new THREE.Group();
  root.name = data.id + "-details";
  root.userData.noDrape = true;

  // 1. Short green & yellow-topped bollard at the east corner of eva-west-lawn-island (IMG_2551, IMG_2553).
  {
    const b = data.bollard;
    const p = axis.at(b.s, b.c);
    if (clear(p, b.radius + 0.04)) {
      const bollard = buildGreenYellowBollard(b.height, b.radius);
      bollard.name = b.id;
      bollard.position.set(p[0], siteY(...p) + data.lawnOffset, p[1]);
      root.add(bollard);
    }
  }

  // 2. Two flush dark-grey metal inspection hatches in eva-west-lawn-island (IMG_2552, IMG_2555).
  const laneYaw = -Math.atan2(AXIS_U[1], AXIS_U[0]);
  for (const h of data.hatches) {
    const p = axis.at(h.s, h.c);
    const hatch = buildInspectionHatch(h.length, h.width);
    hatch.name = h.id;
    hatch.position.set(p[0], siteY(...p) + data.lawnOffset, p[1]);
    hatch.rotation.y = laneYaw;
    root.add(hatch);
  }

  // 3. Small white CCTV camera head mounted just beneath the lantern head on eva-west-lantern (IMG_2552).
  {
    const cam = data.lanternCctv;
    const p = axis.at(cam.s, cam.c);
    const head = buildLanternCctv();
    head.name = cam.id;
    head.position.set(p[0], siteY(...p) + data.lawnOffset + cam.heightAboveLawn, p[1]);
    head.rotation.y = Math.atan2(AXIS_U[0], AXIS_U[1]) + 0.45;
    root.add(head);
  }

  // 4. CALLE EVA and CALLE EVA 23 ceramic tile plaques (IMG_2551, IMG_2553, IMG_2549).
  for (const pl of data.plaques) {
    const p = axis.at(pl.s, pl.c);
    const [nx, nz] = normalOf(pl.normal);
    const width = pl.text.length * pl.tileW;
    const plaque = new THREE.Mesh(
      new THREE.PlaneGeometry(width, pl.tileH),
      new THREE.MeshStandardMaterial({ map: letterTilesTexture(pl.text, pl.tileH / pl.tileW), roughness: 0.45 }),
    );
    plaque.name = pl.id;
    plaque.position.set(p[0], siteY(...p) + data.datumOffset + pl.y, p[1]);
    plaque.rotation.y = Math.atan2(nx, nz);
    plaque.userData.noDrape = true;
    root.add(plaque);
  }

  // 5. Two narrow dark-green cypresses behind the SE rose bed (IMG_2553).
  let seed = 421;
  for (const cy of data.cypresses) {
    const p = axis.at(cy.s, cy.c);
    if (!clear(p, cy.radius)) continue;
    const tree = buildCypress(cy.height, cy.radius, seed++);
    tree.name = cy.id;
    tree.position.set(p[0], siteY(...p) + data.soilOffset - 0.02, p[1]);
    root.add(tree);
  }

  // 6. Bougainvillea, white jasmine and blue plumbago climbers (IMG_2549, IMG_2551, IMG_2553, IMG_2555).
  for (const cl of data.climbers) {
    const a = axis.at(cl.from[0], cl.from[1]);
    const b = axis.at(cl.to[0], cl.to[1]);
    const totalLen = Math.hypot(b[0] - a[0], b[1] - a[1]);
    const pieces = Math.max(1, Math.ceil(totalLen / 1.4));
    const pieceLen = totalLen / pieces;
    const [nx, nz] = normalOf(cl.side);
    const rotY = Math.atan2(nx, nz);

    for (let i = 0; i < pieces; i++) {
      const t = (i + 0.5) / pieces;
      const wx = a[0] + (b[0] - a[0]) * t;
      const wz = a[1] + (b[1] - a[1]) * t;
      const cx = wx + nx * (cl.depth / 2);
      const cz = wz + nz * (cl.depth / 2);
      if (!clear([cx, cz], Math.hypot(pieceLen, cl.depth) / 2)) continue;

      const plant = wallClimber({
        length: pieceLen,
        height: cl.height * (0.88 + ((seed * 19) % 9) * 0.025),
        depth: cl.depth,
        seed: seed++,
        flowers: Math.round(cl.flowers / pieces),
        flowerColour: cl.colour,
      });
      const holder = new THREE.Group();
      plant.position.set(-pieceLen / 2, 0, 0);
      holder.add(plant);
      holder.name = `${cl.id}-${i}`;
      holder.position.set(wx, siteY(wx, wz) + data.datumOffset + cl.base, wz);
      holder.rotation.y = rotY;
      holder.traverse((o) => { o.userData.noDrape = true; });
      root.add(holder);
    }
  }

  // 7. Tall leaning loquat tree on the NW side overhanging the lane (IMG_2549, IMG_2553).
  // Trunk sits at (s = 18.0, c = -2.2), clearing both buildings (0.69 m) and the 1.2 m Eva route (1.30 m).
  {
    const lq = data.loquat;
    const p = axis.at(lq.s, lq.c);
    const holder = new THREE.Scene();
    holder.userData = { ...scene.userData };
    addSprites(holder, "tree", [{ x: p[0], z: p[1], scale: lq.scale, y: siteY(...p) + data.datumOffset, clearance: 0.3 }]);
    for (const child of [...holder.children]) {
      child.name = lq.id;
      child.userData.noDrape = true;
      root.add(child);
    }
  }

  scene.add(root);
}
