import * as THREE from "three";
import data from "../data/loira_boundary.json";
import { barrierRings } from "./boundaries";
import { plasterMaterial, surfaceTexture } from "./materials";
import { siteY } from "./terrain";
import type { Vec2 } from "./types";

type WallWindow = (typeof data.windows)[number];

export const loiraWall = { ...data, points: data.points as Vec2[] };
export const loiraWallRings = () => barrierRings([{ ...loiraWall, solid: true }]);

export function addLoiraBoundary(scene: THREE.Scene): void {
  const wall = new THREE.Group();
  wall.name = loiraWall.id;
  wall.userData.noDrape = true;
  wall.userData.structural = true;
  const plaster = plasterMaterial("#fffdf5");
  const { points, thickness, height, windows } = loiraWall;
  const iron = new THREE.MeshStandardMaterial({ color: "#302e2c", roughness: 0.68 });
  const tile = new THREE.MeshStandardMaterial({ map: surfaceTexture("paving"), color: "#ba8068", roughness: 0.88 });

  for (const [i, a] of points.slice(0, -1).entries()) {
    const b = points[i + 1], length = Math.hypot(b[0] - a[0], b[1] - a[1]);
    const dx = (b[0] - a[0]) / length, dz = (b[1] - a[1]) / length;
    const shape = new THREE.Shape();
    const start = i === 0 ? 0 : -thickness / 2;
    const end = i === points.length - 2 ? length : length + thickness / 2;
    shape.moveTo(start, -0.35);
    shape.lineTo(end, -0.35);
    shape.lineTo(end, height);
    const openings = windows.filter(window => window.segment === i).sort((a, b) => b.along - a.along);
    for (const window of openings) {
      const left = window.along - window.width / 2, right = window.along + window.width / 2;
      shape.lineTo(right + 0.22, height);
      shape.lineTo(right + 0.22, window.cap);
      shape.lineTo(left - 0.22, window.cap);
      shape.lineTo(left - 0.22, height);
      const opening = new THREE.Path();
      opening.moveTo(left, window.sill);
      opening.lineTo(left, window.spring);
      if (window.rise > 0) {
        opening.absellipse(window.along, window.spring, window.width / 2, window.rise, Math.PI, 0, true);
      } else {
        opening.lineTo(right, window.spring);
      }
      opening.lineTo(right, window.sill);
      opening.closePath();
      shape.holes.push(opening);
    }
    shape.lineTo(start, height);
    shape.closePath();
    const geometry = new THREE.ExtrudeGeometry(shape, { depth: thickness, bevelEnabled: false, curveSegments: 12 });
    const coords = geometry.getAttribute("position");
    for (let k = 0; k < coords.count; k++) {
      const s = coords.getX(k), across = coords.getZ(k) - thickness / 2;
      const x = a[0] + dx * s - dz * across, z = a[1] + dz * s + dx * across;
      coords.setXYZ(k, x, coords.getY(k) + siteY(a[0] + dx * s, a[1] + dz * s) + 0.25, z);
    }
    geometry.computeVertexNormals();
    const mesh = new THREE.Mesh(geometry, plaster);
    mesh.name = loiraWall.id;
    mesh.castShadow = mesh.receiveShadow = true;
    wall.add(mesh);
    for (const window of openings) {
      const x = a[0] + dx * window.along, z = a[1] + dz * window.along;
      const frame = windowFittings(window, thickness, iron, tile, plaster);
      frame.position.set(x, siteY(x, z) + 0.25, z);
      frame.rotation.y = -Math.atan2(dz, dx);
      wall.add(frame);
    }
  }
  scene.add(wall);
}

/** Fixed ironwork, terracotta sill, stepped pediment cap, ogee apron and low-sill step at the photographed openings. */
function windowFittings(
  window: WallWindow,
  thickness: number,
  iron: THREE.Material,
  tile: THREE.Material,
  plaster: THREE.Material,
): THREE.Group {
  const frame = new THREE.Group();
  frame.name = window.id + "-fittings";
  const add = (width: number, height: number, depth: number, x: number, y: number, material: THREE.Material, z = 0) => {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(width, height, depth), material);
    mesh.position.set(x, y, z);
    mesh.castShadow = mesh.receiveShadow = true;
    frame.add(mesh);
  };
  const halfWidth = window.width / 2;
  add(window.width, 0.034, thickness + 0.045, 0, window.sill + 0.013, tile);
  for (let i = -3; i <= 3; i++) {
    const x = i * window.width / 8;
    const top = window.spring + window.rise * Math.sqrt(1 - (x / halfWidth) ** 2);
    add(0.022, top - window.sill, 0.022, x, (top + window.sill) / 2, iron);
  }
  for (const fraction of [0.25, 0.70, 0.95]) {
    const y = window.sill + fraction * (window.spring - window.sill);
    add(window.width, 0.022, 0.025, 0, y, iron);
  }

  // Central wrought-iron scroll medallion on the grille bars (IMG_3150, IMG_3151).
  const midY = window.sill + (window.spring - window.sill) * 0.52;
  for (const side of [-1, 1]) {
    for (const dy of [-0.14, 0.14]) {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.068, 0.011, 6, 12), iron);
      ring.position.set(side * 0.072, midY + dy, 0.004);
      frame.add(ring);
    }
  }

  // Raised arched openings: stepped moulded white cornice cap + projecting ogee stucco sill apron (IMG_3149-3151).
  if (window.rise > 0) {
    const pierW = window.width + 0.44;
    add(pierW + 0.10, 0.055, thickness + 0.12, 0, window.cap + 0.025, plaster);
    add(pierW + 0.18, 0.065, thickness + 0.18, 0, window.cap + 0.08, plaster);
    add(pierW * 0.72, 0.055, thickness + 0.08, 0, window.cap + 0.135, plaster);

    // Scalloped ogee stucco apron projecting on the Juan Gris (+Z) face directly beneath the sill (IMG_3151).
    const apronW = window.width + 0.34;
    const apron = new THREE.Shape();
    apron.moveTo(-apronW / 2, 0);
    apron.lineTo(apronW / 2, 0);
    apron.lineTo(apronW / 2, -0.055);
    apron.quadraticCurveTo(apronW * 0.24, -0.07, apronW * 0.13, -0.125);
    apron.quadraticCurveTo(0, -0.165, -apronW * 0.13, -0.125);
    apron.quadraticCurveTo(-apronW * 0.24, -0.07, -apronW / 2, -0.055);
    apron.closePath();
    const apronGeo = new THREE.ExtrudeGeometry(apron, { depth: 0.055, bevelEnabled: false, curveSegments: 10 });
    const apronMesh = new THREE.Mesh(apronGeo, plaster);
    apronMesh.position.set(0, window.sill + 0.005, thickness / 2 - 0.005);
    apronMesh.castShadow = apronMesh.receiveShadow = true;
    frame.add(apronMesh);
  } else if (window.sill <= 0.30) {
    // Low-sill western wrought-iron gate/grille: projecting white masonry step with terracotta tile tread (IMG_3153-3155).
    const stepW = window.width + 0.24;
    const stepD = 0.24;
    const stepH = Math.max(0.14, window.sill - 0.04);
    add(stepW, stepH, stepD, 0, stepH / 2, plaster, thickness / 2 + stepD / 2);
    add(stepW + 0.02, 0.032, stepD + 0.02, 0, stepH + 0.016, tile, thickness / 2 + stepD / 2);
  }
  return frame;
}
