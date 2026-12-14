import type { MeshBuilder, V3 } from "../../util/mesh";

// Four corners in upward-facing order. The top may slope along either axis.
// Build both end returns and the underside, even for overhanging caps.
export function slab(mesh: MeshBuilder, top: [V3, V3, V3, V3], depth: number, base?: number) {
  const under = top.map(([x, y, z]): V3 => [x, base ?? y - depth, z]);
  mesh.quad(...top);
  mesh.quad(under[3], under[2], under[1], under[0]);
  for (let i = 0; i < 4; i++) {
    const j = (i + 1) % 4;
    mesh.quad(under[i], under[j], top[j], top[i]);
  }
}

// Sweep a closed profile along the wall. Shared section coordinates keep the
// reveals, soffit and top continuous even on a cambered or arched surface.
export function moulding(mesh: MeshBuilder, sections: V3[][]) {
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
