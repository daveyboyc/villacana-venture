import * as THREE from "three";
import data from "../data/dali_frontages.json";
import { instantiateGlb, loadCatalogGlb } from "./assets/catalog";
import { barrierRings } from "./boundaries";
import { candelabraCactus } from "./candelabra-cactus";
import { looseShrub } from "./clipped-plants";
import { daliStripSurface } from "./dali-strip-levels";
import { doorSillsGroundOffset } from "./door-sills";
import { pointInRing } from "./geom";
import { plasterMaterial } from "./materials";
import { addSprites, type SpriteKind } from "./sprites";
import { siteY } from "./terrain";
import type { Boundary, Vec2 } from "./types";

/**
 * Calle Pintor Dalí photo-traced frontages (data/dali_frontages.json):
 * - Structure (`addDaliFrontages`, Layout & Show details): stepped white plastered street-side
 *   planter boxes along 6264601UF1366S_part1 south of Calle Patricia (IMG_2293, IMG_2700, IMG_2699)
 *   and white enclosing garden boundary walls with doorway gaps.
 * - Details (`addDaliFrontageDetails`, Show details only): moulded passage archways, curved-pediment
 *   garden wall doors & shutter niche, wrought-iron window rejas, upper balconies/windows, ceramic
 *   street plaques, flush utility hatches, terracotta pots, Strelitzia nicolai clumps, candelabra
 *   cactus, Cervantes cycad/fan palm, and stepped-planter bougainvillea & shrubs.
 * - Collision (`daliFrontageRings`): solid rings for all tall enclosing garden walls and planter boxes.
 * - Suppression (`inDaliFrontages`): suppresses generic auto-generated hedges/walls inside these beds.
 */

type PlanterSpec = (typeof data.planters)[number];
type WallSpec = (typeof data.walls)[number];
type Guard = (x: number, z: number, radius: number) => boolean;

const ASPHALT = 0.272;

const SUPPRESSION_RINGS: Vec2[][] = (data.planters as PlanterSpec[]).map((p) => p.ring as Vec2[]);

export function inDaliFrontages(x: number, z: number): boolean {
  if (x < -154 || x > -133 || z < 148 || z > 184) return false;
  return SUPPRESSION_RINGS.some((ring) => pointInRing(x, z, ring));
}

export function daliFrontageRings(): Vec2[][] {
  return [
    ...barrierRings(
      (data.walls as WallSpec[])
        .filter((w) => w.solid)
        .map((w) => ({
          id: w.id,
          name: w.name,
          points: w.points as Vec2[],
          height: w.height,
          thickness: w.thickness,
          solid: true,
          trust: w.trust,
        })) as Boundary[],
    ),
    ...(data.planters as PlanterSpec[]).map((p) => p.ring as Vec2[]),
  ];
}

function buildWallRun(
  a: Vec2,
  b: Vec2,
  height: number,
  thickness: number,
  material: THREE.Material,
  name: string,
  coping: boolean,
): THREE.Group {
  const g = new THREE.Group();
  const dx = b[0] - a[0], dz = b[1] - a[1];
  const len = Math.hypot(dx, dz);
  if (len < 0.02) return g;
  const yaw = -Math.atan2(dz, dx);
  const mx = (a[0] + b[0]) / 2, mz = (a[1] + b[1]) / 2;
  const topY = siteY(mx, mz) + ASPHALT + height;
  const lowBase = Math.min(siteY(...a), siteY(...b)) + ASPHALT - 0.16;
  const totalH = topY - lowBase;

  const body = new THREE.Mesh(new THREE.BoxGeometry(len, totalH, thickness), material);
  body.position.set(mx, lowBase + totalH / 2, mz);
  body.rotation.y = yaw;
  body.castShadow = body.receiveShadow = true;
  body.name = name;
  g.add(body);

  if (coping) {
    const cap = new THREE.Mesh(
      new THREE.BoxGeometry(len + 0.05, 0.065, thickness + 0.06),
      material,
    );
    cap.position.set(mx, topY + 0.032, mz);
    cap.rotation.y = yaw;
    cap.castShadow = cap.receiveShadow = true;
    cap.name = `${name}-coping`;
    g.add(cap);
  }
  return g;
}

