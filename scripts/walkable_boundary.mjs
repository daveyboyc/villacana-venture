#!/usr/bin/env node
// David's walkable area (data/walkable_boundary.json): what falls inside it, outside it or across it.
//   node scripts/walkable_boundary.mjs report [--json] [--boundary FILE]   FILE may be an outline or a note.json
//   node scripts/walkable_boundary.mjs import NOTE_ID                      copy an upload from the play-notes branch into data/
// Report only: it reads the coverage audit and changes no walking. Later tools can import report() and locate().
import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";
import { areaOf, locate, readBoundary, round } from "../src/walkable-boundary/shape.ts";
import { knownPlaces } from "../src/walkable-boundary/places.ts";
import { noteId } from "../integrations/play-notes-relay/intake.js";

const root = fileURLToPath(new URL("../", import.meta.url));
const json = (path) => JSON.parse(readFileSync(root + path, "utf8"));
export const FILE = "data/walkable_boundary.json";
/** A finger is not a survey: anything this close to the line needs a person to confirm the side. */
export const CLOSE_M = 1;

export function sources() {
  const walk = json("docs/coverage/walk/report.json");
  const places = knownPlaces(walk.edges, json("public/map/skeleton.json"), json("data/levels_survey.json"));
  const known = new Set(places.map((p) => p.id));
  // Destinations a later audit adds are never dropped. They fall back to the box the audit recorded.
  for (const d of walk.destinations) if (!known.has(d.id)) {
    const [x0, z0, x1, z1] = d.bounds ?? [];
    places.push({ id: d.id, kind: "destination", name: d.sourceId ?? d.id, access: d.access ?? "unknown", closed: x0 !== x1,
      points: !d.bounds ? [] : x0 === x1 && z0 === z1 ? [[x0, z0]] : [[x0, z0], [x1, z0], [x1, z1], [x0, z1]] });
  }
  return { places, audit: { revision: walk.revision, timestamp: walk.timestamp } };
}

export function report(boundary, { places, audit } = sources()) {
  const rows = places.map(({ id, kind, name, access, points, closed }) => {
    const row = { id, kind, name, access };
    if (!points.length) return { ...row, placement: "unplaced" };
    const found = locate(boundary.points, { points, closed });
    return { ...row, ...found, ...(found.placement !== "across" && found.lineM < CLOSE_M && { close: true }) };
  });
  const counts = {};
  for (const { kind, placement } of rows) {
    counts[kind] ??= { inside: 0, outside: 0, across: 0, unplaced: 0 };
    counts[kind][placement]++;
  }
  const { revision, id, author, date, points } = boundary;
  return {
    version: 1, datum: "Base world metres, +X east, +Z south", closeM: CLOSE_M, audit,
    boundary: { revision, id, author, date, points: points.length, areaM2: round(areaOf(points)) }, counts, rows,
  };
}

function print({ boundary: b, counts, rows, audit }) {
  console.log(`Walkable area, revision ${b.revision} by ${b.author}, ${b.date}: ${b.points} points, ${Math.round(b.areaM2)} m²`);
  console.log(`Known places from the walk audit at ${audit.revision?.slice(0, 8)}\n`);
  console.table(counts);
  const at = (p) => `(${p.map((v) => v.toFixed(2)).join(", ")})`;
  const section = (title, list, detail = () => "") => {
    console.log(`\n${title}: ${list.length}`);
    for (const r of list) console.log(`  ${r.kind.padEnd(11)} ${r.id} ${detail(r)}`.trimEnd());
  };
  section("Across the line. Decide whether each opens or stops the player", rows.filter((r) => r.placement === "across"),
    (r) => r.crossings.length ? "at " + r.crossings.map(at).join(" ") : "surrounds the whole outline");
  section(`Within ${CLOSE_M} m of the line. Confirm the side`, rows.filter((r) => r.close), (r) => `${r.placement}, ${r.lineM.toFixed(2)} m`);
  const rest = rows.filter((r) => !r.close && r.kind !== "route");
  for (const side of ["inside", "outside"]) section(side[0].toUpperCase() + side.slice(1), rest.filter((r) => r.placement === side));
  section("No position recorded, so not judged", rows.filter((r) => r.placement === "unplaced"));
}

/** Checks an upload and returns the file to commit. The inbox is public, so nothing but checked fields is copied. */
export function fromNote(id, note, current) {
  if (!noteId.test(id)) throw Error("Not a Play Note ID: " + id);
  const boundary = note?.id === id ? readBoundary(note.boundary) : null;
  if (!boundary || boundary.id !== id) throw Error("That note does not carry a valid walkable area");
  const have = readBoundary(current);
  if (have && have.id !== id && have.date >= boundary.date) throw Error(`The repository already has a newer outline (${have.id})`);
  return { version: 1, about: current.about, revision: boundary.revision, id, author: boundary.author, date: boundary.date, points: boundary.points };
}
export const format = (value) => JSON.stringify(value, null, 2).replace(/\[\s+(-?[\d.]+),\s+(-?[\d.]+)\s+\]/g, "[$1, $2]") + "\n";

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const [command = "report", ...rest] = process.argv.slice(2);
  try {
    if (command === "import") {
      const id = rest[0] ?? "";
      if (!noteId.test(id)) throw Error("Give the note ID from the issue title, for example 2026-12-29T14-00-00Z_walkable-boundary_ab12");
      const git = (...args) => execFileSync("git", args, { cwd: root, encoding: "utf8", maxBuffer: 1 << 22 });
      git("fetch", "--quiet", "origin", "play-notes");
      const note = JSON.parse(git("show", `FETCH_HEAD:feedback/play-notes/${id}/note.json`));
      const next = fromNote(id, note, json(FILE));
      writeFileSync(root + FILE, format(next));
      console.log(`Wrote ${FILE}: revision ${next.revision} by "${next.author}", ${next.points.length} points.`);
      console.log("Anyone can post to that inbox. Confirm with David that this is his outline before it is merged.\n");
      print(report(readBoundary(next)));
    } else if (command === "report") {
      const i = rest.indexOf("--boundary");
      const value = i < 0 ? json(FILE) : JSON.parse(readFileSync(rest[i + 1], "utf8"));
      const boundary = readBoundary(value.boundary ?? value);
      if (!boundary) {
        if (i >= 0 || value.revision !== 0 || value.points?.length) throw Error("The outline is not valid");
        if (rest.includes("--json")) console.log(JSON.stringify({ version: 1, boundary: null, rows: [] }));
        else console.log("No walkable area has been drawn yet. Draw it at coverage.html?layer=access&draw=1");
      } else if (rest.includes("--json")) console.log(JSON.stringify(report(boundary), null, 1));
      else print(report(boundary));
    } else throw Error("Use report or import");
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
