import { Group, Material, Mesh, Vector3 } from "three";
import { floorRing, terraceEdge } from "../../../raised-terraces";
import { pilotMaterial } from "../../render/materials/common";
import { stoneGLSL } from "../../render/materials/paving";
import { GATE } from "../../scene/site";
import type { Mats } from "../../scene/materials";
import { distToSeg, frameFrom, toLocal, toWorld, type Frame, type P2 } from "../../util/geom";
import { MeshBuilder, type V3 } from "../../util/mesh";
import { wallPanel } from "../../util/solid";
import { rod } from "../W1/forms";
import { arch, archBand, bar, lathe, louvres, plasterPier, plasterWall } from "./forms";
import { dressPatio } from "./details";
import { buildGallery } from "./gallery";
import * as plan from "./plan";
import { apron, bays, floor, furniture, inward, notch, notchFrame, patio, patioFront, pier, planter, skin, stair, stairFrame, table, wallTop, type Bay } from "./plan";

/** Colours of the small painted, clay and cloth pieces: MeshBuilder.seed picks one. */
const TREAD = 0, CLAY = 1, CREAM = 2, SLATS = 3, WHITE = 4, DARK = 5, WRAP = 6;

/** House walls along the patio, handed over by scene/architecture.ts in place of the generated front. */
const claimed: { p: P2; q: P2; height: number }[] = [];
export function claimFront(p: P2, q: P2, height: number): boolean {
  if (!patioFront(p, q)) return false;
  claimed.push({ p, q, height });
  return true;
}

/** Cut the soil against a stair cheek, including where a curved bed meets the flight at an angle.
 * Each bed lies on one side of the flight. Carry its edge 20 mm inside the wall to hide the cut. */
function besideSteps(ring: P2[], frame: Frame, half: number, side: number): P2[] {
  const distance = (p: P2) => side * toLocal(frame, ...p)[1] - half - 0.02;
  const result: P2[] = [];
  for (let i = 0; i < ring.length; i++) {
    const a = ring[i], b = ring[(i + 1) % ring.length], da = distance(a), db = distance(b);
    if (da >= 0) result.push(a);
    if (da * db < 0) {
      const t = da / (da - db);
      result.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]);
    }
  }
  return result;
}

