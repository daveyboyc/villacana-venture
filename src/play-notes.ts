import { downloadNotes } from "./notes-export";
import * as THREE from "three";
import "./play-notes.css";
import {
  createHighlightCanvas,
  renderAnnotatedPng,
  sampleHighlightPoints,
  type HighlightCanvasController,
  type HighlightTool,
} from "./play-notes-canvas";
import {
  bootstrapRelayFromUrl,
  CONFIG_STORAGE_KEY,
  NOTE_CATEGORIES,
  loadGitHubConfig,
  buildAgentPrompt,
  deleteNoteLocal,
  effectiveSyncMode,
  isDirectConfigured,
  isGitHubConfigured,
  isRelayConfigured,
  usesPublicRelay,
  listNotesLocal,
  makeNoteId,
  saveGitHubConfig,
  saveNoteLocal,
  testGitHubConnection,
  testRelayConnection,
  uploadNoteToGitHub,
  type GitHubSyncConfig,
  type HighlightShape,
  type PlayNoteMetadata,
  type RaycastHitSummary,
  type StoredPlayNote,
} from "./play-notes-store";

export type PlayNotesContextSnapshot = {
  source: "afterlight" | "base";
  cleanDataUrl: string;
  capture: NonNullable<PlayNoteMetadata["capture"]>;
  viewport: PlayNoteMetadata["viewport"];
  focalLengthMm: number;
  resolveTarget?: Promise<{
    resolveTarget(hit: RaycastHitSummary, intersection: THREE.Intersection): void;
    visibleSurface(name: string, point: THREE.Vector3): boolean;
  } | null>;
  cameraPosition: [number, number, number];
  cameraQuaternion: [number, number, number, number];
  cameraLookAt: [number, number, number];
  cameraDirection: [number, number, number];
  cameraFov: number;
  cameraAspect: number;
  yawDeg: number;
  pitchDeg: number;
  view: "first" | "third" | "overview";
  playerPosition: [number, number, number];
  area: { id: string; name: string; distanceM: number };
  links: { openUrl: string; inspectUrl: string };
};

export type PlayNotesOptions = {
  scene: THREE.Scene;
  hud: HTMLElement;
  ignoreObject: THREE.Object3D;
  captureSnapshot: () => PlayNotesContextSnapshot;
  resetInput: () => void;
  onBusyChange?: (busy: boolean) => void;
};

export type PlayNotesController = {
  setEnabled: (enabled: boolean) => void;
  isEnabled: () => boolean;
  isBusy: () => boolean;
  capture: () => void;
  openDrawer: (tab?: "notes" | "github") => void;
  dispose: () => void;
};

const TOOL_STORAGE_KEY = "villacana.playNotes.tool.v1";

function loadPreferredTool(): HighlightTool {
  try {
    return localStorage.getItem(TOOL_STORAGE_KEY) === "freehand" ? "freehand" : "box";
  } catch {
    return "box";
  }
}

function savePreferredTool(tool: HighlightTool): void {
  try {
    localStorage.setItem(TOOL_STORAGE_KEY, tool);
  } catch {
    // Ignore storage errors.
  }
}

function isTouchInput(): boolean {
  return (
    (typeof window.matchMedia === "function" && window.matchMedia("(pointer: coarse)").matches) ||
    navigator.maxTouchPoints > 0
  );
}

function collectRaycastTargets(
  scene: THREE.Scene,
  ignoreObject: THREE.Object3D,
  source: PlayNotesContextSnapshot["source"]
): THREE.Object3D[] {
  const list: THREE.Object3D[] = [];
  scene.traverse((o) => {
    if (!(o instanceof THREE.Mesh) || o.userData.batch) return;
    for (let p: THREE.Object3D | null = o; p; p = p.parent) {
      // Base deliberately keeps hidden originals for picking static batches.
      if (p === ignoreObject || (source === "afterlight" && !p.visible)) return;
    }
    list.push(o);
  });
  return list;
}

/** Read only known string fields. Scene userData can also contain functions and cyclic objects. */
function featureTags(object: THREE.Object3D): Partial<RaycastHitSummary> {
  const tags: Partial<RaycastHitSummary> = { featureId: null, ownerArea: null, ownerFile: null };
  const first = (...values: unknown[]) => values.find((v): v is string => typeof v === "string" && !!v.trim());
  for (let node: THREE.Object3D | null = object; node; node = node.parent) {
    const d = node.userData;
    tags.featureId ??= first(d.physicalId, d.physicalFeatureId, d.featureId, d.sourceId, d.groundPlan && node.name) ?? null;
    tags.partId ??= first(d.partId);
    tags.ownerArea ??= first(d.ownerArea, d.areaId, d.area, d.groundPlan) ?? null;
    tags.sourceFile ??= first(d.sourceFile, d.source);
    tags.ownerFile ??= first(d.ownerFile, d.groundPlan && "src/ground-plan.ts") ?? null;
  }
  return tags;
}

function objectGroupPath(obj: THREE.Object3D): string[] {
  const names: string[] = [];
  for (let p: THREE.Object3D | null = obj; p; p = p.parent) {
    if (p.name) names.push(p.name);
    if (names.length >= 4) break;
  }
  return names.reverse();
}

