import { broadOverlap, components, feet, heights, mm, overlaps, shape } from "./geometry.mjs";

// Semantic roots survive static-batch even when their child meshes are
// hidden. Never test the combined draw call as a single object.
const furniture =
  /(?:^|[-: ])(?:chair|armchair|table|bench|seat|sofa|pod|stool|lounger|parasol|umbrella|sign|easel|stand|pot|planter|bin|bollard|lamp|post|cabinet|furniture|desk|crate|statue|kiosk)(?:$|[-: ])/i;
const barrier = /(?:^|[-: ])(?:hedge|gate|gateway|fence|rail|barrier)(?:$|[-: ])/i;
const planting = /shrub|agave|yucca|bush|cactus|planter-.*-bougainvillea$/i;
const floor =
  /(?:^|[-: ])(?:ground|lawn|lawns|soil|terrain|deck|paving|floor|grass|sand|verge|lane|gravel|margin|stone|path|paths|tiles|apron|land-backdrop)(?:$|[-: ])/i;
const generated = /^(glass|terra$|timber|shutters|painted|stucco$|ceramic|iron[BG]?$|awning)/i;
const detail = /window|sill|shutter|facade-kit|cage|grille/i;
const partsOfGate = /^(NP\d+|MP\d+)-(?:gate-)?(white|iron|clay|shutters?|shutter-backs|patio-gates)$/i;
const treeModel = /^(plant:(tree|palm|feathery_tree|eucalyptus|umbrella_pine)|dali-backdrop-|picasso-garden-)/;
const bark = /bark|trunk/i;
// FrontKit batches finishes per registry building. Only architectural
// members inherit that identity, never a chair or plant under the group.
const member =
  /^(white|trim|column|slab|balcony|finial|lamp|lantern|mount|wall|pier|window|shutter|shutters|glass|louvre|timber)$/i;
const opening = /(?:^|:)(window|shutters?|glass|louvre|timber)$/i;
const connector = /^front:([^:]+):(?:tile|iron)$/;
function buildingPart(m) {
  const front = /^front:([^:]+):([^:]+)$/.exec(m.name);
  if (front && member.test(front[2])) return front[1];
  if (member.test(m.name)) return /^(?:building|front):([^:]+)$/.exec(m.parent?.name)?.[1];
}

function internal(a, b) {
  if (b.shell && a.box.mountedOn?.(b.parts)) return true;
  return a.building && (a.building === b.building || b.name === a.building || b.name === "building:" + a.building);
}

// facade-kit.ts batches balconies from different houses together. It
// places each instance 2 cm outside its wall. Undo that offset and
// require the mount itself to be on a rendered registry wall face.
function balconyMount(matrix, T) {
  const mount = new T.Vector3(0, 0, -0.02).applyMatrix4(matrix);
  const face = new T.Triangle(),
    target = new T.Vector3();
  return (parts) =>
    parts.some(({ triangles: t }) => {
      for (let i = 0; i < t.length; i += 3) {
        face.set(t[i], t[i + 1], t[i + 2]);
        if (Math.abs(face.getNormal(target).y) > 0.01) continue;
        if (face.closestPointToPoint(mount, target).distanceToSquared(mount) <= 0.002 ** 2) return true;
      }
      return false;
    });
}

// Include extents so a turn or resize at the same anchor cannot reuse a
// previous fault simply by keeping the name and centre.
const label = (name, b) =>
  name +
  "@" +
  [b.x, b.bottom, b.z].map(mm) +
  "~" +
  [b.east - b.west, b.top - b.bottom, b.south - b.north].map(mm).join("x");
const span = (b) => Math.max(b.east - b.west, b.south - b.north);

function piece(mesh, matrix, T, ids) {
  const p = mesh.geometry.attributes.position;
  const vertex = (i) => new T.Vector3().fromBufferAttribute(p, i).applyMatrix4(matrix);
  const indices = ids ?? mesh.geometry.index?.array;
  if (!indices)
    return shape(
      Array.from({ length: p.count }, (_, i) => vertex(i)),
      mesh,
    );
  const cache = new Map();
  return shape(
    Array.from(indices, (i) => {
      if (!cache.has(i)) cache.set(i, vertex(i));
      return cache.get(i);
    }),
    mesh,
  );
}

