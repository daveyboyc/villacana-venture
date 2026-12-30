import { heights } from "./geometry.mjs";

// Survey the same world coordinates on both revisions. The bounds contain
// David's entire walkable boundary, including the beach beyond #779's map.
export const step = 0.4,
  width = 1200,
  height = 1250;
export const cell = (x, z) => Math.round((z + 140) / step) * width + Math.round((x + 250) / step);
export const point = (i) => [((i % width) * 4 - 2500) / 10, (Math.floor(i / width) * 4 - 1400) / 10];

// Match drawnClearance's shoulder radius. A cell represents the player's
// centre, so a leg or post can occupy it without covering its centreline.
const radius = 0.23;
function occupies(part, x, z, floor) {
  const low = floor + 0.12,
    high = floor + 1.75;
  if (part.top <= low || part.bottom >= high) return false;
  const hits = heights(part, x, z);
  if (hits.some((y, i) => y > low && (y < high || (i % 2 && hits[i - 1] < high)))) return true;
  const t = part.triangles;
  for (let i = 0; i < t.length; i += 3) {
    for (let j = 0; j < 3; j++) {
      const a = t[i + j],
        b = t[i + ((j + 1) % 3)];
      if (Math.max(a.y, b.y) <= low || Math.min(a.y, b.y) >= high) continue;
      const dx = b.x - a.x,
        dz = b.z - a.z,
        dy = b.y - a.y;
      const u = dy ? (low - a.y) / dy : 0,
        v = dy ? (high - a.y) / dy : 1;
      const projection = ((x - a.x) * dx + (z - a.z) * dz) / (dx * dx + dz * dz || 1);
      const k = Math.max(0, Math.min(u, v), Math.min(1, Math.max(u, v), projection));
      if ((x - a.x - k * dx) ** 2 + (z - a.z - k * dz) ** 2 < radius ** 2) return true;
    }
  }
  return false;
}

// Only free-standing objects can explain losses. A new wall or return
// across a public lane is itself a regression, even if it is solid.
export function occupiedCells(objects, ground) {
  const occupied = new Set(),
    levels = new Map();
  for (const { name, kind, parts, building } of objects) {
    if (building || /(?:^|[-: ])(?:wall|gateway|fence|return|rail|barrier)(?:$|[-: ])/i.test(name)) continue;
    if (/(?:^|[-: ])gate(?:$|[-: ])/i.test(name) && !/hedge/i.test(name)) continue;
    if (!["prop", "plant", "tree"].includes(kind) && !(kind === "wall" && /(?:^|-)light(?:-|$)/.test(name))) continue;
    for (const p of parts) {
      if (kind === "plant" && !p.mesh.userData.walkSolid) continue;
      const west = Math.max(0, Math.ceil((p.west - radius + 250) / step));
      const east = Math.min(width - 1, Math.floor((p.east + radius + 250) / step));
      const north = Math.max(0, Math.ceil((p.north - radius + 140) / step));
      const south = Math.min(height - 1, Math.floor((p.south + radius + 140) / step));
      for (let row = north; row <= south; row++) {
        for (let col = west; col <= east; col++) {
          const i = row * width + col;
          if (occupied.has(i)) continue;
          const [x, z] = point(i);
          if (!levels.has(i)) levels.set(i, ground(x, z));
          if (occupies(p, x, z, levels.get(i))) occupied.add(i);
        }
      }
    }
  }
  return [...occupied];
}

// Adapted from #779's surveyBuild. Retain directed steps, joins and the
// newer fallback-ground transfers. Don't start a fill at every camera.
export async function survey(world, region, player) {
  const { crossing } = await import("/src/pilot/joins.ts");
  const { MAX_GROUND_STEP } = await import("/src/base-walk.ts");
  const bits = new Uint8Array(width * height),
    cross = [];
  // canStep reads the same expensive fallback terrain up to eight times
  // per cell. Cache only during this immutable mounted survey.
  const heightAt = world.groundY;
  const levels = new Float64Array(bits.length).fill(NaN);
  world.groundY = (x, z) => {
    const i = cell(x, z);
    if (Number.isNaN(levels[i])) levels[i] = heightAt(x, z);
    return levels[i];
  };
  for (let i = 0; i < bits.length; ++i) {
    const [x, z] = point(i);
    if (!world.walkable(x, z)) continue;
    if (!i || i % width === 0 || i % width === width - 1 || i < width || i >= bits.length - width)
      throw Error("Extend the survey bounds at " + [x, z]);
    bits[i] = 1;
    world.groundY(x, z);
    const join = crossing(region, x, z);
    if (join && world.walkable(...join.spot)) cross.push([i, join.to, cell(...join.spot)]);
    else {
      const to = world.transfer?.(x, z);
      if (to) cross.push([i, to, i, world.groundY(x, z)]);
    }
    for (const offset of [1, width]) {
      if (!bits[i - offset]) continue;
      const [a, b] = point(i - offset);
      // Don't jump thin obstacles between samples. Player.update advances
      // at most 8 cm at a time. canStep also checks changes of level.
      let clear = true;
      for (let k = 1; k < 5; k++) {
        if (!world.walkable(x + ((a - x) * k) / 5, z + ((b - z) * k) / 5)) {
          clear = false;
          break;
        }
      }
      if (!clear) continue;
      if (world.canStep(x, z, a, b)) bits[i] |= offset === 1 ? 2 : 4;
      if (world.canStep(a, b, x, z)) bits[i - offset] |= offset === 1 ? 8 : 16;
    }
  }
  world.groundY = heightAt;
  const y = Int16Array.from(levels, (v) => Math.round(v * 1000));
  function encode(bits) {
    let encoded = "";
    for (let i = 0; i < bits.length; i += 16384) encoded += String.fromCharCode(...bits.subarray(i, i + 16384));
    return btoa(encoded);
  }
  return {
    y: encode(new Uint8Array(y.buffer)),
    bits: encode(bits),
    cross,
    entry: cell(player.x, player.z),
    maxStep: MAX_GROUND_STEP,
  };
}
