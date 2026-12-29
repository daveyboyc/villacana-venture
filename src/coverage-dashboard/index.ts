import { areas, global, map, paths, gardens, unplaced } from "./snapshot.json";
import { accessStatus, finishStatus, current } from "./status";
import { mountBoundary } from "./boundary";
declare const __COVERAGE_DATE__: string;
declare const __COVERAGE_REVISION__: string;

const repo = "https://github.com/daveyboyc/villacana-venture";
const audit = repo + "/blob/main/docs/coverage/";
const el = (id: string) => document.getElementById(id)!;
const layer = el("layer") as HTMLSelectElement;
const area = el("area") as HTMLSelectElement;
const route = el("route") as HTMLSelectElement;
const viewport = el("viewport");
// Put observed crossings first, so recorded defects remain easy to reach on touch.
const routes = [...paths, ...gardens].sort(
  (a, b) => Number(!!b.replay) - Number(!!a.replay),
);
type Area = (typeof areas)[number];
type Route = (typeof routes)[number];
const escape = (v: string) =>
  v.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll('"', "&quot;");
const name = (s: string) =>
  s
    .replaceAll("-", " ")
    .replace(/\b\w/g, (c) => c.toUpperCase())
    .replace("Dali", "Dalí");
const link = (url: string, label: string) =>
  `<a href="${escape(url)}" target="_blank" rel="noopener">${escape(label)}</a>`;
const ticket = (id: number) =>
  id ? link(repo + "/issues/" + id, "#" + id) : "No ticket";
const photos = (ids: string[]) =>
  ids.length
    ? ids
        .map((id) => link("./?view=map&photo=" + encodeURIComponent(id), id))
        .join(" · ")
    : "No matched photo";
const replay = (url: string, text: string) =>
  link("." + url + "&coverageView=1", text);
const camera = (cam: string) =>
  cam
    ? replay(
        "/afterlight?cam=" + encodeURIComponent(cam),
        "Area camera · " + cam,
      )
    : "No safe area camera";
const ratio = (r: typeof global.parity) =>
  r.required ? `${r.passed} / ${r.required}` : "Unassessed";

const symbols: Record<string, string> = {
  green: "✓",
  orange: "!",
  red: "×",
  blue: "◆",
  yellow: "●",
  lock: "🔒",
  unknown: "?",
};
const walking = {
  green: "Reached and returned",
  orange: "Passable with defect",
  red: "Blocked or disconnected",
  lock: "Restricted",
  unknown: "Unverified",
};
const finish = {
  green: "Elena approved",
  blue: "Richer than Base",
  yellow: "Base complete",
  red: "Missing or incorrect",
  unknown: "Unverified",
};
function key(status: string, labels: Record<string, string>) {
  return `<span class="key"><b class="symbol ${status}" aria-hidden="true">${symbols[status]}</b> ${labels[status]}</span>`;
}
function ratings(record: Area | Route) {
  const visual = "finishStatus" in record ? record.finishStatus : record.finish;
  return `<div class="ratings">
    <div>Access ${key(accessStatus(record), walking)}</div>
    <div>Finish ${key(finishStatus(record), finish)}</div>
  </div>${current ? "" : `<p class="past">At audit · Access ${key(record.access, walking)} · Finish ${key(visual, finish)}</p>`}`;
}

if (window.parent !== window) {
  el("visit").remove();
  el("return").hidden = false;
  const close = () =>
    parent.postMessage({ type: "coverage-close" }, location.origin);
  el("return").onclick = close;
  window.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      event.preventDefault();
      close();
    }
  });
}
el("audit").innerHTML =
  `${current ? "Audit" : "<strong>Stale evidence</strong>"} · ${__COVERAGE_DATE__} ·
  ${link(audit + "whole-resort/README.md", __COVERAGE_REVISION__.slice(0, 8))}`;
el("summary").innerHTML = `
  <div><b>${global.blocked}</b> blocked</div>
  <div><b>${global.untested}</b> untested</div>
  <div><b>${global.unknown}</b> unknown access</div>
  <small>At audit · ${ratio(global.directed)} public directions passed · ${ratio(global.parity)} Base IDs approved</small>`;
for (const a of areas) area.add(new Option(name(a.area), a.area));
el("unplaced-title").textContent = `Unplaced paths · ${unplaced.length}`;
for (const record of unplaced) {
  const button = document.createElement("button");
  button.dataset.route = record.id;
  button.textContent = record.id;
  button.onclick = () => selectRoute(record.id);
  el("unplaced").append(button);
}

