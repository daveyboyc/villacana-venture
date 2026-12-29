// Evaluated in the unbatched Inspect page. Preserve hidden and far-LOD pieces as observations.
export function scanBase(options) {
  const scene = window.villacanaScene ?? window.__pilot.world.group;
  if (!options?.offset) scene.updateMatrixWorld(true);
  const local = scene.matrix.clone(), world = scene.matrix.clone();
  const round = n => Math.round(n * 1000) / 1000;
  const groups = [], skipped = [];
  // V2 pulls bounded chunks so millions of instance matrices never form one protocol message.
  const trace = window.__inventory;
  let total = 0, next = options?.offset || 0;
  if (options && !next) {
    window.inventoryMeshes = [];
    scene.traverse(o => { if (o.geometry) window.inventoryMeshes.push(o); });
  }
  function inspect(o) {
    if (!o.geometry) return;
    const path = [];
    let visible = true, producer;
    for (let p = o; p; p = p.parent) {
      if (trace) producer ??= trace.origins.get(p);
      if (p.name) path.unshift(p.name);
      visible &&= p.visible;
    }
    const meta = options ? {
      producer, plantRoot: /-(leaves|stalks)(-|$)/.test(name) ? o.parent.matrixWorld.elements.map(round) : undefined,
      sprite: o.userData.spriteKind, source: o.userData.source, sourceId: o.userData.sourceId,
      partId: o.userData.partId, owner: o.userData.owner, evidence: o.userData.evidence,
      confidence: o.userData.confidence, line: o.isLine,
    } : {};
    const geometry = o.geometry;
    const count = o.isInstancedMesh ? o.count : 1;
    const name = path.join('/') || geometry.type;
    if (!geometry.attributes.position?.count || !count) {
      skipped.push({ ...meta, name, reason: count ? 'empty geometry' : 'empty instancer' });
      return;
    }
    if (!geometry.boundingBox) geometry.computeBoundingBox();
    const box = geometry.boundingBox.clone();
    const parts = [];
    for (let i = 0; i < count; i++) {
      if (o.isInstancedMesh) {
        o.getMatrixAt(i, local);
        world.multiplyMatrices(o.matrixWorld, local);
      } else world.copy(o.matrixWorld);
      box.copy(geometry.boundingBox).applyMatrix4(world);
      const bounds = [...box.min.toArray(), ...box.max.toArray()].map(round);
      if (!bounds.every(Number.isFinite)) {
        skipped.push({ ...meta, name, index: i, reason: 'non-finite bounds' });
        continue;
      }
      if (options) {
        const matrix = world.elements.map(n => Math.round(n * 1e6) / 1e6);
        parts.push({bounds, matrix, slot:o.slots?.[i], anchor:o.anchors?.[i], tag:o.userData.partIds?.[i]});
      } else parts.push(bounds);
    }
    const materials = [].concat(o.material).map(m => [
      m.type, m.name, m.color?.getHexString(), m.map?.name || (m.map && 'texture')
    ].filter(Boolean).join(':'));
    groups.push({ ...meta, name, visible, materials, parts, kind: o.type, instanced: !!o.isInstancedMesh,
      shape: geometry.type, vertices: geometry.attributes.position.count });
  }
  if (options) {
    while (next < window.inventoryMeshes.length && total < 20000) {
      const o = window.inventoryMeshes[next++];
      inspect(o);
      total += o.isInstancedMesh ? o.count : 1;
    }
    return JSON.stringify({groups, skipped, next: next < window.inventoryMeshes.length ? next : null});
  }
  scene.traverse(inspect);
  // Transfer as text to avoid the protocol's recursive per-number wrapper on a whole resort.
  return JSON.stringify({ groups, skipped });
}
