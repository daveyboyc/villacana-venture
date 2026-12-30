import { heights, mm } from "./geometry.mjs";

const input = { move: { x: 0, y: 1 }, run: false, crouch: false, lookDX: 0, lookDY: 0 };

// Adapt drawnSolids.ts: approach the actual upright triangles, including
// re-entrant faces and both sides of a sheet. Don't close a bend with a chord.
function addApproaches(part, groundY, rays) {
  const t = part.triangles;
  for (let i = 0; i < t.length; i += 3) {
    const a = t[i],
      b = t[i + 1],
      c = t[i + 2];
    const normal = b.clone().sub(a).cross(c.clone().sub(a));
    const length = Math.hypot(normal.x, normal.z);
    if (length < 1e-10 || Math.abs(normal.y) > length) continue;
    const dx = -normal.x / length,
      dz = -normal.z / length;
    const along = (p) => p.x * dz - p.z * dx;
    const [u, , v] = [a, b, c].sort((p, q) => along(p) - along(q));
    const count = Math.ceil((along(v) - along(u)) / 0.35);
    for (let k = 0; k < count; k++) {
      // Interpolate on a real edge, even for tapered legs and slopes.
      const p = u.clone().lerp(v, (k + 0.5) / count);
      // Adjacent triangles often describe the same side, especially in
      // imported models. Keep one real hit per 12 cm cell and direction.
      const key = [Math.round(p.x * 8), Math.round(p.z * 8), Math.round((Math.atan2(dx, dz) * 4) / Math.PI)].join();
      if (rays.has(key)) continue;
      const y = groundY(p.x, p.z);
      if (Math.max(a.y, b.y, c.y) <= y + 0.12 || Math.min(a.y, b.y, c.y) >= y + 1.75) continue;
      rays.set(key, [p.x, p.z, dx, dz, part]);
      if (part.poly.length === 2 || part.mesh.geometry.type === "PlaneGeometry")
        rays.set(key + " back", [p.x, p.z, -dx, -dz, part]);
    }
  }
}

export function approaches(parts, groundY) {
  const rays = new Map();
  for (const part of parts) addApproaches(part, groundY, rays);
  return [...rays.values()];
}

export function enters(world, player, [x, z, dx, dz]) {
  // Start outside, on the side being tested. Never search past an
  // obstruction for a convenient start or teleport onto the object.
  const start = [0.32, 0.16, 0.04].find((d) => world.walkable(x - d * dx, z - d * dz));
  if (!start) return null;
  const a = x - start * dx,
    b = z - start * dz;
  player.teleport(a, b, (Math.atan2(dx, -dz) * 180) / Math.PI, 0);
  for (let i = 0; i < 12; i++) {
    player.update(0.03, input, 0);
    const d = (player.x - x) * dx + (player.z - z) * dz;
    // A slide past a corner is not a crossing of the sampled face.
    if (d > 0.005 && Math.abs((player.x - x) * dz - (player.z - z) * dx) < 0.005) return true;
    if (player.speed < 0.001) break;
  }
  return false;
}

export async function collision(world, Player, objects, fail) {
  const player = new Player(world),
    checks = [];
  let sides = 0,
    solids = 0;
  for (const { id, kind, family, box, parts } of objects) {
    if (!["prop", "barrier"].includes(kind) || box.top - box.bottom < 0.1) continue;
    const ground = world.groundY(box.x, box.z);
    solids++;
    const leaks = [];
    function sample(x, z) {
      const blocked = world.base.blocked(x, z),
        open = world.walkable(x, z);
      if (family) checks.push({ id, x, z, blocked, open });
      return open;
    }
    const occupied = parts.some((part) => {
      const hits = heights(part, box.x, box.z);
      return (
        hits.some((y) => y > ground + 0.12 && y < ground + 1.75) ||
        hits.some((y, i) => i % 2 === 1 && y > ground + 0.12 && hits[i - 1] < ground + 1.75)
      );
    });
    if (occupied && sample(box.x, box.z)) leaks.push("centre");
    const levels = new Map();
    function floor(x, z) {
      const key = [Math.round(x * 5), Math.round(z * 5)].join();
      if (!levels.has(key)) levels.set(key, world.groundY(x, z));
      return levels.get(key);
    }
    for (const ray of approaches(parts, floor)) {
      const [x, z, dx, dz, part] = ray;
      const probe = enters(world, player, ray);
      if (probe !== null) sides++;
      // A walkable boundary line alone isn't a leak. Require entry or
      // a walkable point just inside this particular triangle footprint.
      const a = x + dx * 0.01,
        b = z + dz * 0.01;
      const interior = heights(part, a, b).length > 0;
      const open = interior ? sample(a, b) : sample(x, z);
      if (probe || (open && interior && probe !== null)) leaks.push([mm(x), mm(z)]);
    }
    if (leaks.length) fail("walk-through", id, leaks.length + " exposed probes, e.g. " + leaks.slice(0, 3).join(" / "));
  }
  world.base.leave();
  for (const sample of checks) {
    const { id, x, z } = sample;
    sample.leftOpen = world.walkable(x, z);
    if (world.base.blocked(x, z)) fail("unload", id, "stale footprint at " + [x, z].map(mm));
  }
  await world.base.mount();
  for (const { id, x, z, blocked, open } of checks) {
    if (world.base.blocked(x, z) !== blocked || world.walkable(x, z) !== open)
      fail("remount", id, "collision changed at " + [x, z].map(mm));
  }
  return { sides, solids, checks };
}
