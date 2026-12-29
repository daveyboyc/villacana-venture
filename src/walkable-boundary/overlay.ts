import * as THREE from "three";
import { inside, toSegment, type Boundary, type Point } from "./shape";
import { latestBoundary } from "./store";

type Ground = { groundY: (x: number, z: number) => number };
const HEIGHT = 1.1;

/** The scene pass writes colour and normals, so this material must fill both. */
const material = () => new THREE.ShaderMaterial({
  vertexShader: /* glsl */ `
attribute float up; varying float vUp;
void main(){ vUp = up; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
  fragmentShader: /* glsl */ `
layout(location = 1) out highp vec4 gNormal;
varying float vUp;
void main(){
  float edge = step(vUp, 0.06) + step(0.96, vUp);
  gl_FragColor = vec4(vec3(1.0, 0.02, 0.42) * 1.6, mix(0.28, 0.95, min(edge, 1.0)));
  gNormal = vec4(0.0);
}`,
  transparent: true, depthWrite: false, side: THREE.DoubleSide,
});

/** A knee-high curtain along the line, resting on the ground every half metre. */
export function curtain(points: Point[], groundY: Ground["groundY"]): THREE.BufferGeometry {
  const position: number[] = [], up: number[] = [], index: number[] = [];
  points.forEach((a, i) => {
    const b = points[(i + 1) % points.length];
    const steps = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 0.5));
    const first = position.length / 3;
    for (let s = 0; s <= steps; s++) {
      const x = a[0] + ((b[0] - a[0]) * s) / steps, z = a[1] + ((b[1] - a[1]) * s) / steps, y = groundY(x, z) + 0.02;
      position.push(x, y, z, x, y + HEIGHT, z);
      up.push(0, 1);
      if (s) { const k = first + s * 2; index.push(k - 2, k, k - 1, k - 1, k, k + 1); }
    }
  });
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(position, 3));
  geometry.setAttribute("up", new THREE.Float32BufferAttribute(up, 1));
  geometry.setIndex(index);
  return geometry;
}

/**
 * ?boundary=1 in Afterlight. Shows David's line at eye level and says which side you are on. Drawing only: it never
 * touches walkable(), collision or the ground. Returns what to call before each frame.
 */
export async function mountBoundaryOverlay(scene: THREE.Scene, world: () => Ground): Promise<(camera: THREE.Camera) => void> {
  const label = document.createElement("a");
  label.id = "boundary-label";
  label.href = "./coverage.html?layer=access&draw=1";
  label.style.cssText = "position:fixed;left:50%;top:calc(64px + env(safe-area-inset-top));transform:translateX(-50%);z-index:30;max-width:calc(100vw - 40px);"
    + "padding:7px 12px;border-radius:10px;background:#7d0045e6;color:#fff;font:600 13px/1.3 system-ui,sans-serif;text-align:center;text-decoration:none";
  document.body.append(label);
  const { boundary, note } = await latestBoundary();
  if (!boundary) {
    label.textContent = "No walkable area drawn yet. Tap to draw it.";
    return () => {};
  }
  const mesh = new THREE.Mesh(new THREE.BufferGeometry(), material());
  mesh.name = "walkable-boundary";
  mesh.renderOrder = 15;
  mesh.userData.batch = true; // photo notes skip it when they look for what was marked
  mesh.userData.boundary = boundary satisfies Boundary;
  scene.add(mesh);
  const title = `Walkable area, revision ${boundary.revision}` + (note && note.syncState !== "synced" ? " (this browser only)" : "");
  let built: Ground | undefined, shown = "";
  return (camera) => {
    const now = world();
    if (now !== built) { // each region has its own ground
      built = now;
      mesh.geometry.dispose();
      mesh.geometry = curtain(boundary.points, now.groundY);
    }
    const at: Point = [camera.position.x, camera.position.z];
    const away = Math.min(...boundary.points.map((p, i, all) => toSegment(at, p, all[(i + 1) % all.length])));
    const text = `${title} · ${inside(boundary.points, at) ? "You are inside" : "You are outside"}, ${away < 10 ? away.toFixed(1) : Math.round(away)} m from the line`;
    if (text !== shown) label.textContent = shown = text;
  };
}