function report(a: Area) {
  const folder = audit + "areas/" + a.area + "/";
  const worst =
    layer.value === "access" &&
    routes.find((p) => a.cause.startsWith(p.id + " · "));
  const cause = layer.value === "finish" ? a.finishCause : a.cause;
  const reason = escape(cause).replace(/#(\d+)/g, (_, id) =>
    ticket(Number(id)),
  );
  el("report").innerHTML = `
    <h2>${name(a.area)}</h2>
    ${ratings(a)}
    <p>${reason} ${worst ? ticket(worst.issue) + ' <button id="inspect">Inspect crossing</button>' : ""}</p>
    <p class="counts">${a.blocked} blocked · ${a.defects} defective directions · ${a.untested} untested · ${a.unknown} unknown access records</p>
    ${a.view === "deck" ? "<p>P2E is the gate fallback. The recorded deck pose is diagnostic only.</p>" : ""}
    <div class="resources">${camera(a.visitor)} · ${photos(a.photos)}</div>
    <details><summary>Record IDs · ${a.ids.length}</summary>${a.ids.map((id) => `<code>${escape(id)}</code>`).join("")}</details>
    <dl>
      <dt>Structure</dt><dd>${ratio(a.parity)} signed off</dd>
      <dt>Photo accuracy</dt><dd>Unscored</dd>
      <dt>Walkability</dt><dd>${ratio(a.directed)} directions<br>${ratio(a.reachable)} destinations</dd>
      <dt>Architectural finish</dt><dd>${escape(a.finish)}</dd>
      <dt>Lighting &amp; realism</dt><dd>Unscored</dd>
      <dt>Mobile performance</dt><dd>${link(audit + "whole-resort/devices.md", "Unverified")}</dd>
    </dl>
    <p>Source confidence · ${Object.entries(a.confidence)
      .map(([level, n]) => n + " " + level)
      .join(" · ")}</p>
    <h3>Recorded comparison · ${a.view}</h3>
    ${link(folder + a.pair[0], "Base details")} · ${link(folder + a.pair[1], "Afterlight midday")} · ${link(folder + "README.md", "Photo evidence")} · ${ticket(a.issue)}
    <h3>Repair queue · ${a.tasks.length}</h3>
    <ol>${a.tasks
      .map(
        (task) => `<li>${ticket(task.issue)} ${escape(task.title)}
      <details><summary>Inspect defect</summary>
        <p>${escape(task.cause)}</p>
        ${task.ids.map((id) => `<code>${escape(id)}</code>`).join("")}
        <p>${photos(task.photos)}</p>
        ${task.replay ? replay(task.replay, task.replay.includes("pose=") ? "Replay in Afterlight" : "Review camera · " + task.cam) : camera(a.visitor)}
      </details></li>`,
      )
      .join("")}</ol>`;
  if (worst)
    el("inspect").onclick = () => {
      selectRoute(worst.id);
      route.focus();
      route.scrollIntoView({ block: "center" });
    };
}

function finding(path: Route) {
  el("finding").innerHTML = `
    <h3>${escape(path.id)} · ${ticket(path.issue)}</h3>
    <p>${name(path.area)} · ${escape(path.classification)}${path.points.length ? "" : " · Unplaced"}</p>
    ${path.area === "whole-resort" ? "<p>This finding spans the resort. The area report keeps your previous selection.</p>" : ""}
    ${ratings(path)}
    <p>${escape(path.cause)}</p>
    <p>Forward · ${escape(path.forward)} ${path.replay ? replay(path.replay, "Replay") : ""}<br>
    Reverse · ${escape(path.reverse)} ${path.returnReplay ? replay(path.returnReplay, "Replay return") : ""}</p>
    <p>Source confidence · ${escape(path.confidence)}</p>
    <p>${photos(path.photos)}</p>
    ${path.replay ? "" : "No exact replay · " + camera(path.view)}`;
}

// Map coordinates are metres east and south, shared by the plan and the patrol.
const bounds = { left: -260, top: -100, width: 435, height: 365 };
function marker(a: Area) {
  const { left, top, width, height } = bounds;
  const status = layer.value === "finish" ? finishStatus(a) : accessStatus(a);
  const past = layer.value === "finish" ? a.finishStatus : a.access;
  const labels: Record<string, string> =
    layer.value === "finish" ? finish : walking;
  const issue = !current && past !== "unknown" && past !== "green";
  const title =
    name(a.area) +
    " · " +
    labels[status] +
    (issue ? " · At audit " + labels[past] : "");
  return `<a href="#${a.area}" aria-current="${area.value === a.area}" aria-label="${title}" title="${title}"
    class="symbol ${status}" data-symbol="${symbols[status]}"
    style="left:${(100 * (a.x - left)) / width}%;top:${(100 * (a.y - top)) / height}%">
    ${symbols[status]}${issue ? `<b class="symbol ${past}">${symbols[past]}</b>` : ""}
    <span>${name(a.area)}</span></a>`;
}

