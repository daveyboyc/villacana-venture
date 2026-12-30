import * as THREE from "three";
import { toWorld, type Frame } from "../util/geom";
import type { MeshBuilder } from "../util/mesh";
import type { Builders } from "./architecture";
import { rectRing } from "./site";
import type { Tunnel, TunnelEnd } from "../../tunnel-kit";

export type Box6 = (mb: MeshBuilder, u0: number, u1: number, o0: number, o1: number, y0: number, y1: number) => void;

export function fbox(mb: MeshBuilder, f: Frame, a0: number, a1: number, c0: number, c1: number, y0: number, y1: number): void {
  const [cx, cz] = toWorld(f, (a0 + a1) / 2, (c0 + c1) / 2);
  mb.obox(cx, cz, f.ax, f.az, a1 - a0, c1 - c0, y0, y1);
}

/** Louvred shutter panel with individual slats. */
export function shutter(B: Pick<Builders,"timber">, box: Box6, u0: number, u1: number, y0: number, y1: number, o0: number, mb: MeshBuilder = B.timber): void {
  const t = 0.035;
  box(mb, u0, u0 + 0.05, o0, o0 + t, y0, y1);
  box(mb, u1 - 0.05, u1, o0, o0 + t, y0, y1);
  box(mb, u0, u1, o0, o0 + t, y0, y0 + 0.06);
  box(mb, u0, u1, o0, o0 + t, y1 - 0.06, y1);
  for (let y = y0 + 0.08; y < y1 - 0.08; y += 0.055) box(mb, u0 + 0.04, u1 - 0.04, o0 + 0.005, o0 + t - 0.004, y, y + 0.035);
}


/** Use the existing Afterlight batches so the materials, UVs and draw order stay intact. */
export function tunnelEnd(B: Builders, W: Frame, plan: Tunnel, end: TunnelEnd, exit = false) {
  const { risers, rampLength, split, rise: lift } = end;
  const base = (plan.entry?.rise ?? 0) - lift;
  const at = (a: number) => exit ? plan.length - a : a;
  const tread = (m: MeshBuilder, a: number, b: number, low: number, high: number) =>
    fbox(m, W, Math.min(at(a),at(b)), Math.max(at(a),at(b)), -plan.half, split, base+low, base+high);
  const rise = lift / risers.length;
  for (let k = 0; k < risers.length - 1; k++) {
    const a = risers[k], b = risers[k+1], y = (k+1)*rise;
    tread(B.painted, a, b, 0, y-0.03);
    tread(B.terra, a+0.04, b, y-0.03, y);
    tread(B.painted, a, a+0.04, y-0.03, y+0.004);
  }
  const last = risers.at(-1)!;
  tread(B.painted, last, last+0.04, 0, lift+0.004);
  const v = (a: number, c: number, h: number): [number,number,number] => {
    const [x,z] = toWorld(W, at(a), c);
    return [x,base+h,z];
  };
  const a = v(0,split,0.005), b = v(0,plan.half,0.005);
  const c = v(rampLength,plan.half,lift), d = v(rampLength,split,lift);
  const e = v(0,split,0), f = v(rampLength,split,0);
  if (exit) {
    B.rubber.quad(d,c,b,a);
    B.painted.quad(a,d,f,e);
  } else {
    B.rubber.quad(a,b,c,d);
    B.painted.quad(e,f,d,a);
  }
}