/** The enclosed patio by Calle Elena's north gateway: levels, walls, the house front and what stands on it. */
export function buildGatewayPatio(M: Mats) {
  const group = new Group();
  group.name = "NP1-gateway-patio";
  const white = new MeshBuilder(), stone = new MeshBuilder(), soil = new MeshBuilder();
  const dark = new MeshBuilder(), brown = new MeshBuilder(), glass = new MeshBuilder(), small = new MeshBuilder();

  // 1. Levels. Paving at the foot, the raised floor and the beds behind its walls.
  stone.horizontal(apron, 0.012);
  for (const t of [patio, planter]) stone.horizontal(t.outline, 0.008); // no lawn in the seams at the steps
  stone.horizontal(floorRing(patio), floor);
  const soilSeed = soil.seed;
  soil.seed = 3172; // IMG_3170, shaded earth inside the curved gate planter
  soil.horizontal(besideSteps(planter.outline, stairFrame, stair.width / 2, -1), planter.rise + 0.012);
  soil.seed = soilSeed;
  for (const run of plan.plantedRuns(patio)) {
    const side = inward(patio), t = patio.face.thickness;
    const band = [...plan.moved(run, side * (t - 0.02)), ...plan.moved(run, side * 1.12).reverse()];
    const bed = besideSteps(band, stairFrame, pier.across, 1);
    const bank = Math.sign(toLocal(notchFrame, ...run[0])[1]);
    soil.horizontal(besideSteps(bed, notchFrame, notch.width / 2, bank), floor + 0.012);
  }
  const slab = 0.055;
  white.seed = 3171; // stair render
  steps(stairFrame, stair.stair.risers, stair.stair.tread, stair.width, 0);
  steps(notchFrame, notch.risers, notch.tread, notch.width, 0.01);

  white.seed = 3170; // planter render
  // 2. Low walls: each run of faces is one plastered body, then the rounded pier and the plain ends.
  for (const t of [patio, planter]) for (const run of faceRuns(t)) {
    // Finish the wall inside the round pier, not at the inner edge of its crown.
    if (t === patio && Math.hypot(run[0][0] - t.outline[1][0], run[0][1] - t.outline[1][1]) < 0.001)
      run[0] = toWorld(stairFrame, 0.025, pier.across);
    plasterWall(white, run, t.face.thickness, -0.03, wallTop(t), inward(t));
  }
  {
    // IMG_3170: a low, round-topped stop. Keep the registered footprint and
    // round off the leading shoulder in elevation as well as in plan.
    const { r, across, front, back } = pier, centre = front + r, top = wallTop(patio);
    const at = (s: number, c: number) => toWorld(stairFrame, s, across + c);
    const start = white.vertexCount;
    const ring = Array.from({ length: 17 }, (_, k) => at(centre - r * Math.sin(k * Math.PI / 16), -r * Math.cos(k * Math.PI / 16)));
    plasterPier(white, [...ring, at(back, r), at(back, -r)], -0.03, top);
    // Curve the nose down by a quarter ellipse. Transform normals by the
    // inverse transpose of the same shear, leaving the buried base alone.
    for (let i = 3 * start; i < white.pos.length; i += 3) {
      const s = toLocal(stairFrame, white.pos[i], white.pos[i + 2])[0];
      if (s >= centre || white.pos[i + 1] < 0) continue;
      const t = Math.min(1, (centre - s) / r), h = Math.sqrt(1 - t * t);
      white.pos[i + 1] -= r * (1 - h);
      const n = new Vector3(white.nor[i], white.nor[i + 1], white.nor[i + 2]);
      const slope = t / Math.max(h, 0.01);
      n.set(n.x - slope * n.y * stairFrame.ax, n.y, n.z - slope * n.y * stairFrame.az).normalize();
      white.nor[i] = n.x; white.nor[i + 1] = n.y; white.nor[i + 2] = n.z;
    }
  }
  // IMG_3167. Continue only the visible bed. Close its soil sides without claiming a courtyard return.
  {
    const bed = plan.westBed;
    const [a,b,c,d] = bed.outline;
    const t = bed.face.thickness;
    plasterWall(white, [a,b], t, -0.03, wallTop(bed), inward(bed));
    const inner = plan.moved([a,b], inward(bed) * (t - 0.02));
    const top = bed.rise + 0.012;
    soil.horizontal([...inner,c,d], top);
    for (const [u,v] of [[inner[1],c],[c,d],[d,inner[0]]])
      white.quad([u[0],-0.03,u[1]], [v[0],-0.03,v[1]], [v[0],top,v[1]], [u[0],top,u[1]]);
  }
  // The west end beyond the hedge remains unphotographed.
  patio.edges.forEach((e, i) => {
    if (e.kind !== "end" || e.open || i === notch.edge) return;
    const { a, b, n } = terraceEdge(patio, i), t = patio.face.thickness;
    white.obox((a[0] + b[0]) / 2 + (n[0] * t) / 2, (a[1] + b[1]) / 2 + (n[1] * t) / 2, (b[0] - a[0]) / Math.hypot(b[0] - a[0], b[1] - a[1]),
      (b[1] - a[1]) / Math.hypot(b[0] - a[0], b[1] - a[1]), Math.hypot(b[0] - a[0], b[1] - a[1]), t, -0.03, floor - 0.004);
  });

  white.seed = 0;
  // 3. The house front.
  for (const { p, q, height } of claimed)
    if (!plan.galleryFront(p, q) && !bays.some((b) => onBay(b, p) && onBay(b, q))) // run on into the front, so no light shows at the corner
      wallPanel(white, frameFrom(p, [q[0] - p[0], q[1] - p[1]]), 0, 0.2, rect(0, Math.hypot(q[0] - p[0], q[1] - p[1]) + 0.15, -0.02, height));
  bays.forEach(front);
  buildGallery(white, dark, small, CLAY);

  // 4. Furniture.
  for (const f of furniture) stand(f);
  dressPatio(group, white, brown, small, CLAY, DARK);

  /** Solid steps with white risers under thick stone treads whose broken front edges stand a little proud. */
  function steps(f: Frame, risers: number, tread: number, width: number, gap: number) {
    const half = width / 2 - gap, rise = floor / risers, run = (risers - 1) * tread;
    for (let i = 0; i < risers; i++) {
      const a = i * tread, y = rise * (i + 1), last = i === risers - 1;
      const bottom = f === stairFrame && i === 0;
      const back = last ? run + 0.001 : a + tread + 0.02;
      const nose = Array.from({ length: 9 }, (_, k): P2 => [a - 0.022 - 0.012 * Math.sin(k * 2.7 + i * 1.9) - (k % 8 ? 0 : -0.014), -half + (2 * half * k) / 8]);
      if (bottom) {
        // IMG_3170: the lowest stone widens left into the retreating planter.
        // Trace its cheek in the stair frame and turn the outer corner on a
        // provisional 85 mm radius. The centreline and rise do not move.
        const flare: P2[] = [[back, -half], [0.21, -half - 0.055], [0.105, -half - 0.12]];
        for (let j = 0; j <= 6; j++) {
          const angle = (Math.PI * j) / 12;
          flare.push([0.068 - 0.085 * Math.sin(angle), -half - 0.065 - 0.085 * Math.cos(angle)]);
        }
        nose.unshift(...flare);
        // The plaster follows the stone right round the return. Extend a
        // paving infill under the junction with the curved planter.
        const base = [...nose, [back, half] as P2].map(([s, c]) => toWorld(f, s + 0.012, c));
        for (let k = 1; k < base.length; k++) {
          const [x, z] = base[k - 1], [u, v] = base[k];
          white.quad([x,-0.03,z], [u,-0.03,v], [u,y-slab,v], [x,y-slab,z]);
        }
        stone.horizontal([[0.22,-half],[-0.11,-half],[-0.11,-half-0.28],[0.22,-half-0.28]].map(([s,c]) => toWorld(f,s,c)), 0.014);
      } else {
        bar(white, f, a, last ? run + 0.05 : run, -half, half, i ? rise * i - 0.01 : -0.03, y - slab);
      }
      const ring = [...nose, [back, half] as P2, ...(bottom ? [] : [[back, -half] as P2])].map(([s, c]) => toWorld(f, s, c));
      stone.horizontal(ring, y);
      if (bottom) stone.horizontal(ring, y - slab, false);
      for (let k = 0; k < (bottom ? nose.length : nose.length - 1); k++) {
        const [p, q] = [ring[k], ring[k + 1]];
        stone.quad([p[0], y - slab, p[1]], [q[0], y - slab, q[1]], [q[0], y, q[1]], [p[0], y, p[1]]);
        stone.quad([q[0], y - slab, q[1]], [p[0], y - slab, p[1]], [p[0], y, p[1]], [q[0], y, q[1]]);
      }
    }
  }

  function front(bay: Bay, index: number) {
    const { length, door } = bay;
    // A skin of render over the registry wall, just thick enough to cover the end of the side wall's roof.
    const { ax, az, cx, cz, ox, oz } = bay.frame, frame = frameFrom([ox - cx * skin, oz - cz * skin], [ax, az]);
    const wall = claimed.find((c) => onBay(bay, c.p) && onBay(bay, c.q));
    // IMG_3169 shows the plain wall running well above the windows to a flat top. Its height is an estimate,
    // enough to hide the ridge of the pitched roof this area's generated houses carry.
    const top = Math.max((wall?.height ?? 6) + 1.45, 7.4), depth = 0.34;
    // The corner wall runs a little past the bay's own registry edge.
    const from = Math.min(0, ...claimed.filter((c) => onBay(bay, c.p) && onBay(bay, c.q)).map((c) => toLocal(frame, ...c.p)[0]));
    const sill = floor + 3.88, windows = bay.windows.map((w) => ({ ...w, height: 1.36, rise: 0.17 }));
    const openings = windows.map((w) => arch(w.at, sill, w.width, w.height, w.rise));
    let foot = floor, at = 0;
    if (door) {
      at = toLocal(frame, ...door.at)[0];
      foot = floor + (door.step ?? 0);
      openings.push(arch(at, foot, door.width, door.height, door.rise));
    }
    wallPanel(white, frame, 0, depth, rect(from, length, -0.02, top), openings);
    bar(white, frame, from, length, -0.03, depth + 0.02, top, top + 0.05);

    for (const w of windows) {
      const [l, r, spring] = [w.at - w.width / 2, w.at + w.width / 2, sill + w.height - w.rise];
      wallPanel(dark, frame, 0.11, 0.16, arch(w.at, sill, w.width, w.height, w.rise, 0.01));
      for (const [a, b] of [[l, w.at - 0.004], [w.at + 0.004, r]]) louvres(dark, frame, a, b, sill + 0.01, spring + 0.02, 0.07, sill + 0.6);
      small.seed = CLAY;
      bar(small, frame, l - 0.06, r + 0.06, -0.03, 0.1, sill - 0.025, sill);
    }
    // A slim white column stands between the paired windows (IMG_3169).
    if (windows.length === 2) {
      const s = (windows[0].at + windows[1].at) / 2, spot = toWorld(frame, s, 0.015);
      lathe(white, spot, sill, [[0.075, 0], [0.075, 0.05], [0.058, 0.08], [0.054, 1.0], [0.062, 1.03], [0.062, 1.05]], 14);
      bar(white, frame, s - 0.085, s + 0.085, -0.075, 0.03, sill + 1.05, sill + 1.11);
    }
    if (!door) return;

    // One bay's ground floor stands slightly proud under a moulded ledge, with a framed and hooded window over it (IMG_3167).
    const single = windows.length === 1, face = single ? -0.12 : 0;
    const lanterns = door.lanterns.map((x) => at - x); // the data counts to the right as seen from outside
    if (single) {
      const a = Math.min(...lanterns) - 0.2, b = Math.max(...lanterns) + 0.2, w = windows[0];
      wallPanel(white, frame, face, 0, rect(a, b, -0.02, sill - 0.1), [arch(at, foot, door.width, door.height, door.rise)]);
      // IMG_3167. Close every projecting course on the underside, visible from the path.
      // The standard bar has no bottom, leaving the receiver behind it exposed to the sky.
      for (const [y0, y1, out] of [[-0.1, -0.03, 0.1], [-0.16, -0.1, 0.06], [-0.2, -0.16, 0.03], [-0.62, -0.56, 0.07], [-0.68, -0.62, 0.035]])
        wallPanel(white, frame, face - out, 0.004, rect(a - out, b + out, sill + y0, sill + y1));
      const half = w.width / 2, head = sill + w.height;
      wallPanel(white, frame, -0.045, 0, rect(w.at - half - 0.13, w.at + half + 0.13, sill - 0.04, head + 0.52), [arch(w.at, sill, w.width, w.height, w.rise)]);
      for (const [y0, y1, out] of [[0.1, 0.15, 0.05], [0.42, 0.47, 0.04], [0.47, 0.52, 0.08], [0.52, 0.57, 0.12]])
        wallPanel(white, frame, -0.045 - out, 0.004, rect(w.at - half - 0.13 - out, w.at + half + 0.13 + out, head + y0, head + y1));
    }
    if (door.surround) wallPanel(white, frame, -0.04, 0, arch(at, floor, door.width, door.height, door.rise, door.surround), [arch(at, foot, door.width, door.height, door.rise)]);
    // Curved hood in three thin courses (IMG_3169).
    if (door.hood) [[0.05, 0], [0.09, 0.05], [0.13, 0.1]].forEach(([out, up], k) =>
      wallPanel(white, frame, -0.04 - out, 0, archBand(at, foot + door.height + (door.surround ?? 0) + 0.1 + up, door.hood! + k * 0.05, door.rise, k === 2 ? 0.045 : 0.052)));

    const l = at - door.width / 2, r = at + door.width / 2, spring = foot + door.height - door.rise, plane = 0.2;
    if (door.leaves === "louvred") {
      wallPanel(dark, frame, plane, plane + 0.05, arch(at, foot, door.width, door.height, door.rise, 0.01));
      for (let k = 0; k < 4; k++) louvres(dark, frame, l + (door.width * k) / 4 + 0.003, l + (door.width * (k + 1)) / 4 - 0.003, foot + 0.015, spring + 0.02, plane - 0.04, foot + 0.96);
      bar(dark, frame, l, r, plane - 0.045, plane, spring + 0.02, spring + 0.06);
    } else {
      // Two glazed leaves set back under a timber head, the louvred shutters folded open against the sides (IMG_3170).
      wallPanel(glass, frame, plane + 0.06, plane + 0.1, arch(at, foot, door.width, door.height, door.rise, 0.01));
      wallPanel(brown, frame, plane, plane + 0.055, arch(at, foot, door.width, door.height, door.rise, 0.01), [rect(l + 0.08, r - 0.08, foot + 0.005, spring - 0.05)]);
      for (const [a, b] of [[l + 0.08, at - 0.004], [at + 0.004, r - 0.08]]) {
        for (const [p, q] of [[a, a + 0.085], [b - 0.085, b]]) bar(brown, frame, p, q, plane + 0.012, plane + 0.06, foot + 0.02, spring - 0.05);
        for (const [p, q] of [[foot + 0.02, foot + 0.3], [foot + 0.95, foot + 1.01], [spring - 0.14, spring - 0.05]]) bar(brown, frame, a, b, plane + 0.016, plane + 0.06, p, q);
      }
      small.seed = DARK;
      for (const a of [at - 0.05, at + 0.05]) bar(small, frame, a - 0.012, a + 0.012, plane - 0.03, plane + 0.012, foot + 0.98, foot + 1.1);
      for (const s of [-1, 1]) {
        const hinge = toWorld(frame, s < 0 ? l + 0.045 : r - 0.045, plane - 0.02), tip = toWorld(frame, s < 0 ? l + 0.19 : r - 0.19, face - 0.16);
        const leaf = frameFrom(s < 0 ? hinge : tip, s < 0 ? [tip[0] - hinge[0], tip[1] - hinge[1]] : [hinge[0] - tip[0], hinge[1] - tip[1]]);
        const width = Math.hypot(tip[0] - hinge[0], tip[1] - hinge[1]);
        // IMG_3170. Looking along the patio exposes the back of each folded shutter.
        // A thin core carries matching banks of slats. The 80 mm total thickness is estimated.
        const reverse = frameFrom(toWorld(leaf, width, 0), [-leaf.ax, -leaf.az]);
        for (const side of [leaf, reverse])
          louvres(brown, side, 0, width, foot + 0.015, spring - 0.04, -0.04, foot + 0.86);
        bar(brown, leaf, 0.01, width - 0.01, -0.005, 0.005, foot + 0.015, spring - 0.04);
      }
    }
    if (door.step) {
      const wide = door.width / 2 + 0.08;
      bar(white, frame, at - wide, at + wide, -0.34, 0.02, floor - 0.01, foot - 0.03);
      small.seed = TREAD;
      bar(small, frame, at - wide - 0.01, at + wide + 0.01, -0.36, plane + 0.05, foot - 0.03, foot + 0.006); // clear of the reveal's own sill
    }
    for (const s of lanterns) lantern(frame, s, single && s > Math.min(...lanterns) - 0.2 ? face : 0, floor + 1.62);
    // The rounded upstand that covers the joint between the two bays.
    if (index === 0) lathe(white, toWorld(frame, length - 0.03, 0.0), -0.02, [[0.045, 0], [0.045, 4.3], [0.03, 4.36], [0, 4.38]], 10);
  }

  /** White pierced lantern on the wall: domed cap, dark slots, a drop at the foot (IMG_3169). */
  function lantern(f: Frame, s: number, wall: number, y: number) {
    const spot = toWorld(f, s, wall - 0.115);
    bar(white, f, s - 0.03, s + 0.03, wall - 0.08, wall, y + 0.06, y + 0.12);
    bar(white, f, s - 0.045, s + 0.045, wall - 0.015, wall, y - 0.12, y + 0.2);
    lathe(white, spot, y, [[0, -0.33], [0.022, -0.31], [0.012, -0.275], [0.045, -0.23], [0.085, -0.19], [0.085, -0.17], [0.072, -0.165], [0.072, 0.15], [0.09, 0.16], [0.09, 0.18], [0.06, 0.235], [0.02, 0.265], [0.018, 0.3], [0, 0.31]], 16);
    small.seed = DARK;
    for (let k = 0; k < 8; k++) {
      const a = ((k + 0.5) * Math.PI) / 4;
      small.obox(spot[0] + Math.cos(a) * 0.0705, spot[1] + Math.sin(a) * 0.0705, -Math.sin(a), Math.cos(a), 0.024, 0.008, y - 0.12, y + 0.1);
    }
  }

  function stand(f: (typeof furniture)[number]) {
    const g = frameFrom(f.at, plan.heading(f.turn ?? 0)), y = floor;
    const p = (a: number, c: number, h: number) => { const [x, z] = toWorld(g, a, c); return new Vector3(x, y + h, z); };
    const sheet = (a: Vector3, b: Vector3, c: Vector3, d: Vector3) => {
      const [i, j, k, l] = [a, b, c, d].map((v): V3 => [v.x, v.y, v.z]);
      small.quad(i, j, k, l); small.quad(l, k, j, i);
    };
    if (f.kind === "dining-set") {
      const L = table.length / 2, W = table.width / 2;
      // IMG_2207. Warm grey boards with a narrow joint along the table. Width and gaps estimated.
      for (let k = 0; k < 7; k++) {
        const lo = -W + (table.width * k) / 7 + 0.0025, hi = -W + (table.width * (k + 1)) / 7 - 0.0025;
        small.seed = SLATS + k * 0.05; // vary the grain without changing the material slot
        bar(small, g, -L, L, lo, hi, y + 0.713, y + 0.74);
        const bottom = (a: number, c: number): V3 => p(a, c, 0.713).toArray();
        small.quad(bottom(-L, lo), bottom(L, lo), bottom(L, hi), bottom(-L, hi));
      }
      small.seed = WHITE;
      for (const c of [-W + 0.09, W - 0.09]) bar(small, g, -L + 0.05, L - 0.05, c - 0.02, c + 0.02, y + 0.66, y + 0.714);
      for (const a of [-L + 0.08, L - 0.08]) {
        bar(small, g, a - 0.02, a + 0.02, -W + 0.09, W - 0.09, y + 0.66, y + 0.714);
        for (const c of [-W + 0.09, W - 0.09]) bar(small, g, a - 0.025, a + 0.025, c - 0.025, c + 0.025, y, y + 0.714);
      }
      // White sling chairs in a row along each side, backs away from the table (IMG_2207).
      const per = (f.seats ?? 6) / 2;
      for (const side of [-1, 1]) for (let k = 0; k < per; k++) {
        const a = (k - (per - 1) / 2) * 0.6, c = (d: number) => side * (W + 0.06 + d), hw = 0.24;
        const line: [number, number][] = [[0.0, 0.43], [0.4, 0.4], [0.47, 0.5], [0.56, 0.95]];
        for (let i = 1; i < line.length; i++) {
          const [d0, h0] = line[i - 1], [d1, h1] = line[i];
          small.seed = WRAP;
          sheet(p(a - hw + 0.02, c(d0), h0), p(a + hw - 0.02, c(d0), h0), p(a + hw - 0.02, c(d1), h1), p(a - hw + 0.02, c(d1), h1));
          small.seed = WHITE;
          for (const s of [-hw, hw]) rod(small, p(a + s, c(d0), h0), p(a + s, c(d1), h1), 0.013);
        }
        small.seed = WHITE;
        rod(small, p(a - hw, c(0.56), 0.95), p(a + hw, c(0.56), 0.95), 0.013);
        for (const s of [-hw, hw]) {
          rod(small, p(a + s, c(0.02), 0), p(a + s, c(0.03), 0.64), 0.014);
          rod(small, p(a + s, c(0.5), 0), p(a + s, c(0.4), 0.42), 0.014);
          rod(small, p(a + s, c(0.0), 0.64), p(a + s, c(0.5), 0.66), 0.018);
        }
      }
    } else if (f.kind === "wrapped-parasol") {
      small.seed = CREAM;
      bar(small, g, -0.25, 0.25, -0.25, 0.25, y, y + 0.09);
      bar(small, g, -0.21, 0.21, -0.21, 0.21, y + 0.09, y + 0.14);
      // Loose cover: a slim sleeve with soft folds that draws in under its tied top (IMG_2207, IMG_3169).
      small.seed = WRAP;
      const levels = [[0.14, 0.15], [0.3, 0.155], [0.8, 0.165], [1.3, 0.15], [1.7, 0.135], [2.05, 0.115], [2.2, 0.095], [2.28, 0.065], [2.31, 0.004]];
      const n = 18, ring = ([h, r]: number[], i: number) => Array.from({ length: n + 1 }, (_, k) => {
        const a = (k * 2 * Math.PI) / n, fold = r * (1 + 0.1 * Math.sin(a * 5 + i * 0.5) + 0.05 * Math.sin(a * 3 - i));
        return p(Math.cos(a) * fold, Math.sin(a) * fold, h);
      });
      for (let i = 1; i < levels.length; i++) {
        const a = ring(levels[i - 1], i - 1), b = ring(levels[i], i);
        for (let k = 0; k < n; k++) sheet(a[k + 1], a[k], b[k], b[k + 1]);
      }
    } else if (f.kind === "chiminea") {
      const at = f.at;
      small.seed = CLAY;
      lathe(small, at, y, [[0.05, 0.2], [0.15, 0.22], [0.215, 0.32], [0.235, 0.43], [0.21, 0.55], [0.14, 0.64], [0.09, 0.69], [0.08, 0.76], [0.085, 0.88], [0.12, 0.93], [0.125, 0.96], [0.1, 0.965], [0.07, 0.93], [0.06, 0.8]], 20);
      small.seed = DARK;
      for (let k = 0; k < 3; k++) {
        const a = (k * 2 * Math.PI) / 3 + 0.4;
        rod(small, p(Math.cos(a) * 0.12, Math.sin(a) * 0.12, 0.25), p(Math.cos(a) * 0.24, Math.sin(a) * 0.24, 0), 0.016);
      }
      // The fire mouth looks towards the table.
      const table = furniture.find((o) => o.kind === "dining-set")!.at, l = Math.hypot(table[0] - at[0], table[1] - at[1]);
      const dir: P2 = [(table[0] - at[0]) / l, (table[1] - at[1]) / l], mouth = frameFrom([at[0] + dir[0] * 0.205, at[1] + dir[1] * 0.205], [-dir[1], dir[0]]);
      wallPanel(small, mouth, -0.03, 0.03, arch(0, y + 0.3, 0.2, 0.22, 0.09));
    }
  }

  // IMG_3170. Reuse the mapped faces for the narrow shadow at their feet.
  // Collapse straight runs to a single segment within 15 mm of the survey.
  function contact(line: P2[]): string {
    const a = line[0], b = line[line.length - 1];
    const distances = line.map(q => distToSeg(...q, ...a, ...b));
    const error = Math.max(...distances);
    if (error > 0.015) {
      const i = distances.indexOf(error);
      return contact(line.slice(0, i + 1)) + contact(line.slice(i));
    }
    return `{
      vec2 a=vec2(${a.join(",")}), d=vec2(${b.join(",")})-a;
      vec2 q=wp.xz-a;
      toe=min(toe,length(q-d*clamp(dot(q,d)/dot(d,d),0.,1.)));
    }
`;
  }
  const rise = floor / stair.stair.risers;
  const lime = pilotMaterial({
    key: "gateway-lime",
    surface: `
PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
  PS s=newPS();
  float facePixel=max(length(dFdx(wp)),length(dFdy(wp)));
  // IMG_3170. Continuous world-space limewash across the short
  // facets of the curved planter, with ochre splash at the foot.
  bool riser=abs(vPSeed-3171.)<.01;
  if (abs(vPSeed-3170.)<.01 || riser) {
    float foot=riser ? mod(wp.y+.006,${rise})-.006 : wp.y-.012;
    float wash=vnoise(wp*8.);
    float dash=vnoise(wp*42.)-.5;
    float grit=(vnoise(wp*137.)-.5)*(1.-smoothstep(.004,.015,facePixel));
    float under=riser ? 1.-smoothstep(0.,.032,${rise-slab}-foot) : 0.;
    float base=1.-smoothstep(.003,.035+.12*wash+.017*dash,foot);
    float pit=smoothstep(.24,.48,dash+.61*grit+.16*base);
    float grime=base*(.36+.58*dash+.44*grit)+.29*pit;
    if(riser) {
      // The white fronts in IMG_3170 carry little of the bed's ochre splash.
      grime*=.32;
    } else {
      float rim=smoothstep(.34,.46,foot)*(1.-smoothstep(.462,.47,foot));
      grime+=rim*(.12+.24*wash)*(.56+.88*dash);
    }
    s.albedo=vec3(.86,.835,.79)*(.96+.11*wash+.10*dash+.16*grit)
             *(1.-vec3(.58,.73,.88)*grime);
    s.height=.0012*wash+.0014*dash+.0007*grit-.0014*pit;
    s.ao=(1.-.47*under)*(.65+.35*smoothstep(.003,.046,foot));
    s.rough=.85+.12*pit;
    return s;
  }
  // Clean white render: only the trowel's slight waves and the brush. Solid noise, so rounded pieces stay smooth.
  float fade=1.-smoothstep(.003,.012,length(fwidth(wp)));
  float wave=fbm3(wp*2.3), trowel=fbm3(wp*vec3(4.1,6.3,4.1)+7.), grit=vnoise(wp*70.);
  s.albedo=vec3(.885,.88,.86)*(.965+.05*wave+.03*trowel);
  if(wn.y<-.5) s.albedo*=.55; // little light reaches under a moulding or an arch
  s.rough=.9-.07*trowel;
  s.height=wave*.008+trowel*.005+grit*.0006*fade;
  return s;
}`,
  });
  const paving = pilotMaterial({
    key: "gateway-stone",
    surface: `${stoneGLSL}
PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
  PS s=newPS();
  // The apron overlaps the path mid-slab. Use identical world space,
  // filtering and mineral pattern there, with warmer stone on the terrace.
  float pixel=max(length(dFdx(wp)),length(dFdy(wp)));
  float level=${rise}*floor(wp.y/${rise}+.5);
  if(wn.y<.5){
    // IMG_3170. The cut edges show mottled buff stone and an uneven
    // whitewash line. Projecting the tread joints straight down the cut
    // produced dark stripes. Grain scale and lime overlap are provisional.
    float down=level-wp.y;
    float bed=vnoise(wp*vec3(7.,19.,7.));
    float wash=vnoise(wp*vec3(34.,59.,34.));
    float chip=(vnoise(wp*116.)-.5)*(1.-smoothstep(.005,.018,pixel));
    float lip=1.-smoothstep(.001,.005+.008*wash+.45*pixel,down);
    float nick=smoothstep(.56,.83,wash+.62*chip+.17*lip);
    float edge=${slab}-down;
    float overlap=.001+.011*wash+.009*(bed-.5)+.005*chip;
    float lime=1.-smoothstep(overlap-.002,overlap+.002+.55*pixel,edge);
    vec3 cut=mix(vec3(.196,.164,.137),vec3(.433,.337,.232),bed);
    cut*=.76+.49*wash+.65*chip-.29*nick+.48*lip;
    s.albedo=mix(cut,vec3(.81,.784,.745)*(.93+.13*wash+.12*chip),lime);
    s.height=.0018*wash+.0013*chip-.002*nick-.001*lip+.001*lime;
    s.rough=.89+.07*nick;
    s.ao*=.68+.32*smoothstep(.0,.012,edge);
    return s;
  }
  vec2 stone=wp.xz+vec2(.53,-.78)*level;
  s.albedo=gateStone(stone,pixel,step(${floor-.01},level),s.rough,s.height);
  if(level<${floor-.01}){
    vec2 flight=mat2(${stairFrame.ax},${stairFrame.cx},${stairFrame.az},${stairFrame.cz})*
                (wp.xz-vec2(${stairFrame.ox},${stairFrame.oz}));
    float toe=length(vec2(flight.x-${stair.stair.tread}*level/${rise},max(abs(flight.y)-${stair.width/2},0.)));
    float pier=length(vec2(min(0.,flight.x-${pier.front+pier.r}),flight.y-${pier.across}))-${pier.r};
    toe=min(toe,pier);
    if(flight.y<0.) {
      ${faceRuns(planter).map(contact).join("")}
    } else {
      ${faceRuns(patio).map(contact).join("")}
    }
    float grit=vnoise2(wp.xz*31.);
    float dust=(1.-smoothstep(.008,.04+.052*grit,toe))*(.43+.47*grit);
    s.albedo*=1.-dust*vec3(.38,.44,.52);
    s.rough=mix(s.rough,.98,dust);
    s.ao*=(.51+.49*smoothstep(.0,.064,toe))*(.76+.24*smoothstep(.0,.29,toe));
    // Continue the adjoining lawn's yucca and flower contact across the apron.
    vec2 g=mat2(${GATE.ax},${GATE.cx},${GATE.az},${GATE.cz})*(wp.xz-vec2(${GATE.ox},${GATE.oz}));
    vec2 q=vec2(-g.x,g.y);
    float foot=length(q-vec2(7.55,1.72));
    float row=length(q-vec2(clamp(q.x,5.36,6.94),1.66));
    float rear=length(q-vec2(clamp(q.x,7.89,8.29),1.66));
    float flowers=1.-smoothstep(.10,.49,min(row,rear));
    float bin=1.-smoothstep(.083,.42,length(q-vec2(8.476,1.693)));
    float flank=length(q-vec2(clamp(q.x,7.22,8.33),clamp(q.y,2.20,3.09)));
    float border=1.-smoothstep(.06,.49,flank);
    s.ao*=1.-max(max(.62*flowers,.79*(1.-smoothstep(.20,.58,foot))),max(.8*bin,.68*border));
  }
  return s;
}`,
  });
  const pieces = pilotMaterial({
    key: "gateway-pieces",
    surface: `
PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
  PS s=newPS();
  float k=floor(vPSeed+.5), n=fbm3(wp*9.), g=vnoise(wp*150.);
  vec3 c=vec3(.23,.062,.045); float r=.62;
  if(k==1.){ c=vec3(.42,.17,.085); r=.88; }
  else if(k==2.){ c=vec3(.76,.71,.60); r=.86; }
  else if(k==3.){
    // obox runs U across the top and V along it. Swap on the vertical edges.
    vec2 board=abs(wn.y)>.5 ? uv : uv.yx;
    float grain=fbm2(board*vec2(49.,1.9)+vPSeed*113.);
    s.albedo=vec3(.65,.60,.52)*(.88+.24*grain+.04*n);
    s.rough=.81; s.height=.00035*grain;
    return s;
  }
  else if(k==4.){ c=vec3(.83,.83,.81); r=.42; }
  else if(k==5.){ c=vec3(.022,.021,.02); r=.75; }
  else if(k==6.){ c=vec3(.84,.83,.79); r=.88; }
  else if(k==7.){ c=vec3(.03,.055,.045); r=.5; }
  s.albedo=c*(k==4.||k==6. ? .96+.06*n : .82+.32*n+.05*g);
  s.rough=r; s.height=.0004*g;
  return s;
}`,
  });
  const add = (name: string, b: MeshBuilder, m: Material, casts = true) => {
    if (!b.idx.length) return;
    const mesh = new Mesh(b.build(), m);
    mesh.name = "NP1-" + name;
    mesh.userData.walkSolid = b === white;
    mesh.castShadow = casts;
    mesh.receiveShadow = true;
    group.add(mesh);
  };
  add("paving", stone, paving, false);
  add("soil", soil, M.soilMound, false);
  add("white", white, lime);
  add("shutters", dark, M.timberDark);
  add("doors", brown, M.timberDark); // IMG_3170, dark stain around the glass and on the folded shutters
  add("glass", glass, M.glass, false);
  add("pieces", small, pieces);
  return group;
}

const rect = (a: number, b: number, y0: number, y1: number): P2[] => [[a, y0], [b, y0], [b, y1], [a, y1]];

const onBay = (bay: Bay, p: P2) => { const [s, c] = toLocal(bay.frame, ...p); return Math.abs(c) < 0.05 && s > -0.4 && s < bay.length + 0.05; };

/** The faces of a terrace as unbroken plan lines, stopping where an edge is not a face or holds an opening. */
function faceRuns(t: typeof patio): P2[][] {
  const runs: P2[][] = [], solid = t.edges.map((e, i) => e.kind === "face" && !t.openings.some((o) => o.edge === i)), n = solid.length;
  const start = solid.findIndex((s, i) => s && !solid[(i + n - 1) % n]);
  let open = false;
  for (let k = 0; k < n; k++) {
    const i = (start + k) % n;
    if (!solid[i]) { open = false; continue; }
    const { a, b } = terraceEdge(t, i);
    if (!open) runs.push([a]);
    runs[runs.length - 1].push(b);
    open = true;
  }
  return runs;
}
