import * as THREE from "three";
import data from "../data/cervantes_east_details.json";
import { seeded } from "./clipped-plants";
import { lanternPost } from "./lantern-post";
import { plasterMaterial } from "./materials";
import { picassoWestLawnSections } from "./picasso-west-lawn";
import { addSprites, type SpriteKind, type SpritePlacement } from "./sprites";
import { siteY } from "./terrain";
import type { Vec2 } from "./types";

/**
 * Show-details layer (Stage 2) for the east end of Calle Miguel de Cervantes
 * (data/cervantes_east_details.json):
 * - Foreground junction lawn pollarded tree, feathery tree, bird-of-paradise, wicker patio set and wall signs (IMG_3202, IMG_2444)
 * - Two massive procedural candelabra Euphorbia behind the brick steps and planter (IMG_2442, IMG_3202)
 * - Further north lawn pollarded tree, flowering shrub, bougainvillea over the arched garden door, kerb sign and corner lantern (IMG_2446)
 * - Junction dark-green lantern on the south-west kerb corner of the Picasso raised grass strip (IMG_3202, IMG_2444)
 * - Pebble-mosaic paving divider bands and flush utility inspection covers (IMG_3202, IMG_3203)
 * - Black-grilled arched window and white rainwater downpipe on the north gable wall of 6365201UF1366N_part2 (IMG_2444, IMG_3202)
 */

const { origin, along, right } = data.axis;
const DATUM = data.datum;
const LANE_YAW = -Math.atan2(along[1], along[0]);

function at(s: number, o: number): Vec2 {
  return [origin[0] + along[0] * s + right[0] * o, origin[1] + along[1] * s + right[1] * o];
}

function groundAt(s: number, o: number): number {
  const [x, z] = at(s, o);
  return siteY(x, z) + DATUM;
}

function canvasTexture(
  w: number,
  h: number,
  paint: (g: CanvasRenderingContext2D) => void,
  repeat = false,
): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const ctx = c.getContext("2d");
  if (ctx) paint(ctx);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}

/** Dark-grey and pale river pebbles set in pale mortar for the junction paving bands (IMG_3202). */
function pebbleBandTexture(): THREE.CanvasTexture {
  return canvasTexture(
    256,
    256,
    (g) => {
      const rng = seeded(32021);
      g.fillStyle = "#b8b2a6";
      g.fillRect(0, 0, 256, 256);
      const tones = ["#3a3f42", "#4d5256", "#666b6e", "#2d3235", "#8a8880", "#555a5c"];
      for (let i = 0; i < 420; i++) {
        const cx = rng() * 256;
        const cy = rng() * 256;
        const rx = 4 + rng() * 6;
        const ry = 3 + rng() * 4.5;
        const rot = rng() * Math.PI;
        g.save();
        g.translate(cx, cy);
        g.rotate(rot);
        g.fillStyle = tones[Math.floor(rng() * tones.length)];
        g.beginPath();
        g.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
        g.fill();
        g.restore();
      }
    },
    true,
  );
}

/** Chequered cast-iron or framed concrete inspection cover texture (IMG_3202, IMG_3203). */
function coverTexture(kind: "iron" | "concrete"): THREE.CanvasTexture {
  return canvasTexture(128, 128, (g) => {
    if (kind === "iron") {
      g.fillStyle = "#4c3f3b";
      g.fillRect(0, 0, 128, 128);
      g.strokeStyle = "#332926";
      g.lineWidth = 6;
      g.strokeRect(4, 4, 120, 120);
      g.fillStyle = "#5f4e48";
      for (let y = 12; y < 116; y += 10) {
        for (let x = 12; x < 116; x += 10) {
          g.fillRect(x, y, 5, 5);
        }
      }
    } else {
      g.fillStyle = "#aba79f";
      g.fillRect(0, 0, 128, 128);
      g.strokeStyle = "#7a766e";
      g.lineWidth = 7;
      g.strokeRect(5, 5, 118, 118);
      g.strokeStyle = "#8f8b83";
      g.lineWidth = 2;
      g.strokeRect(14, 14, 100, 100);
    }
  });
}

