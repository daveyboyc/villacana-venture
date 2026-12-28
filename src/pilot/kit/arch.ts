import * as THREE from "three";
import { toWorld, type Frame } from "../util/geom";

/** Wall with a round-arched opening, extruded thick along the frame axis starting at along = a. */
export function archWall(f: Frame, a: number, halfW: number, y0: number, y1: number, open: number, spring: number, thick: number): THREE.BufferGeometry {
  const s = new THREE.Shape();
  s.moveTo(-halfW, y0);
  s.lineTo(-open, y0);
  s.lineTo(-open, spring);
  s.absarc(0, spring, open, Math.PI, 0, true);
  s.lineTo(open, y0);
  s.lineTo(halfW, y0);
  s.lineTo(halfW, y1);
  s.lineTo(-halfW, y1);
  s.lineTo(-halfW, y0);
  const g = new THREE.ExtrudeGeometry(s, { depth: thick, bevelEnabled: false, curveSegments: 28 });
  const [ox, oz] = toWorld(f, a, 0);
  const m = new THREE.Matrix4().makeBasis(new THREE.Vector3(f.az, 0, -f.ax), new THREE.Vector3(0, 1, 0), new THREE.Vector3(f.ax, 0, f.az));
  m.setPosition(ox, 0, oz);
  g.applyMatrix4(m);
  return g;
}
