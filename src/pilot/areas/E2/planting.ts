import * as T from "three";
import { mulberry32 } from "../../util/rng";

const V = T.Vector3;
const up = new V(0, 1, 0);
const colours = [0x3b5025, 0x5f7836, 0x425e30, 0x738342, 0x506c2f].map(
  (c) => new T.Color(c),
);

// Opaque batches let the renderer skip stretches outside the camera view.
// Keep the branch roots in the soil and the leaf bases inside their supports.
export class Planting {
  private readonly random: () => number;
  private readonly positions: number[] = [];
  private readonly colours: number[] = [];
  constructor(seed: number) {
    this.random = mulberry32(seed);
  }

  private triangle(a: T.Vector3, b: T.Vector3, c: T.Vector3, colour: T.Color) {
    for (const p of [a, b, c]) {
      this.positions.push(p.x, p.y, p.z);
      this.colours.push(colour.r, colour.g, colour.b);
    }
  }

  private branch(from: T.Vector3, to: T.Vector3, radius: number) {
    const axis = to.clone().sub(from).normalize();
    const u = axis
      .clone()
      .cross(new V(1, 0, 0))
      .normalize();
    const v = axis.clone().cross(u);
    const ring = (p: T.Vector3, r: number, i: number) => {
      const t = i * Math.PI * 0.4;
      return p
        .clone()
        .addScaledVector(u, r * Math.cos(t))
        .addScaledVector(v, r * Math.sin(t));
    };
    for (let i = 0; i < 5; i++) {
      const colour = new T.Color(0x674c35).multiplyScalar(
        0.75 + this.random() * 0.5,
      );
      const a = ring(from, radius, i),
        b = ring(from, radius, i + 1);
      const c = ring(to, radius * 0.74, i + 1),
        d = ring(to, radius * 0.74, i);
      this.triangle(a, b, c, colour);
      this.triangle(a, c, d, colour);
    }
  }

  private leaf(root: T.Vector3, outward: T.Vector3, scale = 1) {
    const r = this.random;
    const u = outward
      .clone()
      .cross(Math.abs(outward.y) > 0.9 ? new V(1, 0, 0) : up)
      .normalize();
    const v = outward.clone().cross(u);
    const a = r() * Math.PI * 2;
    const len = (0.068 + r() * 0.05) * scale;
    const tip = root
      .clone()
      .addScaledVector(outward, len * (0.25 + r() * 0.36))
      .addScaledVector(u, len * Math.cos(a))
      .addScaledVector(v, len * Math.sin(a));
    const mid = root.clone().lerp(tip, 0.45);
    const wing = u
      .multiplyScalar(-Math.sin(a))
      .addScaledVector(v, Math.cos(a))
      .multiplyScalar(len * 0.27);
    const colour = colours[Math.floor(r() * colours.length)]
      .clone()
      .multiplyScalar(0.75 + r() * 0.5);
    this.triangle(root, mid.clone().sub(wing), tip, colour);
    this.triangle(
      root,
      tip,
      mid.clone().add(wing),
      colour.multiplyScalar(0.83),
    );
  }

  // IMG_2727 and IMG_2732. A clipped canopy on short woody forks.
  hedge(
    centre: T.Vector3,
    length: number,
    across: boolean,
    start: boolean,
    end: boolean,
  ) {
    const r = this.random;
    const point = (x: number, y: number, z: number) =>
      centre.clone().add(across ? new V(z, y, x) : new V(x, y, z));
    for (const side of [-1, 1]) {
      const x = side * length * 0.23;
      const fork = point(x, -0.32, r() * 0.08 - 0.04);
      this.branch(point(x + 0.03, -0.45, 0), fork, 0.026);
      for (const sign of [-1, 1])
        this.branch(fork, point(x + sign * 0.09, -0.2, sign * 0.1), 0.015);
    }
    // Project the roots back inside the rounded corners, including the ends.
    const inner = new V(length / 2 - 0.065, 0.225, 0.16);
    const low = inner.clone().negate();
    const scatter = (x: number, y: number, z: number) => {
      const q = new V(x, y, z);
      const base = q.clone().clamp(low, inner);
      const n = q.sub(base).normalize();
      base.addScaledVector(n, 0.054);
      this.leaf(
        point(base.x, base.y, base.z),
        across ? new V(n.z, n.y, n.x) : n,
      );
    };
    for (let i = 0; i < Math.ceil(length * 300); i++) {
      const x = (r() - 0.5) * length;
      if (i % 3 === 0) scatter(x, 0.29, (r() - 0.5) * 0.45);
      else scatter(x, (r() - 0.5) * 0.58, i % 3 === 1 ? 0.225 : -0.225);
    }
    for (const sign of [-1, 1]) {
      if (sign < 0 ? !start : !end) continue;
      for (let i = 0; i < 78; i++)
        scatter((sign * length) / 2, (r() - 0.5) * 0.58, (r() - 0.5) * 0.45);
    }
  }

  // IMG_2493. Keep the lower cane visible above the ground cover and
  // spread the ascending branches along the wall, clear of its plaster.
  vine(d: number, y: number) {
    const r = this.random;
    let p = new V(-0.97, y, d);
    for (let i = 1; i <= 14; i++) {
      const q = new V(
        -0.955 + 0.025 * Math.sin(i),
        y + i * 0.17,
        d + 0.055 * Math.sin(i * 0.7),
      );
      this.branch(p, q, 0.032 - i * 0.0015);
      if (i >= 3) {
        const dir = i % 2 ? -1 : 1;
        const end = q.clone().add(new V(0.085, 0.15, dir * (0.09 + i * 0.022)));
        this.branch(q, end, 0.009);
        for (let j = 0; j < 36; j++) {
          this.leaf(
            q.clone().lerp(end, r()),
            new V(1, r() - 0.5, r() - 0.5).normalize(),
            0.85,
          );
        }
      }
      p = q;
    }
  }

  cover(p: T.Vector3, scale: T.Vector3) {
    for (let i = 0; i < 125; i++) {
      const a = this.random() * Math.PI * 2,
        y = this.random(),
        radius = Math.sqrt(1 - y * y);
      const n = new V(radius * Math.cos(a), y, radius * Math.sin(a));
      this.leaf(
        p.clone().add(n.clone().multiply(scale).multiplyScalar(0.9)),
        n,
        0.72,
      );
    }
  }

  // Drain each section without resetting the seed for the next one.
  takeGeometry() {
    const geo = new T.BufferGeometry();
    geo.setAttribute(
      "position",
      new T.Float32BufferAttribute(this.positions, 3),
    );
    geo.setAttribute("color", new T.Float32BufferAttribute(this.colours, 3));
    this.positions.length = 0;
    this.colours.length = 0;
    geo.computeVertexNormals();
    return geo;
  }
}
