import { components, feet, mm, overlaps, shape } from "./geometry.mjs";

// Semantic roots survive static-batch even when their child meshes are
// hidden. Never test the combined draw call as a single object.
const furniture =
  /(?:^|[-: ])(?:chair|armchair|table|bench|seat|sofa|pod|stool|lounger|parasol|umbrella|sign|easel|stand|pot|planter|bin|bollard|lamp|post|cabinet|furniture|desk|crate|statue|kiosk)(?:$|[-: ])/i;
const barrier = /(?:^|[-: ])(?:hedge|gate|gateway|fence|rail|barrier)(?:$|[-: ])/i;
const planting = /shrub|agave|yucca|bush|cactus/i;
const floor =
  /(?:^|[-: ])(?:ground|lawn|lawns|soil|terrain|deck|paving|floor|grass|sand|verge|lane|gravel|margin|stone|path|paths|tiles|apron|land-backdrop)(?:$|[-: ])/i;
const generated = /^(glass|terra$|timber|shutters|painted|stucco$|ceramic|iron[BG]?$|awning)/i;
const detail = /window|sill|shutter|facade-kit|cage|grille/i;
const partsOfGate = /^(NP\d+|MP\d+)-(?:gate-)?(white|iron|clay|shutters?|shutter-backs|patio-gates)$/i;
const treeModel = /^(plant:(tree|palm|feathery_tree|eucalyptus|umbrella_pine)|dali-backdrop-|picasso-garden-)/;
const bark = /bark|trunk/i;
// Include extents so a turn or resize at the same anchor cannot reuse a
// previous fault simply by keeping the name and centre.
const label = (name, b) =>
  name +
  "@" +
  [b.x, b.bottom, b.z].map(mm) +
  "~" +
  [b.east - b.west, b.top - b.bottom, b.south - b.north].map(mm).join("x");
const span = (b) => Math.max(b.east - b.west, b.south - b.north);

function points(mesh, matrix, T, ids) {
  const p = mesh.geometry.attributes.position;
  const vertex = (i) => new T.Vector3().fromBufferAttribute(p, i).applyMatrix4(matrix);
  return ids ? ids.map(vertex) : Array.from({ length: p.count }, (_, i) => vertex(i));
}

export function collect(group, T, fail) {
  group.updateWorldMatrix(true, true);
  const surfaces = [],
    objects = [],
    trees = new Map();
  const terrain = group.getObjectByName("ground")?.material;

  function add(name, parts, family, kind, owner) {
    if (!parts.length) return;
    const box = parts.length === 1 ? parts[0] : shape(parts.flatMap((p) => p.poly));
    box.bottom = Math.min(...parts.map((p) => p.bottom));
    box.top = Math.max(...parts.map((p) => p.top));
    const id = label(name, box);
    objects.push({ id, parts, box, family, kind, owner, feet: kind === "prop" ? feet(parts) : [box.foot] });
  }

  function placed(root, family, kind, name = root.name) {
    const parts = [];
    root.traverse((m) => {
      if (!m.isMesh || m.userData.batch || m.isInstancedMesh) return;
      const p = m.geometry.attributes.position;
      if (!p?.count) return;
      // A chair or table can itself be a merged mesh.
      if (kind === "prop" && p.count <= 2000) {
        for (const ids of components(m.geometry)) parts.push(shape(points(m, m.matrixWorld, T, ids)));
      } else parts.push(shape(points(m, m.matrixWorld, T)));
    });
    // Rails, wire and posts of the same fence are deliberately joined.
    const owner = /fence-(wire|post)$/.test(name) ? root.parent : undefined;
    add(name, parts, family, kind, owner);
  }

  function visit(m, family) {
    if (m.userData.batch || (!m.visible && (!m.isMesh || !family))) return;
    family = m.userData.baseFamily ?? family;
    const n = m.name;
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
        (bark.test(c.name) ? t.stems : t.crowns).push(shape(points(c, c.matrixWorld, T)));
      }
      trees.set(m, t);
      return;
    }
    if (m.isGroup && n && !partsOfGate.test(n)) {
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
      (bark.test(m.material.name) ? t.stems : t.crowns).push(shape(points(m, m.matrixWorld, T)));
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
        const part = shape(points(m, matrix, T));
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
              : m.userData.walkSolid
                ? "wall"
                : null;
    if (!kind || /leaves|fronds|tufts|petals/.test(n)) return;
    const matrix = new T.Matrix4();
    for (let i = 0; i < (m.isInstancedMesh ? m.count : 1); i++) {
      if (m.isInstancedMesh) {
        m.getMatrixAt(i, matrix);
        matrix.premultiply(m.matrixWorld);
      } else matrix.copy(m.matrixWorld);
      if (
        (kind === "plant" ||
          (kind === "prop" && !m.userData.walkSolid && m.geometry.attributes.position.count < 2000)) &&
        !m.isInstancedMesh
      ) {
        placed(m, family, kind);
        break;
      }
      const pieces = m.isInstancedMesh ? [null] : components(m.geometry);
      for (const ids of pieces) {
        const b = shape(points(m, matrix, T, ids));
        if (span(b) < 0.025 || (old && span(b) > 5)) continue;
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
          gate ? m.parent : kind === "detail" && !m.isInstancedMesh ? m : undefined,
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
    else if (!stems.some((s) => crowns.some((c) => overlaps(s, c, -0.002))))
      fail("crown", id, "detached, vertical gap " + mm(bottom - top) + " m");
    add(name, stems, family, "tree");
  }
  return { objects, surfaces, trees: trees.size };
}

export function contacts({ objects, surfaces }, T, fail) {
  const ray = new T.Raycaster(new T.Vector3(), new T.Vector3(0, -1, 0));
  let count = 0;
  for (const obj of objects) {
    if (!["tree", "prop", "plant"].includes(obj.kind) && !(obj.kind === "barrier" && /white|pier/.test(obj.id)))
      continue;
    for (const [x, y, z] of obj.feet) {
      // northLanes/coast: intersect the actual triangles under each foot,
      // never the player's analytic floor or a single furniture origin.
      ray.ray.origin.set(x, y + 1, z);
      const hit = ray
        .intersectObjects(surfaces, false)
        .find((h) => Math.abs(h.face.normal.clone().transformDirection(h.object.matrixWorld).y) > 0.5);
      count++;
      if (!hit || y - hit.point.y > 0.04 || hit.point.y > obj.box.top)
        fail(
          "support",
          obj.id + " foot " + [x, y, z].map(mm),
          hit ? mm(y - hit.point.y) + " m over " + hit.object.name : "no rendered floor",
        );
    }
  }
  return count;
}

export function clashes(objects, fail) {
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
      if (a.kind === "generated" && b.kind === "generated") continue;
      if (a.kind === "wall" && b.kind === "wall") continue;
      if ((a.kind === "detail" && b.kind === "wall") || (b.kind === "detail" && a.kind === "wall")) continue;
      if (!a.parts.some((p) => b.parts.some((q) => overlaps(p, q)))) continue;
      fail("overlap", [a.id, b.id].sort().join(" + "), "intersecting footprints and heights");
    }
  }
}
