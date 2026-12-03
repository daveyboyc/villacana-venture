import "./play-loader.css";

export interface PlayLoader {
  set(percent: number, stage: string): void;
  step(percent: number, stage: string): Promise<void>;
  done(): void;
  error(message: string): void;
  dispose(): void;
}

export type InspectStepId =
  | "map"
  | "terrain"
  | "buildings"
  | "seafront"
  | "streets"
  | "drape"
  | "details";

export interface InspectLoader extends PlayLoader {
  step(percent: number, stage: string, stepId?: InspectStepId, detail?: string): Promise<void>;
  set(percent: number, stage: string, stepId?: InspectStepId, detail?: string): void;
  note(stepId: InspectStepId, detail: string): void;
  dock(): void;
}

function yieldFrame(): Promise<void> {
  return new Promise((resolve) => {
    let settled = false;
    const finish = () => {
      if (settled) return;
      settled = true;
      window.clearTimeout(fallback);
      resolve();
    };
    const fallback = window.setTimeout(finish, 32);
    requestAnimationFrame(() => {
      window.setTimeout(finish, 0);
    });
  });
}

export function createPlayLoader(): PlayLoader {
  document.getElementById("play-loader")?.remove();

  const root = document.createElement("div");
  root.id = "play-loader";
  root.dataset.progress = "0";
  root.dataset.stage = "Preparing resort…";
  root.dataset.done = "false";

  const card = document.createElement("div");
  card.className = "pl-card";

  const kicker = document.createElement("div");
  kicker.className = "pl-kicker";
  kicker.textContent = "VILLACANA / PLAY";

  const heading = document.createElement("h1");
  heading.className = "pl-heading";
  heading.textContent = "Loading resort";

  const track = document.createElement("div");
  track.className = "pl-track";
  track.setAttribute("role", "progressbar");
  track.setAttribute("aria-valuemin", "0");
  track.setAttribute("aria-valuemax", "100");
  track.setAttribute("aria-valuenow", "0");
  track.setAttribute("aria-label", "Loading Villacana resort");

  const fill = document.createElement("div");
  fill.className = "pl-fill";
  track.append(fill);

  const meta = document.createElement("div");
  meta.className = "pl-meta";

  const stageEl = document.createElement("span");
  stageEl.className = "pl-stage";
  stageEl.textContent = "Preparing resort…";

  const percentEl = document.createElement("span");
  percentEl.className = "pl-percent";
  percentEl.textContent = "0%";

  meta.append(stageEl, percentEl);

  const retryBtn = document.createElement("button");
  retryBtn.type = "button";
  retryBtn.className = "pl-retry";
  retryBtn.textContent = "Reload";
  retryBtn.addEventListener("click", () => location.reload());

  card.append(kicker, heading, track, meta, retryBtn);
  root.append(card);
  document.body.append(root);

  let currentPercent = 0;
  let finished = false;
  let disposed = false;

  const set = (percent: number, stage: string): void => {
    if (disposed || finished) return;
    const clamped = Math.max(currentPercent, Math.min(100, Math.round(percent)));
    currentPercent = clamped;
    fill.style.width = `${clamped}%`;
    track.setAttribute("aria-valuenow", String(clamped));
    percentEl.textContent = `${clamped}%`;
    stageEl.textContent = stage;
    root.dataset.progress = String(clamped);
    root.dataset.stage = stage;
  };

  const step = async (percent: number, stage: string): Promise<void> => {
    set(percent, stage);
    if (disposed || finished) return;
    await yieldFrame();
  };

  const done = (): void => {
    if (disposed || finished) return;
    set(100, "Ready!");
    finished = true;
    root.dataset.done = "true";
    root.hidden = true;
  };

  const error = (message: string): void => {
    if (disposed) return;
    finished = true;
    root.dataset.error = "true";
    root.dataset.stage = message;
    heading.textContent = "Could not load resort";
    stageEl.textContent = message || "An unexpected error occurred while loading.";
    root.hidden = false;
  };

  const dispose = (): void => {
    if (disposed) return;
    disposed = true;
    root.remove();
  };

  return { set, step, done, error, dispose };
}

const INSPECT_STEPS: { id: InspectStepId; label: string; detailsOnly?: boolean }[] = [
  { id: "map", label: "Resort map & skeleton" },
  { id: "terrain", label: "Terrain, sky & pools" },
  { id: "buildings", label: "Buildings & Silvia tunnel" },
  { id: "seafront", label: "Seafront & courtyards" },
  { id: "streets", label: "Streets, patios & gardens" },
  { id: "drape", label: "Terrain draping & batching" },
  { id: "details", label: "Resort details", detailsOnly: true },
];