export function collect(group, T, fail, buildings = []) {
  group.updateWorldMatrix(true, true);
  const uncovered = [],
    surfaces = [],
    backing = new Map(),
    objects = [],
    trees = new Map();
  const terrain = group.getObjectByName("ground")?.material;
  const shells = new Set(buildings.map((b) => b.id));

  function add(name, parts, family, kind, owner) {
    if (!parts.length) return;
    const box = parts.length === 1 ? parts[0] : shape(parts.flatMap((p) => p.poly));
    box.bottom = Math.min(...parts.map((p) => p.bottom));
    box.top = Math.max(...parts.map((p) => p.top));
    const id = label(name, box);
    objects.push({
      id,
      name,
      parts,
      box,
      family,
      kind,
      owner,
      building: buildingPart(parts[0].mesh),
      shell: shells.has(name),
      feet: kind === "prop" ? feet(parts, name) : [parts.reduce((a, b) => (a.bottom <= b.bottom ? a : b))],
    });
  }

  function placed(root, family, kind, name = root.name) {
    const parts = [];
    root.traverse((m) => {
      if (!m.isMesh || m.userData.batch || m.isInstancedMesh) return;
      const p = m.geometry.attributes.position;
      if (!p?.count) return;
      // A chair or table can itself be a merged mesh.
      if (kind === "prop" && p.count <= 2000) {
        for (const ids of components(m.geometry)) parts.push(piece(m, m.matrixWorld, T, ids));
      } else parts.push(piece(m, m.matrixWorld, T));
    });
    add(name, parts, family, kind, fenceOwner(root));
  }

  // Rail, wire, post and plinth joints are internal to a single authored
  // fence. Still check support on every post and contact with other objects.
  function fenceOwner(root) {
    if (!/fence-(wire|post|plinth)/.test(root.name)) return;
    for (let p = root.parent; p; p = p.parent) if (/-fence$/.test(p.name)) return p;
  }

  function visit(m, family) {
    if (m.userData.batch || (!m.visible && (!m.isMesh || !family))) return;
    family = m.userData.baseFamily ?? family;
    const n = m.name;
    const building = buildingPart(m);
    // The roof rack is attached to the car, not planted in the road.
    if (m.isGroup && /-car-(?:r\d+-b)?\d+$/.test(n)) {
      placed(m, family, "prop");
      return;
    }
    if (/^(?:barraka-front-shrubs|dali-west-fence|seafront-fence)$/.test(n) && !m.isMesh) {
      for (const child of m.children) visit(child, family);
      return;
    }
    if (m.isGroup && n && /dining/.test(n) && m.children.some((c) => c.isGroup && !c.name)) {
      for (const c of m.children) if (c.isGroup) placed(c, family, "prop", n);
      return;
    }
    if (
      m.isGroup &&
      /tree|palm|pine/i.test(n) &&
      m.children.some((c) => c.isMesh && !c.isInstancedMesh && bark.test(c.name))
    ) {
      const t = { name: n, family, stems: [], crowns: [] };
      for (const c of m.children) {
        if (!c.isMesh || c.isInstancedMesh || c.userData.batch) continue;
        (bark.test(c.name) ? t.stems : t.crowns).push(piece(c, c.matrixWorld, T));
      }
      trees.set(m, t);
      return;
    }
    if (m.isGroup && n && !partsOfGate.test(n) && !/^(?:building|front):[^:]+$/.test(n)) {
      // A row of independently placed pieces is not one long solid.
      const row =
        !m.userData.footprintRadius &&
        !/-pot$/.test(n) &&
        m.children.some(
          (c) =>
            c.name === n ||
            (c.isGroup &&
              (c.userData.footprintRadius || furniture.test(c.name) || barrier.test(c.name) || planting.test(c.name))),
        );
      if (
        !row &&
        (m.userData.footprintRadius ||
          furniture.test(n) ||
          planting.test(n) ||
          (barrier.test(n) && !m.children.some((c) => partsOfGate.test(c.name))) ||
          detail.test(n))
      ) {
        placed(m, family, detail.test(n) ? "detail" : planting.test(n) ? "plant" : "prop");
        return;
      }
    }
    for (const child of m.children) visit(child, family);
    if (!m.isMesh || !m.geometry?.attributes.position?.count) return;
    if (
      !m.isInstancedMesh &&
      family &&
      /-(?:bark|trunk|leaves|frond|foliage|needles|broadleaf)$/i.test(n) &&
      m.parent.children.some((c) => bark.test(c.material?.name))
    ) {
      if (!trees.has(m.parent)) trees.set(m.parent, { name: m.parent.name || family, family, stems: [], crowns: [] });
      const t = trees.get(m.parent);
      (bark.test(m.material.name) ? t.stems : t.crowns).push(piece(m, m.matrixWorld, T));
      return;
    }
    if (m.isInstancedMesh && treeModel.test(n)) {
      // northLanes.cjs sources and dali.cjs indices identify matching
      // parts even when trunk and crown transforms have different scales.
      const matrix = new T.Matrix4();
      for (let i = 0; i < m.count; i++) {
        m.getMatrixAt(i, matrix);
        matrix.premultiply(m.matrixWorld);
        const anchor = new T.Vector3().setFromMatrixPosition(matrix);
        const source = m.userData.sources?.[i] ?? m.userData.indices?.[i] ?? [mm(anchor.x), mm(anchor.z)];
        const key = (family || m.parent.name) + "/" + source;
        const t = trees.get(key) ?? { name: n + "/" + source, family, stems: [], crowns: [] };
        const part = piece(m, matrix, T);
        (bark.test(m.material.name) ? t.stems : t.crowns).push(part);
        trees.set(key, t);
      }
      return;
    }
    if (
      !m.isInstancedMesh &&
      (floor.test(n) ||
        (terrain && m.material === terrain) ||
        m.userData.referenceSurface ||
        (!n && m.geometry.type === "PlaneGeometry"))
    ) {
      if (m.visible && m.material.visible !== false) surfaces.push(m);
      return;
    }
    // Individual leaves are not independent hedges or plants.
    if (/^(north-garden-yucca|north-terrace-yuccas|elena-gate-hedge)$/.test(n)) return;
    const old = generated.test(n) || n.startsWith("facade-kit:"),
      gate = partsOfGate.test(n);
    const kind = old
      ? "generated"
      : gate
        ? "assembly"
        : detail.test(n)
          ? "detail"
          : planting.test(n)
            ? "plant"
            : furniture.test(n) || barrier.test(n) || m.userData.footprintRadius
              ? "prop"
              : building || m.userData.walkSolid
                ? "wall"
                : null;
    if (!kind) {
      // Report missing inventory adapters without making every piece of
      // decorative trim a new solid. An instance batch gets one bounds ID.
      const name = n || m.parent?.name;
      if (name) {
        const geometry = m.isInstancedMesh ? m : m.geometry;
        if (!geometry.boundingBox) geometry.computeBoundingBox();
        const { min, max } = geometry.boundingBox.clone().applyMatrix4(m.matrixWorld);
        if (!geometry.boundingBox.isEmpty())
          uncovered.push(
            label(name, {
              x: (min.x + max.x) / 2,
              z: (min.z + max.z) / 2,
              west: min.x,
              east: max.x,
              north: min.z,
              south: max.z,
              bottom: min.y,
              top: max.y,
            }),
          );
      }
      return;
    }
    if (/leaves|fronds|tufts|petals/.test(n)) return;
    const matrix = new T.Matrix4();
    for (let i = 0; i < (m.isInstancedMesh ? m.count : 1); i++) {
      if (m.isInstancedMesh) {
        m.getMatrixAt(i, matrix);
        matrix.premultiply(m.matrixWorld);
      } else matrix.copy(m.matrixWorld);
      if (
        (kind === "plant" ||
          (kind === "prop" && !m.userData.walkSolid && m.geometry.attributes.position.count < 2000)) &&
        !m.isInstancedMesh &&
        !building
      ) {
        placed(m, family, kind);
        break;
      }
      const pieces = m.isInstancedMesh ? [null] : components(m.geometry);
      for (const ids of pieces) {
        const b = piece(m, matrix, T, ids);
        if (m.isInstancedMesh && /^facade-kit:(wood|iron)-balcony$/.test(n)) b.mountedOn = balconyMount(matrix, T);
        // Flat triangles in walkSolid batches include lawns and backing planes.
        if (kind === "wall" && b.top - b.bottom < 0.001 && span(b) > 5 && ids) {
          if (!backing.has(m)) backing.set(m, new Set());
          // Only this welded component is terrain, not the other faces
          // sharing its material batch.
          const indices = backing.get(m);
          for (const id of ids) indices.add(id);
          continue;
        }
        if ((!building && span(b) < 0.025) || (old && span(b) > 5)) continue;
        // Gate leaves, bars and piers may be part of the area material batches.
        const solid =
          (gate || kind === "wall") &&
          b.top - b.bottom > 0.55 &&
          span(b) < 5 &&
          /white|iron|gate|hedge|pier|wall/.test(n);
        add(
          n || m.parent.name,
          [b],
          family,
          solid ? "barrier" : kind,
          gate ? m.parent : kind === "detail" && !m.isInstancedMesh ? m : fenceOwner(m),
        );
      }
    }
  }
  visit(group);
  for (const { name, family, stems, crowns } of trees.values()) {
    const all = [...stems, ...crowns];
    const top = Math.max(...stems.map((s) => s.top)),
      bottom = Math.min(...crowns.map((s) => s.bottom));
    const id = label(name, all[0]);
    if (!stems.length || !crowns.length) fail("crown", id, "missing trunk or crown");
    else if (!stems.some((s) => crowns.some((c) => broadOverlap(s, c, -0.002))))
      fail("crown", id, "detached, vertical gap " + mm(bottom - top) + " m");
    add(name, stems, family, "tree");
  }
  // A support can have any name. Use the original, individually transformed
  // meshes of a static batch, never its duplicate combined draw call.
  const supports = [];

  function index(m, family) {
    if (m.userData.batch || (!m.visible && (!m.isMesh || !family))) return;
    if (m.isMesh && m.material.visible !== false && m.geometry.attributes.position) supports.push(m);
    for (const c of m.children) index(c, m.userData.baseFamily ?? family);
  }
  index(group);
  return { objects, surfaces, supports, backing, uncovered, trees: trees.size };
}