/** Small yellow CCTV warning sign texture (IMG_3202). */
function cctvSignTexture(): THREE.CanvasTexture {
  return canvasTexture(96, 128, (g) => {
    g.fillStyle = "#f2cc26";
    g.fillRect(0, 0, 96, 128);
    g.strokeStyle = "#1c1c1a";
    g.lineWidth = 4;
    g.strokeRect(4, 4, 88, 120);
    g.fillStyle = "#1c1c1a";
    g.fillRect(22, 26, 44, 22);
    g.beginPath();
    g.moveTo(66, 30);
    g.lineTo(78, 25);
    g.lineTo(78, 49);
    g.lineTo(66, 44);
    g.closePath();
    g.fill();
    g.fillRect(24, 62, 48, 8);
    g.fillRect(28, 78, 40, 6);
    g.fillRect(24, 92, 48, 6);
  });
}

/** Small white-and-red circular no-dogs sign texture (IMG_3202, IMG_2446). */
function noDogsSignTexture(): THREE.CanvasTexture {
  return canvasTexture(128, 128, (g) => {
    g.fillStyle = "#f7f5ee";
    g.fillRect(0, 0, 128, 128);
    g.strokeStyle = "#c92a2a";
    g.lineWidth = 11;
    g.beginPath();
    g.arc(64, 64, 48, 0, Math.PI * 2);
    g.stroke();
    // Simple dark dog silhouette
    g.fillStyle = "#1e1e1c";
    g.fillRect(42, 58, 34, 18);
    g.fillRect(42, 74, 7, 16);
    g.fillRect(68, 74, 7, 16);
    g.beginPath();
    g.arc(78, 52, 9, 0, Math.PI * 2);
    g.fill();
    // Red diagonal slash
    g.strokeStyle = "#c92a2a";
    g.lineWidth = 10;
    g.beginPath();
    g.moveTo(30, 30);
    g.lineTo(98, 98);
    g.stroke();
  });
}

/**
 * Massive procedural candelabra Euphorbia (Euphorbia candelabrum / ingens, IMG_2442, IMG_3202):
 * gnarled woody lower trunk rising into two tiers of fluted green ribbed upright arms.
 */
function massiveCandelabraEuphorbia(height: number, armCount: number, seed: number, name: string): THREE.Group {
  const rng = seeded(seed);
  const g = new THREE.Group();
  g.name = name;

  const barkMat = new THREE.MeshStandardMaterial({ color: "#606354", roughness: 0.92 });
  const stemMat = new THREE.MeshStandardMaterial({ color: "#486b38", roughness: 0.78 });
  const armMat = new THREE.MeshStandardMaterial({ color: "#557a42", roughness: 0.74 });
  const tipMat = new THREE.MeshStandardMaterial({ color: "#6b9150", roughness: 0.7 });

  // Woody lower trunk with slight organic lean
  const trunkH = height * 0.36;
  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.22, trunkH, 7), barkMat);
  trunk.position.y = trunkH / 2;
  trunk.rotation.z = (rng() - 0.5) * 0.1;
  trunk.castShadow = trunk.receiveShadow = true;
  g.add(trunk);

  // Central green ribbed column rising above the woody base
  const coreH = height * 0.74;
  const core = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.16, coreH, 6), stemMat);
  core.position.y = trunkH * 0.75 + coreH / 2;
  core.castShadow = core.receiveShadow = true;
  g.add(core);

  const coreCap = new THREE.Mesh(new THREE.SphereGeometry(0.11, 6, 5), tipMat);
  coreCap.position.y = trunkH * 0.75 + coreH;
  coreCap.castShadow = true;
  g.add(coreCap);

  const up = new THREE.Vector3(0, 1, 0);

  // Primary + secondary tiers of ribbed candelabra arms
  for (let i = 0; i < armCount; i++) {
    const az = i * 2.39996 + (rng() - 0.5) * 0.28;
    const tier = i / armCount;
    const baseY = height * (0.24 + tier * 0.34);
    const reach = 0.32 + rng() * 0.56;
    const topY = height * (0.64 + rng() * 0.36);
    const dx = Math.cos(az);
    const dz = Math.sin(az);

    const p0 = new THREE.Vector3(dx * 0.1, baseY, dz * 0.1);
    const p1 = new THREE.Vector3(dx * reach, baseY + 0.18 + rng() * 0.14, dz * reach);
    const elbowLen = p0.distanceTo(p1);
    const elbow = new THREE.Mesh(new THREE.CylinderGeometry(0.072, 0.088, elbowLen, 5), armMat);
    elbow.position.copy(p0).add(p1).multiplyScalar(0.5);
    elbow.quaternion.setFromUnitVectors(up, p1.clone().sub(p0).normalize());
    elbow.castShadow = elbow.receiveShadow = true;
    g.add(elbow);

    const rise = Math.max(0.45, topY - p1.y);
    const armR = 0.064 + rng() * 0.018;
    const arm = new THREE.Mesh(new THREE.CylinderGeometry(armR * 0.88, armR, rise, 5), i % 2 === 0 ? armMat : stemMat);
    arm.position.set(p1.x, p1.y + rise / 2, p1.z);
    arm.castShadow = arm.receiveShadow = true;
    g.add(arm);

    const tip = new THREE.Mesh(new THREE.SphereGeometry(armR * 0.88, 6, 4), tipMat);
    tip.position.set(p1.x, p1.y + rise, p1.z);
    tip.castShadow = true;
    g.add(tip);

    // Secondary outer offshoot on roughly half of the primary arms for dense candelabra crown
    if (i % 2 === 0 && rise > 0.85) {
      const subAz = az + (rng() - 0.5) * 0.7;
      const subBaseY = p1.y + rise * (0.3 + rng() * 0.28);
      const subReach = 0.2 + rng() * 0.18;
      const q0 = new THREE.Vector3(p1.x, subBaseY, p1.z);
      const q1 = new THREE.Vector3(p1.x + Math.cos(subAz) * subReach, subBaseY + 0.12, p1.z + Math.sin(subAz) * subReach);
      const subElbow = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.062, q0.distanceTo(q1), 5), armMat);
      subElbow.position.copy(q0).add(q1).multiplyScalar(0.5);
      subElbow.quaternion.setFromUnitVectors(up, q1.clone().sub(q0).normalize());
      subElbow.castShadow = true;
      g.add(subElbow);

      const subRise = Math.max(0.35, (p1.y + rise - q1.y) * (0.72 + rng() * 0.25));
      const subArm = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.056, subRise, 5), armMat);
      subArm.position.set(q1.x, q1.y + subRise / 2, q1.z);
      subArm.castShadow = true;
      g.add(subArm);

      const subTip = new THREE.Mesh(new THREE.SphereGeometry(0.048, 5, 4), tipMat);
      subTip.position.set(q1.x, q1.y + subRise, q1.z);
      g.add(subTip);
    }
  }
  return g;
}

