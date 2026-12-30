import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { asset } from "./asset";

export type CarStyle = "hatchback" | "sedan" | "suv";

export interface CarSpec {
  style?: CarStyle;
  color?: string;
  name?: string;
  /** Optional path to a drop-in external .glb (e.g. "/models/cars/compact.glb") exported from Blender/SketchUp/Poly Haven. */
  modelUrl?: string;
  /** Target length in metres when normalising an external .glb (default 4.3 m). */
  targetLength?: number;
}

interface StyleDimensions {
  length: number;
  width: number;
  height: number;
  clearance: number;
  beltY: number;
  noseY: number;
  rearY: number;
  windscreenBaseX: number;
  roofFrontX: number;
  roofRearX: number;
  rearGlassBaseX: number;
  cabinWidthRatio: number;
  wheelRadius: number;
  wheelWidth: number;
  frontAxleX: number;
  rearAxleX: number;
  roofRails: boolean;
}

const STYLE_DIMS: Record<CarStyle, StyleDimensions> = {
  hatchback: {
    length: 4.05,
    width: 1.74,
    height: 1.46,
    clearance: 0.17,
    beltY: 0.86,
    noseY: 0.72,
    rearY: 0.84,
    windscreenBaseX: 0.88,
    roofFrontX: 0.34,
    roofRearX: -1.32,
    rearGlassBaseX: -1.86,
    cabinWidthRatio: 0.84,
    wheelRadius: 0.31,
    wheelWidth: 0.2,
    frontAxleX: 1.24,
    rearAxleX: -1.24,
    roofRails: false,
  },
  sedan: {
    length: 4.45,
    width: 1.78,
    height: 1.44,
    clearance: 0.17,
    beltY: 0.85,
    noseY: 0.71,
    rearY: 0.81,
    windscreenBaseX: 0.92,
    roofFrontX: 0.34,
    roofRearX: -0.96,
    rearGlassBaseX: -1.52,
    cabinWidthRatio: 0.84,
    wheelRadius: 0.32,
    wheelWidth: 0.2,
    frontAxleX: 1.36,
    rearAxleX: -1.34,
    roofRails: false,
  },
  suv: {
    length: 4.55,
    width: 1.84,
    height: 1.68,
    clearance: 0.23,
    beltY: 1.0,
    noseY: 0.86,
    rearY: 0.98,
    windscreenBaseX: 0.98,
    roofFrontX: 0.44,
    roofRearX: -1.56,
    rearGlassBaseX: -2.06,
    cabinWidthRatio: 0.86,
    wheelRadius: 0.36,
    wheelWidth: 0.22,
    frontAxleX: 1.38,
    rearAxleX: -1.36,
    roofRails: true,
  },
};

const DEFAULT_COLOR = "#d8d6cf";

interface SharedMaterials {
  glass: THREE.MeshStandardMaterial;
  trim: THREE.MeshStandardMaterial;
  tyre: THREE.MeshStandardMaterial;
  hub: THREE.MeshStandardMaterial;
  headlight: THREE.MeshStandardMaterial;
  taillight: THREE.MeshStandardMaterial;
  roofRail: THREE.MeshStandardMaterial;
}

let sharedMaterials: SharedMaterials | undefined;
const bodyMaterials = new Map<string, THREE.MeshStandardMaterial>();

function getSharedMaterials(): SharedMaterials {
  if (!sharedMaterials) {
    sharedMaterials = {
      glass: new THREE.MeshStandardMaterial({
        color: "#1e2730",
        roughness: 0.18,
        metalness: 0.35,
      }),
      trim: new THREE.MeshStandardMaterial({
        color: "#2b2e31",
        roughness: 0.78,
        metalness: 0.08,
      }),
      tyre: new THREE.MeshStandardMaterial({
        color: "#1d1f21",
        roughness: 0.88,
        metalness: 0.04,
      }),
      hub: new THREE.MeshStandardMaterial({
        color: "#bcc1c6",
        roughness: 0.34,
        metalness: 0.62,
      }),
      headlight: new THREE.MeshStandardMaterial({
        color: "#f4edd8",
        emissive: "#fff4d6",
        emissiveIntensity: 0.12,
        roughness: 0.22,
        metalness: 0.1,
      }),
      taillight: new THREE.MeshStandardMaterial({
        color: "#b42626",
        emissive: "#6b1111",
        emissiveIntensity: 0.14,
        roughness: 0.3,
        metalness: 0.1,
      }),
      roofRail: new THREE.MeshStandardMaterial({
        color: "#5d6268",
        roughness: 0.42,
        metalness: 0.5,
      }),
    };
  }
  return sharedMaterials;
}

