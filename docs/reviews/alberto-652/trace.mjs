// From the repo root: node docs/reviews/alberto-652/trace.mjs
// Snapshot the E1 plan only. A height is not proof of a rendered public path.
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { createServer } from "vite";

const server = await createServer({
  server: { middlewareMode: true, hmr: false, watch: null },
  optimizeDeps: { noDiscovery: true },
});
try {
  const { eastHeight, eastWalk } = await server.ssrLoadModule("/src/pilot/areas/E1/plan.ts");
  const { point, station } = await server.ssrLoadModule("/src/pilot/areas/W1/plan.ts");
  const { frameFrom, toWorld } = await server.ssrLoadModule("/src/pilot/util/geom.ts");
  const { streets } = JSON.parse(await readFile("data/street_layout.json", "utf8"));
  const { points: [north, south], width } = streets.find(s => s.id === "alberto");
  const direction = north.map((v, i) => v - south[i]);
  const axis = frameFrom(south, direction);
  const length = Math.hypot(...direction);
  const round = n => Number(n.toFixed(4));

  // Sample the whole line, starting at Cervantes. Map margins are nominal only.
  // Print every change so a later isolated island cannot pass as a connection.
  function trace(label, distance, at) {
    let last;
    for (let i = 0; i <= Math.ceil(distance * 100) + 1; i++) {
      // Half-centimetre phase avoids floating point ambiguity on exact cuts.
      const d = i === 0 ? 0 : Math.min((i - 0.5) / 100, distance);
      const p = at(d);
      const height = eastHeight(...p);
      const state = [eastWalk(...p), height !== undefined].join("/");
      if (state !== last) {
        console.log(label, round(d), ...p.map(round), ...station(...p).map(round), state);
        last = state;
      }
    }
  }
  console.log("line distance x z station offset eastWalk/hasEastHeight");
  trace("north-turn", 5, d => point(95.5, -d));
  trace("south-control", 5, d => point(95.5, d));
  for (const [side, offset] of [["SW", -width / 2], ["centre", 0], ["NE", width / 2]]) {
    trace(side, length, d => toWorld(axis, d, offset));
  }
  // The existing through route must remain usable along both halves of the flight.
  for (const o of [-0.32, 0.32]) {
    let maximum = 0, previous;
    for (let i = 0; i <= 800; i++) {
      const p = point(89 + i / 100, o);
      const y = eastHeight(...p);
      assert(eastWalk(...p) && Number.isFinite(y), "Cervantes control lost at " + p);
      if (i) maximum = Math.max(maximum, Math.abs(y - previous));
      previous = y;
    }
    console.log("Cervantes offset", o, "max rise per cm", round(maximum));
  }
} finally {
  await server.close();
}
