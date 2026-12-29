import * as THREE from "three";
import {
  addBarrakaBoardwalk,
  barrakaAccess,
  barrakaSections,
} from "../../../barraka-boardwalk";
import {
  addBarrakaFacade,
  barrakaLowerHead,
  barrakaWallHeight,
  BARRAKA_BUILDING,
} from "../../../barraka-facade";

import { addBeachVerge } from "../../../beach-verge";
import { centroid, closestOnSegment } from "../../../geom";
import type { Seafront, Vec2 } from "../../../types";

type Level = (x: number, z: number) => number;

function restaurant(stage: THREE.Scene, sf: Seafront, sand: Level) {
  const { ring } = sf.restaurant,
    c = centroid(ring),
    base = sand(c.x, c.z);
  // Keep the registry footprint and level parapet. Sink only the foundation.
  const shape = new THREE.Shape(ring.map(([x, z]) => new THREE.Vector2(x, -z)));
  const shell = (bottom: number, top: number, color: number) => {
    const mesh = new THREE.Mesh(
      new THREE.ExtrudeGeometry(shape, {
        depth: top - bottom,
        bevelEnabled: false,
      }).rotateX(-Math.PI / 2),
      new THREE.MeshStandardMaterial({ color }),
    );
    mesh.position.y = base + bottom;
    mesh.castShadow = mesh.receiveShadow = true;
    stage.add(mesh);
    return mesh;
  };
  shell(barrakaLowerHead, barrakaWallHeight, 0xf4f1ea).name = BARRAKA_BUILDING;
  shell(-1, 0.03, 0xada396);
  addBarrakaFacade(stage, ring, base);
  const face = stage.getObjectByName("barraka-facade")!;
  // The reference assumes a separate dining deck. Leave off furniture outside this route.
  for (const o of face.children.slice()) {
    if (
      o.name.startsWith("barraka-seat-") ||
      o.name === "barraka-lower-room" ||
      o.name === "barraka-lower-floor"
    )
      face.remove(o);
    if (o.name === "barraka-glazing") {
      const mat = (o as THREE.Mesh).material as THREE.MeshStandardMaterial;
      mat.transparent = false;
      mat.opacity = 1;
    }
  }
  // IMG_2618, square on: three triplets and two slots, unlike the shared six-window proxy.
  const door = face.getObjectByName("barraka-door")!;
  const jamb = new THREE.Mesh(
    new THREE.BoxGeometry(1.12, 2.62, 0.2),
    new THREE.MeshStandardMaterial({ color: 0xf4f1ea }),
  );
  jamb.position.y = 1.27;
  jamb.rotation.copy(door.rotation);
  const window = face.getObjectByName("barraka-ne-window")!;
  for (const o of face.children.slice())
    if (o.name === window.name) face.remove(o);
  const [x, z] = ring[1],
    dx = ring[3][0] - x,
    dz = ring[3][1] - z,
    len = Math.hypot(dx, dz);
  function station(o: THREE.Object3D, s: number, out: number) {
    o.position.x = x + (dx * s + dz * out) / len;
    o.position.z = z + (dz * s - dx * out) / len;
    face.add(o);
  }
  station(jamb, 3.9, 0);
  for (const s of [2.1, 3.15, 4.2, 6, 7.05, 8.1, 9.9, 10.95, 12]) {
    const pane = window.clone();
    pane.scale.x = 0.79;
    station(pane, s, 0.05);
  }
  station(face.getObjectByName("barraka-louvre")!, 5.55, 0.07);
  const slot = face.getObjectByName("barraka-slot-vent")!;
  station(slot, 7.05, 0.06);
  station(slot.clone(), 11.2, 0.06);
}