// A column bears on its foot. A joint at the head alone cannot carry
// it. Use the same low samples as the terrain rays, even within a batch.
function bearsOn(probe, part, tolerance) {
  const { y, samples } = probe;
  return (
    part.bottom < y &&
    part.top >= y - tolerance &&
    samples.some(
      ({ x, z }) =>
        x >= part.west &&
        x <= part.east &&
        z >= part.north &&
        z <= part.south &&
        heights(part, x, z).some((h) => Math.abs(y - h) <= tolerance),
    )
  );
}

// Flood only from a shell or a supported component. Two detached
// mouldings touching one another cannot provide their own support.
function attachments(probes, supports, T, tolerance) {
  const groups = new Map(),
    attached = new Set(),
    columns = new Map();
  for (const probe of probes) {
    const { obj, best, part } = probe;
    if (!obj.building) continue;
    if (!groups.has(obj.building)) groups.set(obj.building, []);
    groups.get(obj.building).push(obj);
    if (best <= tolerance) attached.add(obj);
    // FrontKit merges anonymous columns into its white masonry batch.
    const height = part.top - part.bottom;
    if (
      /(?:^|:)(column|pier)$/i.test(obj.name) ||
      (/(?:^|:)(white|wall)$/i.test(obj.name) && height > 0.55 && height > 3 * span(part))
    )
      columns.set(obj, probe);
  }
  const face = new T.Triangle();
  for (const [id, members] of groups) {
    const queue = members.filter((o) => attached.has(o)).map((o) => o.box);
    const pending = new Set(members.filter((o) => !attached.has(o)));
    for (const m of supports) {
      if (m.isInstancedMesh) continue;
      if (m.name === id || m.name === "building:" + id) queue.push(piece(m, m.matrixWorld, T));
      // Roof tiles and iron brackets can link a fitting to its wall.
      // Never bridge a gap via a whole disjoint material batch.
      if (connector.exec(m.name)?.[1] === id)
        for (const ids of components(m.geometry)) pending.add({ box: piece(m, m.matrixWorld, T, ids) });
    }
    while (queue.length && pending.size) {
      const part = queue.pop();
      for (const obj of pending) {
        const column = columns.get(obj);
        if (column ? !bearsOn(column, part, tolerance) : !overlaps(part, obj.box, face)) continue;
        pending.delete(obj);
        attached.add(obj);
        queue.push(obj.box);
      }
    }
  }
  return attached;
}

