// Install via page.evaluate(touristRoute, {offset, fps}) on a paused H1 Vite page.
// next() advances only the real walker and camera. The capture loop owns the renderer.
async function touristRoute({ offset = 0, fps = 4, route = "fork", slow = false } = {}) {
  const hz = 60;
  if (!Number.isInteger(fps) || fps < 1 || fps > hz) throw Error("fps must be an integer from 1 to 60");
  if (!Number.isFinite(offset) || Math.abs(offset) > .25) throw Error("offset must be within ±0.25 m");
  if (!["fork","north"].includes(route)) throw Error("Unknown route");
  const pool = route === "north";
  const { north } = await import("/src/pilot/scene/poolPlan.ts");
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
  // Freeze the two-way survey against the traced apron, not the generous
  // walkable rectangle. The straight extension of pool-link hits the pump
  // clearance before reaching deck, so bend south on the lawn. Offset only
  // the lane and turf approach. The southern lip narrows to under a metre.
  const entry = [-171.65,20.95];
  const apron = [
    entry, [-171.74,22.8], [-172.21,24.12], [-173.25,25.23],
    [-174.7,25.84], [-175.8,25.81], [-177.29,25.15],
    [-178.3,25.31], [-178.94,25.51], [-179.96,25.58], [-181.42,25.32],
    [-182.60,24.51], [-183.18,23.25], [-183.08,21.99], [-182.42,20.93],
    [-181.11,19.38], [-181.11,18.04], [-180.68,17.11], [-179.13,16.27],
    [-177.89,16.14], [-176.71,14.81], [-175.15,14.16], [-173.61,14.38],
    [-171.71,15.40], [-171.63,16.54], [-171.38,17.63], [-172.36,18.26],
    [-172.77,19.47], [-172.53,20.37], entry,
  ];
  if (pool) outward.push([-168.6,19.70+offset],[-169.65,19.91+offset],[-170.55,20.88+offset]);
  const path = [...outward, ...(pool ? [...apron, ...apron.slice(0,-1).reverse()] : []),
    ...outward.slice(0,pool ? outward.length : -1).reverse(), [home.x, home.z]];
  const deckStart = outward.length;
  const deckTurn = deckStart + apron.length - 1;
  const deckEnd = deckTurn + apron.length - 1;
  let deckMetres = 0;
  const onDeck = () => north.apron(player.x,player.z);
  const leg = () => !pool ? target < outward.length ? "outbound" : "return"
    : target <= deckStart ? "outbound" : target <= deckTurn ? "clockwise"
    : target <= deckEnd ? "counterclockwise" : "return";
  const rad = Math.PI / 180;
  let frame = 0, tick = 0, target = 0, distance = 0, stalled = 0;
  const snags = [];
  const complete = () => target === path.length || snags.length > 0;

  // Steer at fixed physics ticks irrespective of the capture cadence. Only
  // issue ordinary stick and look inputs, including the turn back at the pool.
  function step() {
    const [x, z] = path[target];
    const dx = x - player.x, dz = z - player.z;
    const range = Math.hypot(dx, dz);
    // Keep fittings in view by strafing while looking slightly inward.
    const circling = pool && target > deckStart && target <= deckEnd;
    const look = circling ? (target <= deckTurn ? 1 : -1) * .68 : 0;
    const turn = Math.atan2(dx, -dz) + look - player.yaw;
    const error = Math.atan2(Math.sin(turn), Math.cos(turn));
    const corner = target === 0 || target === (pool ? deckTurn : outward.length - 1) || target >= path.length - 2;
    const forward = Math.abs(error) > .4 ? 0 : Math.min(slow ? .5 : 1, range / (corner ? .65 : .28));
    const [along] = toLocal(GATE, player.x, player.z);
    const pitch = clamp(-14 + along * 2, -24, -12) * rad;
    const input = {
      move: { x: look ? -Math.sin(look)*forward : 0, y: Math.cos(look)*forward }, run: false, crouch: false,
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
    if (pool) {
      if (north.wet(player.x,player.z,.38)) snags.push("Entered water clearance");
      if (onDeck()) deckMetres += moved;
      else if (circling) snags.push("Left the traced apron during circuit");
    }
    if (tick >= (pool ? 125 : 60) * (slow ? 2 : 1) * hz) snags.push("Round trip timed out");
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
        leg: leg(),
        ...(pool ? {target, onDeck:onDeck(), deckMetres, groundY:world.groundY(player.x,player.z)} : {}),
        station: -along, lateral, playerXZ: [player.x, player.z],
        xyz: camera.position.toArray(), yaw: player.yaw / rad, pitch: player.pitch / rad,
        inputs, snags: [...snags], done: complete(),
      };
    },
  };
}
module.exports = { touristRoute };
