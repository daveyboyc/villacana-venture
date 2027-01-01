// Plan of the connectivity findings, issue #749. North is up, one unit is a metre.
const { spot } = require("./walk-graph.cjs");

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");

function draw({ report, a }) {
  // Ground as half-metre runs, worst status last so it stays visible where builds overlap.
  const cell = 0.5, layers = { connected: new Set(), "exit-only": new Set(), island: new Set(), "one-way-trap": new Set() };
  for (const c of a.comps) if (c.cells.length * a.step ** 2 >= 0.1) for (const n of c.cells) {
    const [x, z] = spot(a.regions[c.region], n, a.step);
    layers[c.status].add(Math.round(z / cell) * 10000 + Math.round(x / cell));
  }
  const runs = (set) => {
    const keys = [...set].sort((p, q) => p - q);
    let out = "";
    for (let i = 0; i < keys.length; ) {
      let n = 1;
      while (keys[i + n] === keys[i] + n) n++;
      const z = Math.round(keys[i] / 10000), x = keys[i] - z * 10000;
      out += "M" + (x * cell - cell / 2) + " " + z * cell + "h" + n * cell;
      i += n;
    }
    return out;
  };
  const line = (pts, attrs) => `<polyline points="${pts.map((p) => p.join(",")).join(" ")}" ${attrs}/>`;
  const label = ([x, z], text, dx = 3, anchor = "start") => `<text x="${x + dx}" y="${z + 1.3}" text-anchor="${anchor}">${esc(text)}</text>`;
  const mid = (g) => g.from.map((v, i) => (v + g.to[i]) / 2);
  const parts = [];
  const paint = { connected: "#8fa39a", "exit-only": "#7da7d9", island: "#d62f2f", "one-way-trap": "#a020c0" };
  for (const [k, set] of Object.entries(layers)) if (set.size) parts.push(`<path d="${runs(set)}" stroke="${paint[k]}" stroke-width="${cell}"/>`);
  for (const s of report.streets) for (const g of s.gaps) {
    parts.push(line([g.from, g.to], 'stroke="#e07000" stroke-width="1" stroke-dasharray="2 1.5"'));
    if (g.position !== "between" && g.length < 15) continue;
    parts.push(label(mid(g), "✕ " + s.id.replace("path-route:", "") + " " + Math.round(g.length) + " m", 2));
  }
  const taken = [];
  for (const d of report.destinations) if (d.kind !== "garden-gate" && d.nearest) {
    const at = d.nearest.at, ok = d.status === "reached";
    parts.push(`<circle cx="${at[0]}" cy="${at[1]}" r="1.8" fill="${ok ? "#1c6e4a" : "#fff"}" stroke="${ok ? "#fff" : "#d62f2f"}" stroke-width=".6"/>`,
      label([at[0], at[1] + 5 * taken.filter((p) => Math.hypot(p[0] - at[0], p[1] - at[1]) < 4).length], d.id.split(":").pop() + (ok ? "" : " · " + Math.round(d.nearest.distance) + " m short"), -3, "end"));
    taken.push(at);
  }
  for (const j of report.joins) parts.push(line(j.points, 'stroke="#103a8c" stroke-width="2.5"'));
  for (const b of report.barriers) parts.push(line(b.line, 'stroke="#111" stroke-width="2"'), label(b.line[0], "▮ " + b.id, 2));
  for (const i of report.islands) if (i.kind === "isolated") parts.push(label([i.centre[0], i.centre[1] - 5], "island " + Math.round(i.area) + " m²", 2));
  for (const w of report.throughWalls) if (w.steps >= 20) parts.push(line([[w.at[0] - 1.2, w.at[1] - 1.2], [w.at[0] + 1.2, w.at[1] + 1.2]], 'stroke="#7a1fa2" stroke-width="1.1"'),
    line([[w.at[0] - 1.2, w.at[1] + 1.2], [w.at[0] + 1.2, w.at[1] - 1.2]], 'stroke="#7a1fa2" stroke-width="1.1"'));
  const [x, z] = report.entry.point;
  parts.push(`<path d="M${x} ${z - 4}l3 6h-6z" fill="#103a8c"/>`, label([x, z], "entry", 4));
  const key = [["#8fa39a", "reached from the entry, and back"], ["#d62f2f", "isolated ground"], ["#7da7d9", "past a join, never stood on"],
    ["#e07000", "mapped street with no connected ground"], ["#103a8c", "join between two builds"], ["#111", "closed gate or private threshold"],
    ["#7a1fa2", "drawn wall a visitor can walk through"]];
  const box = [-262, -100, 424, 366];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${box.join(" ")}" width="1272" height="1098" font-family="sans-serif" font-size="4" fill="#222">
<title>Afterlight walking connectivity</title><rect x="${box[0]}" y="${box[1]}" width="${box[2]}" height="${box[3]}" fill="#fbf9f4"/>
<g fill="none">${parts.filter((p) => /^<(path d="M[-\d.]+ [-\d.]+h|polyline)/.test(p)).join("\n")}</g>
${parts.filter((p) => !/^<(path d="M[-\d.]+ [-\d.]+h|polyline)/.test(p)).join("\n")}
${key.map(([c, t], i) => `<rect x="-255" y="${170 + i * 7}" width="6" height="3.5" fill="${c}"/><text x="-246" y="${173.2 + i * 7}">${t}</text>`).join("\n")}
<text x="-255" y="224" font-size="3.4">● reached place  ○ place not reached. Mapped streets are good to 1 to 2 m. Access to every street is unconfirmed.</text>
<path d="M-255 230h50" stroke="#222" stroke-width=".8"/><text x="-255" y="236">50 m · ${esc(report.revision.slice(0, 8))} · north up</text>
</svg>
`;
}
module.exports = { draw };