/** Simple woven/wicker round patio table and 4 curved-back wicker chairs (IMG_3202). */
function wickerPatioSet(radius: number, tableH: number, chairCount: number, name: string): THREE.Group {
  const g = new THREE.Group();
  g.name = name;
  const wicker = new THREE.MeshStandardMaterial({ color: "#b69870", roughness: 0.88 });
  const wickerDark = new THREE.MeshStandardMaterial({ color: "#8f7350", roughness: 0.9 });
  const wickerBackMat = new THREE.MeshStandardMaterial({ color: "#8f7350", roughness: 0.9, side: THREE.DoubleSide });
  const glassTop = new THREE.MeshStandardMaterial({
    color: "#d8e3df",
    roughness: 0.15,
    metalness: 0.1,
    transparent: true,
    opacity: 0.55,
  });

  // Table top + wicker rim + pedestal/legs
  const rim = new THREE.Mesh(new THREE.TorusGeometry(radius, 0.025, 8, 24), wicker);
  rim.rotation.x = Math.PI / 2;
  rim.position.y = tableH;
  rim.castShadow = true;
  g.add(rim);

  const top = new THREE.Mesh(new THREE.CylinderGeometry(radius - 0.015, radius - 0.015, 0.014, 24), glassTop);
  top.position.y = tableH;
  top.receiveShadow = true;
  g.add(top);

  const pedestal = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.16, tableH - 0.02, 12), wickerDark);
  pedestal.position.y = (tableH - 0.02) / 2;
  pedestal.castShadow = pedestal.receiveShadow = true;
  g.add(pedestal);

  // 4 wicker chairs around the table
  for (let i = 0; i < chairCount; i++) {
    const a = (i / chairCount) * Math.PI * 2 + 0.4;
    const dist = radius + 0.34;
    const chair = new THREE.Group();
    const seatH = 0.44;
    const seatR = 0.22;

    const seat = new THREE.Mesh(new THREE.CylinderGeometry(seatR, seatR * 0.94, 0.04, 12), wicker);
    seat.position.y = seatH;
    seat.castShadow = seat.receiveShadow = true;
    chair.add(seat);

    // Curved wicker backrest wrapping the back half of the chair
    const back = new THREE.Mesh(
      new THREE.CylinderGeometry(seatR + 0.02, seatR, 0.42, 12, 1, true, -Math.PI * 0.55, Math.PI * 1.1),
      wickerBackMat,
    );
    back.position.y = seatH + 0.21;
    back.castShadow = true;
    chair.add(back);

    // 4 slender legs
    for (let k = 0; k < 4; k++) {
      const la = (k / 4) * Math.PI * 2 + Math.PI / 4;
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.014, seatH, 6), wickerDark);
      leg.position.set(Math.cos(la) * 0.16, seatH / 2, Math.sin(la) * 0.16);
      leg.castShadow = true;
      chair.add(leg);
    }

    chair.position.set(Math.cos(a) * dist, 0, Math.sin(a) * dist);
    // Orient chair backrest outward away from the table
    chair.rotation.y = -a + Math.PI / 2;
    g.add(chair);
  }
  return g;
}

