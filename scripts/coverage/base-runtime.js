// Evaluated in the unbatched Inspect page. Preserve hidden and far-LOD pieces as observations.
export function scanBase() {
  const scene = window.villacanaScene;
  scene.updateMatrixWorld(true);
  const local = scene.matrix.clone(), world = scene.matrix.clone();
  const round = n => Math.round(n * 1000) / 1000;
  const groups = [], skipped = [];
  scene.traverse(o => {
    if (!o.geometry) return;
    const path = [];
    let visible = true;
    for (let p = o; p; p = p.parent) {
      if (p.name) path.unshift(p.name);
      visible &&= p.visible;
    }
    const geometry = o.geometry;
    const count = o.isInstancedMesh ? o.count : 1;
    const name = path.join('/') || geometry.type;
    if (!geometry.attributes.position?.count || !count) {
      skipped.push({ name, reason: count ? 'empty geometry' : 'empty instancer' });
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
        skipped.push({ name, index: i, reason: 'non-finite bounds' });
        continue;
      }
      parts.push(bounds);
    }
    const materials = [].concat(o.material).map(m => [
      m.type, m.name, m.color?.getHexString(), m.map?.name || (m.map && 'texture')
    ].filter(Boolean).join(':'));
    groups.push({ name, visible, materials, parts, kind: o.type, instanced: !!o.isInstancedMesh,
      shape: geometry.type, vertices: geometry.attributes.position.count });
  });
  // Transfer as text to avoid the protocol's recursive per-number wrapper on a whole resort.
  return JSON.stringify({ groups, skipped });
}
