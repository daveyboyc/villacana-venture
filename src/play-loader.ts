import "./play-loader.css";

export interface PlayLoader {
  set(percent: number, stage: string): void;
  step(percent: number, stage: string): Promise<void>;
  done(): void;
  error(message: string): void;
  dispose(): void;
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