/** Low multi-tuft flowering shrub in the further north lawn (IMG_2446). */
function floweringShrub(radius: number, height: number, seed: number, name: string): THREE.Group {
  const rng = seeded(seed);
  const g = new THREE.Group();
  g.name = name;
  const greens = ["#3d5c2e", "#4b6e37", "#314c25"].map(
    (c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.92 }),
  );
  const blossomMat = new THREE.MeshStandardMaterial({ color: "#f4efe4", roughness: 0.8 });

  for (let i = 0; i < 14; i++) {
    const a = rng() * Math.PI * 2;
    const d = rng() * radius * 0.72;
    const r = radius * (0.28 + rng() * 0.24);
    const y = r * 0.75 + rng() * (height - r);
    const tuft = new THREE.Mesh(new THREE.DodecahedronGeometry(r, 1), greens[i % greens.length]);
    tuft.position.set(Math.cos(a) * d, Math.max(r * 0.65, y), Math.sin(a) * d);
    tuft.scale.set(1.1, 0.85 + rng() * 0.3, 1.1);
    tuft.castShadow = tuft.receiveShadow = true;
    g.add(tuft);
  }
  // Small pale-cream flower clusters on the upper surface
  for (let i = 0; i < 12; i++) {
    const a = rng() * Math.PI * 2;
    const d = rng() * radius * 0.85;
    const bloom = new THREE.Mesh(new THREE.SphereGeometry(0.032 + rng() * 0.016, 6, 5), blossomMat);
    bloom.position.set(Math.cos(a) * d, height * (0.48 + rng() * 0.45), Math.sin(a) * d);
    g.add(bloom);
  }
  return g;
}

/** Purple-magenta bougainvillea garland trained along the garden wall top and over the arched door (IMG_2446). */
function buildBougainvilleaGarland(
  s0: number,
  s1: number,
  doorS: number,
  o: number,
  name: string,
): THREE.Group {
  const rng = seeded(24461);
  const g = new THREE.Group();
  g.name = name;
  const leafMat = new THREE.MeshStandardMaterial({ color: "#365629", roughness: 0.9 });
  const bracts = ["#a81f6a", "#c42d7e", "#8e1959"].map(
    (c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.82 }),
  );

  // Arching vine & magenta clusters over the wall and door surround
  const count = 34;
  for (let i = 0; i < count; i++) {
    const t = i / (count - 1);
    const s = s0 + (s1 - s0) * t;
    // Wall ramps from ~1.65 m at s=96.9 to ~1.95 m at s=109.8, with a 2.15 m door arch at doorS
    const wallT = (s - 96.9) / (109.8 - 96.9);
    const wallH = 1.65 + 0.3 * Math.max(0, Math.min(1, wallT));
    const doorProx = Math.max(0, 1 - Math.abs(s - doorS) / 1.1);
    const crownH = wallH + doorProx * 0.38;
    const oo = o + 0.12 + (rng() - 0.5) * 0.18;
    const [x, z] = at(s, oo);
    const y = siteY(x, z) + DATUM + crownH + (rng() - 0.5) * 0.22;

    const leaf = new THREE.Mesh(new THREE.DodecahedronGeometry(0.14 + rng() * 0.08, 0), leafMat);
    leaf.position.set(x, y - 0.06, z);
    leaf.castShadow = true;
    g.add(leaf);

    const bloom = new THREE.Mesh(new THREE.DodecahedronGeometry(0.11 + rng() * 0.09, 0), bracts[i % bracts.length]);
    bloom.position.set(x + (rng() - 0.5) * 0.14, y + 0.04, z + (rng() - 0.5) * 0.14);
    bloom.castShadow = true;
    g.add(bloom);
  }
  return g;
}