function getBodyMaterial(color: string): THREE.MeshStandardMaterial {
  const key = color.trim().toLowerCase();
  let mat = bodyMaterials.get(key);
  if (!mat) {
    mat = new THREE.MeshStandardMaterial({
      color,
      roughness: 0.42,
      metalness: 0.22,
    });
    bodyMaterials.set(key, mat);
  }
  return mat;
}

interface StyleGeometries {
  body: THREE.BufferGeometry;
  glass: THREE.BufferGeometry;
  trim: THREE.BufferGeometry;
  tyres: THREE.BufferGeometry;
  hubs: THREE.BufferGeometry;
  headlights: THREE.BufferGeometry;
  taillights: THREE.BufferGeometry;
  roofRails?: THREE.BufferGeometry;
}

const styleGeometries = new Map<CarStyle, StyleGeometries>();

function mergeParts(parts: THREE.BufferGeometry[]): THREE.BufferGeometry {
  const normalized = parts.map((p) => {
    const g = p.index ? p.toNonIndexed() : p;
    if (g !== p) p.dispose();
    return g;
  });
  const merged = mergeGeometries(normalized, false);
  for (const g of normalized) g.dispose();
  if (!merged) {
    throw new Error("car-park-cars: failed to merge procedural car geometries");
  }
  return merged;
}

function box(w: number, h: number, d: number, x: number, y: number, z: number): THREE.BufferGeometry {
  return new THREE.BoxGeometry(w, h, d).translate(x, y, z);
}

function extrudeProfile(points: ReadonlyArray<readonly [number, number]>, width: number): THREE.BufferGeometry {
  const shape = new THREE.Shape();
  shape.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) {
    shape.lineTo(points[i][0], points[i][1]);
  }
  shape.closePath();
  return new THREE.ExtrudeGeometry(shape, { depth: width, bevelEnabled: false }).translate(0, 0, -width / 2);
}

function lerpX(x0: number, y0: number, x1: number, y1: number, y: number): number {
  const t = (y - y0) / (y1 - y0);
  return x0 + (x1 - x0) * t;
}

