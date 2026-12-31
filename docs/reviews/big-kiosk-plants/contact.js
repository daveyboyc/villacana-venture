// Paste into the console of a P2E test session. Changes the test camera.
// Each row lists name, position, vertices, min and max Y, root samples, deepest contact,
// maximum penetration past both wall planes (negative is clear), support and support Y.
(async () => {
  const { scene, world, player } = window.__pilot;
  const T = await import("/node_modules/three/build/three.module.js");
  const result = [];
  for (const [x, z] of [
    [-9, 126],
    [-6.7, 132],
  ]) {
    player.teleport(x, z, 200, -8);
    __pilot.updateSections(true);
    scene.updateMatrixWorld(true);
    let ms = [];
    scene.traverseVisible((o) => {
      if (o.isMesh && o.material.visible !== false) ms.push(o);
    });
    const beds = [];
    scene.traverseVisible((o) => {
      if (o.name === "lawn-white-rooms") beds.push(o);
    });
    if (beds.length !== 1) throw Error("beds " + beds.length);
    let rows = [];
    for (const plant of beds[0].children) {
      let r = new T.Raycaster(),
        q = new T.Vector3(),
        v = new T.Matrix4(),
        m = new T.Matrix4(),
        n = 0,
        min = 1e4,
        max = -1e4,
        feet = 0,
        wall = -100,
        deep = 100;
      const turf = ms.find((o) => o.name === "main-deck-surround");
      plant.traverseVisible((o) => {
        if (!o.isMesh) return;
        const pos = o.geometry.attributes.position;
        for (let b = 0; b < (o.isInstancedMesh ? o.count : 1); b++) {
          m.copy(o.matrixWorld);
          if (o.isInstancedMesh) {
            o.getMatrixAt(b, v);
            m.multiply(v);
          }
          for (let i = 0; i < pos.count; i++) {
            q.fromBufferAttribute(pos, i).applyMatrix4(m);
            n++;
            wall = Math.max(
              wall,
              q.z -
                128.88 -
                Math.max(
                  (-2.4 / 4.43) * (q.x + 11.58),
                  (3.72 / 2.47) * (q.x + 11.58),
                ),
            );
            min = Math.min(min, q.y);
            max = Math.max(max, q.y);
            if (q.y < plant.position.y + 0.055) {
              r.ray.origin.set(q.x, 5, q.z);
              r.ray.direction.set(0, -1, 0);
              const g = r.intersectObject(turf, false)[0];
              if (!g) throw Error("missing turf");
              deep = Math.min(deep, q.y - g.point.y);
              feet++;
            }
          }
        }
      });
      r.ray.origin.set(plant.position.x, 5, plant.position.z);
      r.ray.direction.set(0, -1, 0);
      const top = r.intersectObjects(
        ms.filter(
          (o) => !plant.getObjectById(o.id) && !beds[0].getObjectById(o.id),
        ),
        false,
      )[0];
      rows.push([
        plant.name,
        plant.position.toArray(),
        n,
        min,
        max,
        feet,
        deep,
        wall,
        top.object.name,
        top.point.y,
      ]);
    }
    if (
      rows.length !== 2 ||
      rows.some(
        (row) =>
          row[5] === 0 ||
          row[6] >= 0 ||
          row[7] >= 0 ||
          row[8] !== "main-deck-surround",
      )
    )
      throw Error(JSON.stringify(rows));
    result.push([world.onBase(x, z), rows]);
  }
  return result;
})();
