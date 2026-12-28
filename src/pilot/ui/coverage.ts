import { asset } from "../../asset";

interface Grid {
  x0: number;
  z0: number;
  step: number;
  nx: number;
  nz: number;
  areas: string[];
  rows: string[];
}

// Use the scorecard only for location. Its photo-work colours are unrelated.
async function loadCoverage() {
  const [scorecard, snapshot, status] = await Promise.all([
    fetch(asset("/scorecard.json")).then(async response => {
      if (!response.ok) throw new Error(response.statusText);
      return await response.json() as { grid: Grid };
    }),
    import("../../coverage-dashboard/snapshot.json"),
    import("../../coverage-dashboard/status"),
  ]);
  const grid = scorecard.grid;
  if (!grid?.rows || !grid.areas || !(grid.step > 0)) throw new Error("Missing area grid");
  if (!Array.isArray(snapshot.areas)) throw new Error("Missing coverage records");
  return { grid, areas: snapshot.areas, status };
}

const labels: Record<string, string> = {
  orange: "! Passable with defect",
  lock: "🔒 Restricted",
  blue: "◆ Richer than Base",
  yellow: "● Base complete",
  unknown: "? Unverified",
};

export function mountCoverage(pause: () => (() => void) | undefined) {
  const badge = document.getElementById("area-status")!;
  const name = document.getElementById("area-name")!;
  const evidence = document.getElementById("area-evidence")!;
  const dialog = document.querySelector<HTMLDialogElement>("#area-map")!;
  const access = document.querySelector<HTMLAnchorElement>("#area-access")!;
  const finish = document.querySelector<HTMLAnchorElement>("#area-finish")!;

  document.getElementById("area-close")!.onclick = () => dialog.close();
  for (const link of [access, finish]) {
    link.onclick = event => {
      if (!link.href || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      const resume = pause();
      if (!resume) return;
      const frame = document.createElement("iframe");
      frame.title = "Resort coverage map";
      frame.src = link.href;
      dialog.append(frame);
      const receive = (message: MessageEvent) => {
        if (message.origin === location.origin && message.source === frame.contentWindow &&
            message.data?.type === "coverage-close") dialog.close();
      };
      window.addEventListener("message", receive);
      dialog.onclose = () => {
        window.removeEventListener("message", receive);
        frame.remove();
        resume();
        link.focus({ preventScroll: true });
      };
      dialog.showModal();
    };
  }

  let data: Awaited<ReturnType<typeof loadCoverage>> | undefined;
  let loading = false;
  let column = NaN, row = NaN;
  let shown: string | undefined;

  function show(id: string, note: string) {
    const area = data?.areas.find(a => a.area === id);
    name.textContent = id ? id.replaceAll("-", " ").replace(/\b\w/g, c => c.toUpperCase()).replace("Dali", "Dalí") : "Unknown area";
    evidence.textContent = note;
    const walking = area && data ? data.status.accessStatus(area) : "unknown";
    const visual = area && data ? data.status.finishStatus(area) : "unknown";
    access.textContent = "Access " + (walking === "green" ? "✓ Reached and returned" : walking === "red" ? "× Blocked or disconnected" : labels[walking]);
    finish.textContent = "Finish " + (visual === "green" ? "✓ Elena approved" : visual === "red" ? "× Missing or incorrect" : labels[visual]);
    // An absent hash would make the dashboard silently select Main Pool.
    if (area) {
      access.href = "./coverage.html?layer=access#" + encodeURIComponent(id);
      finish.href = "./coverage.html?layer=finish#" + encodeURIComponent(id);
    } else {
      access.removeAttribute("href");
      finish.removeAttribute("href");
    }
  }

  return (enabled: boolean, x: number, z: number) => {
    if (!enabled) {
      if (!badge.hidden) {
        badge.hidden = true;
        column = row = NaN;
      }
      return;
    }
    if (badge.hidden) {
      badge.hidden = false;
      if (!data && !loading) {
        loading = true;
        show("", "Loading…");
        loadCoverage().then(result => { data = result; })
          .catch(() => show("", "Data unavailable"))
          .finally(() => { loading = false; });
      }
    }
    if (!data) return;

    // Keep the last cell until a quarter metre into its neighbour in either direction.
    const g = data.grid;
    const dx = x - g.x0, dz = z - g.z0;
    if (dx >= column * g.step - 0.25 && dx < (column + 1) * g.step + 0.25 &&
        dz >= row * g.step - 0.25 && dz < (row + 1) * g.step + 0.25) return;
    column = Math.floor(dx / g.step);
    row = Math.floor(dz / g.step);
    const code = column >= 0 && column < g.nx && row >= 0 && row < g.nz ? g.rows[row]?.[column] : undefined;
    const id = code && code !== "." ? g.areas[code.charCodeAt(0) - 97] ?? "" : "";
    if (id === shown) return;
    shown = id;
    show(id, data.status.current ? "" : "Stale evidence");
  };
}
