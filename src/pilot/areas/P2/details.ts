import { streetLanterns } from "../../../../data/street_lanterns";
import { buildSeawardLamp } from "../../../dali-car-park-details";
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { hedge } from "../../../../data/main_pool_lawn.json";
import { crossing } from "../../../../data/barraka_frontage.json";
import { seawardEnd } from "../../../../data/dali_car_park_details.json";
import { inheritStreetLanterns } from "../../scene/streetLanterns";
import { mouth } from "../../../../data/picasso_beach_lane.json";
import { paseoDetailStation } from "../../../paseo-details";
import { paseoWallFace } from "../../../paseo-wall";
import { routeClearance } from "../../../route-clearance";
import { offsetLine, surfaceGeometry } from "../../../smooth-path";
import { tallPalm } from "../../../spiky-trees";
import type { Skeleton, Vec2 } from "../../../types";

type Level = (x: number, z: number) => number;
export function addDetails(
  group: THREE.Group,
  map: Skeleton,
  floor: Level,
  inland: Level,
) {
  lawnShower(group, inland);
  const posts: Vec2[] = [];
  const clear = [
    {
      id: "paseo",
      name: "Paseo",
      width: 2.2,
      points: offsetLine(paseoWallFace, -1.9),
    },
  ];
  const white = new THREE.MeshStandardMaterial({ color: 0xf9f6ec });
  const dark = new THREE.MeshStandardMaterial({ color: 0x333632 });
  const box = (w: number, h: number, d: number, mat: THREE.Material) =>
    new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
  for (const f of streetLanterns.modern.features) {
    const { x, z, tx, tz } = paseoDetailStation(f.along[0], f.inland);
    const part = new THREE.Group();
    part.name = f.id;
    part.position.set(x, floor(x, z), z);
    part.rotation.y = -Math.atan2(tz, tx);
    if (f.kind === "lamp") {
      if (!routeClearance(clear, x, z, 0.49)) continue;
      const tube = new THREE.Mesh(
        new THREE.CylinderGeometry(0.045, 0.055, f.height, 12),
        white,
      );
      tube.position.y = f.height! / 2;
      const base = box(0.26, 0.03, 0.26, white);
      base.position.y = 0.015;
      const head = box(0.32, 0.04, 0.65, white);
      head.position.set(0, f.height, 0.125);
      const led = box(0.2, 0.05, 0.5, dark);
      led.position.set(0, f.height! - 0.04, 0.125);
      part.add(base, tube, head, led);
      posts.push([x, z]);
    } else if (f.kind === "cover") {
      part.add(box(f.width, 0.012, f.width, dark));
    } else {
      const cloth = f.kind === "cloth";
      const mat = new THREE.MeshStandardMaterial({
        color: cloth ? 0x42655b : 0x495c31,
      });
      for (let s = f.along[0]; s < f.along[1]; s += 0.5) {
        const p = paseoDetailStation(s + 0.25, f.inland);
        const section = box(0.505, f.height!, f.width, mat);
        const rear = paseoDetailStation(s + 0.25, 0.65);
        section.position.set(
          p.x,
          inland(rear.x, rear.z) + f.height! / 2 + (cloth ? 0.12 : 0),
          p.z,
        );
        section.rotation.y = -Math.atan2(p.tz, p.tx);
        section.castShadow = section.receiveShadow = true;
        group.add(section);
      }
      continue;
    }
    part.traverse((o) => {
      o.castShadow = o.receiveShadow = true;
    });
    group.add(part);
  }
  // The Dalí turning head is a flat fixture, distinct from the lane lantern.
  const light = streetLanterns.modern.seaward;
  const [lx, lz] = light.at;
  if (inheritStreetLanterns && routeClearance(clear, lx, lz, 0.49)) {
    const lamp = buildSeawardLamp(light.height);
    lamp.name = "dali-seaward-lamp";
    lamp.position.set(lx, floor(lx, lz), lz);
    lamp.rotation.y = THREE.MathUtils.degToRad(light.yawDeg);
    group.add(lamp);
  }
  seawardEnd.coastalPalms.forEach(({ id, at, scale }, i) => {
    const [x, z] = at;
    if (!routeClearance(clear, x, z, 0.3)) return;
    const palm = tallPalm({ height: 7 * scale, seed: 2281 + i });
    palm.name = id;
    palm.position.set(x, inland(x, z), z);
    group.add(palm);
  });

  // Drape the paint and grate on the actual triangles, keeping collision flush.
  function stripe(
    centre: number[],
    angle: number,
    length: number,
    width: number,
    offset: number,
    color: number,
  ) {
    const u = Math.cos(angle),
      v = Math.sin(angle);
    const ring = [
      [-1, -1],
      [1, -1],
      [1, 1],
      [-1, 1],
    ].map(([i, j]): Vec2 => {
      const a = (i * length) / 2,
        b = offset + (j * width) / 2;
      return [centre[0] + u * a - v * b, centre[1] + v * a + u * b];
    });
    const mesh = new THREE.Mesh(
      surfaceGeometry([[ring]], floor, 0.009, width > 1 ? 5 : 3),
      new THREE.MeshStandardMaterial({
        color,
        polygonOffset: true,
        polygonOffsetFactor: -1,
        polygonOffsetUnits: -1,
      }),
    );
    mesh.receiveShadow = true;
    group.add(mesh);
  }
  const pitch = crossing.width / crossing.bars;
  for (let i = 0; i < crossing.bars; i++)
    stripe(
      crossing.at,
      Math.atan2(crossing.along[1], crossing.along[0]),
      crossing.depth,
      pitch * 0.98,
      (i + 0.5) * pitch - crossing.width / 2,
      i % 2 ? 0xb0433d : 0xf9f3e7,
    );
  const [a, b] = map.streets
    .find((s) => s.id === "picasso-beach-lane")!
    .points!.slice(-2);
  const g = mouth.grate;
  stripe(
    g.centre,
    Math.atan2(b[1] - a[1], b[0] - a[0]),
    g.width,
    g.length,
    0,
    0x444440,
  );
  const [x, z] = mouth.bollard;
  const blue = new THREE.MeshStandardMaterial({ color: 0x1558bb });
  for (let i = 0; i < 5; i++) {
    const band = new THREE.Mesh(
      new THREE.CylinderGeometry(0.1, 0.1, 0.16, 16),
      i % 2 ? white : blue,
    );
    band.position.set(x, floor(x, z) + 0.08 + i * 0.16, z);
    band.castShadow = true;
    group.add(band);
  }
  posts.push([x, z]);
  return posts;
}