function buildPlanterBox(
  p: PlanterSpec,
  white: THREE.Material,
  soilMat: THREE.Material,
): THREE.Group {
  const g = new THREE.Group();
  g.name = p.id;
  const ring = p.ring as Vec2[];
  const a = ring[0], b = ring[1], c = ring[2], d = ring[3];
  const mx = (a[0] + b[0] + c[0] + d[0]) / 4;
  const mz = (a[1] + b[1] + c[1] + d[1]) / 4;
  const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
  const dep = Math.hypot(c[0] - b[0], c[1] - b[1]);
  const yaw = -Math.atan2(b[1] - a[1], b[0] - a[0]);
  const baseY = Math.min(siteY(...a), siteY(...b), siteY(...c), siteY(...d)) + ASPHALT - 0.04;
  // Each planter box steps down cleanly at its own midpoint datum (IMG_2700, IMG_2699).
  const topY = siteY(mx, mz) + ASPHALT + p.height;
  const h = topY - baseY;

  const outer = new THREE.Mesh(new THREE.BoxGeometry(len, h, dep), white);
  outer.position.set(mx, baseY + h / 2, mz);
  outer.rotation.y = yaw;
  outer.castShadow = outer.receiveShadow = true;
  outer.name = `${p.id}-box`;
  g.add(outer);

  // Rounded-feel raised rim & recessed dark soil bed inside the planter.
  const rim = new THREE.Mesh(new THREE.BoxGeometry(len + 0.04, 0.045, dep + 0.04), white);
  rim.position.set(mx, topY + 0.022, mz);
  rim.rotation.y = yaw;
  rim.castShadow = rim.receiveShadow = true;
  g.add(rim);

  const soil = new THREE.Mesh(new THREE.BoxGeometry(Math.max(0.2, len - 0.22), 0.04, Math.max(0.2, dep - 0.22)), soilMat);
  soil.position.set(mx, topY + 0.026, mz);
  soil.rotation.y = yaw;
  soil.receiveShadow = true;
  soil.name = `${p.id}-soil`;
  g.add(soil);

  return g;
}

/** Structural stepped planter boxes and enclosing white garden walls along Calle Pintor Dalí (Layout & Show details). */
export function addDaliFrontages(scene: THREE.Scene): void {
  const root = new THREE.Group();
  root.name = data.id;
  root.userData.noDrape = true;
  root.userData.structural = true;

  const white = plasterMaterial("#fbfaf3");
  const soilMat = new THREE.MeshStandardMaterial({ color: "#574433", roughness: 0.98 });

  for (const p of data.planters as PlanterSpec[]) {
    root.add(buildPlanterBox(p, white, soilMat));
  }
  for (const w of data.walls as WallSpec[]) {
    const pts = w.points as Vec2[];
    for (let i = 0; i < pts.length - 1; i++) {
      root.add(buildWallRun(pts[i], pts[i + 1], w.height, w.thickness, white, w.id, Boolean(w.coping)));
    }
  }
  root.traverse((o) => {
    const m = o as THREE.Mesh;
    if (m.isMesh) {
      m.userData.noDrape = true;
      m.userData.structural = true;
    }
  });

  scene.add(root);
}

/** Ceramic glazed Spanish street plaque: dark capitals in a dark border on warm white tile glaze. */
function streetPlaqueTexture(text: string, aspect: number): THREE.CanvasTexture {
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
    g.lineWidth = 4;
    g.strokeRect(x + 4, 4, tile - 8, high - 8);
    if (ch !== " ") {
      g.fillStyle = "#1b2230";
      g.font = `700 ${Math.round(high * 0.52)}px Georgia, serif`;
      g.textAlign = "center";
      g.textBaseline = "middle";
      g.fillText(ch, x + tile / 2, high / 2 + 2);
    }
  });
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function groundAt(x: number, z: number, kind: string): number {
  if (kind === "strip") return daliStripSurface(x, z) ?? (siteY(x, z) + ASPHALT);
  if (kind === "footpath" || kind === "verge") return siteY(x, z) + 0.06 + doorSillsGroundOffset(x, z);
  return siteY(x, z) + ASPHALT + 0.012;
}

function placeCatalogGlb(
  parent: THREE.Group,
  modelPath: string,
  pos: [number, number, number],
  yaw: number,
  scale: number,
  name: string,
  materialOverrides?: Record<string, string>,
  tiltX = 0,
): Promise<boolean> {
  const anchor = new THREE.Group();
  anchor.name = name;
  anchor.position.set(pos[0], pos[1], pos[2]);
  anchor.rotation.set(tiltX, yaw, 0, "YXZ");
  anchor.scale.setScalar(scale);
  anchor.userData.noDrape = true;
  parent.add(anchor);
  return loadCatalogGlb(modelPath).then((loaded) => {
    if (!loaded) return false;
    const inst = instantiateGlb(loaded, materialOverrides);
    inst.traverse((o) => {
      o.userData.noDrape = true;
    });
    anchor.add(inst);
    return true;
  });
}

/**
 * Stage 5 photo-backed Dalí Show-Details pass (data/dali_frontages.json details):
 * Moulded passage archways, curved-pediment garden wall doors & shutter niche, wrought-iron rejas,
 * upper balconies & arched windows, ceramic street plaques, flush diamond-plate utility hatches,
 * terracotta archway pots, giant Strelitzia nicolai clumps, towering candelabra cactus, Cervantes
 * cycad/fan palm, and gnarled bougainvillea + clipped shrubs in the 5 stepped white planter boxes.
 */
