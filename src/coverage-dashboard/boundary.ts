import levels from "../../data/levels_survey.json";
import { map, paths } from "./snapshot.json";
import { asset } from "../asset";
import { areaOf, distance, EXTENT, keepOnMap, MOST_POINTS, problem, selfCrossings, simplify, toSegment, type Boundary, type Place, type Point } from "../walkable-boundary/shape";
import { knownPlaces, type Edge, type Levels, type Site } from "../walkable-boundary/places";
import { canSend, keepBoundary, latestBoundary, sendBoundary, type Pictures } from "../walkable-boundary/store";
import type { StoredPlayNote } from "../play-notes-store";
import "./boundary.css";

/**
 * "Draw walkable area" on the access layer (docs/WALKABLE_BOUNDARY.md). One closed line, drawn by finger over the known
 * routes, joins, gates, stairs and destinations. Nothing snaps. It records what David wants and changes no walking.
 */
type Host = {
  /** The map card. It fills the screen while drawing. */
  section: HTMLElement;
  viewport: HTMLElement;
  map: HTMLElement;
  isAccessLayer: () => boolean;
  showAccessLayer: () => void;
  redraw: () => void;
  zoom: () => number;
  /** Zooms, keeping the given screen spot still. */
  zoomTo: (zoom: number, x?: number, y?: number) => void;
  /** The most the map may be enlarged. */
  setLimit: (limit: number) => void;
};
type State = { points: Point[]; closed: boolean };

const NS = "http://www.w3.org/2000/svg";
const DRAFT = "villacana.walkableBoundary.draft.v1";
const NAME = "villacana.walkableBoundary.author.v1";
const DRAW_LIMIT = 16;
const SLOP = 8; // px a finger may wander and still count as a tap
const read = (key: string) => { try { return localStorage.getItem(key); } catch { return null; } };
const write = (key: string, value: string | null) => {
  try { if (value === null) localStorage.removeItem(key); else localStorage.setItem(key, value); } catch { /* private window */ }
};