export function addBeach(stage: THREE.Scene, sf: Seafront, seaY: Level) {
  // The coarse sand grid differs from the analytic survey near Picasso.
  // Reuse local triangles for collision and for seating each plank on the slope.
  const beach = stage.getObjectByName("barraka-beach-sand") as THREE.Mesh;
  const positions = beach.geometry.attributes.position,
    index = beach.geometry.index!;
  const selected: number[] = [];
  for (let i = 0; i < index.count; i += 3) {
    const a = index.getX(i),
      x = positions.getX(a),
      z = positions.getZ(a);
    if (x > 23 && x < 53 && z > 90 && z < 125)
      selected.push(a, index.getX(i + 1), index.getX(i + 2));
  }
  const local = new THREE.BufferGeometry();
  local.setAttribute("position", positions);
  local.setIndex(selected);
  const floor = new THREE.Mesh(local, beach.material);
  floor.name = beach.name;
  const down = new THREE.Raycaster(
    new THREE.Vector3(),
    new THREE.Vector3(0, -1, 0),
  );
  const sand: Level = (x, z) => {
    down.ray.origin.set(x, 10, z);
    return down.intersectObject(floor, false)[0]?.point.y ?? seaY(x, z) - 0.03;
  };
  const p = sf.paseo.points[64],
    [a, b, c] = barrakaAccess.points;
  // Set the final courses into the sand to keep the exposed lip below 4 cm.
  const recess = (x: number, z: number) =>
    0.032 *
    (1 - THREE.MathUtils.smoothstep(Math.hypot(x - c[0], z - c[1]), 1, 2.5));
  const end: Vec2 = [c[0] + 3.5, c[1] + 4];
  stage.userData.protectedRoutes = [
    barrakaAccess,
    {
      id: "paseo",
      name: "Paseo",
      width: sf.paseo.width,
      points: sf.paseo.points,
    },
  ];
  restaurant(stage, sf, sand);
  addBeachVerge(stage, seaY);
  // Leave the disputed lounge row out (check_barraka_frontage.py). P2 owns the crossing.
  addBarrakaBoardwalk(stage, (x, z) => sand(x, z) - recess(x, z));
  stage.getObjectByName("barraka-barbecue-fire")?.removeFromParent(); // animated sprites need a separate render pass
  const boards = stage.getObjectByName("barraka-boardwalk")!;
  const surfaces: THREE.Mesh[] = [floor];
  const planter = boards.getObjectByName("barraka-sign-planter")!;
  const foot = new THREE.Mesh(
    new THREE.BoxGeometry(2, 0.3, 0.64),
    new THREE.MeshStandardMaterial({ color: 0xe5dfcd }),
  );
  foot.position.set(0, -0.1, 0.26);
  planter.add(foot);
  const tray = new THREE.Mesh(
    new THREE.BoxGeometry(2.05, 0.18, 0.32),
    foot.material,
  );
  tray.position.set(0, 1.18, -0.04);
  planter.add(tray);
  // Give each course a continuous solid backing below the 14 mm seams.
  function slab(name: string, ring: Vec2[], height: Level, color: number) {
    const shape = new THREE.Shape(
      ring.map(([x, z]) => new THREE.Vector2(x, -z)),
    );
    const g = new THREE.ExtrudeGeometry(shape, {
      depth: 0.16,
      bevelEnabled: false,
    }).rotateX(-Math.PI / 2);
    const pos = g.attributes.position;
    for (let i = 0; i < pos.count; i++)
      pos.setY(i, pos.getY(i) - 0.16 + height(pos.getX(i), pos.getZ(i)));
    g.computeVertexNormals();
    const mesh = new THREE.Mesh(
      g,
      new THREE.MeshStandardMaterial({ color, roughness: 1 }),
    );
    mesh.name = name;
    mesh.receiveShadow = true;
    stage.add(mesh);
    surfaces.push(mesh);
  }
  const [first, last] = barrakaSections();
  for (const s of [first, last]) {
    const n = Math.ceil(Math.hypot(s.a[0] - s.b[0], s.a[1] - s.b[1]) / 0.23);
    const at = (start: Vec2, end: Vec2, i: number): Vec2 => [
      start[0] + ((end[0] - start[0]) * i) / n,
      start[1] + ((end[1] - start[1]) * i) / n,
    ];
    // At the bend the normals diverge. Carry the backing 28 mm into
    // the next run so the outside corner cannot expose a sliver of sand.
    const stop = (i: number) => i + 1 + (s === first && i === n - 1 ? 0.12 : 0);
    for (let i = 0; i < n; i++)
      slab(
        "aisle-support",
        [
          at(s.left, s.endLeft, i),
          at(s.right, s.endRight, i),
          at(s.right, s.endRight, stop(i)),
          at(s.left, s.endLeft, stop(i)),
        ],
        (x, z) => sand(x, z) + 0.051 - recess(x, z),
        0x665a48,
      );
  }
  // IMG_2616: long exposed wood streaks through worn green paint.
  const grain = document.createElement("canvas");
  grain.width = 512;
  grain.height = 512;
  const ctx = grain.getContext("2d")!;
  ctx.fillStyle = "#81a18c";
  ctx.fillRect(0, 0, 512, 512);

  let seed = 2616;
  const next = () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
  for (let i = 0; i < 5000; i++) {
    ctx.fillStyle = ["#53361e40", "#eed5a455", "#dab18699", "#58847166"][i % 4];
    ctx.fillRect(
      next() * 580 - 68,
      next() * 512,
      next() * 175,
      0.4 + next() * 1.4,
    );
  }
  const paint = new THREE.CanvasTexture(grain);
  paint.colorSpace = THREE.SRGBColorSpace;
  const wood = new THREE.MeshStandardMaterial({
    map: paint,
    side: THREE.DoubleSide,
    roughness: 0.95,
  });
  for (const m of boards.children)
    if (m instanceof THREE.Mesh) {
      surfaces.push(m);
      const row = Math.floor(next() * 12) / 12,
        u = next() * 0.24;
      m.geometry.setAttribute(
        "uv",
        new THREE.Float32BufferAttribute(
          [
            u,
            row,
            u + 0.75,
            row + 0.08,
            u + 0.75,
            row,
            u,
            row,
            u,
            row + 0.08,
            u + 0.75,
            row + 0.08,
          ],
          2,
        ),
      );
      m.material = wood;
    }
  // IMG_2616 shows a timber header meeting the pink paving. The short
  // intervening run is inferred and laps under P2 at the landward end.
  const edge = (side: number, along: number): Vec2 => [
    a[0] + (-6 * side + 5 * along) / Math.sqrt(61),
    a[1] + (5 * side + 6 * along) / Math.sqrt(61),
  ];
  const height: Level = (x, z) => {
    // Blend to the plane of the first full-width plank, not separate
    // samples of the changing crossfall at the two wider paving corners.
    const across = (-(x - a[0]) * 6 + (z - a[1]) * 5) / Math.sqrt(61);
    const along = ((x - a[0]) * 5 + (z - a[1]) * 6) / Math.sqrt(61);
    const target = THREE.MathUtils.lerp(
      sand(...first.right),
      sand(...first.left),
      0.5 + across / barrakaAccess.width,
    );
    return THREE.MathUtils.lerp(
      sand(x, z) + 0.055,
      target + 0.06,
      THREE.MathUtils.smoothstep(along, -1, 0),
    );
  };
  const side = (sign: number, t: number): Vec2 => {
    const [x, z] = edge(sign * 1.05, -0.1);
    return [
      THREE.MathUtils.lerp(p[0] - sign, x, t),
      THREE.MathUtils.lerp(p[1] + sign * 0.5, z, t),
    ];
  };
  for (let i = 0; i < 12; i++)
    slab(
      "barraka-apron",
      [
        side(1, i / 12),
        side(-1, i / 12),
        side(-1, (i + 1) / 12),
        side(1, (i + 1) / 12),
      ],
      height,
      0xc98f84,
    );
  slab(
    "aisle-header",
    [edge(1.05, -0.1), edge(-1.05, -0.1), edge(-1.05, 0.012), edge(1.05, 0.012)],
    height,
    0x967450,
  );
  const near = (x: number, z: number, u: Vec2, v: Vec2) =>
    closestOnSegment(x, z, ...u, ...v).d;
  const walkable = (x: number, z: number) =>
    x > 27 &&
    z > 95 &&
    (near(x, z, p, a) < 0.78 ||
      near(x, z, a, b) < 0.72 ||
      near(x, z, b, c) < 0.72 ||
      near(x, z, c, end) < 1.35);
  // The sign stands off the boardwalk. Its box includes the projecting
  // planter foot as well as the lettered upright.
  const sign = new THREE.Box3().setFromObject(planter).expandByScalar(0.2);
  const reserved = (x: number, z: number) =>
    x >= sign.min.x && x <= sign.max.x && z >= sign.min.z && z <= sign.max.z;
  return { surfaces, walkable, reserved };
}
