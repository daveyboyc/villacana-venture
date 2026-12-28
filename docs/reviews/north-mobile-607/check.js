// Run in the console on /afterlight?cam=NP7&q=performance once the scene loads.
// Test actual merged vertices independently of the culler's bounding boxes.
(() => {
  const { scene, camera } = window.__pilot;
  const view = camera.clone();
  const clip = view.projectionMatrix.clone();
  const point = view.position.clone();
  for (const name of ["trunks", "foliage-cores"]) {
    const mesh = scene.getObjectByName("foliage").getObjectByName(name);
    const { index, attributes, drawRange } = mesh.geometry;
    const positions = attributes.position;
    const codes = new Uint8Array(positions.count);
    function checkFull() {
      if (drawRange.start || drawRange.count < index.count) throw Error("Stale range on " + name);
    }
    let skipped = 0;
    checkFull();
    try {
      for (let j = 0; j < 24; j++) {
        view.rotation.set(-.19 + .15 * (j % 3), j * Math.PI / 12, 0, "YXZ");
        view.aspect = j % 2 ? 390 / 844 : 1024 / 458;
        view.updateProjectionMatrix();
        view.updateMatrixWorld();
        mesh.onBeforeRender(null, scene, view);
        const { start, count } = drawRange;
        if (start % 3 || count % 3 || start < 0 || count < 0 || start + count > index.count)
          throw Error("Invalid range on " + name);
        clip.multiplyMatrices(view.projectionMatrix, view.matrixWorldInverse).multiply(mesh.matrixWorld);
        for (let i = 0; i < positions.count; i++) {
          point.fromBufferAttribute(positions, i);
          const a = clip.elements;
          const w = a[3]*point.x + a[7]*point.y + a[11]*point.z + a[15];
          const { x, y, z } = point.applyMatrix4(clip).multiplyScalar(w);
          codes[i] = (x < -w) | ((x > w) << 1) | ((y < -w) << 2) |
            ((y > w) << 3) | ((z < -w) << 4) | ((z > w) << 5);
        }
        // A skipped triangle must have all three vertices outside a common plane.
        const ids = index.array;
        for (let i = 0; i < ids.length; i += 3) {
          if (i >= start && i < start + count) continue;
          if (!(codes[ids[i]] & codes[ids[i+1]] & codes[ids[i+2]]))
            throw Error(`Possible visible triangle in ${name} at index ${i}, view ${j}`);
          skipped++;
        }
        if (j % 2) mesh.onBeforeShadow();
        else mesh.onAfterRender();
        checkFull();
      }
    } finally {
      mesh.geometry.setDrawRange(0, index.count);
    }
    if (!skipped) throw Error("No culling exercised on " + name);
    console.log(name, skipped, "skipped triangles checked across 24 views");
  }
})();