export function mountBoundary(host: Host) {
  const { section, viewport } = host;
  const byId = <T extends HTMLElement = HTMLButtonElement>(id: string) => document.getElementById(id) as T;
  const bar = byId<HTMLElement>("boundary"), start = byId("draw-boundary"), status = byId<HTMLElement>("boundary-status");
  const tools = byId<HTMLElement>("boundary-tools"), hint = byId<HTMLElement>("boundary-hint");
  const undo = byId("boundary-undo"), clear = byId("boundary-clear"), move = byId("boundary-move"), remove = byId("boundary-remove");
  const close = byId("boundary-close"), save = byId("boundary-save"), done = byId("boundary-done"), revert = byId("boundary-revert");
  const dialog = byId<HTMLDialogElement>("boundary-dialog"), author = byId<HTMLInputElement>("boundary-author");

  let drawing = false, panning = false, saving = false;
  let state: State = { points: [], closed: false };
  let history: State[] = [];
  let selected = -1;
  let dirty = false;
  let saved: Boundary | null = null;
  let note: StoredPlayNote | undefined;
  let message = "";
  let places: Place[] = [];
  let previousZoom = 1;

  // ---------- what the outline is drawn over ----------
  const svg = () => host.map.querySelector("svg");
  const metresPerPx = () => EXTENT.width / (svg()?.getBoundingClientRect().width || 1);
  const toMap = (x: number, y: number): Point => {
    const r = svg()!.getBoundingClientRect();
    return [EXTENT.left + ((x - r.left) / r.width) * EXTENT.width, EXTENT.top + ((y - r.top) / r.height) * EXTENT.height];
  };
  const shape = (name: string, attributes: Record<string, string | number>, parent: Element) => {
    const el = document.createElementNS(NS, name);
    for (const [key, value] of Object.entries(attributes)) el.setAttribute(key, String(value));
    parent.append(el);
    return el;
  };
  const list = (points: Point[]) => points.map((p) => p.join(",")).join(" ");

  function drawPlaces(layer: Element, u: number) {
    for (const p of places) {
      if (!p.points.length) continue;
      const g = shape("g", { class: "place " + p.kind.replaceAll(" ", "-"), "data-place": p.id }, layer);
      shape("title", {}, g).textContent = `${p.kind} · ${p.name}`;
      if (p.points.length > 1) shape(p.closed ? "polygon" : "polyline", { points: list(p.points) }, g);
      // Symbols keep one size on screen, and differ in shape as well as colour.
      const mid = p.points.length === 1 ? p.points[0] : p.kind === "join" || p.kind === "gate" ? middle(p.points) : null;
      if (!mid) continue;
      const [x, z] = mid, r = 5 * u;
      if (p.kind === "gate") shape("rect", { x: x - r, y: z - r, width: 2 * r, height: 2 * r }, g);
      else if (p.kind === "join") shape("path", { d: `M${x} ${z - 1.4 * r}l${1.4 * r} ${1.4 * r}l${-1.4 * r} ${1.4 * r}l${-1.4 * r} ${-1.4 * r}Z` }, g);
      else if (p.kind === "stairs") shape("path", { d: `M${x} ${z - 1.3 * r}l${1.3 * r} ${2.3 * r}h${-2.6 * r}Z` }, g);
      else shape("circle", { cx: x, cy: z, r }, g);
      if (host.zoom() >= 5 && p.kind !== "route") {
        const label = shape("text", { x: x + 9 * u, y: z + 4 * u, "font-size": 11 * u, "stroke-width": 3 * u }, g);
        label.textContent = p.id.includes("garden-gate") ? "garden gate" : p.name;
      }
    }
  }

  // ---------- drawing ----------
  function render() {
    const root = svg();
    if (!root) return;
    root.querySelector("#boundary-layer")?.remove();
    bar.hidden = !drawing && !host.isAccessLayer();
    const { points, closed } = drawing ? state : { points: saved?.points ?? [], closed: true };
    if (drawing || (host.isAccessLayer() && points.length)) {
      const layer = shape("g", { id: "boundary-layer" }, root), u = metresPerPx();
      if (drawing) drawPlaces(layer, u);
      if (points.length > 1) {
        shape(closed ? "polygon" : "polyline", { points: list(points), class: "outline-halo" }, layer);
        shape(closed ? "polygon" : "polyline", { points: list(points), class: "outline" + (closed ? " closed" : "") }, layer);
      }
      if (drawing) {
        points.forEach(([cx, cy], i) => shape("circle", {
          cx, cy, r: (i === selected ? 9 : i === 0 && !closed ? 8 : points.length > 60 ? 4 : 5.5) * u,
          class: "point" + (i === selected ? " chosen" : "") + (i === 0 && !closed ? " first" : ""), "data-point": i,
        }, layer));
        for (const [cx, cy] of selfCrossings(points, closed)) shape("circle", { cx, cy, r: 12 * u, class: "clash" }, layer);
      }
    }
    controls();
  }

  function controls() {
    const { points, closed } = state;
    start.textContent = saved || dirty ? "Edit walkable area" : "Draw walkable area";
    undo.disabled = !history.length;
    clear.disabled = !points.length;
    close.hidden = closed;
    close.disabled = points.length < 3;
    move.hidden = closed;
    move.setAttribute("aria-pressed", String(panning));
    remove.hidden = selected < 0;
    revert.hidden = !(dirty && saved);
    save.disabled = saving || !dirty || !closed || !!problem(points);
    const clash = selfCrossings(points, closed).length > 0;
    hint.classList.toggle("warn", clash);
    hint.textContent = clash ? "The line crosses itself in the ringed spot. Drag a point to untangle it."
      : panning && !closed ? "Drag to move the map. Tap Move map again to draw."
      : !points.length ? "Tap to place points, or drag to draw. Two fingers zoom and move the map."
      : !closed ? (points.length < 3 ? "Keep going round the area." : "Tap the first point, or Close loop, to finish.")
      : selected >= 0 ? "Drag this point to adjust it, or delete it."
      : dirty ? "Drag a point to adjust. Tap the line to add one. Then Save."
      : "Drag a point to adjust. Tap the line to add one.";

    status.replaceChildren();
    const say = (text: string) => { const p = document.createElement("span"); p.textContent = text; status.append(p); };
    const link = (href: string, text: string) => {
      const a = document.createElement("a");
      a.href = href; a.textContent = text;
      if (window.parent !== window || /^https:/.test(href)) { a.target = "_blank"; a.rel = "noopener"; }
      status.append(a);
    };
    if (message) say(message);
    if (dirty) say("Unsaved changes are kept in this browser.");
    if (saved) {
      say(`Walkable area, revision ${saved.revision}, ${new Date(saved.date!).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })} by ${saved.author}, ${saved.points.length} points.`);
      if (note?.syncState === "synced") say("Sent to Villacana.");
      else if (note && !saving) say(canSend() ? `Not sent yet. ${note.syncError ?? ""} It tries again when you open this page.` : "Kept in this browser only. Sending works from the live site.");
      link("./afterlight?boundary=1", "See it in Afterlight");
      if (note?.githubUrl) link(note.githubUrl, "Saved copy");
    } else if (!dirty) say("No walkable area drawn yet.");
  }

  const keepDraft = () => write(DRAFT, dirty ? JSON.stringify({ ...state, base: saved?.id ?? null }) : null);
  /** Records the step for Undo, then changes the outline. */
  function commit(next: State, before: State = state) {
    history.push(before);
    if (history.length > 200) history.shift();
    state = next;
    dirty = true;
    message = "";
    keepDraft();
    render();
  }
  const same = (a: State, b: State) => a.closed === b.closed && JSON.stringify(a.points) === JSON.stringify(b.points);
  function load(points: Point[]) {
    state = { points, closed: points.length > 0 };
    history = [];
    selected = -1;
    dirty = false;
    keepDraft();
  }
  function add(points: Point[]) {
    const room = MOST_POINTS - state.points.length;
    const last = state.points.at(-1);
    const fresh = points.map(keepOnMap).filter((p, i, all) => distance(p, i ? all[i - 1] : last ?? [Infinity, 0]) >= 0.05).slice(0, Math.max(0, room));
    if (fresh.length) commit({ points: [...state.points, ...fresh], closed: false });
    if (room < points.length) { message = `That is the limit of ${MOST_POINTS} points.`; controls(); }
  }
  const shut = () => { if (!state.closed && state.points.length >= 3) { selected = -1; commit({ ...state, closed: true }); } };

  // ---------- fingers and mouse ----------
  type Spot = { x: number; y: number };
  const fingers = new Map<number, Spot>();
  type Gesture = { kind: "tap" | "point" | "stroke" | "pan" | "pinch"; start: Spot; index: number; before: State; stroke: Point[]; /** For a pinch: the map spot held under the fingers, and how it began. */ anchor?: Point; gap: number; zoom: number };
  let gesture: Gesture | null = null;

  const nearest = (spot: Spot, reach: number) => {
    const at = toMap(spot.x, spot.y), limit = reach * metresPerPx();
    let best = -1, least = limit;
    state.points.forEach((p, i) => { const d = distance(p, at); if (d <= least) { least = d; best = i; } });
    return best;
  };
  const centre = () => {
    const [a, b] = [...fingers.values()];
    return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, gap: Math.max(20, Math.hypot(a.x - b.x, a.y - b.y)) };
  };
  const pan = (from: Spot, to: Spot) => { viewport.scrollLeft -= to.x - from.x; viewport.scrollTop -= to.y - from.y; };

  viewport.addEventListener("pointerdown", (e) => {
    if (!drawing || (e.pointerType === "mouse" && e.button !== 0)) return;
    e.preventDefault();
    viewport.setPointerCapture(e.pointerId);
    fingers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (fingers.size === 2) {
      // A second finger means zoom. Take back whatever the first one had begun.
      if (gesture && gesture.kind !== "pan") state = gesture.before;
      const c = centre();
      gesture = { kind: "pinch", start: c, index: -1, before: state, stroke: [], anchor: toMap(c.x, c.y), gap: c.gap, zoom: host.zoom() };
      render();
    } else if (fingers.size === 1) {
      const spot = { x: e.clientX, y: e.clientY };
      gesture = { kind: "tap", start: spot, index: panning && !state.closed ? -1 : nearest(spot, state.closed ? 26 : 18), before: state, stroke: [], gap: 0, zoom: 1 };
    }
  });
  viewport.addEventListener("pointermove", (e) => {
    const from = fingers.get(e.pointerId);
    if (!drawing || !gesture || !from) return;
    const to = { x: e.clientX, y: e.clientY };
    if (gesture.kind === "pinch") {
      if (fingers.size < 2) return;
      fingers.set(e.pointerId, to);
      const now = centre(), [x, z] = gesture.anchor!;
      host.zoomTo(gesture.zoom * (now.gap / gesture.gap), now.x, now.y);
      // Measured from where the pinch began, so nothing drifts when the map meets an edge on the way.
      const r = svg()!.getBoundingClientRect();
      pan({ x: r.left + ((x - EXTENT.left) / EXTENT.width) * r.width, y: r.top + ((z - EXTENT.top) / EXTENT.height) * r.height }, now);
      return;
    }
    if (gesture.kind === "tap") {
      if (Math.hypot(to.x - gesture.start.x, to.y - gesture.start.y) < SLOP) return;
      gesture.kind = gesture.index >= 0 ? "point" : state.closed || panning ? "pan" : "stroke";
      if (gesture.kind === "point") selected = gesture.index;
      if (gesture.kind === "stroke") { selected = -1; gesture.stroke = [toMap(gesture.start.x, gesture.start.y)]; }
      if (gesture.kind === "pan") { pan(gesture.start, to); fingers.set(e.pointerId, to); return; }
    }
    fingers.set(e.pointerId, to);
    if (gesture.kind === "pan") pan(from, to);
    else if (gesture.kind === "point") {
      // Move by the same amount as the finger, so the point does not jump under it.
      const a = toMap(gesture.start.x, gesture.start.y), b = toMap(to.x, to.y), was = gesture.before.points[gesture.index];
      const points = [...gesture.before.points];
      points[gesture.index] = keepOnMap([was[0] + b[0] - a[0], was[1] + b[1] - a[1]]);
      state = { ...state, points };
      render();
    } else if (gesture.kind === "stroke") {
      gesture.stroke.push(toMap(to.x, to.y));
      state = { points: [...gesture.before.points, ...gesture.stroke.map(keepOnMap)], closed: false };
      preview();
    }
  });
  /** While a finger draws, only the line changes, so a long stroke stays smooth on a phone. */
  function preview() {
    const layer = svg()?.querySelector("#boundary-layer");
    if (!layer) return;
    const lines = layer.querySelectorAll(":scope > polyline");
    if (lines.length) for (const line of lines) line.setAttribute("points", list(state.points));
    else for (const c of ["outline-halo", "outline"]) shape("polyline", { points: list(state.points), class: c }, layer);
  }
  function finish(e: PointerEvent) {
    if (!fingers.delete(e.pointerId) || !gesture) return;
    if (gesture.kind === "pinch") { if (!fingers.size) gesture = null; return; }
    const g = gesture;
    gesture = null;
    if (!drawing) return;
    if (e.type === "pointercancel") { state = g.before; render(); return; }
    if (g.kind === "point") { const next = state; state = g.before; if (same(next, state)) render(); else commit(next); }
    if (g.kind === "stroke") {
      state = g.before;
      // Ending on the first point finishes the loop.
      const end = { x: e.clientX, y: e.clientY }, first = state.points[0] ?? g.stroke[0];
      const home = distance(toMap(end.x, end.y), first) <= 22 * metresPerPx();
      const line = simplify(g.stroke, 2.5 * metresPerPx());
      const loop = home && state.points.length + line.length > 3;
      const before = state;
      add(loop ? line.slice(0, -1) : line);
      if (loop && state !== before) { state = { ...state, closed: true }; keepDraft(); render(); }
    }
    if (g.kind !== "tap" || (panning && !state.closed)) return;
    if (g.index === 0 && !state.closed && state.points.length >= 3) { shut(); return; }
    if (g.index >= 0) { selected = selected === g.index ? -1 : g.index; render(); return; }
    const at = toMap(g.start.x, g.start.y);
    if (!state.closed) { selected = -1; add([at]); return; }
    let side = -1, least = 20 * metresPerPx();
    state.points.forEach((p, i, all) => { const d = toSegment(at, p, all[(i + 1) % all.length]); if (d < least) { least = d; side = i; } });
    if (side >= 0 && state.points.length < MOST_POINTS) {
      selected = side + 1;
      commit({ closed: true, points: [...state.points.slice(0, side + 1), keepOnMap(at), ...state.points.slice(side + 1)] });
    } else { selected = -1; render(); }
  }
  viewport.addEventListener("pointerup", finish);
  viewport.addEventListener("pointercancel", finish);
  // iPhone Safari would otherwise zoom or scroll the page underneath the drawing.
  for (const type of ["touchstart", "touchmove", "gesturestart", "gesturechange"])
    section.addEventListener(type, (e) => { if (drawing && (type.startsWith("gesture") || viewport.contains(e.target as Node))) e.preventDefault(); }, { passive: false });
  viewport.addEventListener("wheel", (e) => {
    if (!drawing || !e.ctrlKey) return;
    e.preventDefault();
    host.zoomTo(host.zoom() * Math.exp(-e.deltaY / 200), e.clientX, e.clientY);
  }, { passive: false });
  window.addEventListener("keydown", (e) => {
    if (!drawing || dialog.open) return;
    if (e.key === "z" && (e.ctrlKey || e.metaKey)) { e.preventDefault(); undo.click(); }
    if ((e.key === "Delete" || e.key === "Backspace") && selected >= 0) { e.preventDefault(); remove.click(); }
  });
  window.addEventListener("resize", () => { if (drawing) render(); });

  // ---------- buttons ----------
  function open() {
    if (drawing) return;
    host.showAccessLayer();
    drawing = true;
    panning = false;
    selected = -1;
    previousZoom = host.zoom();
    section.classList.add("drawing");
    document.documentElement.classList.add("drawing-boundary");
    tools.hidden = false;
    host.setLimit(DRAW_LIMIT);
    host.redraw();
    frame(state.points);
    done.focus({ preventScroll: true });
    if (!places.length) void loadPlaces();
  }
  /** Brings the outline into view, or the whole resort before anything is drawn. */
  function frame(points: Point[]) {
    host.zoomTo(1);
    if (points.length < 2) return;
    const xs = points.map((p) => p[0]), zs = points.map((p) => p[1]);
    const x0 = Math.min(...xs), x1 = Math.max(...xs), z0 = Math.min(...zs), z1 = Math.max(...zs), u = metresPerPx();
    host.zoomTo(Math.min(DRAW_LIMIT, Math.max(1, 0.85 * Math.min((viewport.clientWidth * u) / Math.max(1, x1 - x0), (viewport.clientHeight * u) / Math.max(1, z1 - z0)))));
    const r = svg()!.getBoundingClientRect(), v = viewport.getBoundingClientRect();
    viewport.scrollLeft += r.left - v.left + (((x0 + x1) / 2 - EXTENT.left) / EXTENT.width) * r.width - v.width / 2;
    viewport.scrollTop += r.top - v.top + (((z0 + z1) / 2 - EXTENT.top) / EXTENT.height) * r.height - v.height / 2;
  }
  function leave() {
    if (!drawing) return;
    drawing = false;
    gesture = null;
    fingers.clear();
    section.classList.remove("drawing");
    document.documentElement.classList.remove("drawing-boundary");
    tools.hidden = true;
    host.setLimit(4);
    host.zoomTo(Math.min(4, previousZoom));
    host.redraw();
    start.focus({ preventScroll: true });
    bar.scrollIntoView({ block: "nearest" });
  }
  async function loadPlaces() {
    try {
      const response = await fetch(asset("/map/skeleton.json"));
      if (!response.ok) throw new Error(response.statusText);
      places = knownPlaces(paths as unknown as Edge[], (await response.json()) as Site, levels as unknown as Levels);
    } catch {
      message = "Could not load the routes and gates. Check your connection and open this again.";
    }
    render();
  }
  start.onclick = open;
  done.onclick = leave;
  undo.onclick = () => {
    const last = history.pop();
    if (!last) return;
    state = last;
    selected = -1;
    dirty = !(saved ? same(state, { points: saved.points, closed: true }) : !state.points.length);
    keepDraft();
    render();
  };
  clear.onclick = () => { selected = -1; panning = false; commit({ points: [], closed: false }); };
  move.onclick = () => { panning = !panning; render(); };
  close.onclick = shut;
  remove.onclick = () => {
    if (selected < 0) return;
    const points = state.points.filter((_, i) => i !== selected);
    selected = -1;
    commit({ points, closed: state.closed && points.length >= 3 });
  };
  revert.onclick = () => { load(saved!.points); message = "Back to the saved outline."; render(); };
  save.onclick = () => {
    author.value = read(NAME) ?? "David";
    byId<HTMLElement>("boundary-summary").textContent = `${state.points.length} points around ${Math.round(areaOf(state.points)).toLocaleString("en-GB")} m².`;
    dialog.showModal();
  };
  byId("boundary-cancel").onclick = () => dialog.close();
  byId<HTMLFormElement>("boundary-form").onsubmit = (e) => { e.preventDefault(); void store(); };

  async function store() {
    const name = author.value.replace(/[\p{C}<>`]/gu, "").trim();
    if (!name || saving) return;
    dialog.close();
    write(NAME, name);
    saving = true;
    message = "Saving…";
    controls();
    const sent = state;
    try {
      const result = await keepBoundary(sent.points, name, saved?.revision ?? 0, pictures(sent.points));
      saved = result.boundary;
      note = result.note;
      // Anything drawn while saving stays as an unsaved change.
      dirty = !same(state, sent);
      if (!dirty) history = [];
      keepDraft();
      message = result.kept ? "Saved in this browser. Sending…" : "This browser cannot keep a copy. Leave the page open while it sends.";
      if (!canSend()) message = result.kept ? "Saved in this browser." : "This browser cannot keep a copy.";
      render();
      note = await sendBoundary(note);
      message = "";
    } catch (error) {
      message = "Could not save. " + (error instanceof Error ? error.message : String(error));
    } finally {
      saving = false;
      if (note?.syncState === "synced" && drawing && !dirty) leave();
      render();
    }
  }

  /** The two pictures every Play Note carries: the plain map and the map with the outline. */
  function pictures(points: Point[]): Pictures {
    const canvas = document.createElement("canvas"), scale = 3;
    canvas.width = EXTENT.width * scale;
    canvas.height = EXTENT.height * scale;
    const c = canvas.getContext("2d")!;
    c.fillStyle = "#eef3ed";
    c.fillRect(0, 0, canvas.width, canvas.height);
    c.setTransform(scale, 0, 0, scale, -EXTENT.left * scale, -EXTENT.top * scale);
    c.fillStyle = "#c4d4c8"; c.fill(new Path2D(map.houses));
    c.fillStyle = "#65b9c9"; c.fill(new Path2D(map.pools));
    const trace = (line: Point[]) => { c.beginPath(); line.forEach(([x, z], i) => (i ? c.lineTo(x, z) : c.moveTo(x, z))); };
    c.strokeStyle = "#5d7f76"; c.lineWidth = 1;
    for (const p of places) if (p.kind === "route" && p.points.length) { trace(p.points); c.stroke(); }
    c.fillStyle = "#7a3fa0";
    for (const p of places) if (p.kind === "join" || p.kind === "gate") for (const [x, z] of [middle(p.points)]) c.fillRect(x - 1.2, z - 1.2, 2.4, 2.4);
    const clean = canvas.toDataURL("image/png");
    trace(points); c.closePath();
    c.fillStyle = "#d1007330"; c.fill();
    c.strokeStyle = "#d10073"; c.lineWidth = 1.4; c.stroke();
    return { clean, marked: canvas.toDataURL("image/png") };
  }

  // ---------- start ----------
  const kept = read(DRAFT); // before load() below tidies it away
  void (async () => {
    ({ boundary: saved, note } = await latestBoundary());
    load(saved?.points ?? []);
    try {
      const draft = JSON.parse(kept ?? "null") as (State & { base: string | null }) | null;
      if (draft && Array.isArray(draft.points) && draft.points.length <= MOST_POINTS && draft.points.every((p) => Array.isArray(p) && p.length === 2 && p.every(Number.isFinite))) {
        state = { points: draft.points.map(keepOnMap), closed: !!draft.closed && draft.points.length >= 3 };
        dirty = true;
        keepDraft();
      }
    } catch { /* a damaged draft is dropped */ }
    if (new URLSearchParams(location.search).get("draw") === "1") open();
    render();
    if (note && note.syncState !== "synced" && canSend()) {
      const waiting = note.id;
      const result = await sendBoundary(note);
      if (note.id === waiting) { note = result; render(); }
    }
  })();

  return { render, drawing: () => drawing };
}

function middle(points: Point[]): Point {
  const a = points[0], b = points[points.length - 1];
  return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
}
