// Browser-evaluated continuous two-way robot tourist route for X3:
// Calle Miguel de Cervantes (E1 s89) -> s123 handoff -> Calle de Picasso -> Main Car Park
// (south island loop + north exit) -> Calle Pintor Picasso -> Beach Lane -> Paseo mouth -> full return.

const X3_WAYPOINTS = [
  { id: "cerv-e1-start", x: -118.17, z: 36.65, note: "E1 Alberto approach (s89)" },
  { id: "cerv-alberto-foot", x: -114.22, z: 34.30, note: "E1 Alberto steps foot (s93.6)" },
  { id: "cerv-octagons", x: -102.00, z: 27.02, note: "E1 mid octagons (s108)" },
  { id: "cerv-e1-x3-join", x: -88.96, z: 19.24, note: "E1-X3 handoff (s123)" },
  { id: "cerv-picasso-x", x: -78.21, z: 12.83, note: "Cervantes x Calle de Picasso (s135.5)" },
  { id: "carpark-west-gap", x: -74.34, z: 10.44, note: "Main car park 4 m west retaining wall gap" },
  { id: "carpark-west-aisle-e", x: -65.50, z: 9.50, note: "Car park open aisle east of west retaining wall gap" },
  { id: "carpark-sw-aisle", x: -62.50, z: 16.50, note: "Car park SW aisle clear of west-s-0 and palm island" },
  { id: "carpark-south-bays", x: -57.50, z: 21.80, note: "Car park south accessible bays & formal garden steps" },
  { id: "carpark-bin-front", x: -49.20, z: 19.20, note: "Car park SE bay apron facing bin store" },
  { id: "carpark-east-aisle-s", x: -46.50, z: 12.50, note: "East car park aisle east of palm island" },
  { id: "carpark-east-aisle-m", x: -66.00, z: -21.00, note: "East car park aisle between centre row and long wall" },
  { id: "carpark-east-aisle-n", x: -85.00, z: -53.00, note: "North car park aisle approaching exit barrier" },
  { id: "carpark-north-exit", x: -93.20, z: -65.50, note: "Car park north exit lane" },
  { id: "bolivia-turn", x: -91.50, z: -77.50, note: "Calle Bolivia north entrance turn" },
  { id: "picasso-north", x: -85.50, z: -68.00, note: "Calle Pintor Picasso north end" },
  { id: "picasso-long-wall-n", x: -68.00, z: -36.00, note: "Calle Pintor Picasso along long white wall (north)" },
  { id: "picasso-long-wall-s", x: -45.00, z: 2.50, note: "Calle Pintor Picasso along long white wall (south)" },
  { id: "picasso-bin-door", x: -33.03, z: 22.28, note: "Service road outside bin store sliding door" },
  { id: "picasso-substation", x: -24.50, z: 33.20, note: "Service road past Ormazabal substation and hotel wing" },
  { id: "picasso-low-block", x: -13.66, z: 45.75, note: "Service road approaching white tower" },
  { id: "picasso-forecourt-n", x: -9.50, z: 53.50, note: "Forecourt beside white 3-slit tower" },
  { id: "picasso-forecourt-s", x: -2.00, z: 63.00, note: "Forecourt opposite 90 MILES block" },
  { id: "beach-lane-north", x: 3.50, z: 70.00, note: "Picasso beach lane north mouth" },
  { id: "beach-lane-mid", x: 11.15, z: 77.85, note: "Picasso beach lane mid-span" },
  { id: "beach-lane-south", x: 18.93, z: 85.59, note: "Picasso beach lane approaching east eaves" },
  { id: "beach-lane-mouth", x: 26.20, z: 93.60, note: "Picasso beach lane Paseo mouth before drain grate & bollard" },
];

