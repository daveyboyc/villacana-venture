import * as THREE from "three";
import data from "../data/juan_gris_details.json";
import { clippedHedge, looseShrub, roundClippedTree, wallClimber } from "./clipped-plants";
import { plasterMaterial } from "./materials";
import { siteY } from "./terrain";
import type { Vec2 } from "./types";

/**
 * Show-details fittings and planting along the entire 135 m length of Calle de Juan Gris
 * from the Picasso corner west to Calle Pintor Dalí (data/juan_gris_details.json):
 *
 * - 14 white rendered rectangular wall planters flush against the Loira boundary wall,
 *   planted with yellow-orange lantana groundcover and climbing pink bougainvillea (IMG_3135-3155).
 * - 5 traditional black wall-mounted carriage lanterns along the boundary wall top (IMG_3133, 3142, 3147, 3154).
 * - Lush bougainvillea garlands draped over the middle, grille and west pergolas, plus the white
 *   dome CCTV camera on the first timber beam of the middle pergola (IMG_3146, 3149, 3152-3155).
 * - CALLE DE ALBERTO black-and-white tile street plaque at the Calle Alberto junction (IMG_3143).
 * - South-side clipped hedges, oleander borders, mixed flowering shrubs and succulent/jade beds
 *   running along every border all the way to the Calle Pintor Dalí bend (IMG_3135-3155).
 * - Flush cast-iron inspection covers in the terracotta tiles (IMG_3132, 3133, 3147, 3152, 3155).
 * - Outside Calle Loira verge shade trees (IMG_3150, 3151, Esri aerial), respecting route clearance.
 */
type Guard = (x: number, z: number, radius: number) => boolean;
/** Paving height above terrain matching ground_plan_north_lanes.json (+0.27 m) and loira-boundary.ts (+0.25 m). */
const PAVING = 0.27;
const WALL_BASE = 0.25;
const turnTo = (face: number[]) => Math.atan2(face[0], face[1]);

function tilePlaqueTexture(text: string): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 96;
  const g = c.getContext("2d")!;
  g.clearRect(0, 0, c.width, c.height);
  const n = text.length;
  const tile = (c.width - 16) / n;
  [...text].forEach((ch, i) => {
    if (ch === " ") return;
    const x = 8 + i * tile;
    g.fillStyle = "#1f2328";
    g.fillRect(x + 1, 10, tile - 2, c.height - 20);
    g.strokeStyle = "#e6e2d8";
    g.lineWidth = 2;
    g.strokeRect(x + 2, 11, tile - 4, c.height - 22);
    g.fillStyle = "#f7f5ef";
    g.font = "bold 44px Georgia, serif";
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.fillText(ch, x + tile / 2, c.height / 2 + 2);
  });
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

/** Traditional Villacana black hexagonal carriage lantern on a short wall bracket. */
function wallCarriageLantern(iron: THREE.Material, glow: THREE.Material): THREE.Group {
  const g = new THREE.Group();
  const post = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.026, 0.42, 8), iron);
  post.position.set(0, 0.21, 0.04);
  const arm = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.03, 0.16), iron);
  arm.position.set(0, 0.34, 0.10);
  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.068, 0.24, 6), glow);
  body.position.set(0, 0.48, 0.15);
  const cap = new THREE.Mesh(new THREE.ConeGeometry(0.135, 0.11, 6), iron);
  cap.position.set(0, 0.65, 0.15);
  const finial = new THREE.Mesh(new THREE.SphereGeometry(0.024, 6, 6), iron);
  finial.position.set(0, 0.72, 0.15);
  g.add(post, arm, body, cap, finial);
  return g;
}

