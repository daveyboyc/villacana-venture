// Install via page.evaluate(touristRoute, {offset, fps}) on a paused H1 Vite page.
// next() advances only the real walker and camera. The capture loop owns the renderer.
async function touristRoute({ offset = 0, fps = 4 } = {}) {
  const hz = 60;
  if (!Number.isInteger(fps) || fps < 1 || fps > hz) throw Error("fps must be an integer from 1 to 60");
  if (!Number.isFinite(offset) || Math.abs(offset) > .25) throw Error("offset must be within ±0.25 m");
  const { GATE } = await import("/src/pilot/scene/site.ts");
  const { toLocal, toWorld, clamp } = await import("/src/pilot/util/geom.ts");
  const { findHero } = await import("/src/pilot/area.ts");
  const { player, world, camera, pipeline, store } = window.__pilot;
  const home = findHero("H1");
  if (Math.hypot(player.x - home.x, player.z - home.z) > .01)
    throw Error("Start the tourist at H1 on a freshly loaded pilot");

  // GATE along points south. Report northward station from the iron gate,
  // keeping the survey's lateral sign (+west). Follow the lane's slight bend.
  const mark = (north, west) => toWorld(GATE, -north, west + offset);
  const outward = [
    mark(-11.10, -.21), // step off the portal and turn into the lane
    mark(-3.45, -.13),  // H10
    mark(0, 0),
    mark(3.20, .06),    // checker cover
    mark(6.68, .14),    // framed cover
    mark(10.84, .41),   // pool link
    mark(11.55, 2.75),
  ];
  const route = [...outward, ...outward.slice(0, -1).reverse(), [home.x, home.z]];
  const rad = Math.PI / 180;
  let frame = 0, tick = 0, target = 0, distance = 0, stalled = 0;
  const snags = [];
  const complete = () => target === route.length || snags.length > 0;

  // Steer at fixed physics ticks irrespective of the capture cadence. Only
  // issue ordinary stick and look inputs, including the turn back at the pool.
  function step() {
    const [x, z] = route[target];
    const dx = x - player.x, dz = z - player.z;
    const range = Math.hypot(dx, dz);
    const turn = Math.atan2(dx, -dz) - player.yaw;
    const error = Math.atan2(Math.sin(turn), Math.cos(turn));
    const corner = target === 0 || target === outward.length - 1 || target >= route.length - 2;
    const forward = Math.abs(error) > .4 ? 0 : Math.min(1, range / (corner ? .65 : .28));
    const [along] = toLocal(GATE, player.x, player.z);
    const pitch = clamp(-14 + along * 2, -24, -12) * rad;
    const input = {
      move: { x: 0, y: forward }, run: false, crouch: false,
      lookDX: clamp(error, -2 / hz, 2 / hz),
      lookDY: clamp(player.pitch - pitch, -.7 / hz, .7 / hz),
    };
    const { x: oldX, z: oldZ } = player;
    player.update(1 / hz, input, store.value.motion);
    tick++;
    const moved = Math.hypot(player.x - oldX, player.z - oldZ);
    distance += moved;
    stalled = forward > .1 && moved < .001 ? stalled + 1 : 0;
    if (stalled >= hz / 2) snags.push("Forward input stalled for half a second");
    if (!world.walkable(player.x, player.z)) snags.push("Player left the walkable map");
    if (tick >= 60 * hz) snags.push("Round trip exceeded one minute");
    if (Math.hypot(x - player.x, z - player.z) < (corner ? .06 : .20)) target++;
    if (world.sections?.update(player.x, player.z, false)) pipeline.renderer.shadowMap.needsUpdate = true;
    return input;
  }

  window.__tourist = {
    next() {
      if (complete()) throw Error("Tourist walk already finished");
      const inputs = [];
      const end = Math.round(frame * hz / fps);
      while (tick < end && !complete()) inputs.push(step());
      player.apply(camera, store.value.motion, tick / hz);
      const [along, lateral] = toLocal(GATE, player.x, player.z);
      return {
        frame: frame++, time: tick / hz, dt: inputs.length / hz, distance,
        leg: target < outward.length ? "outbound" : "return",
        station: -along, lateral, playerXZ: [player.x, player.z],
        xyz: camera.position.toArray(), yaw: player.yaw / rad, pitch: player.pitch / rad,
        inputs, snags: [...snags], done: complete(),
      };
    },
  };
}
module.exports = { touristRoute };
