import { inside, mm } from "./geometry.mjs";

const input = { move: { x: 0, y: 1 }, run: false, crouch: false, lookDX: 0, lookDY: 0 };

// Probe inward normal to each edge of the turned footprint. Subdivide long
// edges so a solid midpoint cannot hide a permeable end of a gate or hedge.
export function approaches(box) {
  const rays = [];
  for (let i = 0; i < box.poly.length; i++) {
    const a = box.poly[i],
      b = box.poly[(i + 1) % box.poly.length];
    const x = b.x - a.x,
      z = b.z - a.z,
      length = Math.hypot(x, z);
    if (length < 0.001) continue;
    const count = Math.ceil(length / 0.35);
    for (let k = 0; k < count; k++) {
      const f = (k + 0.5) / count;
      rays.push([a.x + f * x, a.z + f * z, -z / length, x / length]);
    }
  }
  return rays;
}

export function enters(world, player, box, [x, z, dx, dz]) {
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
    if (
      d > 0.005 &&
      (inside(box.poly, player.x, player.z) || Math.abs((player.x - x) * dz - (player.z - z) * dx) < 0.01)
    )
      return true;
    if (player.speed < 0.001) break;
  }
  return false;
}

export async function collision(world, Player, objects, fail) {
  const player = new Player(world),
    checks = [];
  let sides = 0,
    solids = 0;
  for (const { id, kind, family, box } of objects) {
    if (!["prop", "barrier"].includes(kind) || box.poly.length < 3 || box.top - box.bottom < 0.1) continue;
    if (box.bottom > world.groundY(box.x, box.z) + 1.8) continue;
    solids++;
    const leaks = [];
    function sample(x, z) {
      const blocked = world.base.blocked(x, z),
        open = world.walkable(x, z);
      if (family) checks.push({ id, x, z, blocked, open });
      return open;
    }
    if (sample(box.x, box.z)) leaks.push("centre");
    for (const ray of approaches(box)) {
      const [x, z, dx, dz] = ray;
      const probe = enters(world, player, box, ray);
      if (probe !== null) sides++;
      const a = x + dx * 0.01,
        b = z + dz * 0.01;
      const open = sample(a, b);
      if (probe || (open && inside(box.poly, a, b) && probe !== null)) leaks.push([mm(x), mm(z)]);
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
