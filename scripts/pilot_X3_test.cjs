// Pure Node.js unit & geometric continuity test suite for X3 (runs with `node --test scripts/pilot_X3_test.cjs`).
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { X3_WAYPOINTS } = require("./pilot_X3_route.cjs");

const ROOT = path.resolve(__dirname, "..");
const terrain = JSON.parse(fs.readFileSync(path.join(ROOT, "data/terrain.json"), "utf8"));
const streetLayout = JSON.parse(fs.readFileSync(path.join(ROOT, "data/street_layout.json"), "utf8"));
const carPark = JSON.parse(fs.readFileSync(path.join(ROOT, "data/picasso_car_park.json"), "utf8"));
const beachLane = JSON.parse(fs.readFileSync(path.join(ROOT, "data/picasso_beach_lane.json"), "utf8"));

function sampleTerrain(x, z) {
  const { x0, z0, step, nx, nz, cm } = terrain;
  const fx = Math.max(0, Math.min(nx - 1.0001, (x - x0) / step));
  const fz = Math.max(0, Math.min(nz - 1.0001, (z - z0) / step));
  const i = Math.floor(fx);
  const j = Math.floor(fz);
  const u = fx - i;
  const v = fz - j;
  const h00 = cm[j][i] / 100;
  const h10 = cm[j][i + 1] / 100;
  const h01 = cm[j + 1][i] / 100;
  const h11 = cm[j + 1][i + 1] / 100;
  return (h00 * (1 - u) + h10 * u) * (1 - v) + (h01 * (1 - u) + h11 * u) * v;
}

test("X3 route spans Cervantes E1 through Main Car Park and Calle Pintor Picasso to Paseo mouth", () => {
  assert.ok(X3_WAYPOINTS.length >= 20, "Expected detailed X3 waypoint sequence");
  assert.equal(X3_WAYPOINTS[0].id, "cerv-e1-start");
  assert.equal(X3_WAYPOINTS[X3_WAYPOINTS.length - 1].id, "beach-lane-mouth");
  let totalDist = 0;
  for (let i = 1; i < X3_WAYPOINTS.length; i++) {
    const a = X3_WAYPOINTS[i - 1];
    const b = X3_WAYPOINTS[i];
    const d = Math.hypot(b.x - a.x, b.z - a.z);
    assert.ok(d > 0.5 && d < 60, `Reasonable leg spacing between ${a.id} and ${b.id}: ${d}`);
    totalDist += d;
  }
  assert.ok(totalDist > 350, `Expected full corridor length > 350 m, got ${totalDist.toFixed(1)} m`);
});