/** Build a terrain-following subdivided surface strip in Cervantes (s, o) frame. */
function buildTerrainStrip(
  s0: number,
  s1: number,
  o0: number,
  o1: number,
  lift: number,
  material: THREE.Material,
  name: string,
  uvScale = 0.45,
): THREE.Mesh {
  const ns = Math.max(1, Math.ceil((s1 - s0) / 0.5));
  const no = Math.max(1, Math.ceil((o1 - o0) / 0.5));
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  for (let i = 0; i <= ns; i++) {
    const s = s0 + ((s1 - s0) * i) / ns;
    for (let j = 0; j <= no; j++) {
      const o = o0 + ((o1 - o0) * j) / no;
      const [x, z] = at(s, o);
      positions.push(x, siteY(x, z) + DATUM + lift, z);
      uvs.push(s / uvScale, o / uvScale);
    }
  }

  const stride = no + 1;
  for (let i = 0; i < ns; i++) {
    for (let j = 0; j < no; j++) {
      const a = i * stride + j;
      const b = (i + 1) * stride + j;
      const c = (i + 1) * stride + (j + 1);
      const d = i * stride + (j + 1);
      indices.push(a, d, c, a, c, b);
    }
  }

  const geom = new THREE.BufferGeometry();
  geom.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geom.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geom.setIndex(indices);
  geom.computeVertexNormals();

  const mesh = new THREE.Mesh(geom, material);
  mesh.receiveShadow = true;
  mesh.name = name;
  return mesh;
}

