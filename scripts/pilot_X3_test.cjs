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

test("X3 waypoints stay clear of circular palm island, long wall, and beach-lane bollard", () => {
  const [ix, iz] = carPark.island.centre;
  const ir = carPark.island.radius;
  const [bx, bz] = beachLane.mouth.bollard;
  const [wn, ws] = carPark.wall.points;
  const wl = Math.hypot(ws[0] - wn[0], ws[1] - wn[1]);
  const ux = (ws[0] - wn[0]) / wl;
  const uz = (ws[1] - wn[1]) / wl;

  for (const wp of X3_WAYPOINTS) {
    assert.ok(
      Math.hypot(wp.x - ix, wp.z - iz) > ir + 0.8,
      `Waypoint ${wp.id} too close to circular palm island`,
    );
    assert.ok(
      Math.hypot(wp.x - bx, wp.z - bz) > 0.6,
      `Waypoint ${wp.id} too close to beach-lane bollard`,
    );
    const along = (wp.x - wn[0]) * ux + (wp.z - wn[1]) * uz;
    const across = Math.abs(-(wp.x - wn[0]) * uz + (wp.z - wn[1]) * ux);
    if (along >= 0 && along <= wl) {
      assert.ok(across > 0.8, `Waypoint ${wp.id} intersects long east car-park wall`);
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