export function addDaliFrontageDetails(scene: THREE.Scene): void {
  const details = data.details;
  if (!details) return;
  const guard = scene.userData.decorationClearance as Guard | undefined;
  const clear = (x: number, z: number, r: number) => !guard || guard(x, z, r);

  const root = new THREE.Group();
  root.name = `${data.id}-details`;
  root.userData.noDrape = true;

  // 1. Both moulded Andalusian passage archway portals (north arch & CALLE MARTA 1-19).
  for (const arch of details.archways) {
    const [ax, az] = arch.at as Vec2;
    const [ox, oz] = arch.out as Vec2;
    const y = groundAt(ax + ox * 0.25, az + oz * 0.25, arch.ground);
    placeCatalogGlb(root, arch.modelPath, [ax + ox * 0.06, y, az + oz * 0.06], Math.atan2(ox, oz), 1, arch.id);
  }

  addDaliDoors(root);

  // 3. Facade fittings along photographed Dalí walls (ground-floor rejas, upper iron/timber balconies & windows).
  for (const fit of details.facadeFittings) {
    const [fx, fz] = fit.at as Vec2;
    const [ox, oz] = fit.out as Vec2;
    const y = siteY(fx, fz) + 0.25 + fit.yOffset;
    placeCatalogGlb(root, fit.modelPath, [fx + ox * 0.02, y, fz + oz * 0.02], Math.atan2(ox, oz), 1, fit.id);
  }

  // 4. Ceramic glazed street plaques (CALLE MARTA 1-19 & CALLE PATRICIA).
  for (const pq of details.plaques) {
    const [px, pz] = pq.at as Vec2;
    const [ox, oz] = pq.out as Vec2;
    const w = pq.text.length * pq.tileW;
    const h = pq.tileH;
    const tex = streetPlaqueTexture(pq.text, h / pq.tileW);
    const mesh = new THREE.Mesh(
      new THREE.PlaneGeometry(w, h),
      new THREE.MeshStandardMaterial({ map: tex, roughness: 0.35, metalness: 0.04 }),
    );
    mesh.name = pq.id;
    mesh.position.set(px + ox * 0.045, siteY(px, pz) + ASPHALT + pq.yOffset, pz + oz * 0.045);
    mesh.rotation.y = Math.atan2(ox, oz);
    mesh.userData.noDrape = true;
    root.add(mesh);
  }

  // 5. Flush diamond-plate utility hatches (north raised lawn twin hatch & Marta banked verge grey hatch).
  for (const h of details.hatches) {
    const [hx, hz] = h.at as Vec2;
    const [ox, oz] = h.out as Vec2;
    const y = groundAt(hx, hz, h.surface);
    const tilt = h.surface === "verge" ? -0.11 : 0;
    const overrides = "materialOverrides" in h ? (h.materialOverrides as Record<string, string>) : undefined;
    placeCatalogGlb(root, h.modelPath, [hx, y - 0.008, hz], Math.atan2(ox, oz), 1, h.id, overrides, tilt);
  }

  // 6. Terracotta archway pots flanking both passage portals (route-guarded).
  for (const pot of details.pots) {
    const [px, pz] = pot.at as Vec2;
    if (!clear(px, pz, 0.28)) continue;
    const y = groundAt(px, pz, pot.ground);
    placeCatalogGlb(root, pot.modelPath, [px, y, pz], 0.4, pot.scale, pot.id);
  }

  addDaliStripPlants(root, clear);

  // 8. Towering 4-winged candelabra cactus (Euphorbia ingens) rising behind Calle Patricia's south corner wall (IMG_2293).
  if (details.candelabra) {
    const cb = details.candelabra;
    const [cx, cz] = cb.at as Vec2;
    if (clear(cx, cz, 0.35)) {
      const cactus = candelabraCactus({ height: cb.height, spread: cb.spread, seed: cb.seed, trunks: 3 });
      cactus.name = cb.id;
      cactus.position.set(cx, siteY(cx, cz) + ASPHALT, cz);
      cactus.userData.noDrape = true;
      root.add(cactus);
    }
  }

  // 9. Cervantes raised-bed corner sago cycad & fan palm (IMG_2471, IMG_2473, IMG_3089).
  for (const sp of details.sprites) {
    const [sx, sz] = sp.at as Vec2;
    if (!clear(sx, sz, 0.3)) continue;
    const holder = new THREE.Scene();
    holder.userData = { ...scene.userData };
    addSprites(holder, sp.kind as SpriteKind, [{ x: sx, y: groundAt(sx, sz, "strip"), z: sz, scale: sp.scale, clearance: 0.3 }]);
    for (const child of [...holder.children]) {
      child.name = sp.id;
      child.userData.noDrape = true;
      root.add(child);
    }
  }

  addDaliPlanterPlants(root);

  // 11. Cascading bougainvillea climber rising behind Calle Patricia's north corner wall and draping over its coping (IMG_2293, IMG_2701).
  placeCatalogGlb(
    root,
    "/models/plants/bougainvillea.glb",
    [-151.50, siteY(-151.50, 150.28) + ASPHALT + 0.15, 150.28],
    Math.atan2(0.45, 0.89),
    0.76,
    "dali-patricia-north-bougainvillea",
  );

  scene.add(root);
}