async function x3TouristRoute({ fps = 2, offset = 0, speed = 1, maxSeconds = 420 } = {}) {
  const { clamp } = await import("/src/pilot/util/geom.ts");
  const { player, camera, world, store, pipeline } = window.__pilot;
  const hz = 60;
  const rad = Math.PI / 180;
  const outward = X3_WAYPOINTS.map((w, idx) => {
    const next = X3_WAYPOINTS[Math.min(idx + 1, X3_WAYPOINTS.length - 1)];
    const prev = X3_WAYPOINTS[Math.max(idx - 1, 0)];
    const dx = next.x - prev.x;
    const dz = next.z - prev.z;
    const len = Math.hypot(dx, dz) || 1;
    // Lateral offset perpendicular to travel direction
    return {
      ...w,
      x: w.x + (-dz / len) * offset,
      z: w.z + (dx / len) * offset,
    };
  });
  const route = [...outward, ...outward.slice(0, -1).reverse()];
  const start = route[0];
  const initialYaw = Math.atan2(route[1].x - start.x, -(route[1].z - start.z)) / rad;
  player.teleport(start.x, start.z, initialYaw, -8);
  world.sections?.update(player.x, player.z, true);
  player.apply(camera, 0, 0);

  let frame = 0;
  let tick = 0;
  let target = 1;
  let distance = 0;
  let stalled = 0;
  let maxStepY = 0;
  let lastY = world.groundY(player.x, player.z);
  const snags = [];
  const complete = () => target >= route.length || snags.length > 0;

  function step() {
    const wp = route[target];
    const dx = wp.x - player.x;
    const dz = wp.z - player.z;
    const range = Math.hypot(dx, dz);
    const turn = Math.atan2(dx, -dz) - player.yaw;
    const error = Math.atan2(Math.sin(turn), Math.cos(turn));
    const corner = target === outward.length - 1 || target === route.length - 1;
    const forward = Math.abs(error) > 0.45 ? 0 : Math.min(1, range / (corner ? 0.65 : 0.35)) * speed;
    const pitch = -9 * rad;
    const input = {
      move: { x: 0, y: forward },
      run: speed >= 1 && !corner && range > 2.0,
      crouch: false,
      lookDX: clamp(error, -2.6 / hz, 2.6 / hz),
      lookDY: clamp(player.pitch - pitch, -0.8 / hz, 0.8 / hz),
    };
    const oldX = player.x;
    const oldZ = player.z;
    player.update(1 / hz, input, store.value.motion);
    tick++;
    const moved = Math.hypot(player.x - oldX, player.z - oldZ);
    distance += moved;
    const curY = world.groundY(player.x, player.z);
    const dy = Math.abs(curY - lastY);
    if (dy > maxStepY) maxStepY = dy;
    lastY = curY;
    stalled = forward > 0.1 && moved < 0.0008 ? stalled + 1 : 0;
    if (stalled >= hz) snags.push(`Stalled at (${player.x.toFixed(2)}, ${player.z.toFixed(2)}) heading to ${wp.id}`);
    if (!world.walkable(player.x, player.z)) {
      snags.push(`Left walkable map at (${player.x.toFixed(2)}, ${player.z.toFixed(2)}) near ${wp.id}`);
    }
    if (tick >= maxSeconds * hz) snags.push(`Route exceeded ${maxSeconds}s near ${wp.id}`);
    if (Math.hypot(wp.x - player.x, wp.z - player.z) < (corner ? 0.25 : 0.45)) target++;
    if (world.sections?.update(player.x, player.z, false)) pipeline.renderer.shadowMap.needsUpdate = true;
    return input;
  }

  window.__x3Tourist = {
    next() {
      if (complete()) throw Error("X3 tourist walk already finished");
      const inputs = [];
      const endTick = Math.round((frame + 1) * (hz / fps));
      while (tick < endTick && !complete()) inputs.push(step());
      player.apply(camera, store.value.motion, tick / hz);
      return {
        frame: frame++,
        time: tick / hz,
        dt: inputs.length / hz,
        distance,
        maxStepY,
        leg: target < outward.length ? "outbound" : "return",
        waypoint: route[Math.min(target, route.length - 1)].id,
        playerXZ: [player.x, player.z],
        groundY: world.groundY(player.x, player.z),
        xyz: camera.position.toArray(),
        yaw: player.yaw / rad,
        pitch: player.pitch / rad,
        snags: [...snags],
        done: complete(),
      };
    },
  };
}

module.exports = { X3_WAYPOINTS, x3TouristRoute };