/** Positive depth points into the passage. Leaves sit behind the wall plane. */
export function tunnelSide(B: Pick<Builders,"timber" | "timberDark" | "painted" | "terra">, W: Frame, plan: Tunnel, floor: number, side: number) {
  const box: Box6 = (mb, a0, a1, d0, d1, y0, y1) =>
    fbox(mb, W, a0, a1, side * plan.half - Math.max(side*d0, side*d1),
      side * plan.half - Math.min(side*d0, side*d1), floor+y0, floor+y1);
  function doubleDoor(along: number, width: number, height: number, threshold: number) {
    const left = along-width/2, right = along+width/2;
    // IMG_2691: stepped timber casing returns into a white recess.
    // Keep the two leaves inside the existing cut. Depths are estimates.
    box(B.timberDark, left - 0.1, right + 0.1, -0.25, -0.19, threshold, height + 0.08);
    for (const x of [left - 0.1, right]) {
      box(B.timberDark, x, x + 0.1, -0.19, -0.135, threshold, height);
      box(B.timber, x + 0.016, x + 0.084, -0.135, -0.128, threshold, height);
    }
    box(B.timberDark, left - 0.1, right + 0.1, -0.19, -0.135, height, height + 0.08);
    box(B.timber, left - 0.084, right + 0.084, -0.135, -0.128, height, height + 0.064);
    for (const u of [left, along]) {
      const end = u + width / 2;
      box(B.timberDark, u + 0.004, end - 0.004, -0.19, -0.16, threshold + 0.004, height);
      for (const [bottom, upper] of [[0.12, 0.79], [0.9, height - 0.1]]) {
        // Mitred bevels catch a thin line of reflected courtyard light (IMG_2691).
        const ring = (inset: number, d: number) => {
          const x0 = u+.06+inset, x1 = end-.06-inset, y0 = bottom+inset, y1 = upper-inset;
          const point = (a: number, y: number): [number,number,number] => {
            const [x,z] = toWorld(W,a,side*(plan.half+d));
            return [x,floor+y,z];
          };
          const corners = [point(x0,y0),point(x1,y0),point(x1,y1),point(x0,y1)];
          return side === 1 ? corners.reverse() : corners;
        };
        let outer = ring(0,.16);
        for (const [inset,d] of [[.011,.137],[.019,.137],[.028,.125],[.037,.125],[.052,.153]]) {
          const inner = ring(inset,d);
          for (let i=0; i<4; ++i) {
            const j=(i+1)%4;
            // Fine worn ridge bordered by the darker, recessed bead.
            const wood = inset === .028 || inset === .037 ? B.timber : B.timberDark;
            wood.quad(outer[i],outer[j],inner[j],inner[i]);
          }
          outer = inner;
        }
        B.timber.quad(outer[0],outer[1],outer[2],outer[3],u,bottom);
      }
    }
  }
  function tiledWindow(win: number, half: number, recess = 0.17, backing = B.timberDark) {
    box(B.painted, win - half, win + half, -0.3, 0, 0, 0.97);
    box(B.painted, win - half, win + half, -0.3, 0, 2.08, plan.height);
    B.painted.horizontal(rectRing(W, win - half, win + half, side * plan.half, side * (plan.half + recess)), floor + 2.08, false);
    box(B.terra, win - (half+0.02), win + (half+0.02), -0.25, 0.065, 0.96, 1);
    B.terra.horizontal(rectRing(W, win - (half+0.02), win + (half+0.02), side * plan.half, side * (plan.half - 0.065)), floor + 0.96, false);
    box(backing, win - half, win + half, -recess-0.08, -recess, 1, 2.08);
    shutter(B, box, win - half, win, 1, 2.08, 0.01-recess, B.timberDark);
    shutter(B, box, win, win + half, 1, 2.08, 0.01-recess, B.timberDark);
  }
  return { box, doubleDoor, tiledWindow };
}

/** Wall with a round-arched opening, extruded thick along the frame axis starting at along = a. */
export function archWall(f: Frame, a: number, halfW: number, y0: number, y1: number, open: number, spring: number, thick: number, rise = open): THREE.BufferGeometry {
  const s = new THREE.Shape();
  s.moveTo(-halfW, y0);
  s.lineTo(-open, y0);
  s.lineTo(-open, spring);
  s.absellipse(0, spring, open, rise, Math.PI, 0, true, 0);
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

export function carriageLamp(B: Pick<Builders,"ironB" | "lantern">, box: Box6, uc: number, y: number) {
  box(B.ironB, uc - 0.015, uc + 0.015, 0, 0.26, y + 0.33, y + 0.36);
  box(B.ironB, uc - 0.04, uc + 0.04, 0, 0.02, y + 0.2, y + 0.42);
  box(B.lantern, uc - 0.07, uc + 0.07, 0.17, 0.31, y, y + 0.28);
  box(B.ironB, uc - 0.095, uc + 0.095, 0.145, 0.335, y + 0.28, y + 0.33);
  box(B.ironB, uc - 0.05, uc + 0.05, 0.19, 0.29, y + 0.33, y + 0.38);
  box(B.ironB, uc - 0.08, uc + 0.08, 0.16, 0.32, y - 0.04, y);
}
