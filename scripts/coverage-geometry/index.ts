import { gunzipSync, strFromU8 } from "fflate";
import { areas } from "../../src/coverage-dashboard/snapshot.json";
import {
  accessStatus,
  finishStatus,
} from "../../src/coverage-dashboard/status";
import "./style.css";

declare const __GEOMETRY_CURRENT__: boolean;
const fresh = __GEOMETRY_CURRENT__;
type Point = [number, number];
type Direction = { outcome: string; stop?: Point };
type Row = {
  key: string;
  id: string;
  area: string;
  state: string;
  issue: number;
  label?: string;
  at?: Point;
  cam?: string;
  cameraRegion?: string;
  cameraDistance?: number;
  cameraKind?: "local" | "fallback" | "unavailable";
  gaps?: number;
  parts?: number;
  ids?: string[];
  producer?: string;
  source?: string;
  neighbours?: string[];
  confidence?: string;
  priority?: number;
  near?: string;
  photo?: string;
  example?: { base: number; available: number };
  access?: string;
  forward?: Direction;
  reverse?: Direction;
  points?: Point[];
  boundary?: string;
};
type Total = {
  area: string;
  ids: number;
  gaps: number;
  inherited: number;
  missing: number;
  parts: number;
  breaks: number;
};
type Audit = {
  revision: string;
  routeRevision: string;
  totals: Total[];
  rows: Row[];
  routes: Row[];
  unresolved: Row[];
};
const repo = "https://github.com/daveyboyc/villacana-venture";
const evidence =
  repo +
  "/blob/" +
  (location.pathname.includes("/pr-") ? "coverage/issue-751" : "main") +
  "/docs/coverage/geometry/";
const el = (id: string) => document.getElementById(id)!;
const layer = el("layer") as HTMLSelectElement;
const panel = document.createElement("section");
panel.id = "geometry";
panel.hidden = true;
el("inspector").after(panel);
const stats = document.createElement("div");
stats.id = "geometry-summary";
el("summary").after(stats);
const esc = (s: string) =>
  s.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll('"', "&quot;");
const name = (s: string) =>
  s === "whole-resort"
    ? "Shared / unassigned"
    : s
        .replaceAll("-", " ")
        .replace(/\b\w/g, (c) => c.toUpperCase())
        .replace("Dali", "Dalí");
const number = (n: number) => n.toLocaleString("en-GB");
const link = (url: string, title: string) =>
  `<a href="${esc(url)}" target="_blank" rel="noopener">${esc(title)}</a>`;
const format = (p: Point) => p.map((n) => n.toFixed(2)).join(", ");
const states: Record<string, [string, string, string]> = {
  gap: ["×", "Gap", "#af3125"],
  inherited: ["●", "Inherited", "#f1be32"],
  replaced: ["◆", "Reviewed replacement", "#2967ab"],
  unknown: ["?", "Unverified", "#415662"],
  unlocated: ["?", "Unlocated", "#415662"],
  break: ["⛓︎", "Break", "#b64b08"],
  island: ["⛓︎", "Island", "#b64b08"],
  destination: ["⛓︎", "Unreached", "#b64b08"],
  sampled: ["·", "Sampled", "#556c70"],
  lock: ["🔒", "Restricted", "#4a3b64"],
};
const status = (r: Row) => (r.parts && !fresh ? "unknown" : r.state);
const title = (r: Row) =>
  r.state === "unlocated" && r.label
    ? r.label + " · " + r.id
    : r.id.startsWith("unresolved:") ||
        r.id.startsWith("plant:") ||
        r.id.startsWith("anchor:")
      ? (r.producer || "") + " · " + r.label
      : r.id;
const kinds: Record<string, string[]> = {
  "Gaps and breaks": ["gap", "break", "island", "destination", "lock"],
  "Geometry gaps": ["gap"],
  "Route breaks": ["break", "island", "destination"],
  Restricted: ["lock"],
  "Inherited or replaced": ["inherited", "replaced"],
  Unverified: ["unknown"],
  Unlocated: ["unlocated"],
  "All records": [],
};
let data: Audit | undefined, loading: Promise<Audit> | undefined;
let records: Row[] = [],
  matches: Row[] = [],
  selected: Row | undefined,
  page = 0;
const limit = 12;
const query = () => new URL(location.href);
const select = (id: string) => el(id) as HTMLSelectElement;
const search = () => el("geometry-search") as HTMLInputElement;
const urlFor = (area: string, feature?: string) => {
  const url = query();
  url.hash = area;
  if (feature) url.searchParams.set("feature", feature);
  else url.searchParams.delete("feature");
  return url;
};