export function addDaliDoors(root: THREE.Group) {
  const details = data.details;
  const models: Promise<boolean>[] = [];
  const place = (...args: Parameters<typeof placeCatalogGlb>) => models.push(placeCatalogGlb(...args));
  // 2. Curved-pediment wooden garden wall doors (4 Patricia-to-Jorge gaps) & north Patricia wall shutter niche.
  for (const door of details.wallDoors) {
    const [dx, dz] = door.at as Vec2;
    const [ox, oz] = door.out as Vec2;
    const y = siteY(dx, dz) + ASPHALT + door.yOffset;
    place(root, door.modelPath, [dx, y, dz], Math.atan2(ox, oz), 1, door.id);
  }
  return models;
}

export function addDaliStripPlants(root: THREE.Group, clear: Guard, surface = groundAt) {
  const details = data.details;
  const models: Promise<boolean>[] = [];
  const place = (...args: Parameters<typeof placeCatalogGlb>) => models.push(placeCatalogGlb(...args));
  // 7. Sculptural giant Strelitzia nicolai clumps along the Dalí south lawn strip (IMG_3082, IMG_2473, IMG_2525, IMG_2551).
  for (const st of details.strelitzia) {
    const [sx, sz] = st.at as Vec2;
    if (!clear(sx, sz, 0.3)) continue;
    const y = surface(sx, sz, "strip");
    place(root, "/models/plants/strelitzia-giant.glb", [sx, y, sz], st.yaw, st.scale, st.id);
  }
  return models;
}

export function addDaliPlanterPlants(root: THREE.Group) {
  const models: Promise<boolean>[] = [];
  const place = (...args: Parameters<typeof placeCatalogGlb>) => models.push(placeCatalogGlb(...args));
  // 10. Gnarled pruned bougainvillea & clipped shrubs standing cleanly in the 5 stepped white planter boxes (IMG_2700, IMG_2699).
  const planterGreens = ["#355529", "#476a33", "#5b7e3d"];
  (data.planters as PlanterSpec[]).forEach((p, idx) => {
    const ring = p.ring as Vec2[];
    const a = ring[0], b = ring[1], c = ring[2], d = ring[3];
    const mx = (a[0] + b[0] + c[0] + d[0]) / 4;
    const mz = (a[1] + b[1] + c[1] + d[1]) / 4;
    const soilY = siteY(mx, mz) + ASPHALT + p.height + 0.02;
    const yaw = -Math.atan2(b[1] - a[1], b[0] - a[0]);

    // Clipped woody-stem shrubs flanking each planter box
    for (const frac of [0.22, 0.78]) {
      const px = (a[0] + d[0]) * 0.5 + ((b[0] + c[0]) * 0.5 - (a[0] + d[0]) * 0.5) * frac;
      const pz = (a[1] + d[1]) * 0.5 + ((b[1] + c[1]) * 0.5 - (a[1] + d[1]) * 0.5) * frac;
      const shrub = looseShrub({
        width: 0.78,
        depth: 0.52,
        height: 0.72 + (idx % 2) * 0.14,
        seed: 2700 + idx * 17 + Math.round(frac * 100),
        leaf: "glossy",
        leafSize: [0.065, 0.045],
        greens: planterGreens,
        stems: 6,
        flowers: idx % 2 === 0 ? { count: 22, colour: "#c6337b", size: 0.055 } : undefined,
      });
      shrub.name = `${p.id}-shrub-${Math.round(frac * 10)}`;
      shrub.position.set(px, soilY, pz);
      shrub.rotation.y = yaw;
      shrub.userData.noDrape = true;
      root.add(shrub);
    }

    // Gnarled bougainvillea climber rising from centre of planters 1, 3, and 5 against the white patio wall (IMG_2700, IMG_2699)
    if (idx % 2 === 0) {
      place(
        root,
        "/models/plants/bougainvillea.glb",
        [mx, soilY - 0.02, mz],
        Math.atan2(-0.89, 0.45),
        0.58,
        `${p.id}-bougainvillea`,
        idx === 2 ? { "boug-bract-deep": "#851346", "boug-bract-mid": "#ab1f5f", "boug-bract-sun": "#c93877" } : undefined,
      );
    }
  });
  return models;
}
