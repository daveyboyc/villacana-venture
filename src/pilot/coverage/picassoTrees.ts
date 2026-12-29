import { InstancedMesh, Matrix4, Mesh, MeshStandardMaterial, Quaternion, Vector3, type Scene } from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { asset } from "../../asset";
import { x3Y } from "../areas/X3/plan";
import { skyFill } from "./picasso";

/** Trunks start below X3's soil, which lies 0.1 m under x3Y and dips to 0.35 m along the hedge. */
export const ROOT = -0.38;

/**
 * The garden east of Calle Pintor Picasso's cypress hedge: x, z, scale, yaw. Base grows these from the
 * aerial's planting cover at run time (slice-ground.ts) and from data/backdrop.json. The list is Base's
 * finished scene read back, because the pilot does not load the cover image. Left out are those within
 * 1.5 m of the hedge or 2.5 m of a tree X3 already draws, so nothing stands twice.
 */
export const trees: Record<string, [number, number, number, number][]> = {
  broadleaf: [
    [-70.8, -67.9, 1.49, 0.1], [-66.6, -55.34, 1.008, 2.19], [-63.89, -57.83, 0.793, 0.02], [-64.02, -55.28, 0.861, 1.79],
    [-62.96, -51.06, 0.929, 1.16], [-64.09, -42.21, 1.029, 2.56], [-60.34, -60.41, 0.938, 1.79], [-59.83, -59.12, 1.04, 0.32],
    [-61.12, -54.36, 0.891, 3.07], [-60.4, -39.78, 0.966, 0.95], [-58.98, -36.89, 0.897, 2.52], [-59.02, -33.3, 1.24, 1.07],
    [-58.26, -60.92, 1.188, 2.87], [-57.55, -56.99, 0.816, 2.38], [-56.9, -55.41, 1.106, 3.02], [-57.2, -40.01, 0.864, 2.78],
    [-57.95, -34.08, 0.926, 3], [-52.3, -56.07, 1.163, 1.09], [-52.62, -55.07, 1.028, 0.74], [-53.4, -50.72, 0.972, 1.07],
    [-54.76, -28.99, 1.145, 0.86], [-52.9, -26.22, 1.184, 3.07], [-49.37, -34.64, 0.88, 0.12], [-49.67, -32.26, 0.81, 0.99],
    [-48.34, -30.22, 0.933, 2.13], [-48.73, -18.36, 0.844, 2.5], [-47.56, -37.31, 0.764, 2.45], [-46.36, -32.07, 0.905, 1.65],
    [-46.38, -29.06, 0.93, 0.17], [-45.51, -22.95, 0.968, 0.7], [-44.92, -19.67, 1.043, 0.73], [-46.95, -15.64, 0.8, 0.87],
    [-45.7, -10.5, 1.007, 2.41], [-41.36, -31.49, 1.069, 0.38], [-41.41, -28.91, 0.845, 2.65], [-43.99, -24.39, 0.754, 1.71],
    [-41.49, -23.07, 0.944, 1.49], [-42.92, -16.62, 1.232, 2.83], [-42.43, -13.2, 1.074, 1.59], [-42.75, -10.41, 0.886, 1.44],
    [-38.1, -42.25, 1.179, 2.27], [-38.49, -38.49, 1.163, 2.68], [-37.16, -31.33, 0.773, 0.05], [-38.63, -29.07, 1.222, 2.55],
    [-37.97, -26.81, 0.929, 1.45], [-37.88, -23.04, 1.2, 1.47], [-39.36, -17.05, 1.132, 2.57], [-38.63, -14.69, 0.953, 2.43],
    [-40, -11.22, 1.071, 2.4], [-37.9, -5.85, 1.203, 0.82], [-39.95, -3.62, 0.888, 0.26], [-38.89, -1.64, 1.235, 1.62],
    [-36.61, -29.58, 0.936, 1.41], [-35.57, -23.82, 1.095, 0.26], [-36.75, -22.36, 0.811, 2.63], [-35.33, -16.62, 0.755, 1.42],
    [-35.03, -12.87, 0.828, 2.93], [-35.86, -11.34, 0.93, 1.55], [-35.23, -7.01, 0.982, 0.95], [-33.76, -3.13, 0.792, 0.23],
    [-33.92, 0.04, 0.791, 2.59], [-36.72, 2.48, 0.933, 2.01], [-30.38, -20.53, 0.812, 2.18], [-32.07, -18.18, 1.226, 0.06],
    [-31.44, -14.5, 0.97, 1.59], [-31, -10.86, 0.798, 2.45], [-31.02, -6.45, 1.24, 2.69], [-30.28, -2.26, 1.037, 0.7],
    [-32.01, -1.6, 1.047, 1.23], [-30.47, 4.44, 1.139, 0.23],
  ],
  "umbrella-pine": [[-63.8, -65.9, 1.05, 2.83]],
};

export async function buildPicassoTrees(stage: Scene) {
  const loader = new GLTFLoader(), up = new Vector3(0, 1, 0), m = new Matrix4(), q = new Quaternion();
  await Promise.all(Object.entries(trees).map(async ([kind, places]) => {
    const { scene } = await loader.loadAsync(asset(`/models/trees/${kind}.glb`));
    scene.updateMatrixWorld(true);
    scene.traverse((o) => {
      if (!(o instanceof Mesh) || !(o.material instanceof MeshStandardMaterial)) return;
      o.material.onBeforeCompile = skyFill;
      const mesh = new InstancedMesh(o.geometry, o.material, places.length);
      places.forEach(([x, z, scale, yaw], i) => {
        m.compose(new Vector3(x, x3Y(x, z) + ROOT, z), q.setFromAxisAngle(up, yaw), new Vector3(scale, scale, scale));
        mesh.setMatrixAt(i, m.multiply(o.matrixWorld));
      });
      mesh.computeBoundingSphere();
      mesh.castShadow = mesh.receiveShadow = true;
      mesh.name = `picasso-garden-${o.name}`;
      Object.assign(mesh.userData, { source: "planting cover, data/backdrop.json", confidence: "inferred" });
      stage.add(mesh);
    });
  }));
}
