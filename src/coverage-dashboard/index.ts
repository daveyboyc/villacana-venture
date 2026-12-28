import { areas, global, map, date, revision } from "./snapshot.json";

const repo = "https://github.com/daveyboyc/villacana-venture";
const el = (id: string) => document.getElementById(id)!;
const link = (url: string, label: string) =>
  `<a href="${url}" target="_blank" rel="noopener">${label} ↗</a>`;
const ratio = (r: typeof global.parity) =>
  r.required ? `${r.passed} / ${r.required}` : "Unassessed";
const name = (s: string) =>
  s.replaceAll("-", " ").replace(/\b\w/g, (c) => c.toUpperCase());
const layer = el("layer") as HTMLSelectElement;
const area = el("area") as HTMLSelectElement;
area.innerHTML = areas
  .map((a) => `<option value="${a.area}">${name(a.area)}</option>`)
  .join("");
area.onchange = () => (location.hash = area.value);
el("summary").innerHTML =
  `Archived audit · ${date} · ${link(repo + "/blob/main/docs/coverage/whole-resort/README.md", revision.slice(0, 8))} · May differ from the current build.<br>
${ratio(global.parity)} Base features signed off · ${ratio(global.directed)} public directions passed ·
${global.blocked} blocked · ${global.untested} untested · ${global.unknown} unknown access records`;
for (const id of global.unplaced)
  el("unplaced").appendChild(document.createElement("li")).textContent = id;

type Source = { name: string; why: string; level: string; ring?: number[][]; points?: number[][]; at?: number[] };
let sources: Promise<{ features: Source[]; gaps: Source[]; levels: { id: string; colour: string }[] }> | undefined;
async function showEvidence(svg: SVGSVGElement) {
  try {
    sources ??= fetch("./confidence.json").then(r => {
      if (!r.ok) throw Error("Missing confidence");
      return r.json();
    });
    const data = await sources;
    for (const f of [...data.features, ...data.gaps]) {
      const coords = f.ring ?? f.points;
      if (!coords && !f.at) continue;
      const colour = data.levels.find(l => l.id === (f.level ?? "gap"))?.colour ?? "#777";
      const node = document.createElementNS(svg.namespaceURI, f.at ? "circle" : f.ring ? "polygon" : "polyline");
      if (f.at) {
        node.setAttribute("cx", String(f.at[0]));
        node.setAttribute("cy", String(f.at[1]));
        node.setAttribute("r", "2");
      } else node.setAttribute("points", coords!.join(" "));
      node.setAttribute("fill", f.points ? "none" : colour);
      node.setAttribute("stroke", colour);
      node.setAttribute("stroke-width", ".6");
      node.appendChild(document.createElementNS(svg.namespaceURI,"title")).textContent = f.name + " · " + f.why;
      svg.append(node);
    }
    if (svg.isConnected) el("legend").textContent = "Base evidence only. Red dots show recorded gaps. Hover for source notes. ";
    if (svg.isConnected) for (const level of data.levels) {
      const key = el("legend").appendChild(document.createElement("span"));
      key.style.borderBottom = "4px solid " + level.colour;
      key.style.display = "inline-block";
      key.style.marginRight = ".6em";
      key.textContent = level.id;
    }
  } catch {
    sources = undefined;
    if (svg.isConnected) el("legend").textContent = "Base evidence unavailable";
  }
}

function draw() {
  const selected =
    areas.find((a) => a.area === location.hash.slice(1)) ??
    areas.find((a) => a.area === "main-pool")!;
  area.value = selected.area;
  const walk = layer.value === "access";
  el("legend").textContent = walk
    ? "× Blocked   ·   ! Defect   ·   ? Unverified. Dots mark approximate areas, not route locations."
    : "? Finish unverified. A missing sign-off does not prove geometry is absent.";
  el("map").innerHTML =
    `<svg viewBox="-265 -100 350 365" role="img" aria-label="Registry buildings, pools and streets, north up">
    <path fill="#c8d4cd" d="${map.houses}"/><path fill="#80bdc7" d="${map.pools}"/>
    <path fill="none" stroke="#899f96" stroke-width="1.6" d="${map.lanes}"/></svg>` +
    areas
      .map((a) => {
        const symbol = walk && a.blocked ? "×" : walk && a.defects ? "!" : "?";
        const label = name(a.area);
        return `<a href="#${a.area}" title="${label}" aria-label="${label} ${symbol}" aria-current="${a === selected}" data-symbol="${symbol}" style="left:${(a.x + 265) / 3.5}%;top:${(a.y + 100) / 3.65}%">${symbol}</a>`;
      })
      .join("");
  const { confidence: c, tasks, pair } = selected;
  const audit = repo + "/blob/main/docs/coverage/areas/" + selected.area + "/";
  if (layer.value === "sources") void showEvidence(el("map").querySelector("svg")!);
  const cam = selected.area === "main-pool" ? "P2M" : selected.view;
  el("report").innerHTML = `
    <h2>${name(selected.area)}</h2>
    <p>${selected.blocked} blocked · ${selected.defects} defective directions · ${selected.untested} untested · ${selected.unknown} unknown access records</p>
    <dl>
    <dt>Structure</dt><dd>${ratio(selected.parity)} signed off</dd>
    <dt>Photo accuracy</dt><dd>Unscored</dd>
    <dt>Walkability</dt><dd>${ratio(selected.directed)} directions<br>${ratio(selected.reachable)} destinations</dd>
    <dt>Architectural finish</dt><dd>${selected.finish}</dd>
    <dt>Lighting &amp; realism</dt><dd>Unscored</dd>
    <dt>Mobile performance</dt><dd>${link(repo + "/blob/main/docs/coverage/whole-resort/devices.md", "Unverified")}</dd>
    </dl>
    <p>Source confidence · ${Object.entries(c)
      .map(([key, count]) => count + " " + key)
      .join(" · ")}</p>
    <h3>Recorded comparison · ${selected.view}</h3>
    ${link(audit + pair[0], "Base details")} &nbsp; ${link(audit + pair[1], "Afterlight midday")} &nbsp; ${link(audit + "README.md", "Photo evidence")}
    ${cam ? `<p>${cam === "P2M" ? "Isolated deck review" : "Review camera"} · ${link("./afterlight?cam=" + cam, cam)} · ${link("./afterlight?cam=" + cam + "&review=clay", "Clay")} · ${link("./afterlight?cam=" + cam + "&review=material", "Material")}<br>Requested camera only. Actual placement may fall back.</p>` : ""}
    <h3>Repair queue · ${tasks.length}</h3><ol></ol>`;
  const list = el("report").querySelector("ol")!;
  for (const task of tasks) {
    const item = list.appendChild(document.createElement("li"));
    item.innerHTML =
      link(repo + "/issues/" + task.issue, "#" + task.issue) + " ";
    item.append(task.title);
  }
}
layer.onchange = draw;
window.addEventListener("hashchange", draw);
draw();