function raycastHighlights(
  snapshot: PlayNotesContextSnapshot,
  shapes: readonly HighlightShape[],
  targets: THREE.Object3D[],
  resolver: Awaited<PlayNotesContextSnapshot["resolveTarget"]>
): PlayNoteMetadata["raycast"] {
  const probeCam = new THREE.PerspectiveCamera(
    snapshot.cameraFov,
    snapshot.cameraAspect,
    0.1,
    400
  );
  probeCam.position.set(...snapshot.cameraPosition);
  probeCam.quaternion.set(...snapshot.cameraQuaternion);
  probeCam.updateMatrixWorld(true);
  probeCam.updateProjectionMatrix();

  const raycaster = new THREE.Raycaster();
  raycaster.far = 250;
  const ndc = new THREE.Vector2();
  const points = sampleHighlightPoints(shapes);
  const hits: RaycastHitSummary[] = [];
  const meshNameSet = new Set<string>();
  let minX = Infinity, minY = Infinity, minZ = Infinity;
  let maxX = -Infinity, maxY = -Infinity, maxZ = -Infinity;

  for (const [u, v] of points) {
    ndc.set(u * 2 - 1, -(v * 2 - 1));
    raycaster.setFromCamera(ndc, probeCam);
    const hit = raycaster.intersectObjects(targets, false).find(h =>
      !resolver || resolver.visibleSurface(h.object.name, h.point));
    if (!hit) continue;
    const p: [number, number, number] = [
      Number(hit.point.x.toFixed(3)),
      Number(hit.point.y.toFixed(3)),
      Number(hit.point.z.toFixed(3)),
    ];
    const path = objectGroupPath(hit.object);
    const meshName = hit.object.name || path[path.length - 1] || "unnamed-mesh";
    meshNameSet.add(meshName);
    const summary: RaycastHitSummary = {
      point: p,
      distance: Number(hit.distance.toFixed(2)),
      meshName,
      groupPath: path,
      sample: [u, v],
      instanceId: hit.instanceId,
      faceIndex: hit.faceIndex ?? undefined,
      ...featureTags(hit.object),
    };
    resolver?.resolveTarget(summary, hit);
    hits.push(summary);
    if (p[0] < minX) minX = p[0];
    if (p[1] < minY) minY = p[1];
    if (p[2] < minZ) minZ = p[2];
    if (p[0] > maxX) maxX = p[0];
    if (p[1] > maxY) maxY = p[1];
    if (p[2] > maxZ) maxZ = p[2];
  }

  return {
    hits,
    worldBounds: hits.length
      ? { min: [minX, minY, minZ], max: [maxX, maxY, maxZ] }
      : null,
    meshNames: [...meshNameSet],
  };
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function formatTimeShort(iso: string): string {
  try {
    return new Date(iso).toLocaleString([], {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return iso;
  }
}

function triggerDownload(filename: string, href: string): void {
  const a = document.createElement("a");
  a.href = href;
  a.download = filename;
  a.rel = "noopener";
  document.body.append(a);
  a.click();
  a.remove();
}

export function createPlayNotes(options: PlayNotesOptions): PlayNotesController {
  const abort = new AbortController();
  const signal = abort.signal;
  const { scene, hud, ignoreObject, captureSnapshot, resetInput, onBusyChange } = options;

  let enabled = false;
  let disposed = false;
  let overlayOpen = false;
  let drawerOpen = false;
  let drawerTab: "notes" | "github" = "notes";
  let currentSnapshot: PlayNotesContextSnapshot | null = null;
  let notes: StoredPlayNote[] = [];
  let config: GitHubSyncConfig = bootstrapRelayFromUrl();
  const publicInbox = () => usesPublicRelay(config) && effectiveSyncMode(config) === "relay";
  const needsConsent = (n: StoredPlayNote) => publicInbox() && n.syncState !== "synced" && !n.publishToInbox;
  let toastTimer: number | null = null;

  // --- The Note button and the count of saved notes ---
  const hudLayer = document.createElement("div");
  hudLayer.id = "play-notes-hud";
  hudLayer.hidden = true;
  hudLayer.innerHTML = `
    <button id="pn-capture" type="button" aria-label="Take a picture and add a note (N)" title="Take a picture and add a note (N)">
      <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M3 8h4l2-3h6l2 3h4v11H3z"/><circle cx="12" cy="13" r="3.6"/></svg>
      <span>Note</span>
    </button>
    <button id="pn-open-drawer" type="button" aria-label="Open saved notes">
      <span class="pn-sync-dot" data-state="local" aria-hidden="true"></span>
      <span><b id="pn-count">0</b> <span id="pn-delivery">saved</span></span>
    </button>
  `;
  hud.append(hudLayer);

  // --- Non-blocking Autosave Toast ---
  const toast = document.createElement("div");
  toast.id = "pn-toast";
  toast.setAttribute("role", "status");
  toast.setAttribute("aria-live", "polite");
  toast.hidden = true;
  document.body.append(toast);

  // --- Full-Screen Screenshot Highlight & Comment Overlay ---
  const overlay = document.createElement("section");
  overlay.id = "play-notes-overlay";
  overlay.setAttribute("role", "dialog");
  overlay.setAttribute("aria-modal", "true");
  overlay.setAttribute("aria-label", "Highlight screenshot and add note");
  overlay.hidden = true;
  overlay.innerHTML = `
    <header class="pn-bar">
      <div class="pn-bar-left">
        <span class="pn-bar-title">Highlight issue</span>
        <span id="pn-capture-area" class="pn-chip"></span>
      </div>
      <div class="pn-tool-group" role="group" aria-label="Highlight tool">
        <button id="pn-tool-box" type="button" aria-pressed="true" title="Drag a box (B)">Box</button>
        <button id="pn-tool-freehand" type="button" aria-pressed="false" title="Freehand draw (D)">Draw</button>
      </div>
      <div class="pn-bar-right">
        <button id="pn-picture" type="button" title="Save the picture to this device, without a note">Save picture</button>
        <button id="pn-undo" type="button" disabled title="Undo last highlight">Undo</button>
        <button id="pn-clear" type="button" disabled title="Clear all highlights">Clear</button>
        <button id="pn-cancel" type="button" title="Cancel capture (Esc)">Cancel</button>
      </div>
    </header>
    <div class="pn-stage">
      <canvas id="pn-canvas" aria-label="Captured screenshot annotation surface"></canvas>
      <div id="pn-hint" class="pn-hint">Drag on the screenshot to highlight the problem area</div>
      <button id="pn-skip-highlight" type="button" class="pn-skip-highlight">Add note without highlight</button>
    </div>
    <footer id="pn-composer" class="pn-composer" hidden>
      <div class="pn-categories" role="group" aria-label="Categories (optional, select any)">
        ${NOTE_CATEGORIES.map(label => `<button type="button" aria-pressed="false">${label}</button>`).join("")}
      </div>
      <div class="pn-composer-inner">
        <label class="pn-sr-only" for="pn-comment">Describe what needs fixing</label>
        <textarea
          id="pn-comment"
          rows="2"
          placeholder="Choose categories or add a note…"
          enterkeyhint="send"
          autocomplete="off"
        ></textarea>
        <div class="pn-composer-actions">
          <span id="pn-composer-meta" class="pn-composer-meta">Enter to save · Shift+Enter newline</span>
          <button id="pn-save" type="button" class="pn-primary">Save</button>
        </div>
      </div>
    </footer>
  `;
  document.body.append(overlay);

  // --- Saved Notes & GitHub Sync Drawer ---
  const drawer = document.createElement("aside");
  drawer.id = "play-notes-drawer";
  drawer.setAttribute("role", "dialog");
  drawer.setAttribute("aria-modal", "true");
  drawer.setAttribute("aria-label", "Saved notes and GitHub sync");
  drawer.hidden = true;
  drawer.innerHTML = `
    <div class="pn-drawer-backdrop" data-close="1"></div>
    <div class="pn-drawer-panel">
      <header class="pn-drawer-head">
        <div>
          <h2>Notes</h2>
          <small id="pn-drawer-subtitle">Autosaves locally &amp; pushes to GitHub</small>
        </div>
        <button id="pn-drawer-close" type="button" aria-label="Close notes">Close</button>
      </header>
      <nav class="pn-tabs" role="tablist">
        <button id="pn-tab-notes" type="button" role="tab" aria-selected="true">Saved Notes</button>
        <button id="pn-tab-github" type="button" role="tab" aria-selected="false">Auto-Sync</button>
      </nav>
      <section id="pn-panel-notes" class="pn-panel">
        <div class="pn-panel-toolbar">
          <button id="pn-export" class="pn-primary" type="button">Download ZIP</button>
          <button id="pn-sync-all" type="button">Sync pending</button>
          <button id="pn-copy-prompt" type="button">Copy agent prompt</button>
        </div>
        <div id="pn-notes-list" class="pn-notes-list"></div>
      </section>
      <section id="pn-panel-github" class="pn-panel" hidden>
        <form id="pn-relay-form" class="pn-gh-form">
          <p class="pn-gh-help">
            When connected, each save publishes
            both screenshots and your comment to the public GitHub repository under
            <code>play-notes → feedback/play-notes/</code>.
          </p>
          <div id="pn-custom-relay">
            <label>
              <span>Relay URL</span>
              <input id="pn-relay-url" name="relayUrl" type="url" inputmode="url" placeholder="https://villacana-play-notes.deno.dev" />
            </label>
            <label>
              <span>Device pairing key</span>
              <div class="pn-gh-token-row">
                <input id="pn-relay-passcode" name="passcode" type="password" autocomplete="off" spellcheck="false" placeholder="Use your private link" />
                <button id="pn-relay-toggle-pass" type="button">Show</button>
              </div>
            </label>
            <div class="pn-gh-actions">
              <button id="pn-relay-save" type="submit" class="pn-primary">Connect &amp; Test</button>
              <button id="pn-relay-clear" type="button">Clear</button>
            </div>
          </div>
          <p id="pn-relay-status" class="pn-gh-status" role="status"></p>
        </form>
        <details id="pn-direct-details" class="pn-advanced">
          <summary>Advanced: Direct GitHub PAT (without relay)</summary>
          <form id="pn-gh-form" class="pn-gh-form">
            <p class="pn-gh-help">
              Alternative if you don't use a relay: paste a
              <a href="https://github.com/settings/personal-access-tokens/new" target="_blank" rel="noopener">fine-grained GitHub token</a>
              scoped to this repo with <strong>Contents: Read and write</strong>. Stored only in this browser.
            </p>
            <label>
              <span>Repository (owner / repo)</span>
              <div class="pn-gh-row">
                <input id="pn-gh-owner" name="owner" type="text" required placeholder="daveyboyc" />
                <input id="pn-gh-repo" name="repo" type="text" required placeholder="villacana-venture" />
              </div>
            </label>
            <div class="pn-gh-row">
              <label>
                <span>Branch</span>
                <input id="pn-gh-branch" name="branch" type="text" required placeholder="main" />
              </label>
              <label>
                <span>Folder path</span>
                <input id="pn-gh-folder" name="folder" type="text" required placeholder="feedback/play-notes" />
              </label>
            </div>
            <label>
              <span>GitHub token (fine-grained PAT)</span>
              <div class="pn-gh-token-row">
                <input id="pn-gh-token" name="token" type="password" autocomplete="off" spellcheck="false" placeholder="github_pat_…" />
                <button id="pn-gh-toggle-token" type="button">Show</button>
              </div>
            </label>
            <div class="pn-gh-actions">
              <button id="pn-gh-save" type="submit" class="pn-primary">Save &amp; Test</button>
              <button id="pn-gh-clear-token" type="button">Clear token</button>
            </div>
            <p id="pn-gh-status" class="pn-gh-status" role="status"></p>
          </form>
        </details>
      </section>
    </div>
  `;
  document.body.append(drawer);

  const q = <T extends HTMLElement = HTMLElement>(root: ParentNode, selector: string) =>
    root.querySelector<T>(selector)!;

  const captureBtn = q<HTMLButtonElement>(hudLayer, "#pn-capture");
  const openDrawerBtn = q<HTMLButtonElement>(hudLayer, "#pn-open-drawer");
  const countEl = q(hudLayer, "#pn-count");
  const syncDotEl = q(hudLayer, ".pn-sync-dot");

  const annotCanvas = q<HTMLCanvasElement>(overlay, "#pn-canvas");
  const captureAreaEl = q(overlay, "#pn-capture-area");
  const toolBoxBtn = q<HTMLButtonElement>(overlay, "#pn-tool-box");
  const toolFreehandBtn = q<HTMLButtonElement>(overlay, "#pn-tool-freehand");
  const undoBtn = q<HTMLButtonElement>(overlay, "#pn-undo");
  const clearBtn = q<HTMLButtonElement>(overlay, "#pn-clear");
  const cancelBtn = q<HTMLButtonElement>(overlay, "#pn-cancel");
  const hintEl = q(overlay, "#pn-hint");
  const skipHighlightBtn = q<HTMLButtonElement>(overlay, "#pn-skip-highlight");
  const composerEl = q(overlay, "#pn-composer");
  const categoryButtons = [...composerEl.querySelectorAll<HTMLButtonElement>(".pn-categories button")];
  for (const button of categoryButtons) {
    button.addEventListener("click", () => {
      button.ariaPressed = String(button.ariaPressed !== "true");
    }, { signal });
  }
  const commentInput = q<HTMLTextAreaElement>(overlay, "#pn-comment");
  const composerMetaEl = q(overlay, "#pn-composer-meta");
  const saveBtn = q<HTMLButtonElement>(overlay, "#pn-save");

  const drawerCloseBtn = q<HTMLButtonElement>(drawer, "#pn-drawer-close");
  const tabNotesBtn = q<HTMLButtonElement>(drawer, "#pn-tab-notes");
  const tabGithubBtn = q<HTMLButtonElement>(drawer, "#pn-tab-github");
  const panelNotesEl = q(drawer, "#pn-panel-notes");
  const panelGithubEl = q(drawer, "#pn-panel-github");
  const notesListEl = q(drawer, "#pn-notes-list");
  const exportBtn = q<HTMLButtonElement>(drawer, "#pn-export");
  const syncAllBtn = q<HTMLButtonElement>(drawer, "#pn-sync-all");
  const copyPromptBtn = q<HTMLButtonElement>(drawer, "#pn-copy-prompt");
  const drawerSubtitleEl = q(drawer, "#pn-drawer-subtitle");

  const relayForm = q<HTMLFormElement>(drawer, "#pn-relay-form");
  const relayUrlInput = q<HTMLInputElement>(drawer, "#pn-relay-url");
  const relayPasscodeInput = q<HTMLInputElement>(drawer, "#pn-relay-passcode");
  const relayTogglePassBtn = q<HTMLButtonElement>(drawer, "#pn-relay-toggle-pass");
  const relayClearBtn = q<HTMLButtonElement>(drawer, "#pn-relay-clear");
  const relayStatusEl = q(drawer, "#pn-relay-status");
  const directDetailsEl = q<HTMLDetailsElement>(drawer, "#pn-direct-details");

  const ghForm = q<HTMLFormElement>(drawer, "#pn-gh-form");
  const ghOwnerInput = q<HTMLInputElement>(drawer, "#pn-gh-owner");
  const ghRepoInput = q<HTMLInputElement>(drawer, "#pn-gh-repo");
  const ghBranchInput = q<HTMLInputElement>(drawer, "#pn-gh-branch");
  const ghFolderInput = q<HTMLInputElement>(drawer, "#pn-gh-folder");
  const ghTokenInput = q<HTMLInputElement>(drawer, "#pn-gh-token");
  const ghToggleTokenBtn = q<HTMLButtonElement>(drawer, "#pn-gh-toggle-token");
  const ghClearTokenBtn = q<HTMLButtonElement>(drawer, "#pn-gh-clear-token");
  const ghStatusEl = q(drawer, "#pn-gh-status");

  const isBusy = () => overlayOpen || drawerOpen;

  const notifyBusy = () => {
    document.body.dataset.playNotesBusy = String(isBusy());
    onBusyChange?.(isBusy());
  };

  function showToast(
    message: string,
    kind: "info" | "ok" | "warn" | "error" = "info",
    action?: { label: string; onClick: () => void }
  ): void {
    if (toastTimer !== null) {
      window.clearTimeout(toastTimer);
      toastTimer = null;
    }
    toast.dataset.kind = kind;
    toast.innerHTML = "";
    const span = document.createElement("span");
    span.textContent = message;
    toast.append(span);
    if (action) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.textContent = action.label;
      btn.addEventListener("click", () => {
        toast.hidden = true;
        action.onClick();
      });
      toast.append(btn);
    }
    toast.hidden = false;
    toastTimer = window.setTimeout(() => {
      toast.hidden = true;
      toastTimer = null;
    }, action ? 6500 : 3800);
  }

  const temporary = new Set<string>();
  const reviews = new Map<string, { number: number; state: string }>();
  let checkingReviews = false;
  async function refreshReviews() {
    if (checkingReviews || !notes.some(n => n.syncState === "synced")) return;
    checkingReviews = true;
    try {
      // Public metadata only. Never send a pairing key, note text or a token to this endpoint.
      const res = await fetch("https://api.github.com/repos/daveyboyc/villacana-venture/issues?state=all&creator=github-actions%5Bbot%5D&per_page=100&sort=updated", {
        credentials: "omit", referrerPolicy: "no-referrer", signal,
      });
      if (!res.ok) return;
      const issues = await res.json();
      if (!Array.isArray(issues) || disposed) return;
      reviews.clear();
      for (const issue of issues) {
        if (issue.user?.login !== "github-actions[bot]" || !Number.isSafeInteger(issue.number)) continue;
        const id = issue.body?.match(/^<!-- photo-note:([a-zA-Z0-9_-]+) -->/)?.[1];
        if (!id) continue;
        const state = issue.state === "closed"
          ? (issue.state_reason === "completed" ? "Resolved" : "Closed")
          : issue.assignees?.length || issue.labels?.some((l: {name: string}) => l.name === "under review")
            ? "Under review" : "Queued for review";
        reviews.set(id, { number: issue.number, state });
      }
      if (drawerOpen) renderNotesList();
    } catch {
      // Offline or rate limited. Keep the durable upload receipt visible.
    } finally {
      checkingReviews = false;
    }
  }

  function refreshBadges(): void {
    countEl.textContent = String(notes.length);
    const syncing = notes.some((n) => n.syncState === "syncing");
    const errored = notes.some((n) => n.syncState === "error");
    const pending = notes.some((n) => n.syncState === "local" || n.syncState === "error");
    const state = syncing
      ? "syncing"
      : errored
      ? "error"
      : isGitHubConfigured(config) && !pending
      ? "synced"
      : "local";
    syncDotEl.dataset.state = state;
    const outstanding = notes.filter(n => n.syncState !== "synced").length;
    const atRisk = notes.some(n => temporary.has(n.id) && n.syncState !== "synced");
    const awaiting = notes.filter(needsConsent).length;
    const delivery = atRisk ? "· export now" : awaiting ? "· " + awaiting + " local" : outstanding
      ? isGitHubConfigured(config) ? "· " + outstanding + " pending" : "· " + outstanding + " local"
      : notes.length ? "uploaded" : "saved";
    q(hudLayer, "#pn-delivery").textContent = delivery;
    openDrawerBtn.setAttribute("aria-label", "Open saved notes · " + notes.length + " " + delivery);
    const activeMode = effectiveSyncMode(config);
    drawerSubtitleEl.textContent =
      publicInbox()
        ? "Saving publishes screenshots, location and comments to public GitHub."
        : activeMode === "relay"
        ? `Auto-pushing via relay → ${config.folder}/`
        : activeMode === "direct"
        ? `Syncing directly to ${config.owner}/${config.repo} (${config.branch}) · ${config.folder}`
        : "Autosaving locally · open your private link to sync";
    if (atRisk) drawerSubtitleEl.textContent = "Browser storage unavailable. Download ZIP before leaving.";
    else if (outstanding && !isGitHubConfigured(config)) drawerSubtitleEl.textContent =
      "Only on this device. Open your private pairing link in this browser once to upload pending notes.";
    const pendingCount = notes.filter((n) => n.syncState === "local" || n.syncState === "error").length;
    syncAllBtn.textContent = awaiting ? `Publish to GitHub (${pendingCount})`
      : !isGitHubConfigured(config) && outstanding ? "Set up Auto-Sync"
      : pendingCount ? `Sync pending (${pendingCount})` : syncing ? "Uploading…" : "All synced";
    syncAllBtn.disabled = pendingCount === 0;
    exportBtn.disabled = notes.length === 0;
    copyPromptBtn.disabled = notes.length === 0;
  }

  function renderNotesList(): void {
    refreshBadges();
    if (!notes.length) {
      const hint = isTouchInput()
        ? "Walk to an issue, tap <strong>SNAP</strong>, highlight the area, type your note, and tap <strong>Save</strong>."
        : "Walk to an issue, tap <strong>SNAP</strong> (or press <strong>C</strong>), highlight the area, type your note, and press <strong>Enter</strong>.";
      notesListEl.innerHTML = `<div class="pn-empty">No Play notes yet.<br><small>${hint}</small></div>`;
      return;
    }
    notesListEl.innerHTML = notes
      .map((n) => {
        const review = reviews.get(n.id);
        const badgeLabel =
          n.syncState === "synced"
            ? "Saved to GitHub ✓" : temporary.has(n.id) ? "Temporary · export now"
            : n.syncState === "syncing"
            ? "Uploading…"
            : needsConsent(n) ? "Saved locally"
            : n.syncState === "error"
            ? isGitHubConfigured(config) ? "Pending · retrying" : "Saved locally"
            : "Saved locally";
        const ghLink = n.githubUrl
          ? `<a class="pn-note-link" href="${escapeHtml(n.githubUrl)}" target="_blank" rel="noopener">Open in GitHub</a>`
          : "";
        const errLine =
          n.syncState === "error" && n.syncError
            ? `<div class="pn-note-err">${escapeHtml(n.syncError)}</div>`
            : "";
        const meshes = n.meta.raycast.meshNames.slice(0, 3).join(", ");
        return `
          <article class="pn-note-card" data-id="${escapeHtml(n.id)}">
            <img class="pn-note-thumb" src="${n.annotatedDataUrl}" alt="Annotated screenshot for ${escapeHtml(n.meta.area.name)}" />
            <div class="pn-note-body">
              <div class="pn-note-head">
                <span class="pn-chip">${escapeHtml(n.meta.area.name)}</span>
                <span class="pn-sync-pill" data-state="${n.syncState}">${badgeLabel}</span>
              </div>
              <p class="pn-note-text">${escapeHtml(n.meta.comment)}</p>
              <div class="pn-note-meta">
                <span>${escapeHtml(formatTimeShort(n.meta.createdAt))}</span>
                ${meshes ? `<span>· ${escapeHtml(meshes)}</span>` : ""}
              </div>
              ${errLine}
              <div class="pn-note-actions">
                ${ghLink}
                ${review ? `<a class="pn-note-link" href="https://github.com/daveyboyc/villacana-venture/issues/${review.number}" target="_blank" rel="noopener">${review.state} · #${review.number}</a>` : ""}
                ${n.syncState !== "synced" ? `<button type="button" data-action="sync" data-id="${escapeHtml(n.id)}">${needsConsent(n) ? "Publish to GitHub" : "Sync now"}</button>` : ""}
                <button type="button" data-action="download" data-id="${escapeHtml(n.id)}">Download</button>
                <button type="button" data-action="delete" data-id="${escapeHtml(n.id)}">Delete</button>
              </div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function populateGithubForm(): void {
    q(drawer, "#pn-custom-relay").hidden = usesPublicRelay(config);
    relayUrlInput.value = config.relayUrl;
    relayPasscodeInput.value = config.passcode;
    if (isRelayConfigured(config)) {
      relayStatusEl.dataset.kind = "ok";
      relayStatusEl.textContent = usesPublicRelay(config)
        ? publicInbox() ? "Automatic uploads enabled. Offline notes retry when you return online." : "Using direct GitHub sync."
        : `Relay connected: ${config.relayUrl} → ${config.folder}/`;
    } else {
      relayStatusEl.dataset.kind = "info";
      relayStatusEl.textContent = "Open your private notes link to connect this browser.";
    }

    ghOwnerInput.value = config.owner;
    ghRepoInput.value = config.repo;
    ghBranchInput.value = config.branch;
    ghFolderInput.value = config.folder;
    ghTokenInput.value = config.token;
    if (isDirectConfigured(config)) {
      ghStatusEl.dataset.kind = "ok";
      ghStatusEl.textContent = `Direct PAT configured for ${config.owner}/${config.repo} (${config.branch}) → ${config.folder}/`;
      if (!isRelayConfigured(config)) directDetailsEl.open = true;
    } else {
      ghStatusEl.dataset.kind = "info";
      ghStatusEl.textContent = "Optional fallback — only needed if not using the relay.";
    }
  }

  function resetOverlayViewport(): void {
    overlay.style.top = "";
    overlay.style.left = "";
    overlay.style.right = "";
    overlay.style.bottom = "";
    overlay.style.width = "";
    overlay.style.height = "";
    delete overlay.dataset.keyboard;
  }

  function syncOverlayViewport(): void {
    if (!overlayOpen || disposed) return;
    const vv = window.visualViewport;
    if (vv) {
      const top = Math.max(0, Math.round(vv.offsetTop));
      const left = Math.max(0, Math.round(vv.offsetLeft));
      const width = Math.max(1, Math.round(vv.width));
      const height = Math.max(1, Math.round(vv.height));
      overlay.style.top = `${top}px`;
      overlay.style.left = `${left}px`;
      overlay.style.right = "auto";
      overlay.style.bottom = "auto";
      overlay.style.width = `${width}px`;
      overlay.style.height = `${height}px`;
      overlay.dataset.keyboard = window.innerHeight - vv.height > 120 ? "open" : "closed";
    } else {
      resetOverlayViewport();
    }
    highlightCanvas.redraw();
  }

  function updateTouchCopy(): void {
    const touch = isTouchInput();
    commentInput.placeholder = "Choose categories or add a note…";
    saveBtn.textContent = publicInbox() ? "Save publicly" : "Save";
    if (publicInbox()) {
      composerMetaEl.textContent = "Save or Enter publishes both pictures, location and comment to public GitHub.";
      commentInput.placeholder = "Public GitHub note · avoid personal details";
    } else if (isGitHubConfigured(config)) {
      composerMetaEl.textContent = touch
        ? `Tap Save or press Enter → GitHub (${config.folder})`
        : `Enter to autosave → GitHub (${config.folder})`;
    } else {
      composerMetaEl.textContent = touch
        ? "Tap Save or press Enter to save locally"
        : "Enter to save on this device · pair once to upload";
    }
  }

  const updateOverlayButtons = (shapes: HighlightShape[]) => {
    undoBtn.disabled = shapes.length === 0;
    clearBtn.disabled = shapes.length === 0;
    hintEl.hidden = shapes.length > 0 || !composerEl.hidden;
    skipHighlightBtn.hidden = shapes.length > 0 || !composerEl.hidden;
  };

  const openComposer = (focusInput = true) => {
    composerEl.hidden = false;
    hintEl.hidden = true;
    skipHighlightBtn.hidden = true;
    updateTouchCopy();
    window.requestAnimationFrame(() => syncOverlayViewport());
    if (focusInput) {
      window.setTimeout(() => {
        if (!overlayOpen) return;
        commentInput.focus({ preventScroll: true });
      }, 30);
    }
  };

  const highlightCanvas: HighlightCanvasController = createHighlightCanvas(annotCanvas, {
    onChange(shapes) {
      updateOverlayButtons(shapes);
    },
    onStrokeComplete(_shape, shapes) {
      updateOverlayButtons(shapes);
      openComposer(!isTouchInput());
    },
  });

  const setTool = (tool: HighlightTool) => {
    highlightCanvas.setTool(tool);
    savePreferredTool(tool);
    toolBoxBtn.setAttribute("aria-pressed", String(tool === "box"));
    toolFreehandBtn.setAttribute("aria-pressed", String(tool === "freehand"));
    overlay.dataset.tool = tool;
  };
  setTool(loadPreferredTool());

  function closeOverlay(): void {
    if (!overlayOpen) return;
    overlayOpen = false;
    overlay.hidden = true;
    composerEl.hidden = true;
    commentInput.value = "";
    resetOverlayViewport();
    highlightCanvas.clear();
    currentSnapshot = null;
    notifyBusy();
  }

  // The renderer has already scheduled the next frame. Read its WebGL buffer
  // in the same animation frame, before the browser discards it at composite.
  function startCapture(): void {
    if (!enabled || disposed || overlayOpen) return;
    if (drawerOpen) closeDrawer();
    resetInput();
    overlayOpen = true;
    notifyBusy();
    requestAnimationFrame(() => {
      if (!disposed && overlayOpen) finishCapture();
    });
  }

  function finishCapture(): void {
    const snap = captureSnapshot();
    for (const button of categoryButtons) button.ariaPressed = "false";
    currentSnapshot = snap;
    overlayOpen = true;
    overlay.hidden = false;
    composerEl.hidden = true;
    commentInput.value = "";
    updateTouchCopy();
    captureAreaEl.textContent = `${snap.area.name} · ${snap.playerPosition[0].toFixed(1)}, ${snap.playerPosition[2].toFixed(1)}`;
    syncOverlayViewport();
    highlightCanvas.setImage(snap.cleanDataUrl, snap.capture.width, snap.capture.height);
    updateOverlayButtons([]);
    notifyBusy();
  }

  const inFlight = new Set<string>();
  let retryTimer: number | undefined;
  let retryDelay = 15000;
  function retryPending() {
    if (!disposed && isGitHubConfigured(config) && notes.some(n => n.syncState === "error" || n.syncState === "local")) {
      void syncAllPending();
    }
  }

  async function syncSingleNote(noteId: string, showToastOnDone = false): Promise<void> {
    const idx = notes.findIndex((n) => n.id === noteId);
    if (idx < 0) return;
    if (!isGitHubConfigured(config)) {
      if (showToastOnDone) {
        showToast("Open your private pairing link in this browser to upload", "warn", {
          label: "Setup GitHub",
          onClick: () => openDrawer("github"),
        });
      }
      return;
    }
    if (inFlight.has(noteId) || notes[idx].syncState === "synced") return;
    inFlight.add(noteId);
    const target: StoredPlayNote = { ...notes[idx], publishToInbox: publicInbox(), syncState: "syncing", syncError: undefined };
    notes[idx] = target;
    if (await saveNoteLocal(target)) temporary.delete(noteId);
    renderNotesList();

    try {
      const result = await uploadNoteToGitHub(target, config);
      const updated: StoredPlayNote = {
        ...target,
        syncState: "synced",
        syncError: undefined,
        githubPath: result.githubPath,
        githubUrl: result.githubUrl,
        commitSha: result.commitSha,
      };
      const latestIdx = notes.findIndex((n) => n.id === noteId);
      if (latestIdx < 0) return;
      retryDelay = 15000;
      notes[latestIdx] = updated;
      await saveNoteLocal(updated);
      renderNotesList();
      if (showToastOnDone) {
        showToast(`Saved to GitHub ✓ (${result.githubPath})`, "ok", {
          label: "View",
          onClick: () => openDrawer("notes"),
        });
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);
      const failed: StoredPlayNote = {
        ...target,
        syncState: "error",
        syncError: message,
      };
      const latestIdx = notes.findIndex((n) => n.id === noteId);
      if (latestIdx < 0) return;
      if (!disposed && retryTimer === undefined) {
        retryTimer = window.setTimeout(() => {
          retryTimer = undefined;
          retryPending();
        }, retryDelay);
        retryDelay = Math.min(300000, retryDelay * 2);
      }
      notes[latestIdx] = failed;
      if (await saveNoteLocal(failed)) temporary.delete(noteId);
      renderNotesList();
      if (showToastOnDone) {
        showToast(`${temporary.has(noteId) ? "Temporary copy · export before leaving" : "Saved locally"} · GitHub sync failed: ${message}`, "error", {
          label: "Retry / Settings",
          onClick: () => openDrawer("github"),
        });
      }
    } finally {
      inFlight.delete(noteId);
    }
  }

  async function syncAllPending(includeLocal = false): Promise<void> {
    if (!isGitHubConfigured(config)) {
      openDrawer("github");
      return;
    }
    const pendingIds = notes
      .filter((n) => (includeLocal || !needsConsent(n)) && (n.syncState === "local" || n.syncState === "error"))
      .map((n) => n.id);
    if (!pendingIds.length) return;
    // Persist approval for the whole batch before awaiting any network receipt.
    // uploadNoteToGitHub serializes the actual uploads.
    await Promise.all(pendingIds.map(id => syncSingleNote(id, false)));
    const failed = notes.filter((n) => n.syncState === "error" && !needsConsent(n)).length;
    if (failed) {
      showToast(`Sync finished with ${failed} failure(s)`, "error");
    } else if (pendingIds.length && notes.every(n => n.syncState === "synced")) {
      showToast(`Synced ${pendingIds.length} note(s) to GitHub ✓`, "ok");
    }
  }

  let savingCapture = false;
  async function commitCurrentCapture(): Promise<void> {
    if (!overlayOpen || !currentSnapshot || savingCapture) return;
    const categories = NOTE_CATEGORIES.filter((_, i) => categoryButtons[i].ariaPressed === "true");
    // A quick tap can stand on its own. Older relays require a non-empty comment.
    const comment = commentInput.value.trim() || categories.join(", ");
    if (!comment) {
      commentInput.focus({ preventScroll: true });
      composerMetaEl.textContent = isTouchInput()
        ? "Choose a category or type a note, then tap Save"
        : "Choose a category or type a note, then save";
      composerEl.classList.add("pn-shake");
      window.setTimeout(() => composerEl.classList.remove("pn-shake"), 320);
      return;
    }

    savingCapture = true;
    const snap = currentSnapshot;
    const shapes = highlightCanvas.getShapes();
    const now = new Date();
    const id = makeNoteId(snap.area.id, now);

    // Close overlay right away so walking can continue.
    closeOverlay();
    savingCapture = false;

    const configured = isGitHubConfigured(config);
    showToast("Saving note…", "info");
    try {
      const raycastTargets = collectRaycastTargets(scene, ignoreObject, snap.source);
      scene.updateMatrixWorld(true);
      const resolver = await snap.resolveTarget;
      const raycast = raycastHighlights(snap, shapes, raycastTargets, resolver);
      const meta: PlayNoteMetadata = {
        version: 1,
        id,
        createdAt: now.toISOString(),
        status: "open",
        comment,
        categories,
        area: snap.area,
        camera: {
          position: snap.cameraPosition,
          lookAt: snap.cameraLookAt,
          direction: snap.cameraDirection,
          yawDeg: Number(snap.yawDeg.toFixed(1)),
          pitchDeg: Number(snap.pitchDeg.toFixed(1)),
          fov: snap.cameraFov,
          aspect: snap.cameraAspect,
          focalLengthMm: snap.focalLengthMm,
          eyeHeightM: snap.view === "first" ? snap.cameraPosition[1] - snap.playerPosition[1] : undefined,
          view: snap.view,
        },
        player: { position: snap.playerPosition },
        viewport: snap.viewport,
        capture: snap.capture,
        target: raycast.hits[0] ?? null,
        highlights: shapes,
        raycast,
        source: snap.source,
        build: __BUILD__,
        links: snap.links,
        files: {
          annotated: "annotated.png",
          clean: "clean.png",
          note: "note.json",
          readme: "README.md",
        },
      };

      const stamp = `${snap.area.name} · ${snap.playerPosition[0].toFixed(1)}, ${snap.playerPosition[2].toFixed(1)}`;
      const annotatedDataUrl = await renderAnnotatedPng(snap.cleanDataUrl, shapes, stamp);

      const stored: StoredPlayNote = {
        id,
        meta,
        annotatedDataUrl,
        cleanDataUrl: snap.cleanDataUrl,
        publishToInbox: publicInbox(),
        syncState: configured ? "syncing" : "local",
      };

      const persisted = await saveNoteLocal(stored);
      if (!persisted) temporary.add(id);
      notes = [stored, ...notes.filter(n => n.id !== id)];
      renderNotesList();

      if (configured) {
        showToast(persisted ? "Saved locally · Uploading to GitHub…" : "Uploading to GitHub…", "info");
        void syncSingleNote(id, true);
      } else {
        showToast(persisted ? "Saved locally only · Pair this browser to upload" : "Temporary copy only · Download ZIP before leaving", "warn", {
          label: persisted ? "Auto-Sync" : "Saved Notes",
          onClick: () => openDrawer(persisted ? "github" : "notes"),
        });
      }
    } catch (err) {
      showToast(
        `Could not save note: ${err instanceof Error ? err.message : String(err)}`,
        "error"
      );
    }
  }

  function setDrawerTab(tab: "notes" | "github"): void {
    drawerTab = tab;
    tabNotesBtn.setAttribute("aria-selected", String(tab === "notes"));
    tabGithubBtn.setAttribute("aria-selected", String(tab === "github"));
    panelNotesEl.hidden = tab !== "notes";
    panelGithubEl.hidden = tab !== "github";
    if (tab === "github") populateGithubForm();
    else renderNotesList();
  }

  function openDrawer(tab: "notes" | "github" = drawerTab): void {
    if (disposed) return;
    if (overlayOpen) closeOverlay();
    resetInput();
    drawerOpen = true;
    drawer.hidden = false;
    setDrawerTab(tab);
    void refreshReviews();
    notifyBusy();
  }

  function closeDrawer(): void {
    if (!drawerOpen) return;
    drawerOpen = false;
    drawer.hidden = true;
    notifyBusy();
  }

  // --- Wire UI events ---
  captureBtn.addEventListener(
    "pointerdown",
    (e) => {
      e.preventDefault();
      e.stopPropagation();
      startCapture();
    },
    { signal }
  );
  captureBtn.addEventListener(
    "click",
    (e) => {
      if (e.detail === 0) startCapture();
    },
    { signal }
  );

  openDrawerBtn.addEventListener("click", () => openDrawer("notes"), { signal });
  drawerCloseBtn.addEventListener("click", () => closeDrawer(), { signal });
  drawer.addEventListener(
    "click",
    (e) => {
      if ((e.target as HTMLElement).dataset.close === "1") closeDrawer();
    },
    { signal }
  );

  tabNotesBtn.addEventListener("click", () => setDrawerTab("notes"), { signal });
  tabGithubBtn.addEventListener("click", () => setDrawerTab("github"), { signal });

  toolBoxBtn.addEventListener("click", () => setTool("box"), { signal });
  toolFreehandBtn.addEventListener("click", () => setTool("freehand"), { signal });
  undoBtn.addEventListener("click", () => {
    highlightCanvas.undo();
  }, { signal });
  clearBtn.addEventListener("click", () => {
    highlightCanvas.clear();
  }, { signal });
  cancelBtn.addEventListener("click", () => closeOverlay(), { signal });
  q(overlay, "#pn-picture").addEventListener("click", () => {
    if (!currentSnapshot) return;
    triggerDownload(`villacana-${makeNoteId(currentSnapshot.area.id)}.png`, currentSnapshot.cleanDataUrl);
  }, { signal });
  skipHighlightBtn.addEventListener("click", () => openComposer(!isTouchInput()), { signal });
  saveBtn.addEventListener("click", () => void commitCurrentCapture(), { signal });

  commentInput.addEventListener(
    "keydown",
    (e) => {
      if (e.key === "Enter" && !e.shiftKey && !e.isComposing) {
        e.preventDefault();
        void commitCurrentCapture();
      } else if (e.key === "Escape") {
        e.preventDefault();
        closeOverlay();
      }
    },
    { signal }
  );

  const scheduleViewportSync = () => {
    if (!overlayOpen) return;
    window.requestAnimationFrame(() => syncOverlayViewport());
  };
  commentInput.addEventListener("focus", scheduleViewportSync, { signal });
  commentInput.addEventListener("blur", scheduleViewportSync, { signal });
  window.visualViewport?.addEventListener("resize", syncOverlayViewport, { signal });
  window.visualViewport?.addEventListener("scroll", syncOverlayViewport, { signal });
  window.addEventListener("resize", syncOverlayViewport, { signal });
  window.addEventListener("orientationchange", scheduleViewportSync, { signal });

  exportBtn.addEventListener("click", () => {
    try {
      downloadNotes(notes);
    } catch {
      showToast("Could not export the ZIP. Your notes are still saved. Try individual downloads.", "error");
    }
  }, { signal });
  syncAllBtn.addEventListener("click", () => void syncAllPending(true), { signal });
  copyPromptBtn.addEventListener(
    "click",
    async () => {
      const prompt = buildAgentPrompt(notes);
      try {
        await navigator.clipboard.writeText(prompt);
        showToast("Copied agent prompt to clipboard ✓", "ok");
      } catch {
        const blob = new Blob([prompt], { type: "text/markdown" });
        const url = URL.createObjectURL(blob);
        triggerDownload("villacana-play-notes-prompt.md", url);
        window.setTimeout(() => URL.revokeObjectURL(url), 1000);
        showToast("Downloaded agent prompt (.md)", "ok");
      }
    },
    { signal }
  );

  notesListEl.addEventListener(
    "click",
    async (e) => {
      const btn = (e.target as HTMLElement).closest<HTMLButtonElement>("button[data-action]");
      if (!btn) return;
      const id = btn.dataset.id!;
      const action = btn.dataset.action;
      const item = notes.find((n) => n.id === id);
      if (!item) return;

      if (action === "sync") {
        await syncSingleNote(id, true);
      } else if (action === "download") {
        triggerDownload(`${item.id}-annotated.png`, item.annotatedDataUrl);
        const jsonBlob = new Blob([JSON.stringify(item.meta, null, 2) + "\n"], {
          type: "application/json",
        });
        const jsonUrl = URL.createObjectURL(jsonBlob);
        triggerDownload(`${item.id}-note.json`, jsonUrl);
        window.setTimeout(() => URL.revokeObjectURL(jsonUrl), 1500);
      } else if (action === "delete") {
        notes = notes.filter((n) => n.id !== id);
        await deleteNoteLocal(id);
        renderNotesList();
      }
    },
    { signal }
  );

  relayTogglePassBtn.addEventListener(
    "click",
    () => {
      const showing = relayPasscodeInput.type === "text";
      relayPasscodeInput.type = showing ? "password" : "text";
      relayTogglePassBtn.textContent = showing ? "Show" : "Hide";
    },
    { signal }
  );

  relayClearBtn.addEventListener(
    "click",
    () => {
      relayUrlInput.value = "";
      relayPasscodeInput.value = "";
      config = saveGitHubConfig({
        ...config,
        relayUrl: "",
        passcode: "",
        mode: isDirectConfigured(config) ? "direct" : "relay",
      });
      populateGithubForm();
      refreshBadges();
    },
    { signal }
  );

  relayForm.addEventListener(
    "submit",
    async (e) => {
      e.preventDefault();
      config = saveGitHubConfig({
        ...config,
        mode: "relay",
        relayUrl: relayUrlInput.value,
        passcode: relayPasscodeInput.value,
      });
      refreshBadges();
      relayStatusEl.dataset.kind = "info";
      relayStatusEl.textContent = "Testing relay…";
      const result = await testRelayConnection(config);
      if (result.ok) {
        config = saveGitHubConfig({
          ...config,
          owner: result.owner,
          repo: result.repo,
          branch: result.branch,
          folder: result.folder,
        });
        relayStatusEl.dataset.kind = "ok";
        relayStatusEl.textContent = `Connected ✓ (${result.owner}/${result.repo}@${result.branch} → ${result.folder}/, HEAD ${result.headSha.slice(0, 7)})`;
        refreshBadges();
        const pending = notes.filter((n) => n.syncState === "local" || n.syncState === "error").length;
        if (pending > 0) {
          void syncAllPending();
        }
      } else {
        relayStatusEl.dataset.kind = "error";
        relayStatusEl.textContent = result.error;
      }
    },
    { signal }
  );

  ghToggleTokenBtn.addEventListener(
    "click",
    () => {
      const showing = ghTokenInput.type === "text";
      ghTokenInput.type = showing ? "password" : "text";
      ghToggleTokenBtn.textContent = showing ? "Show" : "Hide";
    },
    { signal }
  );

  ghClearTokenBtn.addEventListener(
    "click",
    () => {
      ghTokenInput.value = "";
      config = saveGitHubConfig({
        ...config,
        token: "",
        mode: isRelayConfigured(config) ? "relay" : "direct",
      });
      populateGithubForm();
      refreshBadges();
    },
    { signal }
  );

  ghForm.addEventListener(
    "submit",
    async (e) => {
      e.preventDefault();
      config = saveGitHubConfig({
        ...config,
        mode: "direct",
        owner: ghOwnerInput.value,
        repo: ghRepoInput.value,
        branch: ghBranchInput.value,
        folder: ghFolderInput.value,
        token: ghTokenInput.value,
      });
      refreshBadges();
      ghStatusEl.dataset.kind = "info";
      ghStatusEl.textContent = "Testing GitHub connection…";
      const result = await testGitHubConnection(config);
      if (result.ok) {
        ghStatusEl.dataset.kind = "ok";
        ghStatusEl.textContent = `Connected ✓ (${config.owner}/${config.repo}@${config.branch}, HEAD ${result.headSha.slice(0, 7)})`;
        const pending = notes.filter((n) => n.syncState === "local" || n.syncState === "error").length;
        if (pending > 0) {
          void syncAllPending();
        }
      } else {
        ghStatusEl.dataset.kind = "error";
        ghStatusEl.textContent = result.error;
      }
    },
    { signal }
  );

  window.addEventListener(
    "keydown",
    (e) => {
      if (disposed) return;
      const inField = e.target instanceof Element && Boolean(e.target.closest("input,textarea,select"));
      if (overlayOpen) {
        if (e.code === "Escape") {
          e.preventDefault();
          closeOverlay();
          return;
        }
        if (!inField && !e.repeat) {
          if (e.code === "KeyB") {
            e.preventDefault();
            setTool("box");
          } else if (e.code === "KeyD") {
            e.preventDefault();
            setTool("freehand");
          } else if ((e.metaKey || e.ctrlKey) && e.code === "KeyZ") {
            e.preventDefault();
            highlightCanvas.undo();
          }
        }
        return;
      }
      if (drawerOpen) {
        if (e.code === "Escape") {
          e.preventDefault();
          closeDrawer();
        }
        return;
      }
      if (enabled && !inField && !e.repeat && !e.metaKey && !e.ctrlKey && !e.altKey) {
        if (e.code === "KeyN") {
          e.preventDefault();
          startCapture();
        }
      }
    },
    { signal }
  );

  window.addEventListener("online", retryPending, { signal });
  window.addEventListener("pageshow", retryPending, { signal });
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) retryPending();
  }, { signal });
  window.addEventListener("storage", (event) => {
    if (event.key !== CONFIG_STORAGE_KEY && event.key !== null) return;
    config = loadGitHubConfig();
    renderNotesList();
    retryPending();
  }, { signal });
  // A link can reveal the drawer but can never authorize publishing private notes.
  const reviewSaved = location.hash === "#uploadSavedNotes";
  if (reviewSaved) history.replaceState(history.state, "", location.pathname + location.search);
  let hydrated = false;
  let prompted = false;
  function offerRecovery() {
    if (!enabled || !hydrated || prompted || disposed) return;
    prompted = true;
    if (reviewSaved) openDrawer("notes");
    else if (notes.some(needsConsent)) {
      showToast("Older notes are still on this device. Review before publishing to public GitHub.", "info", {
        label: "Review", onClick: () => openDrawer("notes"),
      });
    }
  }

  // Hydrate previously autosaved notes from IndexedDB and auto-push any pending ones if connected.
  void listNotesLocal().then((saved) => {
    if (disposed) return;
    // Any note left in "syncing" from a closed tab returns to "local" so it can be retried.
    const current = new Set(notes.map(n => n.id));
    notes.push(...saved.filter(n => !current.has(n.id)).map((n): StoredPlayNote =>
      n.syncState === "syncing" ? { ...n, syncState: "local" } : n));
    renderNotesList();
    hydrated = true;
    offerRecovery();
    retryPending();
  });

  return {
    setEnabled(next) {
      enabled = next;
      hudLayer.hidden = !next;
      if (!next) {
        if (overlayOpen) closeOverlay();
        if (drawerOpen) closeDrawer();
      } else {
        refreshBadges();
        offerRecovery();
      }
    },
    isEnabled: () => enabled,
    isBusy,
    capture: startCapture,
    openDrawer,
    dispose() {
      if (disposed) return;
      disposed = true;
      window.clearTimeout(retryTimer);
      if (toastTimer !== null) window.clearTimeout(toastTimer);
      abort.abort();
      highlightCanvas.dispose();
      hudLayer.remove();
      overlay.remove();
      drawer.remove();
      toast.remove();
      delete document.body.dataset.playNotesBusy;
    },
  };
}
