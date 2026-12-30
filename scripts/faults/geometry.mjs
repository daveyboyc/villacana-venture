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
  // Retain triangle order, including reused indices, within each component.
  for (let i = 0; i < (index ?? p).count; i++) {
    const k = id(i);
    if (!groups.has(k)) groups.set(k, []);
    groups.get(k).push(index ? index.getX(i) : i);
  }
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
export function shape(points, mesh) {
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
    mesh,
    triangles: mesh ? points : undefined,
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

export function broadOverlap(a, b, margin = 0.005) {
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

// Slice the container at the stem's foot. A downward ray misses an
// open pot, and the rim can be considerably wider than the pot below.
function planted(stem, pot) {
  const [x, y, z] = stem.foot;
  const epsilon = 0.00001; // float32 round-off at the rim
  if (y < pot.bottom || y > pot.top + epsilon) return false;
  const section = [],
    t = pot.triangles;
  for (let i = 0; i < t.length; i += 3) {
    for (let j = 0; j < 3; j++) {
      const a = t[i + j],
        b = t[i + ((j + 1) % 3)];
      if (Math.abs(a.y - y) <= epsilon) section.push(a);
      if (a.y < y !== b.y < y) section.push(a.clone().lerp(b, (y - a.y) / (b.y - a.y)));
    }
  }
  const ring = hull(section);
  return ring.length >= 3 && ring.every((p, i) => side(p, ring[(i + 1) % ring.length], { x, z }) >= 0);
}

// Each leg has a base. A raised leg must not disappear just because
// two other legs still touch. A single pedestal has one support.
export function feet(parts, name) {
  const low = Math.min(...parts.map((p) => p.bottom));
  const base = parts.filter((p) => p.bottom <= low + 0.012);
  const span = (p) => Math.max(p.east - p.west, p.south - p.north);
  const upright = (p) => p.top - p.bottom > 0.12 && span(p) < 0.23;
  if (/(?:^|[-: ])(?:pot|planter)(?:$|[-: ])/i.test(name)) {
    // Keep the pot's own support check and probe even a single displaced stem.
    const stems = parts.filter(
      (p) => !base.includes(p) && (upright(p) || p.top - p.bottom > 2 * span(p) || /stem|trunk/i.test(p.mesh.name)),
    );
    return base.concat(stems.filter((p) => !base.some((q) => planted(p, q))));
  }
  const legs = parts.filter(upright);
  // A short leg can still share the top and width of its grounded peers.
  // Arm spindles usually have a much narrower section.
  const seating = /(?:^|[-: ])(?:chair|armchair|bench|seat|sofa|lounger|stool|furniture)(?:$|[-: ])/i.test(name);
  const reach = Math.max(0, ...legs.map((p) => p.top - p.bottom));
  const peers = legs.filter((p) => p.bottom <= low + reach / 3);
  const matchesLeg = (p) => peers.some((q) => Math.abs(p.top - q.top) < 0.02 && Math.abs(span(p) - span(q)) < 0.003);
  const supports = legs.filter(
    (p) =>
      (!seating || matchesLeg(p) || /(?:^|[-: ])(?:leg|foot)(?:$|[-: ])/i.test(p.mesh.name)) &&
      !parts.some(
        (q) =>
          q.bottom < p.bottom - 0.01 &&
          q.top >= p.bottom - 0.02 &&
          heights(q, p.foot[0], p.foot[2]).some((y) => y >= p.bottom - 0.02),
      ),
  );
  return supports.length >= 2 ? supports : base;
}

// Intersect the vertical line through a sample with the actual faces.
// Repeated hits on a shared diagonal represent a single surface.
export function heights(part, x, z) {
  const hits = [];
  const t = part.triangles;
  const p = { x, z };
  for (let i = 0; i < t.length; i += 3) {
    const a = t[i],
      b = t[i + 1],
      c = t[i + 2];
    const area = side(a, b, c);
    if (Math.abs(area) < 1e-12) continue;
    const u = side(b, c, p) / area,
      v = side(c, a, p) / area,
      w = 1 - u - v;
    if (Math.min(u, v, w) >= -1e-7) {
      const y = u * a.y + v * b.y + w * c.y;
      if (!hits.some((h) => Math.abs(h - y) < 1e-6)) hits.push(y);
    }
  }
  return hits.sort((a, b) => a - b);
}

function contains(part, p) {
  const hits = heights(part, p.x, p.z);
  const below = hits.filter((y) => y < p.y).length;
  // Require both an entrance and an exit. A single open sheet can't
  // enclose another solid, even when it curves around the sample.
  return hits.length % 2 === 0 && below % 2 === 1 && hits.every((y) => Math.abs(y - p.y) > 1e-6);
}

// Segment against triangle in world space (Möller–Trumbore). A crossing
// must lie inside the segment. For support, a flush endpoint also counts.
function crosses(t, u, allowTouch) {
  const edge = t[0].clone(),
    ab = edge.clone(),
    ac = edge.clone(),
    h = edge.clone(),
    s = edge.clone(),
    q = edge.clone();
  for (let i = 0; i < t.length; i += 3) {
    for (let k = 0; k < 3; k++) {
      const start = t[i + k],
        end = t[i + ((k + 1) % 3)];
      edge.subVectors(end, start);
      for (let j = 0; j < u.length; j += 3) {
        const a = u[j],
          b = u[j + 1],
          c = u[j + 2];
        ab.subVectors(b, a);
        ac.subVectors(c, a);
        h.crossVectors(edge, ac);
        const det = ab.dot(h);
        if (Math.abs(det) < 1e-12) continue;
        s.subVectors(start, a);
        const v = s.dot(h) / det;
        if (v < -1e-8 || v > 1 + 1e-8) continue;
        q.crossVectors(s, ab);
        const w = edge.dot(q) / det;
        if (w < -1e-8 || v + w > 1 + 1e-8) continue;
        const d = ac.dot(q) / det;
        if (allowTouch ? d >= -1e-6 && d <= 1 + 1e-6 : d > 1e-6 && d < 1 - 1e-6) return true;
      }
    }
  }
  return false;
}

export function overlaps(a, b, jointFace) {
  if (!broadOverlap(a, b, jointFace ? -0.002 : 0.005)) return false;
  const t = a.triangles,
    u = b.triangles;
  // A fully contained part need not pierce the outside shell.
  if (contains(a, u[0]) || contains(b, t[0])) return true;
  if (crosses(t, u, jointFace) || crosses(u, t, jointFace)) return true;
  if (jointFace) {
    // Flush joints on rotated, float32 batches can miss by a fraction
    // of a millimetre. Confirm proximity to a real face, not the hull.
    const target = t[0].clone();
    for (const [points, faces] of [
      [t, u],
      [u, t],
    ]) {
      for (let i = 0; i < faces.length; i += 3) {
        jointFace.set(faces[i], faces[i + 1], faces[i + 2]);
        for (const p of points)
          if (jointFace.closestPointToPoint(p, target).distanceToSquared(p) <= 0.002 ** 2) return true;
      }
    }
  }
  // Coincident copies have no strictly crossing edges.
  for (const p of [a, b]) {
    const center = { x: p.x, y: (p.top + p.bottom) / 2, z: p.z };
    if (contains(a, center) && contains(b, center)) return true;
  }
  return false;
}