function renderMap() {
  const svg = el("map").querySelector("svg")!;
  svg.querySelector(".geometry-pins")?.remove();
  el("legend").innerHTML =
    `× Gap · ● Inherited · ◆ Reviewed replacement · ? Unverified · 🔒 Restricted · <b>Broken link · provisional</b>
    <p>Select an area to see individual gaps. Orange badges count draft breaks. Zoom to separate nearby pins. A height gap needs inspection. Overlap alone cannot prove a match.</p>`;
  const boundaryHint = el("boundary-key").querySelector("p");
  if (
    el("map").classList.contains("outlined") &&
    boundaryHint &&
    !svg.dataset.planView
  )
    boundaryHint.textContent =
      "Tap the line, an orange number or a red dot. Geometry markers remain visible.";

  // The inventory extends beyond the original street plan. Keep the same
  // metres and north-up orientation, even for candidates beyond its edges.
  const points = matches.filter((r) => r.at);
  const overview =
    !selected &&
    !select("geometry-area").value &&
    !search().value &&
    select("geometry-kind").value === "Gaps and breaks" &&
    el("map").style.width === "100%";
  const cells = new Map<string, Row[]>();
  const size = 16 / (parseFloat(el("map").style.width || "100") / 100);
  for (const r of points) {
    const [x, z] = r.at!;
    const key = overview
      ? r.area
      : Math.floor(x / size) + "/" + Math.floor(z / size);
    if (!cells.has(key)) cells.set(key, []);
    cells.get(key)!.push(r);
  }
  // Keep areas with zero detected gaps visible as unverified.
  if (overview)
    for (const a of areas) {
      if (!cells.has(a.area)) {
        const unknown = records.find(
          (r) => r.area === a.area && r.state === "unknown",
        );
        if (unknown) cells.set(a.area, [unknown]);
      }
    }
  // The host replaces the SVG on each boundary change. Cache its initial
  // viewBox on that SVG so subsequent searches can shrink back to the plan.
  svg.dataset.planView ??= svg.getAttribute("viewBox")!;
  const [left, top, width, height] = svg.dataset.planView
    .split(" ")
    .map(Number);
  const view = [left, top, left + width, top + height];
  for (const { at } of overview ? [] : points) {
    const [x, z] = at!;
    view[0] = Math.min(view[0], x - 12);
    view[1] = Math.min(view[1], z - 12);
    view[2] = Math.max(view[2], x + 12);
    view[3] = Math.max(view[3], z + 12);
  }
  el("viewport").style.aspectRatio = String(
    (view[2] - view[0]) / (view[3] - view[1]),
  );
  svg.setAttribute(
    "viewBox",
    [view[0], view[1], view[2] - view[0], view[3] - view[1]].join(" "),
  );
  el("map").querySelector<HTMLElement>(".scale")!.style.width =
    5000 / (view[2] - view[0]) + "%";
  const pins: string[] = [];
  for (const group of cells.values()) {
    const r = group.find((r) => status(r) === "gap") || group[0];
    const state = status(r),
      [symbol, label, colour] = states[state];
    if (overview) {
      const area = areas.find((a) => a.area === r.area);
      const x = area?.x ?? 74,
        y = area?.y ?? -53;
      const gaps = group.filter((row) => row.gaps).length;
      const breaks = group.filter((row) => row.state === "break").length;
      const caption = area ? name(r.area) : "Shared";
      pins.push(`<g class="geometry-pin" data-area="${r.area}" transform="translate(${x} ${y})">
        <title>${caption} · ${gaps} gaps · ${breaks} breaks</title>
        <circle r="11" fill="${state === "unknown" || !fresh ? "url(#hatch)" : colour}" stroke="white" stroke-width="1.5"/>
        <text y="3" font-size="9">${fresh ? (gaps ? "×" + gaps : breaks ? "!" + breaks : "?") : "?"}</text>
        ${breaks ? `<circle cx="10" cy="-8" r="6" fill="#b64b08" stroke="white"/><text x="10" y="-5" font-size="8">${breaks}</text>` : ""}
        <text y="20" class="pin-count">${caption}</text></g>`);
      continue;
    }
    const [x, y] = r.at!;
    const text = group.length > 1 ? group.length : "";
    const broken = colour === "#b64b08";
    pins.push(`<g class="geometry-pin" data-key="${esc(r.key)}" transform="translate(${x} ${y}) scale(${size / 16})">
      <title>${esc(label + " · " + title(r) + " · " + group.length)}</title>
      <circle r="6.5" fill="${state === "unknown" ? "url(#hatch)" : colour}" stroke="white" stroke-width="1"/>
      ${
        broken
          ? '<path d="M-1 -3l1 -1a2.5 2.5 0 0 1 4 4l-1 1M1 3l-1 1a2.5 2.5 0 0 1-4 -4l1 -1" stroke="white" stroke-width="1.6" fill="none"/>'
          : `<text y="3.4" font-size="10">${symbol}</text>`
      }
      <text x="7" y="-4" class="pin-count">${text}</text></g>`);
  }
  const lines = points
    .filter((r) => r.points?.length)
    .map(
      (r) =>
        `<polyline points="${r.points!.join(" ")}" fill="none" stroke="${states[r.state][2]}" stroke-width="1.7" stroke-dasharray="3 2"/>`,
    );
  const ring = selected?.at
    ? `<circle cx="${selected.at[0]}" cy="${selected.at[1]}" r="${size * 0.56}" fill="none" stroke="#005d98" stroke-width="${size / 9}" pointer-events="none"/>`
    : "";
  svg.insertAdjacentHTML(
    "beforeend",
    `<g class="geometry-pins"><defs><pattern id="hatch" width="3" height="3" patternUnits="userSpaceOnUse"><rect width="3" height="3" fill="#385560"/><path d="M0 3L3 0" stroke="#91a7ac" stroke-width="1"/></pattern></defs>${lines.join("")}${pins.join("")}${ring}</g>`,
  );
  svg.onclick = (event) => {
    const region = (event.target as Element)
      .closest("[data-area]")
      ?.getAttribute("data-area");
    if (region) {
      select("geometry-area").value = region;
      if (!matches.some((r) => r.area === region))
        select("geometry-kind").value = "All records";
      filter();
      return;
    }
    const key = (event.target as Element)
      .closest("[data-key]")
      ?.getAttribute("data-key");
    const r = matches.find((r) => r.key === key);
    if (r) choose(r, true);
  };
}