/** Black-barred arched window grille and vertical white rainwater downpipe on 6365201UF1366N_part2 north gable wall (IMG_2444, IMG_3202). */
function buildSouthGableWallDetails(white: THREE.Material): THREE.Group {
  const sg = data.southGableWall;
  const g = new THREE.Group();
  g.name = sg.id;

  const [ax, az] = sg.wallStart as Vec2;
  const [bx, bz] = sg.wallEnd as Vec2;
  const dx = bx - ax;
  const dz = bz - az;
  const len = Math.hypot(dx, dz) || 1;
  const tx = dx / len;
  const tz = dz / len;
  // Outward normal pointing north into Cervantes (-o)
  const nx = tz;
  const nz = -tx;
  const wallYaw = Math.atan2(nx, nz);

  // 1. Arched window with dark glazing, white arched drip surround, and projecting black iron bar grille.
  const win = sg.window;
  const wx = ax + dx * win.t;
  const wz = az + dz * win.t;
  const wGround = siteY(wx, wz) + DATUM;

  const winGroup = new THREE.Group();
  winGroup.name = `${sg.id}-arched-window`;
  winGroup.position.set(wx, wGround, wz);
  winGroup.rotation.y = wallYaw;

  const hw = win.width / 2;
  const rectH = win.springHeight - win.sillHeight;
  const archRise = win.archTopHeight - win.springHeight;

  // Arched dark recessed window pane
  const paneShape = new THREE.Shape();
  paneShape.moveTo(-hw, 0);
  paneShape.lineTo(hw, 0);
  paneShape.lineTo(hw, rectH);
  paneShape.quadraticCurveTo(0, rectH + archRise * 1.45, -hw, rectH);
  paneShape.closePath();

  const glassMat = new THREE.MeshStandardMaterial({ color: "#1d2226", roughness: 0.25, metalness: 0.2 });
  const pane = new THREE.Mesh(new THREE.ExtrudeGeometry(paneShape, { depth: 0.02, bevelEnabled: false, curveSegments: 12 }), glassMat);
  pane.position.set(0, win.sillHeight, 0.005);
  winGroup.add(pane);

  // White plastered arched drip moulding above the opening + sill ledge
  const mouldMat = white;
  const archOuter = new THREE.Shape();
  const mw = hw + 0.07;
  archOuter.moveTo(-mw, rectH - 0.02);
  archOuter.quadraticCurveTo(0, rectH + archRise * 1.45 + 0.09, mw, rectH - 0.02);
  archOuter.lineTo(hw, rectH - 0.02);
  archOuter.quadraticCurveTo(0, rectH + archRise * 1.45, -hw, rectH - 0.02);
  archOuter.closePath();
  const mould = new THREE.Mesh(new THREE.ExtrudeGeometry(archOuter, { depth: 0.045, bevelEnabled: false, curveSegments: 12 }), mouldMat);
  mould.position.set(0, win.sillHeight, 0.005);
  mould.castShadow = mould.receiveShadow = true;
  winGroup.add(mould);

  const sill = new THREE.Mesh(new THREE.BoxGeometry(win.width + 0.14, 0.05, 0.09), mouldMat);
  sill.position.set(0, win.sillHeight - 0.025, 0.04);
  sill.castShadow = sill.receiveShadow = true;
  winGroup.add(sill);

  // Black iron grille projecting proud of the window (IMG_2444)
  const ironMat = new THREE.MeshStandardMaterial({ color: "#191b1d", roughness: 0.45, metalness: 0.65 });
  const zBar = win.grilleDepth;
  const barThick = 0.016;
  const grilleH = rectH + 0.04;

  // Vertical iron bars
  for (let i = 0; i < win.verticalBars; i++) {
    const u = -hw + (win.width * i) / (win.verticalBars - 1);
    const bar = new THREE.Mesh(new THREE.BoxGeometry(barThick, grilleH, barThick), ironMat);
    bar.position.set(u, win.sillHeight + grilleH / 2, zBar);
    bar.castShadow = true;
    winGroup.add(bar);
  }
  // Horizontal iron cross-bars
  for (let i = 0; i < win.horizontalBars; i++) {
    const y = win.sillHeight + 0.06 + ((grilleH - 0.12) * i) / (win.horizontalBars - 1);
    const hbar = new THREE.Mesh(new THREE.BoxGeometry(win.width + 0.03, barThick * 1.15, barThick), ironMat);
    hbar.position.set(0, y, zBar);
    hbar.castShadow = true;
    winGroup.add(hbar);
  }
  // Side mounting lugs tying the grille back into the wall
  for (const sx of [-hw, hw]) {
    for (const sy of [win.sillHeight + 0.12, win.sillHeight + grilleH - 0.1]) {
      const lug = new THREE.Mesh(new THREE.BoxGeometry(barThick, barThick, zBar), ironMat);
      lug.position.set(sx, sy, zBar / 2);
      winGroup.add(lug);
    }
  }
  g.add(winGroup);

  // 2. Vertical white rainwater downpipe (IMG_2444)
  const dp = sg.downpipe;
  const px = ax + dx * dp.t;
  const pz = az + dz * dp.t;
  const pGround = siteY(px, pz) + DATUM;

  const pipeGroup = new THREE.Group();
  pipeGroup.name = `${sg.id}-downpipe`;
  pipeGroup.position.set(px, pGround, pz);
  pipeGroup.rotation.y = wallYaw;

  const pipeMat = new THREE.MeshStandardMaterial({ color: "#f4f1e8", roughness: 0.55 });
  const pipeH = dp.topHeight - dp.bottomHeight;
  const pipe = new THREE.Mesh(new THREE.CylinderGeometry(dp.radius, dp.radius, pipeH, 12), pipeMat);
  pipe.position.set(0, dp.bottomHeight + pipeH / 2, dp.offsetFromWall);
  pipe.castShadow = pipe.receiveShadow = true;
  pipeGroup.add(pipe);

  // Top eaves hopper/collar + 3 pipe-clip rings
  const hopper = new THREE.Mesh(new THREE.CylinderGeometry(dp.radius * 1.55, dp.radius * 1.15, 0.12, 12), pipeMat);
  hopper.position.set(0, dp.topHeight - 0.04, dp.offsetFromWall);
  hopper.castShadow = true;
  pipeGroup.add(hopper);

  for (const frac of [0.14, 0.52, 0.88]) {
    const clipY = dp.bottomHeight + pipeH * frac;
    const clip = new THREE.Mesh(new THREE.CylinderGeometry(dp.radius * 1.22, dp.radius * 1.22, 0.045, 12), pipeMat);
    clip.position.set(0, clipY, dp.offsetFromWall);
    pipeGroup.add(clip);

    const strap = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.03, dp.offsetFromWall), pipeMat);
    strap.position.set(0, clipY, dp.offsetFromWall / 2);
    pipeGroup.add(strap);
  }
  g.add(pipeGroup);

  return g;
}