function line(path: Route, selected: boolean) {
  if (!path.points.length) return "";
  const pts = path.points.map((p) => p.join(",")).join(" ");
  const status =
    layer.value === "access" ? accessStatus(path) : finishStatus(path);
  const [x, y] = path.points[0];
  return `<g data-route="${escape(path.id)}" class="${status}${selected ? " selected" : ""}">
    <title>${escape(path.id)}</title>
    ${path.points.length === 1 ? `<circle class="garden" cx="${x}" cy="${y}" r="2"/>` : ""}
    <polyline points="${pts}" class="hit"/>
    <polyline points="${pts}"/>
</g>`;
}

function drawMap(selected?: Route) {
  const overlay = layer.value === "access" || layer.value === "finish";
  const { left, top, width, height } = bounds;
  const labels = layer.value === "access" ? walking : finish;
  const start = selected?.points[0];
  el("map").innerHTML = `
    <svg viewBox="${left} ${top} ${width} ${height}" aria-label="Registry buildings, pools and streets, north up">
      <path fill="#c4d4c8" stroke="#a4bdb1" stroke-width=".4" d="${map.houses}"/>
      <path fill="#65b9c9" d="${map.pools}"/>
      <path fill="none" stroke="#93aba3" stroke-width="1.6" d="${map.lanes}"/>
      ${
        overlay
          ? routes
              .filter((p) => p !== selected)
              .map((p) => line(p, false))
              .join("")
          : ""
      }
      ${selected ? line(selected, true) : ""}
    </svg>
    <div class="north" aria-hidden="true">N</div>
    <div class="scale" style="width:${(100 * 50) / width}%">50 m</div>
    ${overlay ? areas.map(marker).join("") : ""}
    ${start ? `<span class="locator" style="left:${(100 * (start[0] - left)) / width}%;top:${(100 * (start[1] - top)) / height}%"></span>` : ""}`;
  el("legend").innerHTML = overlay
    ? Object.keys(labels)
        .map((s) => key(s, labels))
        .join("") +
      `<p>${current ? "" : "Hatched ? marks stale or unchecked records. Small badges show issues at audit. "}Pins mark areas. Select a line or a path below. Blue ring marks the selected start.</p>`
    : "";
  el("routes").hidden = !overlay;
  if (layer.value === "sources")
    void showEvidence(el("map").querySelector("svg")!);
  boundary.render();
}

type Source = {
  id: string;
  name: string;
  why: string;
  level: string;
  ring?: number[][];
  points?: number[][];
  at?: number[];
};
type Confidence = {
  features: Source[];
  gaps: Source[];
  levels: { id: string; colour: string }[];
};
let sources: Promise<Confidence> | undefined;
async function showEvidence(svg: SVGSVGElement) {
  try {
    sources ??= fetch("./confidence.json").then((r) => {
      if (!r.ok) throw Error("Missing confidence");
      return r.json();
    });
    const data = await sources;
    if (!svg.isConnected) return;
    const list = document.createElement("select");
    list.setAttribute("aria-label", "Base source");
    const note = document.createElement("p");
    note.setAttribute("aria-live", "polite");
    const features = [...data.features, ...data.gaps];
    const inspect = (i: number) => {
      const f = features[i];
      list.selectedIndex = i;
      note.textContent = `${f.id} · ${f.level ?? "gap"} · ${f.why}`;
    };
    list.onchange = () => inspect(list.selectedIndex);
    features.forEach((f, i) => {
      list.add(new Option(f.name + " · " + f.id));
      const coords = f.ring ?? f.points;
      if (!coords && !f.at) return;
      const colour =
        data.levels.find((l) => l.id === (f.level ?? "gap"))?.colour ?? "#777";
      const node = document.createElementNS(
        svg.namespaceURI,
        f.at ? "circle" : f.ring ? "polygon" : "polyline",
      );
      if (f.at) {
        node.setAttribute("cx", String(f.at[0]));
        node.setAttribute("cy", String(f.at[1]));
        node.setAttribute("r", "2");
      } else node.setAttribute("points", coords!.join(" "));
      node.setAttribute("fill", f.points ? "none" : colour);
      node.setAttribute("stroke", colour);
      node.setAttribute("stroke-width", ".6");
      node.appendChild(
        document.createElementNS(svg.namespaceURI, "title"),
      ).textContent = f.name + " · " + f.why;
      node.addEventListener("click", () => inspect(i));
      svg.append(node);
    });
    el("legend").textContent =
      "Base evidence only. Select a feature for source notes.";
    for (const level of data.levels) {
      const entry = el("legend").appendChild(document.createElement("span"));
      entry.style.borderBottom = "4px solid " + level.colour;
      entry.textContent = level.id;
    }
    el("legend").append(list, note);
    inspect(0);
  } catch {
    sources = undefined;
    if (svg.isConnected) el("legend").textContent = "Base evidence unavailable";
  }
}

