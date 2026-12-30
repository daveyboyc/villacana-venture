// Survey the same world coordinates on both revisions. The bounds contain
// David's entire walkable boundary, including the beach beyond #779's map.
export const step = 0.4,
  width = 1200,
  height = 1250;
export const cell = (x, z) => Math.round((z + 140) / step) * width + Math.round((x + 250) / step);
export const point = (i) => [((i % width) * 4 - 2500) / 10, (Math.floor(i / width) * 4 - 1400) / 10];

// Adapted from #779's surveyBuild. Retain directed steps, joins and the
// newer fallback-ground transfers. Don't start a fill at every camera.
export async function survey(world, region, player) {
  const { crossing } = await import("/src/pilot/joins.ts");
  const { MAX_GROUND_STEP } = await import("/src/base-walk.ts");
  const bits = new Uint8Array(width * height),
    cross = [];
  // canStep reads the same expensive fallback terrain up to eight times
  // per cell. Cache only during this immutable mounted survey.
  const heightAt = world.groundY;
  const levels = new Float64Array(bits.length).fill(NaN);
  world.groundY = (x, z) => {
    const i = cell(x, z);
    if (Number.isNaN(levels[i])) levels[i] = heightAt(x, z);
    return levels[i];
  };
  for (let i = 0; i < bits.length; ++i) {
    const [x, z] = point(i);
    if (!world.walkable(x, z)) continue;
    if (!i || i % width === 0 || i % width === width - 1 || i < width || i >= bits.length - width)
      throw Error("Extend the survey bounds at " + [x, z]);
    bits[i] = 1;
    world.groundY(x, z);
    const join = crossing(region, x, z);
    if (join && world.walkable(...join.spot)) cross.push([i, join.to, cell(...join.spot)]);
    else {
      const to = world.transfer?.(x, z);
      if (to) cross.push([i, to, i, world.groundY(x, z)]);
    }
    for (const offset of [1, width]) {
      if (!bits[i - offset]) continue;
      const [a, b] = point(i - offset);
      // Don't jump thin obstacles between samples. Player.update advances
      // at most 8 cm at a time. canStep also checks changes of level.
      let clear = true;
      for (let k = 1; k < 5; k++) {
        if (!world.walkable(x + ((a - x) * k) / 5, z + ((b - z) * k) / 5)) {
          clear = false;
          break;
        }
      }
      if (!clear) continue;
      if (world.canStep(x, z, a, b)) bits[i] |= offset === 1 ? 2 : 4;
      if (world.canStep(a, b, x, z)) bits[i - offset] |= offset === 1 ? 8 : 16;
    }
  }
  world.groundY = heightAt;
  const y = Int16Array.from(levels, (v) => Math.round(v * 1000));
  function encode(bits) {
    let encoded = "";
    for (let i = 0; i < bits.length; i += 16384) encoded += String.fromCharCode(...bits.subarray(i, i + 16384));
    return btoa(encoded);
  }
  return {
    y: encode(new Uint8Array(y.buffer)),
    bits: encode(bits),
    cross,
    entry: cell(player.x, player.z),
    maxStep: MAX_GROUND_STEP,
  };
}
