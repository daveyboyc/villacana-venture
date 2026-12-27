import { listNotesLocal } from "./play-notes-store";
import { downloadNotes } from "./notes-export";

const button = document.querySelector("button")!;
const status = document.querySelector("#status")!;
void listNotesLocal().then(notes => {
  if (!notes.length) {
    status.textContent = "No notes found here. Open this link in the same browser and profile you used to take notes, then reload.";
    return;
  }
  status.textContent = notes.length === 1 ? "1 saved note in this browser" : notes.length + " saved notes in this browser";
  button.disabled = false;
  button.onclick = () => {
    try {
      downloadNotes(notes);
      status.textContent = "Download requested. Look for Villacana-notes in your downloads.";
    } catch {
      status.textContent = "Could not create the ZIP. Your notes are unchanged. Try individual downloads from Saved Notes.";
    }
  };
}).catch(() => {
  status.textContent = "Could not read your notes. Check that browser storage is enabled and reload.";
});