route.add(new Option("Choose a path", ""));
for (const p of routes) {
  route.add(
    new Option(`${p.id} · ${name(p.area)} · ${p.forward} / ${p.reverse}`, p.id),
  );
}

let zoom = 1;
let zoomLimit = 4;
function center(x: number, y: number) {
  viewport.scrollLeft =
    (viewport.scrollWidth * (x - bounds.left)) / bounds.width -
    viewport.clientWidth / 2;
  viewport.scrollTop =
    (viewport.scrollHeight * (y - bounds.top)) / bounds.height -
    viewport.clientHeight / 2;
}
// Keep the map spot under the given screen position still. The default is the middle of the view.
function updateZoom(next: number, clientX?: number, clientY?: number) {
  const view = viewport.getBoundingClientRect();
  const x = clientX ?? view.left + view.width / 2;
  const y = clientY ?? view.top + view.height / 2;
  const before = el("map").getBoundingClientRect();
  zoom = Math.min(zoomLimit, Math.max(1, next));
  (el("out") as HTMLButtonElement).disabled = zoom === 1;
  (el("in") as HTMLButtonElement).disabled = zoom === zoomLimit;
  el("map").style.width = zoom * 100 + "%";
  const after = el("map").getBoundingClientRect();
  viewport.scrollLeft +=
    after.left + ((x - before.left) * after.width) / before.width - x;
  viewport.scrollTop +=
    after.top + ((y - before.top) * after.height) / before.height - y;
  boundary.render();
}
el("in").onclick = () => updateZoom(zoom * 2);
el("out").onclick = () => updateZoom(zoom / 2);

const boundary = mountBoundary({
  section: viewport.closest("section")!,
  viewport,
  map: el("map"),
  isAccessLayer: () => layer.value === "access",
  showAccessLayer: () => {
    if (layer.value !== "access") {
      layer.value = "access";
      layer.dispatchEvent(new Event("change"));
    }
  },
  redraw: () => drawMap(routes.find((p) => p.id === route.value)),
  zoom: () => zoom,
  zoomTo: updateZoom,
  setLimit: (limit) => (zoomLimit = limit),
});

function draw() {
  const a =
    areas.find((a) => a.area === location.hash.slice(1)) ??
    areas.find((a) => a.area === "main-pool")!;
  area.value = a.area;
  const selected = routes.find((p) => p.id === route.value);
  drawMap(selected);
  if (selected) finding(selected);
  else el("finding").replaceChildren();
  report(a);
  const point = selected?.points[0];
  center(point?.[0] ?? a.x, point?.[1] ?? a.y);
}

function selectArea(id: string) {
  history.pushState(null, "", "#" + id);
  route.value = "";
  draw();
}
function selectRoute(id: string) {
  const path = routes.find((p) => p.id === id);
  if (path && areas.some((a) => a.area === path.area))
    history.replaceState(null, "", "#" + path.area);
  route.value = id;
  draw();
}

el("map").onclick = (event) => {
  if (boundary.drawing()) {
    event.preventDefault();
    return;
  }
  const target = event.target as Element;
  const pin = target.closest<HTMLAnchorElement>("a");
  const path = target.closest("[data-route]");
  if (pin) {
    event.preventDefault();
    selectArea(pin.hash.slice(1));
    el("map")
      .querySelector<HTMLAnchorElement>('[aria-current="true"]')
      ?.focus({ preventScroll: true });
  } else if (path) selectRoute(path.getAttribute("data-route")!);
};
route.onchange = () => selectRoute(route.value);
area.onchange = () => selectArea(area.value);
layer.onchange = () => {
  const url = new URL(location.href);
  url.searchParams.set("layer", layer.value);
  history.replaceState(null, "", url);
  if (layer.value === "off" || layer.value === "sources") route.value = "";
  draw();
};
function restore() {
  const query = new URLSearchParams(location.search).get("layer");
  layer.value = query === "evidence" ? "sources" : query || "access";
  if (!layer.value) layer.value = "access";
  route.value = "";
  draw();
}
window.addEventListener("popstate", restore);
restore();
updateZoom(1);