function detail(r: Row) {
  const [symbol, label] = states[status(r)];
  const a = areas.find((a) => a.area === r.area);
  const access = a ? accessStatus(a) : "unknown",
    finish = a ? finishStatus(a) : "unknown";
  const direction = (d?: Direction) =>
    d ? esc(d.outcome) + (d.stop ? " at " + format(d.stop) : "") : "unverified";
  const coordinates = r.at ? format(r.at) : "unlocated";
  const camera =
    r.cam && r.at
      ? `./afterlight?cam=${encodeURIComponent(r.cam)}&q=performance&autostart=1`
      : "";
  const cameraLabel =
    r.cameraKind === "local" ? "Nearby Afterlight" : "Afterlight fallback";
  const audit = r.parts
    ? evidence + "README.md"
    : repo + "/pull/" + (r.issue === 748 ? 780 : 779);
  return `<strong>${symbol} ${label} · ${esc(name(r.area))}</strong><code>${esc(r.id)}</code>
    ${r.label ? esc(r.label) : ""}
    ${
      r.parts
        ? `<p>${fresh ? "" : "Archived · "}${r.gaps} / ${r.parts} parts flagged · ${esc(r.confidence!)}${r.gaps ? " · Priority " + r.priority : ""}<br>${esc(r.producer!)}
      ${r.example ? `<br>Example height ${r.example.base} m in Base · at most ${r.example.available} m available` : ""}
      ${r.near ? "<br>Near " + esc(r.near) + " · cause unverified" : ""}
      ${r.neighbours?.length ? "<br>Spatial leads · " + esc(r.neighbours.join(", ")) : ""}</p>
      ${r.ids?.length ? `<details><summary>Flagged parts (${r.ids.length})</summary>${r.ids.map((id) => "<code>" + esc(id) + "</code>").join("")}</details>` : ""}`
        : ""
    }
    ${
      r.access
        ? `<p>Draft #749 · ${esc(r.access)} access ${r.boundary ? " · barrier " + esc(r.boundary) : ""}
      <br>Forward · ${direction(r.forward)}<br>Return · ${direction(r.reverse)}</p>`
        : ""
    }
    <p>${coordinates} · ${link(audit, "Evidence")} · ${link(repo + "/issues/" + r.issue, "#" + r.issue)}
      ${r.photo ? link("./base?view=map&photo=" + encodeURIComponent(r.photo.replace(/\.jpg$/i, "")), r.photo) : ""}</p>
    ${r.at ? link("./base?view=overview&details=1&inspect=" + r.at.join(",") + ",28,65,0", "Base at point") : ""}
    ${camera ? link(camera, cameraLabel + " · " + r.cam + " · " + name(r.cameraRegion!) + " · " + r.cameraDistance + " m") : "No local Afterlight view available"}
    <p>Separate area reviews · ${link("?layer=access#" + r.area, "Access · " + { green: "returned", orange: "defect", red: "blocked", lock: "restricted", unknown: "unverified", blue: "", yellow: "" }[access])}
      · ${link("?layer=finish#" + r.area, "Finish · " + { green: "Elena approved", blue: "richer", yellow: "Base complete", red: "incomplete", unknown: "unverified", lock: "", orange: "" }[finish])}</p>`;
}

