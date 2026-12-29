import committed from "../../data/walkable_boundary.json";
import {
  effectiveSyncMode, isGitHubConfigured, listNotesLocal, loadGitHubConfig, makeNoteId, saveNoteLocal,
  uploadNoteToGitHub, usesPublicRelay, type PlayNoteMetadata, type StoredPlayNote,
} from "../play-notes-store";
import { areaOf, readBoundary, type Boundary, type Point } from "./shape";

/** A Play Note that also carries an outline. The relay stores note.json as sent, so it needs no change. */
type BoundaryMeta = PlayNoteMetadata & { boundary: Boundary };
export type Latest = { boundary: Boundary | null; /** This browser's own copy, when that is the newest. */ note?: StoredPlayNote };

/** Whichever is newer: the outline in this build, or one saved in this browser that has not come round through GitHub yet. */
export async function latestBoundary(): Promise<Latest> {
  const built = readBoundary(committed);
  let best: Latest = { boundary: built };
  for (const note of await listNotesLocal()) {
    const boundary = readBoundary((note.meta as Partial<BoundaryMeta>).boundary);
    if (boundary && boundary.id !== built?.id && (!best.boundary || boundary.date! > best.boundary.date!)) best = { boundary, note };
  }
  return best;
}

export type Pictures = { clean: string; marked: string };

/** Puts the outline in this browser first, so a lost connection cannot lose it. Then call sendBoundary. */
export async function keepBoundary(points: Point[], author: string, previous: number, pictures: Pictures): Promise<{ note: StoredPlayNote; boundary: Boundary; kept: boolean }> {
  let id = makeNoteId("walkable-boundary");
  while (!/_[a-z0-9]{4}$/.test(id)) id = makeNoteId("walkable-boundary");
  const date = new Date().toISOString();
  const boundary = readBoundary({ version: 1, revision: previous + 1, id, author, date, points });
  if (!boundary) throw new Error("This outline cannot be saved");
  const xs = points.map((p) => p[0]), zs = points.map((p) => p[1]);
  const x = (Math.min(...xs) + Math.max(...xs)) / 2, z = (Math.min(...zs) + Math.max(...zs)) / 2;
  const meta: BoundaryMeta = {
    version: 1, id, createdAt: date, status: "open",
    comment: `Walkable area, revision ${boundary.revision}, drawn by ${boundary.author} on the coverage map: ${points.length} points, ${Math.round(areaOf(points))} square metres. `
      + `Not a photo note. Import it with: node scripts/walkable_boundary.mjs import ${id} (docs/WALKABLE_BOUNDARY.md).`,
    area: { id: "whole-resort", name: "Whole resort", distanceM: 0 },
    camera: { position: [x, 300, z], lookAt: [x, 0, z], direction: [0, -1, 0], yawDeg: 0, pitchDeg: -90, fov: 62, view: "overview" },
    player: { position: [x, 0, z] },
    viewport: { width: innerWidth, height: innerHeight, devicePixelRatio: devicePixelRatio || 1, mobile: navigator.maxTouchPoints > 0 && innerWidth < 900 },
    highlights: [],
    raycast: { hits: [], worldBounds: null, meshNames: [] },
    build: __BUILD__,
    links: {
      openUrl: new URL("./coverage.html?layer=access&draw=1", location.href).href,
      inspectUrl: new URL("./base?view=overview&details=1", location.href).href,
    },
    files: { annotated: "annotated.png", clean: "clean.png", note: "note.json", readme: "README.md" },
    boundary,
  };
  // "publishToInbox" records that Save was pressed on a page that says it publishes, so the Notes drawer may also retry it.
  const note: StoredPlayNote = { id, meta, annotatedDataUrl: pictures.marked, cleanDataUrl: pictures.clean, publishToInbox: true, syncState: "local" };
  return { note, boundary, kept: await saveNoteLocal(note) };
}

export function canSend(): boolean {
  const config = loadGitHubConfig();
  // A direct token would write to its own branch, which is main by default. Outlines only ever go to the inbox.
  return isGitHubConfigured(config) && effectiveSyncMode(config) === "relay" && usesPublicRelay(config);
}

/** Sends it to the play-notes branch through the public relay. Safe to repeat: the relay keeps one copy per ID. */
export async function sendBoundary(note: StoredPlayNote): Promise<StoredPlayNote> {
  if (note.syncState === "synced" || !canSend()) return note;
  let done: StoredPlayNote;
  try {
    done = { ...note, ...(await uploadNoteToGitHub(note, loadGitHubConfig())), syncState: "synced", syncError: undefined };
  } catch (error) {
    done = { ...note, syncState: "error", syncError: error instanceof Error ? error.message : String(error) };
  }
  await saveNoteLocal(done);
  return done;
}
