import data from "../../data/walkable_boundary.json";
import report from "../../docs/reviews/walkable-boundary/report.json";
import { lookouts } from "../walkable-boundary-views";

// David's outline over the resort plan. It reports, and changes no access grade.
export const boundaryView = { left: -260, top: -142, width: 485, height: 492 };
const escape = (v: string) => v.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll('"', "&quot;");
type Place = (typeof report.destinations)[number] & { name?: string; ticket?: number };
const blocked = (report.destinations as Place[]).filter((d) => d.name && d.where === "inside" && d.state !== "reached");

const notes: string[] = [];
const note = (text: string) => notes.push(text) - 1;

export function boundarySvg() {
  notes.length = 0;
  const { ring, segments, questions } = data;
  const lines = segments.map((s) => {
    const pts = (s.to === 0 ? [...ring.slice(s.from), ring[0]] : ring.slice(s.from, s.to + 1)).join(" ");
    const n = note(`${s.name} · ${s.status === "sure" ? "sure" : "please confirm"} · within about ${s.errorMetres} m. ${s.note}`);
    return `<g data-boundary="${n}"><title>${escape(s.name)}</title><polyline class="outline-hit" points="${pts}"/>
      <polyline class="outline-line ${s.status}" points="${pts}"/></g>`;
  });
  const asked = questions.map((q, i) => {
    // Lift a question clear of a blocked dot on the same spot, so both can be tapped.
    const x = q.at[0], y = q.at[1] - (blocked.some((d) => Math.hypot(d.at[0] - q.at[0], d.at[1] - q.at[1]) < 16) ? 18 : 0);
    return `
    ${q.ring ? `<polygon class="outline-ask" points="${q.ring.join(" ")}"/>` : ""}
    ${q.line ? `<polyline class="outline-ask" points="${q.line.join(" ")}"/>` : ""}
    <g data-boundary="${note(`Question ${i + 1} · ${q.text} (${q.status})`)}">
      <circle class="outline-point" fill="#e06c00" cx="${x}" cy="${y}" r="10"/>
      <text class="outline-number" x="${x}" y="${y + 4}">${i + 1}</text></g>`;
  });
  const stops = blocked.map((d) => `
    <g data-boundary="${note(`Blocked today · ${d.name}${d.ticket ? " · #" + d.ticket : " · no ticket yet"}`)}">
      <circle class="outline-point" fill="#ad3024" cx="${d.at[0]}" cy="${d.at[1]}" r="5.5"/></g>`);
  return `<g><polygon class="outline-area" points="${ring.join(" ")}"/></g>${lines.join("")}${stops.join("")}${asked.join("")}`;
}

export function boundaryKey(box: HTMLElement, map: HTMLElement, shown: boolean) {
  box.hidden = !shown;
  map.classList.toggle("outlined", shown);
  if (!shown) return;
  const open = Math.round((100 * report.openArea) / report.boundaryArea);
  box.innerHTML = `
    <p aria-live="polite">Tap the line, an orange number or a red dot. Area pins are off while this is on.</p>
    <p><b class="dot" style="background:#00806c"></b> Sure &nbsp; <b class="dot" style="background:#e06c00"></b> Please confirm &nbsp;
      <b class="dot" style="background:#ad3024"></b> Inside, but blocked today</p>
    <p>Visitors can walk about ${open}% of the area inside the line, buildings included.</p>
    <p>See it in Afterlight · ${lookouts.map((l) => `<a href="./afterlight?cam=${l.cam}&amp;boundary=1&amp;at=${l.id}&amp;t=midday">${escape(l.label)}</a>`).join(" · ")}</p>`;
  const say = box.querySelector("p")!;
  for (const g of map.querySelectorAll<SVGGElement>("[data-boundary]")) {
    g.onclick = () => { say.textContent = notes[Number(g.dataset.boundary)]; };
  }
}