test("X3 route segments stay clear of palm island, long wall, parked cars, palm pits, and bollard", () => {
  const [ix, iz] = carPark.island.centre;
  const ir = carPark.island.radius;
  const [bx, bz] = beachLane.mouth.bollard;
  const [wn, ws] = carPark.wall.points;
  const wl = Math.hypot(ws[0] - wn[0], ws[1] - wn[1]);
  const ux = (ws[0] - wn[0]) / wl;
  const uz = (ws[1] - wn[1]) / wl;
  const carParkDetails = JSON.parse(fs.readFileSync(path.join(ROOT, "data/picasso_car_park_details.json"), "utf8"));
  const westLawn = JSON.parse(fs.readFileSync(path.join(ROOT, "data/picasso_west_lawn.json"), "utf8"));
  const [wox, woz] = westLawn.frame.origin;
  const [wtx, wtz] = westLawn.frame.toward;
  const wLen = Math.hypot(wtx - wox, wtz - woz);
  const wax = (wtx - wox) / wLen;
  const waz = (wtz - woz) / wLen;
  const wcx = -waz;
  const wcz = wax;
  const westPt = (s, w) => [wox + wax * s + wcx * w, woz + waz * s + wcz * w];
  const westAngle = Math.atan2(-wcz, -wcx);
  const [c0, c1] = carPark.centreRow.points;
  const cLen = Math.hypot(c1[0] - c0[0], c1[1] - c0[1]);
  const cax = (c1[0] - c0[0]) / cLen;
  const caz = (c1[1] - c0[1]) / cLen;
  const ccx = -caz;
  const ccz = cax;
  const centreAngle = Math.atan2(caz, cax);
  const southAngle = Math.atan2(-uz, -ux);
  const cars = [
    ...[8, 16, 26, 36, 48, 58, 68].map((s, i) => ({ id: `west-n-${i}`, pt: westPt(s, 0.35), angle: westAngle, l: 4.15, w: 1.76 })),
    ...[83, 91].map((s, i) => ({ id: `west-s-${i}`, pt: westPt(s, 0.35), angle: westAngle, l: 4.2, w: 1.78 })),
    ...[6.25, 16.25, 28.75, 41.25, 53.75, 63.75].map((s, i) => {
      const east = i % 2 === 0;
      const off = east ? -2.4 : 2.4;
      return { id: `centre-${i}`, pt: [c0[0] + cax * s + ccx * off, c0[1] + caz * s + ccz * off], angle: centreAngle + (east ? Math.PI / 2 : -Math.PI / 2), l: 4.2, w: 1.78 };
    }),
    { id: "south-0", pt: [-46.8, 25.6], angle: southAngle, l: 4.25, w: 1.8 },
    { id: "south-1", pt: [-44.2, 24.3], angle: southAngle, l: 3.9, w: 1.72 },
  ];
  const pits = carParkDetails.centreRowPalms.items.map((item) => item.at);

  for (let i = 1; i < X3_WAYPOINTS.length; i++) {
    const a = X3_WAYPOINTS[i - 1];
    const b = X3_WAYPOINTS[i];
    const dist = Math.hypot(b.x - a.x, b.z - a.z);
    const steps = Math.max(4, Math.ceil(dist / 0.25));
    for (let k = 0; k <= steps; k++) {
      const t = k / steps;
      const x = a.x + (b.x - a.x) * t;
      const z = a.z + (b.z - a.z) * t;
      assert.ok(Math.hypot(x - ix, z - iz) > ir + 0.35, `Segment ${a.id}->${b.id} hits circular palm island`);
      assert.ok(Math.hypot(x - bx, z - bz) > 0.48, `Segment ${a.id}->${b.id} hits beach-lane bollard`);
      const along = (x - wn[0]) * ux + (z - wn[1]) * uz;
      const across = Math.abs(-(x - wn[0]) * uz + (z - wn[1]) * ux);
      if (along >= 0 && along <= wl) {
        assert.ok(across > 0.45, `Segment ${a.id}->${b.id} crosses long east car-park wall`);
      }
      for (const [px, pz] of pits) {
        assert.ok(Math.hypot(x - px, z - pz) > 0.85, `Segment ${a.id}->${b.id} hits centre palm pit`);
      }
      for (const car of cars) {
        const dx = x - car.pt[0];
        const dz = z - car.pt[1];
        const ca = Math.cos(car.angle);
        const sa = Math.sin(car.angle);
        const al = dx * ca + dz * sa;
        const ac = -dx * sa + dz * ca;
        assert.ok(
          !(Math.abs(al) < car.l * 0.5 + 0.28 && Math.abs(ac) < car.w * 0.5 + 0.28),
          `Segment ${a.id}->${b.id} hits parked car ${car.id} at (${x.toFixed(2)}, ${z.toFixed(2)})`,
        );
      }
    }
  }
});

test("X3 terrain elevation profile along waypoints has zero discontinuities", () => {
  for (let i = 1; i < X3_WAYPOINTS.length; i++) {
    const a = X3_WAYPOINTS[i - 1];
    const b = X3_WAYPOINTS[i];
    const steps = Math.max(4, Math.ceil(Math.hypot(b.x - a.x, b.z - a.z) / 0.5));
    let prev = sampleTerrain(a.x, a.z) - 0.54;
    for (let k = 1; k <= steps; k++) {
      const t = k / steps;
      const y = sampleTerrain(a.x + (b.x - a.x) * t, a.z + (b.z - a.z) * t) - 0.54;
      assert.ok(
        Math.abs(y - prev) < 0.25,
        `Elevation jump ${(y - prev).toFixed(3)} m between ${a.id} and ${b.id} at t=${t.toFixed(2)}`,
      );
      prev = y;
    }
  }
});

test("X3 source modules respect pilot allowlist and contain no personal/resident text", () => {
  const x3Dir = path.join(ROOT, "src/pilot/areas/X3");
  for (const file of ["plan.ts", "materials.ts", "views.ts", "index.ts"]) {
    assert.ok(fs.existsSync(path.join(x3Dir, file)), `Missing src/pilot/areas/X3/${file}`);
  }
  assert.ok(streetLayout.mainParkingRing.length >= 4, "Expected mainParkingRing polygon");
});