function choose(r: Row, focus = false) {
  selected = r;
  page = Math.floor(matches.indexOf(r) / limit);
  history.replaceState(null, "", urlFor(r.area, r.key));
  renderList();
  renderMap();
  centerSelection();
  if (focus) el("geometry-detail").focus();
}

function centerSelection() {
  const r = selected;
  if (r?.at) {
    const svg = el("map").querySelector("svg")!;
    const box = svg.viewBox.baseVal,
      viewport = el("viewport");
    viewport.scrollLeft =
      ((r.at[0] - box.x) / box.width) * svg.clientWidth -
      viewport.clientWidth / 2;
    viewport.scrollTop =
      ((r.at[1] - box.y) / box.height) * svg.clientHeight -
      viewport.clientHeight / 2;
  }
}
function renderList() {
  el("geometry-detail").innerHTML = selected ? detail(selected) : "";
  const start = page * limit;
  el("geometry-count").textContent = matches.length
    ? `${start + 1}–${Math.min(start + limit, matches.length)} of ${number(matches.length)}`
    : "No matching records";
  el("geometry-list").innerHTML = matches
    .slice(start, start + limit)
    .map((r, i) => {
      const [symbol, label] = states[status(r)];
      return `<button data-index="${start + i}" aria-pressed="${selected === r}"><span>${symbol} ${label} · ${esc(name(r.area))} ${r.gaps ? "· " + r.gaps + " parts" : ""}</span>${esc(title(r))}${r.parts && r.at ? `<small> #${r.issue} · ${format(r.at)}</small>` : ""}</button>`;
    })
    .join("");
  (el("geo-prev") as HTMLButtonElement).disabled = !page;
  (el("geo-next") as HTMLButtonElement).disabled =
    start + limit >= matches.length;
}
function filter(initial?: Row) {
  const term = search().value.toLowerCase().trim();
  const area = select("geometry-area").value;
  const allowed = kinds[select("geometry-kind").value];
  matches = records.filter(
    (r) =>
      (!area || r.area === area) &&
      (!allowed.length || allowed.includes(r.state)) &&
      (!term ||
        [
          r.id,
          r.area,
          r.label,
          r.producer,
          r.source,
          r.near,
          ...(r.neighbours || []),
          "#" + r.issue,
          ...(r.ids || []),
        ].some((s) => s?.toLowerCase().includes(term))),
  );
  page = 0;
  selected = undefined;
  if (initial && matches.includes(initial)) choose(initial);
  else {
    history.replaceState(null, "", urlFor(area));
    renderMap();
    renderList();
  }
}
function render(d: Audit) {
  const id = query().searchParams.get("feature");
  const item = id ? records.find((r) => r.key === id) : undefined;
  const gaps = d.rows.filter((r) => r.gaps).length;
  const flagged = d.totals.reduce((n, r) => n + r.missing, 0);
  stats.innerHTML = `<strong>${fresh ? "Geometry" : "? Stale geometry · at audit"} · ${d.revision.slice(0, 8)}</strong>
    <br>${number(gaps)} / ${number(d.rows.length)} candidates flagged · ${number(flagged)} / ${number(d.totals.reduce((n, t) => n + t.parts, 0))} parts
    <br>${number(d.rows.filter((r) => r.state === "unknown").length)} unverified candidates · ${d.rows.filter((r) => r.state === "inherited").length} inherited`;
  panel.innerHTML = `<h2>Geometry and route findings</h2>
    <p>Route results from ${link(repo + "/pull/779", "#749 draft")} at ${d.routeRevision.slice(0, 8)} failed review. Keep access unchanged.</p>
    <label>Area<select id="geometry-area"><option value="">All areas</option>${d.totals.map((t) => `<option value="${t.area}">${name(t.area)}</option>`).join("")}</select></label>
    <label>Show<select id="geometry-kind">${Object.keys(kinds)
      .map((k) => "<option>" + k + "</option>")
      .join("")}</select></label>
    <label>Search<input id="geometry-search" type="search" placeholder="Area, route, ID or #756"></label>
    <div id="geometry-detail" tabindex="-1" aria-live="polite"></div>
    <div class="pages"><button id="geo-prev">Previous</button><span aria-live="polite" id="geometry-count"></span><button id="geo-next">Next</button></div>
    <div id="geometry-list"></div>`;
  const table = el("geometry-table");
  table.innerHTML = `<h3>Area progress</h3><p>Gaps / candidates · provisional breaks</p>
    <table><thead><tr><th>Area</th><th>Gaps</th><th>Breaks</th></tr></thead><tbody>${d.totals.map((t) => `<tr><td><button value="${t.area}">${name(t.area)}</button></td><td>${t.gaps} / ${t.ids}</td><td>${t.breaks}</td></tr>`).join("")}</tbody></table>
    ${link(evidence + "progress.md", "Progress and priorities")} · ${link(evidence + "gaps.csv", "Ranked CSV")}`;
  const area = select("geometry-area"),
    kind = select("geometry-kind");
  area.value = item?.area || location.hash.slice(1);
  if (!area.value) area.value = "";
  if (item && !kinds[kind.value].includes(item.state))
    kind.value = "All records";
  area.onchange = kind.onchange = () => filter();
  search().oninput = () => filter();
  table.onclick = (e) => {
    const target = (e.target as Element).closest("button");
    if (target) {
      area.value = target.value;
      kind.value = "All records";
      search().value = "";
      filter();
      area.focus();
    }
  };
  el("geometry-list").onclick = (e) => {
    const index = (e.target as Element).closest("button")?.dataset.index;
    if (index) choose(matches[Number(index)], true);
  };
  el("geo-prev").onclick = () => {
    page--;
    renderList();
  };
  el("geo-next").onclick = () => {
    page++;
    renderList();
  };
  filter(item);
}

