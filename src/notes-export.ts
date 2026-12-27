import { Zip, ZipPassThrough, strToU8 } from "fflate";
import { buildNoteReadme, type StoredPlayNote } from "./play-notes-store";

// Only retain view parameters. Older captures may still contain setup links.
function viewLink(link: string): string {
  const url = new URL(link, location.href);
  if (url.protocol !== "https:" && url.protocol !== "http:") return "";
  const clean = new URL(url.origin);
  clean.pathname = url.pathname;
  for (const name of ["pose", "cam", "t", "x", "z", "heading", "pitch", "view", "inspect", "details", "roam", "tilt"]) {
    const value = url.searchParams.get(name);
    if (value !== null) clean.searchParams.set(name, value);
  }
  return clean.href;
}

function png(data: string): Uint8Array {
  const prefix = "data:image/png;base64,";
  if (!data.startsWith(prefix)) throw new Error("Missing PNG");
  return Uint8Array.from(atob(data.slice(prefix.length)), c => c.charCodeAt(0));
}

export function downloadNotes(notes: StoredPlayNote[]): void {
  if (!notes.length) return;
  // PNGs are compressed already. Store each image as a separate blob part
  // instead of allocating another contiguous copy of the entire archive.
  const parts: BlobPart[] = [];
  const zip = new Zip((error, bytes) => {
    if (error) throw error;
    parts.push(new Blob([bytes as Uint8Array<ArrayBuffer>]));
  });
  function add(path: string, bytes: Uint8Array) {
    const file = new ZipPassThrough(path);
    zip.add(file);
    file.push(bytes, true);
  }
  const index: string[] = ["Villacana notes", ""];
  notes.forEach(({ id, meta, cleanDataUrl, annotatedDataUrl }, i) => {
    const folder = String(i + 1).padStart(3, "0") + "-" + id.replace(/[^A-Za-z0-9_-]/g, "_") + "/";
    const links = {
      inspectUrl: viewLink(meta.links.inspectUrl),
      openUrl: meta.links.openUrl ? viewLink(meta.links.openUrl) : undefined,
    };
    const note = { ...meta, links };
    index.push(folder, meta.area.name, meta.comment, links.openUrl || links.inspectUrl, "");
    add(folder + "note.json", strToU8(JSON.stringify(note, null, 2)));
    add(folder + "README.md", strToU8(buildNoteReadme(note)));
    add(folder + "clean.png", png(cleanDataUrl));
    add(folder + "annotated.png", png(annotatedDataUrl));
  });
  add("Notes.txt", strToU8(index.join("\n")));
  zip.end();
  const a = document.createElement("a");
  const url = URL.createObjectURL(new Blob(parts, { type: "application/zip" }));
  a.href = url;
  a.download = "Villacana-notes-" + new Date().toISOString().slice(0, 10) + ".zip";
  document.body.append(a);
  a.click();
  a.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 60_000);
}