// Index the rays instead of raycasting the entire terrain per foot.
// Intersect each rendered triangle only with samples in nearby metre cells.
export function contacts({ objects, surfaces, supports, backing }, T, fail) {
  const cells = new Map(),
    probes = [];
  const key = (x, z) => x * 65536 + z;
  for (const obj of objects) {
    if (obj.building && opening.test(obj.name)) continue;
    if (
      !obj.building &&
      !["tree", "prop", "plant"].includes(obj.kind) &&
      !(obj.kind === "barrier" && /white|pier/.test(obj.id))
    )
      continue;
    const self = new Set(obj.parts.map((p) => p.mesh));
    for (const part of obj.feet) {
      const [x, y, z] = part.foot;
      const probe = { obj, part, self, y, best: Infinity, samples: [] };
      probes.push(probe);
      const seen = new Set();
      function sample(x, z) {
        const id = [mm(x), mm(z)].join();
        if (seen.has(id)) return;
        seen.add(id);
        const point = { x, z, probe };
        probe.samples.push(point);
        const k = key(Math.floor(x), Math.floor(z));
        if (!cells.has(k)) cells.set(k, []);
        cells.get(k).push(point);
      }
      // Sample corners too. A post can straddle the exact edge of a deck.
      if (heights(part, x, z).some((h) => Math.abs(h - y) < 0.004)) sample(x, z);
      for (const p of part.triangles) if (p.y < y + 0.004) sample(p.x, p.z);
    }
  }
  const a = new T.Vector3(),
    b = a.clone(),
    c = a.clone(),
    n = a.clone(),
    hit = a.clone();
  const ray = new T.Ray(a.clone(), new T.Vector3(0, -1, 0));
  const matrix = new T.Matrix4();
  const floors = new Set(surfaces);
  function testFace(m, terrain, building) {
    T.Triangle.getNormal(a, b, c, n);
    if (Math.abs(n.y) < 0.5) return;
    const east = Math.floor(Math.max(a.x, b.x, c.x)),
      south = Math.floor(Math.max(a.z, b.z, c.z));
    for (let x = Math.floor(Math.min(a.x, b.x, c.x)); x <= east; x++)
      for (let z = Math.floor(Math.min(a.z, b.z, c.z)); z <= south; z++) {
        const bucket = cells.get(key(x, z));
        if (!bucket) continue;
        for (const { x: px, z: pz, probe: p } of bucket) {
          if (p.best <= tolerance || p.self.has(m) || (building && building === p.obj.building)) continue;
          // Only terrain can bury a base. Keep overhead fittings out of
          // the downward ray, even if they are marked walkSolid.
          const top = terrain ? p.obj.box.top + 0.001 : p.y + tolerance;
          ray.origin.set(px, top, pz);
          if (!ray.intersectTriangle(a, b, c, false, hit)) continue;
          const gap = p.y - hit.y;
          if (gap < p.best) {
            p.best = gap;
            p.name = m.name || m.parent.name;
          }
        }
      }
  }
  const tolerance = 0.04001; // 4 cm plus float32 round-off at resort scale
  for (const m of supports) {
    const building = buildingPart(m) ?? connector.exec(m.name)?.[1];
    const {
      index,
      attributes: { position },
    } = m.geometry;
    const vertex = (p, i) => p.fromBufferAttribute(position, index ? index.getX(i) : i).applyMatrix4(matrix);
    for (let k = 0; k < (m.isInstancedMesh ? m.count : 1); k++) {
      if (m.isInstancedMesh) {
        m.getMatrixAt(k, matrix);
        matrix.premultiply(m.matrixWorld);
      } else matrix.copy(m.matrixWorld);
      for (let i = 0; i < (index ?? position).count; i += 3) {
        vertex(a, i);
        vertex(b, i + 1);
        vertex(c, i + 2);
        testFace(m, floors.has(m) || backing.get(m)?.has(index ? index.getX(i) : i), building);
      }
    }
  }
  const attached = attachments(probes, supports, T, tolerance);
  for (const { obj, part, best, name } of probes)
    if (best > tolerance && !attached.has(obj))
      fail(
        "support",
        obj.id + " foot " + part.foot.map(mm),
        Number.isFinite(best) ? mm(best) + " m over " + name : "no rendered support",
      );
  return probes.length;
}

