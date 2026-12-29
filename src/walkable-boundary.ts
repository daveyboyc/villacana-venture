import * as THREE from "three";
import data from "../data/walkable_boundary.json";
import { siteY } from "./terrain";

/**
 * David's walkable outline (data/walkable_boundary.json) drawn over Afterlight with ?boundary=1.
 * It only draws and looks. Nothing here changes where the visitor can walk.
 */
const teal = new THREE.Color(0x00d6b4), amber = new THREE.Color(0xff8a00);

/** Raised lookouts. "cam" picks the build that stands nearest, eye and look are map metres with height above ground. */
export const lookouts = [
  { id: "north-road", label: "North road", cam: "X3A", eye: [-105, 16, -52], look: [-125, 0, -68] },
  { id: "west-road", label: "West road at the beach", cam: "P2A", eye: [-112, 26, 236], look: [-172, 0, 146] },
  { id: "dunes", label: "Dune line", cam: "P2A", eye: [-150, 34, 262], look: [-226, 0, 272] },
  { id: "east-barrier", label: "Eastern barrier", cam: "X3A", eye: [-78, 22, -62], look: [-46, 0, -8] },
  { id: "fence", label: "Paseo fence", cam: "P2F", eye: [30, 12, 112], look: [62, 0, 66] },
  { id: "bridge", label: "Bridge end", cam: "P2F", eye: [104, 30, 52], look: [150, 0, -28] },
];

// The scene pass writes colour and normals together, so plain three.js materials do not fit it.
const vertexShader = /* glsl */ `
attribute vec3 tint; varying vec3 vTint; varying float vUp;
void main() { vTint = tint; vUp = uv.y; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`;
const fragmentShader = /* glsl */ `
layout(location = 1) out highp vec4 gNormal;
uniform float uFill; varying vec3 vTint; varying float vUp;
void main() {
  float edge = step(0.9, vUp);
  gl_FragColor = vec4(vTint * 1.6, mix(uFill, 1.0, edge));
  gNormal = vec4(0.0);
}`;

function curtain(): THREE.Group {
  const position: number[] = [], tint: number[] = [], uv: number[] = [], index: number[] = [];
  const ring = data.ring;
  for (const s of data.segments) {
    const colour = s.status === "sure" ? teal : amber;
    const points = s.to === 0 ? [...ring.slice(s.from), ring[0]] : ring.slice(s.from, s.to + 1);
    for (let i = 1; i < points.length; i++) {
      const [ax, az] = points[i - 1], [bx, bz] = points[i];
      const n = Math.max(1, Math.ceil(Math.hypot(bx - ax, bz - az) / 2));
      for (let k = 0; k <= n; k++) {
        const x = ax + (bx - ax) * k / n, z = az + (bz - az) * k / n, y = siteY(x, z);
        const v = position.length / 3;
        position.push(x, y - 0.5, z, x, y + 2, z);
        uv.push(0, 0, 0, 1);
        for (let e = 0; e < 2; e++) tint.push(colour.r, colour.g, colour.b);
        if (k) index.push(v - 2, v, v - 1, v - 1, v, v + 1);
      }
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(position, 3));
  geometry.setAttribute("tint", new THREE.Float32BufferAttribute(tint, 3));
  geometry.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  geometry.setIndex(index);
  const group = new THREE.Group();
  group.name = "walkable-boundary";
  // Solid where it is in view, and a faint trace through whatever hides it.
  for (const [fill, depthTest] of [[0.1, false], [0.4, true]] as const) {
    const mesh = new THREE.Mesh(geometry, new THREE.ShaderMaterial({
      vertexShader, fragmentShader, uniforms: { uFill: { value: fill } },
      transparent: true, depthWrite: false, depthTest, side: THREE.DoubleSide,
    }));
    mesh.frustumCulled = false;
    mesh.renderOrder = 10;
    group.add(mesh);
  }
  return group;
}

export interface BoundaryView {
  /** Holds the camera at the chosen lookout. False while the visitor is walking. */
  hold(camera: THREE.PerspectiveCamera): boolean;
}

export function mountBoundary(scene: THREE.Scene, search: string, hud: boolean): BoundaryView | undefined {
  const query = new URLSearchParams(search);
  if (query.get("boundary") !== "1") return;
  scene.add(curtain());
  let current = lookouts.find(l => l.id === query.get("at"));
  if (hud) {
    const bar = document.createElement("div");
    bar.id = "boundary-bar";
    bar.style.cssText = "position:fixed;z-index:30;left:8px;right:8px;top:calc(env(safe-area-inset-top) + 64px);display:flex;gap:6px;"
      + "overflow-x:auto;padding:4px;font:600 13px system-ui,sans-serif;pointer-events:auto";
    const style = "flex:none;padding:9px 12px;border-radius:999px;color:#fff;text-decoration:none;border:0;font:inherit;";
    const walk = document.createElement("button");
    walk.textContent = "Walk";
    const paint = () => { walk.style.cssText = style + "background:" + (current ? "#0a5c50" : "#123e39cc"); walk.hidden = !current; };
    walk.onclick = () => { current = undefined; paint(); };
    paint();
    bar.append(walk);
    for (const l of lookouts) {
      const a = document.createElement("a");
      a.textContent = l.label;
      a.href = `?cam=${l.cam}&boundary=1&at=${l.id}`;
      a.style.cssText = style + "background:" + (l === current ? "#0a5c50" : "#123e39cc");
      bar.append(a);
    }
    const key = document.createElement("span");
    key.textContent = "Teal: sure · Orange: please confirm";
    key.style.cssText = style + "background:#000a";
    bar.append(key);
    document.body.append(bar);
  }
  return {
    hold(camera) {
      if (!current) return false;
      const [x, up, z] = current.eye, [lx, lup, lz] = current.look;
      camera.position.set(x, siteY(x, z) + up, z);
      camera.lookAt(lx, siteY(lx, lz) + lup, lz);
      return true;
    },
  };
}