export function addCervantesEastDetails(scene: THREE.Scene): void {
  if (scene.userData.layoutOnly) return;

  const root = new THREE.Group();
  root.name = data.id;
  root.userData.noDrape = true;

  const white = plasterMaterial("#f6f3ea");
  const sprites: Partial<Record<SpriteKind, SpritePlacement[]>> = {};
  const addPlant = (kind: SpriteKind, x: number, y: number, z: number, scale: number, yaw?: number) => {
    (sprites[kind] ??= []).push({ x, y, z, scale, clearance: 0.3, yaw });
  };

  // 1. Foreground junction lawn: pollarded tree, feathery tree, bird-of-paradise, wicker patio set & wall signs (IMG_3202, IMG_2444)
  const jl = data.junctionLawn;
  {
    const [px, pz] = at(jl.pollardedTree.s, jl.pollardedTree.o);
    addPlant("pollarded_tree", px, siteY(px, pz) + DATUM + 0.012, pz, jl.pollardedTree.scale, jl.pollardedTree.yaw);

    const [fx, fz] = at(jl.featheryTree.s, jl.featheryTree.o);
    addPlant("feathery_tree", fx, siteY(fx, fz) + DATUM + 0.012, fz, jl.featheryTree.scale, jl.featheryTree.yaw);

    const [bx, bz] = at(jl.birdOfParadise.s, jl.birdOfParadise.o);
    addPlant("bird_of_paradise", bx, siteY(bx, bz) + DATUM + 0.012, bz, jl.birdOfParadise.scale, jl.birdOfParadise.yaw);

    const [wx, wz] = at(jl.patioSet.s, jl.patioSet.o);
    const patio = wickerPatioSet(jl.patioSet.tableRadius, jl.patioSet.tableHeight, jl.patioSet.chairs, jl.patioSet.id);
    patio.position.set(wx, siteY(wx, wz) + DATUM + 0.015, wz);
    patio.rotation.y = LANE_YAW;
    root.add(patio);

    // Small yellow CCTV + circular no-dogs signs on the east wall of 6266801UF1366N_part7 (IMG_3202)
    const ws = jl.wallSigns;
    const [sx, sz] = at(ws.s, ws.o);
    const sBase = siteY(sx, sz) + DATUM;
    const signGroup = new THREE.Group();
    signGroup.name = ws.id;
    signGroup.position.set(sx, sBase, sz);
    signGroup.rotation.y = LANE_YAW + Math.PI / 2;

    const cctv = new THREE.Mesh(
      new THREE.BoxGeometry(0.18, 0.24, 0.012),
      new THREE.MeshStandardMaterial({ map: cctvSignTexture(), roughness: 0.45 }),
    );
    cctv.position.set(0, ws.cctvHeight, 0.01);
    signGroup.add(cctv);

    const noDogs = new THREE.Mesh(
      new THREE.BoxGeometry(0.18, 0.18, 0.012),
      new THREE.MeshStandardMaterial({ map: noDogsSignTexture(), roughness: 0.45 }),
    );
    noDogs.position.set(0, ws.noDogsHeight, 0.01);
    signGroup.add(noDogs);
    root.add(signGroup);
  }

  // 2. Two massive candelabra cacti (Euphorbia) behind the brick steps & planter (IMG_2442, IMG_3202)
  for (const item of data.candelabraCacti.items) {
    const [cx, cz] = at(item.s, item.o);
    const cactus = massiveCandelabraEuphorbia(item.height, item.arms, item.seed, item.id);
    cactus.position.set(cx, siteY(cx, cz) + DATUM - 0.08, cz);
    root.add(cactus);
  }

  // 3. Further north lawn: second pollarded tree, low flowering shrub, bougainvillea over arched door, kerb sign & corner lantern (IMG_2446)
  const fn = data.furtherNorthLawn;
  {
    const [px, pz] = at(fn.pollardedTree.s, fn.pollardedTree.o);
    addPlant("pollarded_tree", px, siteY(px, pz) + DATUM + 0.012, pz, fn.pollardedTree.scale, fn.pollardedTree.yaw);

    const [sx, sz] = at(fn.floweringShrub.s, fn.floweringShrub.o);
    const shrub = floweringShrub(
      fn.floweringShrub.radius,
      fn.floweringShrub.height,
      fn.floweringShrub.seed,
      fn.floweringShrub.id,
    );
    shrub.position.set(sx, siteY(sx, sz) + DATUM + 0.012, sz);
    root.add(shrub);

    // Bougainvillea sprites + 3D purple-magenta garland along the garden wall and arched door
    for (const sp of fn.bougainvillea.sprites) {
      const [bx, bz] = at(sp.s, sp.o);
      addPlant("bougainvillea", bx, siteY(bx, bz) + DATUM + sp.lift, bz, sp.scale);
    }
    root.add(
      buildBougainvilleaGarland(
        fn.bougainvillea.wallS[0],
        fn.bougainvillea.wallS[1],
        fn.bougainvillea.doorS,
        fn.bougainvillea.o,
        fn.bougainvillea.id,
      ),
    );

    // Dark-green lantern post at the west corner of the further north lawn (IMG_2446)
    const [lx, lz] = at(fn.lantern.s, fn.lantern.o);
    const lPost = lanternPost({ height: fn.lantern.height, name: fn.lantern.id });
    lPost.position.set(lx, siteY(lx, lz) + DATUM, lz);
    lPost.rotation.y = LANE_YAW;
    root.add(lPost);

    // Small circular no-dogs sign on the front face of the low white ramped kerb (IMG_2446)
    const ks = fn.kerbSign;
    const [kx, kz] = at(ks.s, ks.o);
    const kSign = new THREE.Mesh(
      new THREE.BoxGeometry(0.16, 0.16, 0.01),
      new THREE.MeshStandardMaterial({ map: noDogsSignTexture(), roughness: 0.45 }),
    );
    kSign.name = ks.id;
    kSign.position.set(kx, siteY(kx, kz) + DATUM + ks.height, kz);
    kSign.rotation.y = LANE_YAW;
    root.add(kSign);
  }

  // 4. Junction dark-green lantern post on the south-west corner of the raised Picasso lawn kerb (IMG_3202, IMG_2444)
  {
    const jlPost = data.junctionLantern;
    const [lx, lz] = jlPost.at as Vec2;
    const northSpan = picassoWestLawnSections()[0];
    const cornerSec = northSpan[northSpan.length - 1];
    const cornerY = cornerSec ? cornerSec.lawn + 0.05 : siteY(lx, lz) + DATUM + 0.02;

    // Small white plastered corner kerb pad under the lantern's bolted square base plate
    const padH = Math.max(0.2, cornerY - (siteY(lx, lz) + DATUM - 0.15));
    const pad = new THREE.Mesh(new THREE.BoxGeometry(0.38, padH, 0.38), white);
    pad.name = `${jlPost.id}-kerb-pad`;
    pad.position.set(lx, cornerY - padH / 2, lz);
    pad.rotation.y = LANE_YAW;
    pad.castShadow = pad.receiveShadow = true;
    root.add(pad);

    const post = lanternPost({ height: jlPost.height, name: jlPost.id });
    post.position.set(lx, cornerY, lz);
    post.rotation.y = LANE_YAW;
    root.add(post);
  }

  // 5. Junction paving accents: transverse pebble-mosaic divider bands and flush utility inspection covers (IMG_3202, IMG_3203)
  {
    const pa = data.pavingAccents;
    const pebbleMat = new THREE.MeshStandardMaterial({
      map: pebbleBandTexture(),
      roughness: 0.94,
      polygonOffset: true,
      polygonOffsetFactor: -2,
      polygonOffsetUnits: -2,
    });
    for (const band of pa.pebbleBands) {
      root.add(buildTerrainStrip(band.s[0], band.s[1], band.o[0], band.o[1], pa.lift, pebbleMat, band.id, 0.42));
    }

    const ironMat = new THREE.MeshStandardMaterial({
      map: coverTexture("iron"),
      roughness: 0.72,
      metalness: 0.45,
      polygonOffset: true,
      polygonOffsetFactor: -3,
      polygonOffsetUnits: -3,
    });
    const concreteMat = new THREE.MeshStandardMaterial({
      map: coverTexture("concrete"),
      roughness: 0.9,
      polygonOffset: true,
      polygonOffsetFactor: -3,
      polygonOffsetUnits: -3,
    });

    for (const cov of pa.inspectionCovers) {
      const [cx, cz] = at(cov.s, cov.o);
      const y = groundAt(cov.s, cov.o) + pa.lift + 0.002;
      const plate = new THREE.Mesh(
        new THREE.BoxGeometry(cov.lenS, 0.012, cov.lenO),
        cov.kind === "iron" ? ironMat : concreteMat,
      );
      plate.name = cov.id;
      plate.position.set(cx, y, cz);
      plate.rotation.y = LANE_YAW;
      plate.receiveShadow = true;
      root.add(plate);
    }
  }

  // 6. South gable wall black-grilled arched window and white rainwater downpipe (IMG_2444, IMG_3202)
  root.add(buildSouthGableWallDetails(white));

  // Emit all sprite/3D-GLB plants inside `root` (noDrape = true) so runDetail's drapeScene does not double-drape them,
  // while forwarding decorationClearance so the route guard keeps trunk-only clearance (0.3 m).
  root.userData.decorationClearance = scene.userData.decorationClearance;
  for (const [kind, places] of Object.entries(sprites)) {
    addSprites(root as unknown as THREE.Scene, kind as SpriteKind, places!);
  }

  root.traverse((obj) => {
    obj.userData.noDrape = true;
  });
  scene.add(root);
}