export function clashes(objects, fail) {
  // Planting named for its own planter sits inside the soil. Keep
  // independent plants, other containers and all support checks separate.
  const plantedIn = (a, b) => a.kind === "plant" && /planter/.test(b.name) && a.name.startsWith(b.name + "-");
  // Sweep along x. Test component footprints rather than the empty space
  // between a chair's legs. A sill counts even behind an authored shutter.
  const sorted = objects.slice().sort((a, b) => a.box.west - b.box.west);
  for (let i = 0; i < sorted.length; i++) {
    const a = sorted[i];
    for (let j = i + 1; j < sorted.length; j++) {
      const b = sorted[j];
      if (b.box.west >= a.box.east) break;
      if (a.box.south < b.box.north || b.box.south < a.box.north) continue;
      if (a.owner && a.owner === b.owner) continue;
      if (internal(a, b) || internal(b, a)) continue;
      if (plantedIn(a, b) || plantedIn(b, a)) continue;
      if (a.kind === "generated" && b.kind === "generated") continue;
      if (!a.building && !b.building) {
        if (a.kind === "wall" && b.kind === "wall") continue;
        if ((a.kind === "detail" && b.kind === "wall") || (b.kind === "detail" && a.kind === "wall")) continue;
      }
      if (!a.parts.some((p) => b.parts.some((q) => overlaps(p, q)))) continue;
      fail("overlap", [a.id, b.id].sort().join(" + "), "intersecting geometry");
    }
  }
}