function buildStyleGeometries(style: CarStyle): StyleGeometries {
  const d = STYLE_DIMS[style];
  const halfL = d.length / 2;
  const bodyW = d.width * 0.96;
  const cabinW = d.width * d.cabinWidthRatio;

  // 1. Lower body + tapered bonnet & boot + cabin shell + side mirror housings.
  const lowerProfile: Array<[number, number]> = [
    [-halfL + 0.06, d.clearance],
    [halfL - 0.07, d.clearance],
    [halfL, d.clearance + 0.14],
    [halfL - 0.05, d.noseY],
    [d.windscreenBaseX + 0.04, d.beltY],
    [d.rearGlassBaseX, d.beltY],
    [-halfL + 0.04, d.rearY],
    [-halfL, d.clearance + 0.14],
  ];

  const cabinProfile: Array<[number, number]> = [
    [d.rearGlassBaseX, d.beltY - 0.03],
    [d.windscreenBaseX, d.beltY - 0.03],
    [d.roofFrontX, d.height],
    [d.roofRearX, d.height],
  ];

  const mirrorX = d.windscreenBaseX - 0.14;
  const mirrorY = d.beltY + 0.08;
  const mirrorZ = bodyW / 2 + 0.075;

  const body = mergeParts([
    extrudeProfile(lowerProfile, bodyW),
    extrudeProfile(cabinProfile, cabinW),
    box(0.11, 0.085, 0.14, mirrorX, mirrorY, mirrorZ),
    box(0.11, 0.085, 0.14, mirrorX, mirrorY, -mirrorZ),
  ]);

  // 2. Dark tinted glass band (side windows + raked front windscreen + rear glass).
  const glassY0 = d.beltY + 0.045;
  const glassY1 = d.height - 0.06;
  const frontX0 = lerpX(d.windscreenBaseX, d.beltY - 0.03, d.roofFrontX, d.height, glassY0);
  const frontX1 = lerpX(d.windscreenBaseX, d.beltY - 0.03, d.roofFrontX, d.height, glassY1);
  const rearX0 = lerpX(d.rearGlassBaseX, d.beltY - 0.03, d.roofRearX, d.height, glassY0);
  const rearX1 = lerpX(d.rearGlassBaseX, d.beltY - 0.03, d.roofRearX, d.height, glassY1);

  const sideGlassProfile: Array<[number, number]> = [
    [rearX0 + 0.11, glassY0],
    [frontX0 - 0.12, glassY0],
    [frontX1 - 0.09, glassY1],
    [rearX1 + 0.09, glassY1],
  ];

  const frontWindscreenProfile: Array<[number, number]> = [
    [frontX0 - 0.02, glassY0],
    [frontX0 + 0.012, glassY0],
    [frontX1 + 0.012, glassY1],
    [frontX1 - 0.02, glassY1],
  ];

  const rearGlassProfile: Array<[number, number]> = [
    [rearX0 - 0.012, glassY0],
    [rearX0 + 0.02, glassY0],
    [rearX1 + 0.02, glassY1],
    [rearX1 - 0.012, glassY1],
  ];

  const glass = mergeParts([
    extrudeProfile(sideGlassProfile, cabinW + 0.014),
    extrudeProfile(frontWindscreenProfile, cabinW - 0.14),
    extrudeProfile(rearGlassProfile, cabinW - 0.16),
  ]);

  // 3. Front & rear bumpers, front grille, and side-mirror stalks.
  const bumperH = 0.16;
  const bumperY = d.clearance + bumperH / 2;
  const bumperW = d.width * 0.95;
  const grilleY = d.clearance + (d.noseY - d.clearance) * 0.56;
  const stalkZ = bodyW / 2 + 0.02;

  const trim = mergeParts([
    box(0.11, bumperH, bumperW, halfL - 0.02, bumperY, 0),
    box(0.11, bumperH, bumperW, -halfL + 0.02, bumperY, 0),
    box(0.04, 0.12, d.width * 0.44, halfL - 0.01, grilleY, 0),
    box(0.045, 0.04, 0.08, mirrorX, mirrorY - 0.01, stalkZ),
    box(0.045, 0.04, 0.08, mirrorX, mirrorY - 0.01, -stalkZ),
  ]);

  // 4. Four wheels (rubber tyres resting cleanly on y = 0 + silver hubcaps).
  const wheelZ = d.width / 2 - d.wheelWidth / 2;
  const wheelPositions: Array<[number, number]> = [
    [d.frontAxleX, wheelZ],
    [d.frontAxleX, -wheelZ],
    [d.rearAxleX, wheelZ],
    [d.rearAxleX, -wheelZ],
  ];

  const tyreParts: THREE.BufferGeometry[] = [];
  const hubParts: THREE.BufferGeometry[] = [];
  for (const [wx, wz] of wheelPositions) {
    tyreParts.push(
      new THREE.CylinderGeometry(d.wheelRadius, d.wheelRadius, d.wheelWidth, 16)
        .rotateX(Math.PI / 2)
        .translate(wx, d.wheelRadius, wz),
    );
    hubParts.push(
      new THREE.CylinderGeometry(d.wheelRadius * 0.58, d.wheelRadius * 0.58, d.wheelWidth + 0.014, 12)
        .rotateX(Math.PI / 2)
        .translate(wx, d.wheelRadius, wz),
    );
  }
  const tyres = mergeParts(tyreParts);
  const hubs = mergeParts(hubParts);

  // 5. Headlights (+x) and taillights (-x).
  const lightZ = bodyW * 0.34;
  const headlightY = d.noseY - 0.08;
  const taillightY = d.rearY - 0.09;

  const headlights = mergeParts([
    box(0.06, 0.09, 0.28, halfL - 0.025, headlightY, lightZ),
    box(0.06, 0.09, 0.28, halfL - 0.025, headlightY, -lightZ),
  ]);

  const taillights = mergeParts([
    box(0.06, 0.095, 0.3, -halfL + 0.025, taillightY, lightZ),
    box(0.06, 0.095, 0.3, -halfL + 0.025, taillightY, -lightZ),
  ]);

  // 6. Subtle roof rails on SUV.
  let roofRails: THREE.BufferGeometry | undefined;
  if (d.roofRails) {
    const railLen = d.roofFrontX - d.roofRearX - 0.22;
    const railMidX = (d.roofFrontX + d.roofRearX) / 2;
    const railZ = cabinW * 0.41;
    const railY = d.height + 0.042;
    const footY = d.height + 0.02;
    const footDx = railLen / 2 - 0.06;

    roofRails = mergeParts([
      box(railLen, 0.028, 0.034, railMidX, railY, railZ),
      box(railLen, 0.028, 0.034, railMidX, railY, -railZ),
      box(0.06, 0.04, 0.034, railMidX + footDx, footY, railZ),
      box(0.06, 0.04, 0.034, railMidX - footDx, footY, railZ),
      box(0.06, 0.04, 0.034, railMidX + footDx, footY, -railZ),
      box(0.06, 0.04, 0.034, railMidX - footDx, footY, -railZ),
    ]);
  }

  return { body, glass, trim, tyres, hubs, headlights, taillights, roofRails };
}

function getStyleGeometries(style: CarStyle): StyleGeometries {
  let geo = styleGeometries.get(style);
  if (!geo) {
    geo = buildStyleGeometries(style);
    styleGeometries.set(style, geo);
  }
  return geo;
}

const glbCache = new Map<string, Promise<THREE.Object3D | null>>();

function resolveModelUrl(url: string): string {
  if (/^(?:https?:|data:|blob:)/i.test(url)) return url;
  return asset(url);
}

