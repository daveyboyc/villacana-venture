const { output } = require("./common.cjs");
const out = {};
for (const id of ["old", "keys", "touch"]) {
  if (!require("fs").existsSync(__dirname + "/" + id + ".json")) continue;
  const { routes, errors } = require("./" + id + ".json");
  out[id] = { errors };
  for (const [name, { pose, turn, data: d }] of Object.entries(routes)) {
    const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
    const stop = d[turn],
      face = ([x, z]) => ((x + 124) * 1.03 - (z - 232.865) * 0.5) / Math.hypot(0.5, 1.03);
    out[id][name] = {
      frames: d.length,
      stop: stop.slice(0, 6),
      end: d.at(-1).slice(0, 6),
      worstStride: Math.max(...d.slice(1).map((a, i) => dist(a, d[i]))),
      maxDY: Math.max(...d.slice(1).map((a, i) => Math.abs(a[2] - d[i][2]))),
      maxSupportDelta: Math.max(...d.map((a) => Math.abs(a[6]))),
      unsupported: d.filter((a) => a[6] == null || !a[7]).length,
      transfer: d.filter((a) => a[8] || a[9] !== "coast").length,
      returnOffset: dist(d.at(-1), pose),
      closestReturn: Math.min(...d.slice(turn).map((a) => dist(a, pose))),
      crossedPlane: ["inside", "outside"].includes(name) ? d.some((a) => face(a) * face(pose) < 0) : null,
      stall: dist(stop, d[turn - 4]),
      supports: [...new Set(d.map((a) => a[10]))],
    };
  }
}
output("summary", out);
console.log(JSON.stringify(out));