export function createInspectLoader(options: { details: boolean }): InspectLoader {
  document.getElementById("inspect-loader")?.remove();

  const root = document.createElement("div");
  root.id = "inspect-loader";
  root.dataset.progress = "0";
  root.dataset.stage = "Preparing inspect view…";
  root.dataset.done = "false";
  root.dataset.docked = "false";

  const card = document.createElement("div");
  card.className = "il-card";

  const kicker = document.createElement("div");
  kicker.className = "il-kicker";
  kicker.textContent = options.details
    ? "VILLACANA / INSPECT · SHOW DETAILS"
    : "VILLACANA / INSPECT · LAYOUT";

  const heading = document.createElement("h1");
  heading.className = "il-heading";
  heading.textContent = "Loading resort";

  const track = document.createElement("div");
  track.className = "il-track";
  track.setAttribute("role", "progressbar");
  track.setAttribute("aria-valuemin", "0");
  track.setAttribute("aria-valuemax", "100");
  track.setAttribute("aria-valuenow", "0");
  track.setAttribute("aria-label", "Loading Villacana inspect view");

  const fill = document.createElement("div");
  fill.className = "il-fill";
  track.append(fill);

  const meta = document.createElement("div");
  meta.className = "il-meta";

  const stageEl = document.createElement("span");
  stageEl.className = "il-stage";
  stageEl.textContent = "Preparing inspect view…";

  const percentEl = document.createElement("span");
  percentEl.className = "il-percent";
  percentEl.textContent = "0%";

  meta.append(stageEl, percentEl);

  const list = document.createElement("ul");
  list.className = "il-steps";
  list.setAttribute("aria-label", "Loading stages");

  const activeSteps = INSPECT_STEPS.filter((s) => options.details || !s.detailsOnly);
  const stepOrder = activeSteps.map((s) => s.id);
  const stepEls = new Map<InspectStepId, { li: HTMLLIElement; mark: HTMLSpanElement; detail: HTMLSpanElement }>();

  for (const s of activeSteps) {
    const li = document.createElement("li");
    li.className = "il-step";
    li.dataset.step = s.id;
    li.dataset.state = "pending";

    const mark = document.createElement("span");
    mark.className = "il-mark";
    mark.setAttribute("aria-hidden", "true");
    mark.textContent = "○";

    const label = document.createElement("span");
    label.className = "il-step-label";
    label.textContent = s.label;

    const detail = document.createElement("span");
    detail.className = "il-step-detail";

    li.append(mark, label, detail);
    list.append(li);
    stepEls.set(s.id, { li, mark, detail });
  }

  const retryBtn = document.createElement("button");
  retryBtn.type = "button";
  retryBtn.className = "il-retry";
  retryBtn.textContent = "Reload";
  retryBtn.addEventListener("click", () => location.reload());

  card.append(kicker, heading, track, meta, list, retryBtn);
  root.append(card);
  document.body.append(root);

  let currentPercent = 0;
  let finished = false;
  let disposed = false;

  const activateStep = (stepId: InspectStepId, detail?: string): void => {
    const idx = stepOrder.indexOf(stepId);
    if (idx === -1) return;
    for (let i = 0; i < stepOrder.length; i++) {
      const id = stepOrder[i];
      const entry = stepEls.get(id);
      if (!entry) continue;
      if (i < idx) {
        entry.li.dataset.state = "done";
        entry.mark.textContent = "✓";
      } else if (i === idx) {
        entry.li.dataset.state = "active";
        entry.mark.textContent = "●";
        if (detail !== undefined) entry.detail.textContent = detail;
      }
    }
  };

  const note = (stepId: InspectStepId, detail: string): void => {
    if (disposed) return;
    const entry = stepEls.get(stepId);
    if (entry) entry.detail.textContent = detail;
  };

  const set = (percent: number, stage: string, stepId?: InspectStepId, detail?: string): void => {
    if (disposed || finished) return;
    const clamped = Math.max(currentPercent, Math.min(100, Math.round(percent)));
    currentPercent = clamped;
    fill.style.width = `${clamped}%`;
    track.setAttribute("aria-valuenow", String(clamped));
    percentEl.textContent = `${clamped}%`;
    stageEl.textContent = stage;
    root.dataset.progress = String(clamped);
    root.dataset.stage = stage;
    if (stepId) activateStep(stepId, detail);
  };

  const step = async (percent: number, stage: string, stepId?: InspectStepId, detail?: string): Promise<void> => {
    set(percent, stage, stepId, detail);
    if (disposed || finished) return;
    await yieldFrame();
  };

  const dock = (): void => {
    if (disposed || finished) return;
    root.dataset.docked = "true";
  };

  const done = (): void => {
    if (disposed || finished) return;
    for (const entry of stepEls.values()) {
      entry.li.dataset.state = "done";
      entry.mark.textContent = "✓";
    }
    set(100, "Ready!");
    finished = true;
    root.dataset.done = "true";
    root.hidden = true;
  };

  const error = (message: string): void => {
    if (disposed) return;
    finished = true;
    root.dataset.docked = "false";
    root.dataset.error = "true";
    root.dataset.stage = message;
    heading.textContent = "Could not load resort";
    stageEl.textContent = message || "An unexpected error occurred while loading.";
    root.hidden = false;
  };

  const dispose = (): void => {
    if (disposed) return;
    disposed = true;
    root.remove();
  };

  return { set, step, note, dock, done, error, dispose };
}
