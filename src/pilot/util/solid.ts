import { ShapeUtils, Vector2 } from "three";
import { signedArea, toWorld, type Frame, type P2 } from "./geom";
import type { MeshBuilder, V3 } from "./mesh";

type Section = [V3, V3, V3, V3];

// Four corners in upward-facing order. The top may slope along either axis.
// Build both end returns and the underside, even for overhanging caps.
export function slab(mesh: MeshBuilder, top: Section, depth: number, base?: number) {
  const under = top.map(([x, y, z]): V3 => [x, base ?? y - depth, z]);
  if (under.some((p, i) => !(p[1] < top[i][1]))) throw Error("Slab needs positive thickness");
  mesh.quad(...top);
  mesh.quad(under[3], under[2], under[1], under[0]);
  for (let i = 0; i < 4; i++) {
    const j = (i + 1) % 4;
    mesh.quad(under[i], under[j], top[j], top[i]);
  }
}

// Sweep a closed profile along the wall. Shared section coordinates keep the
// reveals, soffit and top continuous even on a cambered or arched surface.
export function moulding(mesh: MeshBuilder, sections: Section[]) {
  if (sections.length < 2) throw Error("Sweep needs at least two sections");
  const last = sections.length - 1;
  for (let j = 1; j <= last; j++) {
    const a = sections[j - 1],
      b = sections[j];
    for (let i = 0; i < 4; i++) {
      const k = (i + 1) % 4;
      mesh.quad(a[i], a[k], b[k], b[i]);
    }
  }
  const [a, b, c, d] = sections[0];
  mesh.quad(d, c, b, a);
  const [e, f, g, h] = sections[last];
  mesh.quad(e, f, g, h);
}

// In plan, each pair is ordered from left to right looking down the run.
// A mitred corner uses a single pair shared by the incoming and outgoing legs.
export function wallRun(mesh: MeshBuilder, sections: { left: P2; right: P2; base: number; top: number }[]) {
  moulding(mesh, sections.map(({ left, right, base, top }): Section => {
    if (!(top > base) || (left[0] === right[0] && left[1] === right[1]))
      throw Error("Wall needs positive height and width");
    return [
      [left[0], base, left[1]], [left[0], top, left[1]],
      [right[0], top, right[1]], [right[0], base, right[1]],
    ];
  }));
}

// Extrude one elevation in (station, height) metres. Trace steps and open
// doorways in the perimeter. Interior rings are through openings, with their
// own jambs, sill and soffit. No internal faces between adjacent height bands.
export function wallPanel(
  mesh: MeshBuilder, frame: Frame, face: number, back: number,
  perimeter: P2[], openings: P2[][] = [],
) {
  if (!(back > face)) throw Error("Wall needs positive thickness");
  const rings = [perimeter, ...openings].map((points, i) => {
    // ShapeUtils strips the repeated endpoint. Keep its indices and our
    // side rings in sync, including when a closed outer ring precedes a hole.
    const first = points[0], last = points.at(-1);
    if (last && first[0] === last[0] && first[1] === last[1]) points = points.slice(0, -1);
    const area = signedArea(points);
    if (!area) throw Error("Empty wall contour");
    return (area > 0) === (i === 0) ? points : [...points].reverse();
  });
  const point = ([s, y]: P2, c: number): V3 => {
    const [x, z] = toWorld(frame, s, c);
    return [x, y, z];
  };
  const contours = rings.map(r => r.map(([s, y]) => new Vector2(s, y)));
  const triangles = ShapeUtils.triangulateShape(contours[0], contours.slice(1));
  const vertices = rings.flat();
  for (const side of [-1, 1]) {
    const start = mesh.vertexCount;
    const n: V3 = [frame.cx * side, 0, frame.cz * side];
    for (const p of vertices) mesh.vertex(point(p, side < 0 ? face : back), n, ...p);
    for (const [a, b, c] of triangles) {
      if (side > 0) mesh.tri(start + a, start + b, start + c);
      else mesh.tri(start + a, start + c, start + b);
    }
  }
  for (const ring of rings) {
    ring.forEach((p, i) => {
      const q = ring[(i + 1) % ring.length];
      mesh.quad(point(p, face), point(q, face), point(q, back), point(p, back));
    });
  }
}
