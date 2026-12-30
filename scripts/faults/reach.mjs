import { width, point, step } from "./grid.mjs";
import { createHash } from "node:crypto";

// Like #779's walk-graph, a crossing hands control to the destination.
// Only seed the normal arrival. A camera in a patio doesn't grant access.
export function connected(grids) {
  const queue = [];
  for (const [region, g] of Object.entries(grids)) {
    g.transfers = new Map(g.cross.map(([i, ...rest]) => [i, rest]));
    g.seen = new Uint8Array(g.bits.length);
    g.region = region;
  }
  function add(g, i) {
    if (!g.bits[i] || g.seen[i]) return;
    g.seen[i] = 1;
    queue.push([g, i]);
  }
  add(grids.elena, grids.elena.entry);
  if (!queue.length) throw Error("Normal Afterlight entry is blocked");
  while (queue.length) {
    const [g, i] = queue.pop(),
      b = g.bits[i];
    const transfer = g.transfers.get(i);
    if (transfer) {
      const [to, j, y] = transfer,
        next = grids[to];
      if (y === undefined || Math.abs(next.y[j] / 1000 - y) <= g.maxStep + 0.0005) add(next, j);
      continue;
    }
    if (b & 2) add(g, i - 1);
    if (b & 4) add(g, i - width);
    if (b & 8) add(g, i + 1);
    if (b & 16) add(g, i + width);
  }
  return grids;
}

export function reachFaults(before, after) {
  const faults = {};
  for (const [region, g] of Object.entries(after)) {
    const old = before[region];
    // Distinguish occupied cells from still-open but cut-off ground.
    // Newly created disconnected floor also needs an explanation.
    const changes = g.bits.map((b, i) => (g.seen[i] ? 0 : old.seen[i] ? (b ? 2 : 1) : b && !old.bits[i] ? 2 : 0));
    for (let i = 0; i < changes.length; i++) {
      const kind = changes[i];
      if (!kind) continue;
      const cells = [i];
      changes[i] = 0;
      for (const p of cells) {
        for (const n of [p - 1, p + 1, p - width, p + width]) {
          if (changes[n] === kind) {
            cells.push(n);
            changes[n] = 0;
          }
        }
      }
      // Bind an exception to the exact set, not just an area total.
      const sig = createHash("sha256").update(cells.join(",")).digest("hex").slice(0, 16);
      const rule = kind === 1 ? "lost" : "isolated";
      faults[region + " " + rule + " @" + point(i) + " " + sig] =
        cells.length + " cells (" + (cells.length * step ** 2).toFixed(2) + " m²)";
    }
  }
  return faults;
}