// Main Pool's lawn shower, IMG_2759/2761. Keep the Base centre and yaw.
// The shared Base builder also adds walls, shop and deck, already owned here.
function lawnShower(group: THREE.Group, inland: Level) {
  const [x, z] = hedge.shower;
  const yaw = THREE.MathUtils.degToRad(hedge.showerFacing);
  const fence = group.getObjectByName("seafront-fence")!;
  fence.updateWorldMatrix(true, true);
  // Measure the cap at the riser, on the wall side of the panel. The coast
  // wall follows the paseo and has a different datum from the lawn.
  const foot = inland(x, z);
  const down = new THREE.Raycaster(
    new THREE.Vector3(x - Math.sin(yaw) * 0.08, foot + 3, z - Math.cos(yaw) * 0.08),
    new THREE.Vector3(0, -1, 0),
  );
  const cap = down.intersectObject(fence)[0]?.point.y;
  if (cap === undefined) return;
  const height = cap - foot;
  const shower = new THREE.Group();
  shower.name = "lawn-sea-hedge";
  shower.userData.evidence = "estimated";
  shower.position.set(x, foot, z);
  shower.rotation.y = yaw;
  group.add(shower);

  // Adapt Base's grey-green palette to the dark single-course frame. The
  // bottom beds into the lawn through both states of the aerial backing.
  const canvas = document.createElement("canvas");
  const columns = 16, rows = Math.round(height * columns / 0.9);
  canvas.width = columns * 16;
  canvas.height = rows * 16;
  const g = canvas.getContext("2d")!;
  g.fillStyle = "#d8d8d2";
  g.fillRect(0, 0, canvas.width, canvas.height);
  const tones = ["#8f948e", "#9da19a", "#868b86", "#a7aaa3", "#7f847f"];
  for (let j = 0; j < rows; j++) {
    for (let i = 0; i < columns; i++) {
      const border = !j || !i || i === columns - 1;
      g.fillStyle = border ? "#293034" : tones[(i * i + 3 * j + i * j) % tones.length];
      g.fillRect(i * 16, j * 16, 15, 15);
    }
  }
  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  const panel = new THREE.Mesh(
    new THREE.BoxGeometry(0.9, height - 0.02, 0.04),
    new THREE.MeshStandardMaterial({ map, roughness: 0.55 }),
  );
  panel.name = "lawn-shower-panel";
  panel.position.y = height / 2 - 0.06;
  panel.castShadow = panel.receiveShadow = true;
  shower.add(panel);

  // Only the pipe above the cap is exposed. Two round fittings sit against
  // the mosaic. Leave the grated foot (3077) until the path has support.
  const pipe = (radius: number, length: number) =>
    new THREE.CylinderGeometry(radius, radius, length, 16);
  const pieces = [
    pipe(0.034, 0.02).translate(0, height + 0.008, -0.08),
    pipe(0.0175, 0.24).translate(0, height + 0.115, -0.08),
    pipe(0.0175, 0.44).rotateX(Math.PI / 2).translate(0, height + 0.22, 0.14),
    pipe(0.0175, 0.075).translate(0, height + 0.19, 0.36),
    new THREE.CylinderGeometry(0.045, 0.09, 0.065, 20).translate(0, height + 0.13, 0.36),
  ];
  for (const y of [1.05, 0.34]) {
    pieces.push(
      pipe(0.047, 0.018).rotateX(Math.PI / 2).translate(0, y, 0.028),
      pipe(0.024, 0.06).rotateX(Math.PI / 2).translate(0, y, 0.065),
    );
  }
  const metal = new THREE.Mesh(
    mergeGeometries(pieces),
    new THREE.MeshStandardMaterial({ color: 0xd5d8dc, metalness: 0.65, roughness: 0.25 }),
  );
  metal.name = "lawn-shower";
  metal.castShadow = metal.receiveShadow = true;
  shower.add(metal);
}
