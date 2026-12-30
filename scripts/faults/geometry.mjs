// Adapt check_north_alley's welded connected components. Material batches
// such as terra contain hundreds of sills, not one resort-sized object.
export function components(geometry) {
  const {
    index,
    attributes: { position: p },
  } = geometry;
  const ids = new Map(),
    parent = [];
  const root = (i) => {
    while (parent[i] !== i) i = parent[i] = parent[parent[i]];
    return i;
  };
  const vertices = Array.from({ length: p.count }, (_, i) => {
    const key = [p.getX(i), p.getY(i), p.getZ(i)].map((n) => Math.round(n * 500)).join();
    if (!ids.has(key)) {
      ids.set(key, i);
      parent[i] = i;
    }
    return ids.get(key);
  });
  const id = (i) => root(vertices[index ? index.getX(i) : i]);
  for (let i = 0; i < (index ?? p).count; i += 3) {
    parent[id(i + 1)] = id(i);
    parent[id(i + 2)] = id(i);
  }
  const groups = new Map();
  vertices.forEach((v, i) => {
    const k = root(v);
    if (!groups.has(k)) groups.set(k, []);
    groups.get(k).push(i);
  });
  return groups.values();
}

export const mm = (n) => Math.round(n * 1000) / 1000;
const side = (a, b, p) => (b.x - a.x) * (p.z - a.z) - (b.z - a.z) * (p.x - a.x);
function hull(points) {
  const sorted = points.slice().sort((a, b) => a.x - b.x || a.z - b.z);
  function chain(list) {
    const out = [];
    for (const p of list) {
      while (out.length > 1 && side(out.at(-2), out.at(-1), p) <= 0) out.pop();
      out.push(p);
    }
    out.pop();
    return out;
  }
  return chain(sorted).concat(chain(sorted.reverse()));
}

// Tight horizontal footprint for turned furniture, diagonal gates and sills.
// Also keep the actual lowest vertices for sloping or splayed feet.
export function shape(points) {
  const poly = hull(points);
  let bottom = Infinity,
    top = -Infinity;
  for (const p of points) {
    bottom = Math.min(bottom, p.y);
    top = Math.max(top, p.y);
  }
  const xs = poly.map((p) => p.x),
    zs = poly.map((p) => p.z);
  const west = Math.min(...xs),
    east = Math.max(...xs),
    north = Math.min(...zs),
    south = Math.max(...zs);
  const base = points.filter((p) => p.y < bottom + 0.004);
  const mean = (k) => base.reduce((s, p) => s + p[k], 0) / base.length;
  return {
    poly,
    west,
    east,
    north,
    south,
    bottom,
    top,
    x: (west + east) / 2,
    z: (north + south) / 2,
    foot: [mean("x"), bottom, mean("z")],
  };
}

export function overlaps(a, b, margin = 0.005) {
  if (
    a.top <= b.bottom + margin ||
    b.top <= a.bottom + margin ||
    a.east <= b.west + margin ||
    b.east <= a.west + margin ||
    a.south <= b.north + margin ||
    b.south <= a.north + margin
  )
    return false;
  // Separating axes from both convex footprints.
  for (const [p, q] of [
    [a.poly, b.poly],
    [b.poly, a.poly],
  ]) {
    for (let i = 0; i < p.length; i++) {
      const u = p[i],
        v = p[(i + 1) % p.length];
      const threshold = margin * Math.hypot(v.x - u.x, v.z - u.z);
      if (q.every((w) => side(u, v, w) <= threshold)) return false;
    }
  }
  return true;
}

export function inside(poly, x, z) {
  return poly.every((p, i) => side(p, poly[(i + 1) % poly.length], { x, z }) >= -1e-8);
}

// Each leg has a base. A raised leg must not disappear just because
// two other legs still touch. A single pedestal has one support.
export function feet(parts) {
  const low = Math.min(...parts.map((p) => p.bottom));
  const legs = parts.filter((p) => p.top - p.bottom > 0.12 && p.east - p.west < 0.23 && p.south - p.north < 0.23);
  const supports = legs.filter(
    (p) =>
      !parts.some(
        (q) => q.bottom < p.bottom - 0.01 && q.top >= p.bottom - 0.02 && inside(q.poly, p.foot[0], p.foot[2]),
      ),
  );
  return (supports.length >= 2 ? supports : parts.filter((p) => p.bottom <= low + 0.012)).map((p) => p.foot);
}