export function addJuanGrisDetails(into: THREE.Scene, keep: (x: number, z: number) => boolean): void {
  const guard = into.userData.decorationClearance as Guard | undefined;
  const clear = (x: number, z: number, r: number) => !guard || guard(x, z, r);

  const root = new THREE.Group();
  root.name = data.id;
  root.userData.noDrape = true;

  const white = plasterMaterial("#f7f4ec");
  const soil = new THREE.MeshStandardMaterial({ color: "#4a3b2c", roughness: 0.95 });
  const darkHole = new THREE.MeshStandardMaterial({ color: "#262320", roughness: 0.95 });
  const iron = new THREE.MeshStandardMaterial({ color: "#202326", roughness: 0.55, metalness: 0.45 });
  const castIron = new THREE.MeshStandardMaterial({ color: "#5e3f34", roughness: 0.85, metalness: 0.25 });
  const warmGlow = new THREE.MeshStandardMaterial({ color: "#fff1c6", emissive: "#e8b44c", emissiveIntensity: 0.45, roughness: 0.4 });
  const cameraWhite = new THREE.MeshStandardMaterial({ color: "#eceae4", roughness: 0.45 });
  const cameraLens = new THREE.MeshStandardMaterial({ color: "#14161a", roughness: 0.2, metalness: 0.4 });

  // 1. White rectangular wall planters with lantana groundcover & climbing pink bougainvillea (IMG_3135-3155).
  for (let i = 0; i < data.wallPlanters.length; i++) {
    const pl = data.wallPlanters[i];
    const [x, z] = pl.at as Vec2;
    if (!keep(x, z)) continue;
    const g = new THREE.Group();
    g.name = pl.id;

    const box = new THREE.Mesh(new THREE.BoxGeometry(pl.width, pl.height, pl.depth), white);
    box.position.y = pl.height / 2;
    box.castShadow = box.receiveShadow = true;
    g.add(box);

    const top = new THREE.Mesh(new THREE.BoxGeometry(pl.width - 0.1, 0.03, pl.depth - 0.1), soil);
    top.position.y = pl.height - 0.01;
    g.add(top);

    // Small round gutter notch at the bottom corner (IMG_3142, IMG_3149).
    const notch = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.06, 8), darkHole);
    notch.rotation.z = Math.PI / 2;
    notch.position.set(pl.width / 2 - 0.02, 0.05, -pl.depth / 2 + 0.05);
    g.add(notch);

    // Yellow-orange lantana / groundcover in the planter box (IMG_3149, IMG_3151).
    const groundcover = looseShrub({
      width: pl.width - 0.12,
      depth: pl.depth - 0.04,
      height: 0.16,
      seed: 4100 + i * 37,
      leaf: "small",
      leafSize: [0.06, 0.04],
      greens: ["#36582a", "#466c32", "#2b4821"],
      stems: 3,
      flowers: { count: 16, colour: i % 3 === 0 ? "#e8a820" : "#f0be2a", size: 0.055 },
    });
    groundcover.position.set(0, pl.height - 0.03, 0.02);
    g.add(groundcover);

    // Woody climbing pink bougainvillea rising up and cascading over the boundary wall top.
    // Under arched windows, root a woody stem inside the west end of the planter soil and train the
    // climber up the west plaster jamb strictly clear of the wrought-iron grille (IMG_3149, IMG_3151).
    const side = "climberSide" in pl ? pl.climberSide : undefined;
    if (side === "west") {
      const wood = new THREE.MeshStandardMaterial({ color: "#5b4a38", roughness: 0.95 });
      const stemFrom = new THREE.Vector3(-pl.width / 2 + 0.09, pl.height - 0.03, -pl.depth * 0.28);
      const stemTo = new THREE.Vector3(-pl.width / 2 - 0.20, 0.62, -pl.depth * 0.42);
      const stemVec = stemTo.clone().sub(stemFrom);
      const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.024, stemVec.length() + 0.04, 6), wood);
      stem.position.copy(stemFrom).addScaledVector(stemVec, 0.5);
      stem.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), stemVec.clone().normalize());
      stem.castShadow = true;
      g.add(stem);
    }
    const climberLen = side ? 0.40 : pl.width + 0.35;
    const climber = wallClimber({
      length: climberLen,
      height: side ? Math.max(0.95, pl.climberHeight - 0.22) : pl.climberHeight,
      depth: 0.26,
      seed: 4200 + i * 53,
      flowers: side ? 28 : 52,
      flowerColour: pl.flowerColour,
      sparse: true,
    });
    const climberX = side === "west" ? -pl.width / 2 - 0.45 : -climberLen / 2;
    const climberY = side === "west" ? 0.56 : pl.height - 0.03;
    climber.position.set(climberX, climberY, -pl.depth * 0.44);
    g.add(climber);

    g.position.set(x, siteY(x, z) + PAVING, z);
    g.rotation.y = turnTo(pl.face);
    root.add(g);
  }

  // 2. Traditional black wall-mounted carriage lanterns along the boundary wall top (IMG_3133, 3142, 3147, 3154).
  for (const l of data.lanterns) {
    const [x, z] = l.at as Vec2;
    if (!keep(x, z)) continue;
    const lamp = wallCarriageLantern(iron, warmGlow);
    lamp.name = l.id;
    lamp.position.set(x, siteY(x, z) + WALL_BASE + 1.80, z);
    lamp.rotation.y = turnTo(l.face);
    root.add(lamp);
  }

  // 3. Lush bougainvillea garlands draped over the pergolas (IMG_3146, 3149, 3152-3155).
  for (let i = 0; i < data.pergolaDrapes.length; i++) {
    const d = data.pergolaDrapes[i];
    const a = d.from as Vec2;
    const b = d.to as Vec2;
    const mx = (a[0] + b[0]) / 2;
    const mz = (a[1] + b[1]) / 2;
    if (!keep(mx, mz)) continue;
    const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
    const canopy = clippedHedge({
      length: len,
      depth: 1.45,
      height: 0.36,
      seed: 4400 + i * 71,
      clip: 3.2,
      density: 150,
      leaf: "small",
      leafSize: [0.09, 0.06],
      greens: ["#2f5425", "#3f6930", "#4d7838"],
      inside: "#1f3818",
      flowers: { count: Math.round(len * 26), colour: d.flowers, size: [0.09, 0.09] },
    });
    canopy.name = d.id;
    canopy.position.set(mx, siteY(mx, mz) + WALL_BASE + 2.26, mz);
    canopy.rotation.y = -Math.atan2(b[1] - a[1], b[0] - a[0]);
    root.add(canopy);
  }

  // 4. White dome CCTV camera + junction box on the first timber beam of juan-gris-pergola-middle (IMG_3146).
  {
    const c = data.pergolaCctv;
    const [x, z] = c.at as Vec2;
    if (keep(x, z)) {
      const g = new THREE.Group();
      g.name = c.id;
      const jbox = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.07, 0.05), cameraWhite);
      jbox.position.set(0, 0.12, 0.025);
      const housing = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.072, 0.05, 12), cameraWhite);
      housing.rotation.x = Math.PI / 2;
      housing.position.set(0, 0, 0.03);
      const lens = new THREE.Mesh(new THREE.SphereGeometry(0.048, 10, 8), cameraLens);
      lens.position.set(0, 0, 0.055);
      g.add(jbox, housing, lens);
      g.position.set(x, siteY(x, z) + WALL_BASE + c.y, z);
      g.rotation.y = turnTo(c.face);
      root.add(g);
    }
  }

  // 5. CALLE DE ALBERTO black-and-white tile street plaque at the Calle Alberto corner (IMG_3143).
  {
    const q = data.albertoPlaque;
    const [x, z] = q.at as Vec2;
    if (keep(x, z)) {
      const mat = new THREE.MeshStandardMaterial({
        map: tilePlaqueTexture(q.text),
        transparent: true,
        alphaTest: 0.2,
        roughness: 0.6,
        side: THREE.DoubleSide,
      });
      const plaque = new THREE.Mesh(new THREE.PlaneGeometry(q.width, q.height), mat);
      plaque.name = q.id;
      plaque.position.set(x, siteY(x, z) + WALL_BASE + q.y, z);
      plaque.rotation.y = turnTo(q.face);
      root.add(plaque);
    }
  }

  // 6. South-side hedges, oleander borders, mixed flowering shrubs & succulent/jade beds (IMG_3135-3155).
  for (const sp of data.southPlantings) {
    const a = sp.from as Vec2;
    const b = sp.to as Vec2;
    const mx = (a[0] + b[0]) / 2;
    const mz = (a[1] + b[1]) / 2;
    if (!keep(mx, mz)) continue;
    const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
    const rotY = -Math.atan2(b[1] - a[1], b[0] - a[0]);
    const baseY = siteY(mx, mz) + WALL_BASE + sp.base;

    if (sp.kind === "clipped-hedge") {
      const hedge = clippedHedge({
        length: len,
        depth: sp.depth,
        height: sp.height,
        seed: sp.seed,
        clip: 4.5,
        density: 210,
        leaf: "glossy",
        leafSize: [0.10, 0.14],
        greens: ["#2e5324", "#3b652c", "#497534", "#23401c"],
        inside: "#1d3517",
      });
      hedge.name = sp.id;
      hedge.position.set(mx, baseY, mz);
      hedge.rotation.y = rotY;
      root.add(hedge);
    } else if (sp.kind === "oleander-bed") {
      const count = Math.max(2, Math.round(len / 1.15));
      for (let k = 0; k < count; k++) {
        const t = (k + 0.5) / count;
        const px = a[0] + (b[0] - a[0]) * t;
        const pz = a[1] + (b[1] - a[1]) * t;
        const shrub = looseShrub({
          width: Math.min(1.25, len / count + 0.25),
          depth: sp.depth + 0.08,
          height: sp.height * (0.88 + ((k * 37) % 10) * 0.025),
          seed: sp.seed + k * 19,
          leaf: "narrow",
          leafSize: [0.06, 0.22],
          greens: ["#2f5228", "#3d6533", "#4c753d", "#24401e"],
          stems: 5,
          flowers: k % 2 === 0 ? { count: 14, colour: k % 4 === 0 ? "#e25d8a" : "#f2efe8", size: 0.065 } : undefined,
        });
        shrub.name = `${sp.id}-${k}`;
        shrub.position.set(px, siteY(px, pz) + WALL_BASE + sp.base, pz);
        shrub.rotation.y = rotY;
        root.add(shrub);
      }
    } else if (sp.kind === "flowering-bed") {
      const count = Math.max(2, Math.round(len / 1.25));
      for (let k = 0; k < count; k++) {
        const t = (k + 0.5) / count;
        const px = a[0] + (b[0] - a[0]) * t;
        const pz = a[1] + (b[1] - a[1]) * t;
        const flowerCol = k % 3 === 0 ? "#d93b4e" : k % 3 === 1 ? "#f2ece2" : "#e88a28";
        const shrub = looseShrub({
          width: Math.min(1.3, len / count + 0.22),
          depth: sp.depth + 0.08,
          height: sp.height * (0.85 + ((k * 29) % 10) * 0.03),
          seed: sp.seed + k * 23,
          leaf: "glossy",
          leafSize: [0.09, 0.14],
          greens: ["#2c5222", "#3b672c", "#4b7a36"],
          stems: 5,
          flowers: { count: 24, colour: flowerCol, size: 0.075 },
        });
        shrub.name = `${sp.id}-${k}`;
        shrub.position.set(px, siteY(px, pz) + WALL_BASE + sp.base, pz);
        shrub.rotation.y = rotY;
        root.add(shrub);
      }
    } else if (sp.kind === "succulent-bed") {
      // Plump succulent / jade rosettes & strap-leaved agapanthus (IMG_3153-3155).
      const count = Math.max(3, Math.round(len / 0.85));
      for (let k = 0; k < count; k++) {
        const t = (k + 0.5) / count;
        const px = a[0] + (b[0] - a[0]) * t;
        const pz = a[1] + (b[1] - a[1]) * t;
        const isStrap = k === 0 || k === count - 1;
        const clump = looseShrub({
          width: Math.min(0.95, len / count + 0.18),
          depth: sp.depth + 0.06,
          height: isStrap ? sp.height * 0.95 : sp.height * 0.82,
          seed: sp.seed + k * 31,
          leaf: isStrap ? "narrow" : "glossy",
          leafSize: isStrap ? [0.05, 0.26] : [0.08, 0.10],
          greens: isStrap ? ["#2d5a28", "#3d7034"] : ["#496f44", "#5c8554", "#3d603a"],
          stems: 6,
        });
        clump.name = `${sp.id}-${k}`;
        clump.position.set(px, siteY(px, pz) + WALL_BASE + sp.base, pz);
        clump.rotation.y = rotY;
        root.add(clump);
      }
    }
  }

  // 7. Flush cast-iron inspection / manhole covers set into the terracotta tiles (IMG_3132, 3133, 3147, 3152, 3155).
  for (const m of data.manholes) {
    const [x, z] = m.at as Vec2;
    if (!keep(x, z)) continue;
    const cover = new THREE.Mesh(new THREE.BoxGeometry(m.size, 0.012, m.size), castIron);
    cover.name = m.id;
    cover.position.set(x, siteY(x, z) + PAVING + 0.008, z);
    cover.rotation.y = 0.52;
    cover.receiveShadow = true;
    root.add(cover);
  }

  // 8. Shade trees standing on the outside (Calle Loira) grass verges (IMG_3150, 3151, Esri aerial).
  for (const tr of data.loiraVergeTrees) {
    const [x, z] = tr.at as Vec2;
    // Trunk keeps 0.3 m clearance from Calle Loira asphalt; canopy may overhang (AGENTS.md 2026-11-16).
    if (!keep(x, z) || !clear(x, z, 0.35)) continue;
    const tree = roundClippedTree({ trunk: tr.trunk, crown: tr.crown, crownHeight: tr.crownHeight, seed: tr.seed });
    tree.name = tr.id;
    tree.position.set(x, siteY(x, z) + 0.04, z);
    root.add(tree);
  }

  into.add(root);
}