function loadCarGlb(modelUrl: string): Promise<THREE.Object3D | null> {
  const resolved = resolveModelUrl(modelUrl);
  let cached = glbCache.get(resolved);
  if (!cached) {
    cached = new GLTFLoader()
      .loadAsync(resolved)
      .then((gltf) => {
        gltf.scene.updateMatrixWorld(true);
        return gltf.scene;
      })
      .catch(() => null);
    glbCache.set(resolved, cached);
  }
  return cached;
}

function normalizeExternalCar(
  source: THREE.Object3D,
  targetLength: number,
  bodyMaterial?: THREE.Material,
): THREE.Group | null {
  const clone = source.clone(true);
  clone.updateMatrixWorld(true);

  const initialBox = new THREE.Box3().setFromObject(clone);
  if (initialBox.isEmpty()) return null;

  const size = initialBox.getSize(new THREE.Vector3());
  const longestHorizontal = Math.max(size.x, size.z);
  if (longestHorizontal <= 1e-4) return null;

  const scale = targetLength / longestHorizontal;
  clone.scale.multiplyScalar(scale);
  clone.updateMatrixWorld(true);

  const scaledBox = new THREE.Box3().setFromObject(clone);
  const center = scaledBox.getCenter(new THREE.Vector3());
  clone.position.set(
    clone.position.x - center.x,
    clone.position.y - scaledBox.min.y,
    clone.position.z - center.z,
  );

  clone.traverse((obj) => {
    const mesh = obj as THREE.Mesh;
    if (mesh.isMesh) {
      if (bodyMaterial) {
        if (Array.isArray(mesh.material)) {
          mesh.material = mesh.material.map((m) => (m.name === "car-paint" ? bodyMaterial : m));
        } else if (mesh.material?.name === "car-paint") {
          mesh.material = bodyMaterial;
        }
      }
      mesh.castShadow = true;
      mesh.receiveShadow = true;
    }
  });

  const wrapper = new THREE.Group();
  wrapper.name = "external-car-model";
  wrapper.add(clone);
  return wrapper;
}

function addPart(
  group: THREE.Group,
  geometry: THREE.BufferGeometry,
  material: THREE.Material,
  name: string,
  castShadow: boolean,
  receiveShadow: boolean,
): void {
  const mesh = new THREE.Mesh(geometry, material);
  mesh.name = name;
  mesh.castShadow = castShadow;
  mesh.receiveShadow = receiveShadow;
  group.add(mesh);
}

/** Builds a low-poly parked car centred at (0, 0, 0) standing on y = 0, facing +x (nose at +length/2, tail at -length/2). */
export function carParkCar(spec?: CarSpec, pending?: Promise<void>[]): THREE.Group {
  const style: CarStyle = spec?.style ?? "hatchback";
  const color = spec?.color ?? DEFAULT_COLOR;
  const name = spec?.name ?? `car-park-car-${style}`;

  const mats = getSharedMaterials();
  const bodyMat = getBodyMaterial(color);
  const geo = getStyleGeometries(style);

  const group = new THREE.Group();
  group.name = name;
  group.userData.carParkCar = true;
  group.userData.carStyle = style;

  addPart(group, geo.body, bodyMat, `${name}-body`, true, true);
  addPart(group, geo.glass, mats.glass, `${name}-glass`, true, true);
  addPart(group, geo.trim, mats.trim, `${name}-trim`, true, true);
  addPart(group, geo.tyres, mats.tyre, `${name}-tyres`, true, true);
  addPart(group, geo.hubs, mats.hub, `${name}-hubs`, false, true);
  addPart(group, geo.headlights, mats.headlight, `${name}-headlights`, false, false);
  addPart(group, geo.taillights, mats.taillight, `${name}-taillights`, false, false);
  if (geo.roofRails) {
    addPart(group, geo.roofRails, mats.roofRail, `${name}-roof-rails`, true, true);
  }

  const smallScreen = typeof matchMedia === "function" && matchMedia("(max-width:700px), (max-height:500px)").matches;
  const defaultGlb = `/models/cars/${style === "suv" ? "compact-suv" : style === "sedan" ? "sedan" : "compact-hatchback"}.glb`;
  const modelUrl = spec?.modelUrl !== undefined ? spec.modelUrl : (smallScreen ? "" : defaultGlb);
  if (modelUrl) {
    const targetLength = spec?.targetLength ?? STYLE_DIMS[style].length;
    const ready = loadCarGlb(modelUrl).then((loaded) => {
      if (!loaded) return;
      const normalized = normalizeExternalCar(loaded, targetLength, bodyMat);
      if (!normalized) return;
      group.clear();
      group.add(normalized);
    });
    pending?.push(ready);
  }

  return group;
}