async function sync() {
  const active = layer.value === "geometry";
  panel.hidden = stats.hidden = el("geometry-table").hidden = !active;
  el("inspector").hidden = el("summary").hidden = el("audit").hidden = active;
  document.body.classList.toggle("geometry-active", active);
  if (!active) return;
  panel.textContent = "Loading geometry…";
  try {
    loading ??= fetch(
      new URL("../../docs/coverage/geometry/map.json.gz", import.meta.url),
    ).then(async (response) => {
      if (!response.ok) throw Error("Map unavailable");
      const bytes = new Uint8Array(await response.arrayBuffer());
      return JSON.parse(
        strFromU8(bytes[0] === 31 ? gunzipSync(bytes) : bytes),
      ) as Audit;
    });
    data = await loading;
    if (layer.value !== "geometry") return;
    records = [
      ...data.rows.filter((r) => r.priority === 1),
      ...data.routes.filter(
        (r) => r.state !== "sampled" && r.state !== "unlocated",
      ),
      ...data.rows.filter((r) => r.priority !== 1),
      ...data.routes.filter(
        (r) => r.state === "sampled" || r.state === "unlocated",
      ),
      ...data.unresolved,
    ];
    render(data);
  } catch (error) {
    loading = undefined;
    console.error(error);
    panel.textContent = "Geometry unavailable. Switch layers and retry.";
  }
}

const table = document.createElement("div");
table.id = "geometry-table";
el("routes").after(table);
layer.add(new Option("Geometry", "geometry"), 2);
layer.addEventListener("change", () => {
  if (layer.value !== "geometry")
    history.replaceState(null, "", urlFor(location.hash.slice(1)));
  void sync();
});
// The dashboard's onchange draws the new plan first. Reattach only the
// overlay, preserving filters, current page, expanded parts and selection.
el("boundary").addEventListener("change", () => {
  if (layer.value !== "geometry" || !panel.querySelector("#geometry-area"))
    return;
  renderMap();
  centerSelection();
});
window.addEventListener("popstate", sync);
for (const id of ["in", "out"])
  el(id).addEventListener("click", () => {
    if (data && layer.value === "geometry") renderMap();
  });
if (query().searchParams.get("layer") === "geometry") {
  layer.value = "geometry";
  layer.dispatchEvent(new Event("change"));
} else void sync();
