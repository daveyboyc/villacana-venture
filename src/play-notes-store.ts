/**
 * Persistent storage and automatic GitHub folder sync for notes taken in Afterlight and Base.
 *
 * Every capture autosaves immediately to IndexedDB so nothing is lost on flaky
 * connections or mobile browsers, then pushes automatically to
 * `feedback/play-notes/<note-id>/` (annotated.png, clean.png, note.json,
 * README.md) via either:
 *   1. The free relay (`integrations/play-notes-relay/relay.ts`) —
 *      zero GitHub tokens in any browser; works automatically across devices.
 *   2. Direct GitHub Git Data API fallback (optional fine-grained PAT).
 */

export type HighlightShape =
  | { kind: "box"; x: number; y: number; w: number; h: number }
  | { kind: "freehand"; points: [number, number][] };

export type RaycastHitSummary = {
  point: [number, number, number];
  distance: number;
  meshName: string;
  groupPath: string[];
  featureId?: string | null;
  partId?: string;
  ownerArea?: string | null;
  ownerFile?: string | null;
  sourceFile?: string;
  instanceId?: number;
  faceIndex?: number;
  sample?: [number, number];
};

export const NOTE_CATEGORIES = [
  "Missing object", "Wrong shape/position", "Wrong level/height",
  "Blocked route", "Material/texture", "Other",
] as const;

export type PlayNoteMetadata = {
  version: 1;
  id: string;
  createdAt: string;
  status: "open";
  comment: string;
  categories?: (typeof NOTE_CATEGORIES)[number][];
  area: { id: string; name: string; distanceM: number };
  /** First successful probe, starting at the centre of the first mark (or frame). */
  target?: RaycastHitSummary | null;
  capture?: {
    width: number;
    height: number;
    orientation: "portrait" | "landscape" | "square";
    timeOfDay?: string;
    quality?: string;
  };
  camera: {
    eyeHeightM?: number;
    focalLengthMm?: number;
    aspect?: number;
    position: [number, number, number];
    lookAt: [number, number, number];
    direction: [number, number, number];
    yawDeg: number;
    pitchDeg: number;
    fov: number;
    view: "first" | "third" | "overview";
  };
  player: { position: [number, number, number] };
  viewport: {
    width: number;
    height: number;
    devicePixelRatio: number;
    mobile: boolean;
  };
  highlights: HighlightShape[];
  raycast: {
    hits: RaycastHitSummary[];
    worldBounds: {
      min: [number, number, number];
      max: [number, number, number];
    } | null;
    meshNames: string[];
  };
  /** Which view the note is about, and the commit it was built from. Missing from notes taken before 25 December 2026. */
  source?: "afterlight" | "base";
  build?: string;
  links: {
    /** The same spot in Base. */
    inspectUrl: string;
    /** The view the note was taken in, at the same spot. */
    openUrl?: string;
  };
  files: {
    annotated: "annotated.png";
    clean: "clean.png";
    note: "note.json";
    readme: "README.md";
  };
};

export type SyncState = "local" | "syncing" | "synced" | "error";
export type SyncMode = "relay" | "direct";

export type StoredPlayNote = {
  id: string;
  meta: PlayNoteMetadata;
  annotatedDataUrl: string;
  cleanDataUrl: string;
  syncState: SyncState;
  /** Kept on-device. Older local-only notes need consent before public upload. */
  publishToInbox?: boolean;
  syncError?: string;
  githubPath?: string;
  githubUrl?: string;
  commitSha?: string;
};

export type GitHubSyncConfig = {
  mode: SyncMode;
  relayUrl: string;
  passcode: string;
  owner: string;
  repo: string;
  branch: string;
  folder: string;
  token: string;
};

const BUILD_RELAY_URL = String(
  (import.meta as unknown as { env?: Record<string, string | undefined> }).env?.VITE_PLAY_NOTES_RELAY_URL ?? ""
).trim();

export const DEFAULT_GITHUB_CONFIG: GitHubSyncConfig = {
  mode: "relay",
  relayUrl: BUILD_RELAY_URL,
  passcode: "",
  owner: "daveyboyc",
  repo: "villacana-venture",
  branch: "main",
  folder: "feedback/play-notes",
  token: "",
};

export const CONFIG_STORAGE_KEY = "villacana.playNotes.github.v1";
const DB_NAME = "villacana-play-notes";
const DB_VERSION = 1;
const STORE_NAME = "notes";

const memoryFallback = new Map<string, StoredPlayNote>();

export function normalizeFolder(folder: string): string {
  const cleaned = folder.trim().replace(/^\/+|\/+$/g, "").replace(/\/+/g, "/");
  return cleaned || DEFAULT_GITHUB_CONFIG.folder;
}

export function normalizeRelayUrl(url: string): string {
  const trimmed = url.trim().replace(/\/+$/, "");
  if (!trimmed) return "";
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") return "";
    return parsed.origin + parsed.pathname.replace(/\/+$/, "");
  } catch {
    return "";
  }
}

export function loadGitHubConfig(): GitHubSyncConfig {
  try {
    const raw = localStorage.getItem(CONFIG_STORAGE_KEY);
    if (!raw) return { ...DEFAULT_GITHUB_CONFIG, relayUrl: normalizeRelayUrl(BUILD_RELAY_URL) };
    const parsed = JSON.parse(raw) as Partial<GitHubSyncConfig>;
    const savedRelay = normalizeRelayUrl(parsed.relayUrl ?? "");
    const relayUrl = normalizeRelayUrl(BUILD_RELAY_URL) || savedRelay;
    const token = (parsed.token ?? "").trim();
    const mode: SyncMode =
      parsed.mode === "direct" || parsed.mode === "relay"
        ? parsed.mode
        : !relayUrl && token
        ? "direct"
        : "relay";
    return {
      mode,
      relayUrl,
      passcode: relayUrl === savedRelay ? (parsed.passcode ?? "").trim() : "",
      owner: (parsed.owner ?? DEFAULT_GITHUB_CONFIG.owner).trim() || DEFAULT_GITHUB_CONFIG.owner,
      repo: (parsed.repo ?? DEFAULT_GITHUB_CONFIG.repo).trim() || DEFAULT_GITHUB_CONFIG.repo,
      branch: (parsed.branch ?? DEFAULT_GITHUB_CONFIG.branch).trim() || DEFAULT_GITHUB_CONFIG.branch,
      folder: normalizeFolder(parsed.folder ?? DEFAULT_GITHUB_CONFIG.folder),
      token,
    };
  } catch {
    return { ...DEFAULT_GITHUB_CONFIG, relayUrl: normalizeRelayUrl(BUILD_RELAY_URL) };
  }
}

export function saveGitHubConfig(config: Partial<GitHubSyncConfig>): GitHubSyncConfig {
  const current = loadGitHubConfig();
  const merged = { ...current, ...config };
  const clean: GitHubSyncConfig = {
    mode: merged.mode === "direct" ? "direct" : "relay",
    relayUrl: normalizeRelayUrl(merged.relayUrl ?? ""),
    passcode: (merged.passcode ?? "").trim(),
    owner: (merged.owner ?? DEFAULT_GITHUB_CONFIG.owner).trim() || DEFAULT_GITHUB_CONFIG.owner,
    repo: (merged.repo ?? DEFAULT_GITHUB_CONFIG.repo).trim() || DEFAULT_GITHUB_CONFIG.repo,
    branch: (merged.branch ?? DEFAULT_GITHUB_CONFIG.branch).trim() || DEFAULT_GITHUB_CONFIG.branch,
    folder: normalizeFolder(merged.folder ?? DEFAULT_GITHUB_CONFIG.folder),
    token: (merged.token ?? "").trim(),
  };
  try {
    localStorage.setItem(CONFIG_STORAGE_KEY, JSON.stringify(clean));
  } catch {
    // Storage quota or private mode; keep going in-memory.
  }
  return clean;
}

// Pair before analytics starts. A link can only authorize the built-in endpoint.
// Never send a saved credential or the pending queue to a URL supplied by a link.
export function bootstrapRelayFromUrl(): GitHubSyncConfig {
  const url = new URL(window.location.href);
  const key = new URLSearchParams(url.hash.slice(1)).get("notesKey");
  if (key) url.hash = "";
  if (key || url.searchParams.has("passcode") || url.searchParams.has("relay")) {
    url.searchParams.delete("passcode");
    url.searchParams.delete("relay");
    window.history.replaceState(null, "", url);
  }
  if (key && /^[a-f0-9]{64}$/.test(key) && BUILD_RELAY_URL && !usesPublicRelay(DEFAULT_GITHUB_CONFIG)) {
    return saveGitHubConfig({ ...DEFAULT_GITHUB_CONFIG, passcode: key });
  }
  return loadGitHubConfig();
}

// Only the hosted Villacana inbox can accept notes without a credential.
const PUBLIC_RELAY = "https://villacana-play-notes.daveyboyc.workers.dev";
export function usesPublicRelay(config: GitHubSyncConfig): boolean {
  return normalizeRelayUrl(BUILD_RELAY_URL) === PUBLIC_RELAY && normalizeRelayUrl(config.relayUrl) === PUBLIC_RELAY;
}

export function isRelayConfigured(config: GitHubSyncConfig): boolean {
  if (usesPublicRelay(config)) return true;
  return Boolean(normalizeRelayUrl(config.relayUrl) && config.passcode);
}

export function isDirectConfigured(config: GitHubSyncConfig): boolean {
  return Boolean(config.owner && config.repo && config.branch && config.token);
}

export function isGitHubConfigured(config: GitHubSyncConfig): boolean {
  if (config.mode === "relay") {
    return isRelayConfigured(config) || isDirectConfigured(config);
  }
  return isDirectConfigured(config) || isRelayConfigured(config);
}

export function effectiveSyncMode(config: GitHubSyncConfig): SyncMode | null {
  if (config.mode === "relay") {
    if (isRelayConfigured(config)) return "relay";
    if (isDirectConfigured(config)) return "direct";
    return null;
  }
  if (isDirectConfigured(config)) return "direct";
  if (isRelayConfigured(config)) return "relay";
  return null;
}

export function makeNoteId(areaId: string, now = new Date()): string {
  const pad = (n: number) => String(n).padStart(2, "0");
  const stamp = [
    now.getUTCFullYear(),
    pad(now.getUTCMonth() + 1),
    pad(now.getUTCDate()),
  ].join("-") +
    "T" +
    [pad(now.getUTCHours()), pad(now.getUTCMinutes()), pad(now.getUTCSeconds())].join("-") +
    "Z";
  const slug = areaId
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 28) || "resort";
  const rand = Math.random().toString(36).slice(2, 6);
  return `${stamp}_${slug}_${rand}`;
}

function openDb(): Promise<IDBDatabase | null> {
  if (typeof indexedDB === "undefined") return Promise.resolve(null);
  return new Promise((resolve) => {
    try {
      const req = indexedDB.open(DB_NAME, DB_VERSION);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          db.createObjectStore(STORE_NAME, { keyPath: "id" });
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

// A memory fallback is useful for immediate delivery/export, but does not survive a reload.
export async function saveNoteLocal(note: StoredPlayNote): Promise<boolean> {
  memoryFallback.set(note.id, note);
  const db = await openDb();
  if (!db) return false;
  try {
    return await new Promise<boolean>((resolve) => {
      const tx = db.transaction(STORE_NAME, "readwrite");
      tx.oncomplete = () => resolve(true);
      tx.onerror = tx.onabort = () => resolve(false);
      tx.objectStore(STORE_NAME).put(note);
    });
  } catch {
    return false;
  } finally {
    db.close();
  }
}

export async function listNotesLocal(): Promise<StoredPlayNote[]> {
  const db = await openDb();
  if (!db) {
    return [...memoryFallback.values()].sort((a, b) =>
      b.meta.createdAt.localeCompare(a.meta.createdAt)
    );
  }
  return new Promise((resolve) => {
    const tx = db.transaction(STORE_NAME, "readonly");
    const req = tx.objectStore(STORE_NAME).getAll();
    req.onsuccess = () => {
      const rows = (req.result as StoredPlayNote[]) ?? [];
      for (const row of rows) memoryFallback.set(row.id, row);
      rows.sort((a, b) => b.meta.createdAt.localeCompare(a.meta.createdAt));
      resolve(rows);
    };
    req.onerror = () => {
      resolve(
        [...memoryFallback.values()].sort((a, b) =>
          b.meta.createdAt.localeCompare(a.meta.createdAt)
        )
      );
    };
  });
}

export async function deleteNoteLocal(id: string): Promise<void> {
  memoryFallback.delete(id);
  const db = await openDb();
  if (!db) return;
  await new Promise<void>((resolve) => {
    const tx = db.transaction(STORE_NAME, "readwrite");
    tx.objectStore(STORE_NAME).delete(id);
    tx.oncomplete = () => resolve();
    tx.onerror = () => resolve();
  });
}

function fmtVec(v: [number, number, number]): string {
  return `[${v.map((n) => n.toFixed(2)).join(", ")}]`;
}

export function buildNoteReadme(meta: PlayNoteMetadata): string {
  const lines: string[] = [
    `# Note: ${meta.area.name} (\`${meta.id}\`)`,
    "",
    `> ${meta.comment.replace(/\n/g, "\n> ")}`,
    "",
    "![Annotated screenshot](./annotated.png)",
    "",
    "## Context for agents",
    "",
    `- **Captured:** ${meta.createdAt}`,
    ...(meta.source ? [`- **Seen in:** ${meta.source === "afterlight" ? "Afterlight" : "Base (3D model)"}, build \`${meta.build ?? "unknown"}\``] : []),
    `- **Area:** \`${meta.area.id}\` (${meta.area.name}, ${meta.area.distanceM.toFixed(1)} m from anchor)`,
    `- **Spot (x, y, z):** \`${fmtVec(meta.player.position)}\``,
    `- **Camera position (x, y, z):** \`${fmtVec(meta.camera.position)}\` (${meta.camera.view === "overview" ? "overview" : meta.camera.view + "-person"}, FOV ${meta.camera.fov}°, yaw ${meta.camera.yawDeg.toFixed(1)}°, pitch ${meta.camera.pitchDeg.toFixed(1)}°)`,
    `- **Camera look target:** \`${fmtVec(meta.camera.lookAt)}\``,
    `- **Highlights:** ${meta.highlights.length} (${meta.highlights.map((h) => h.kind).join(", ") || "none"})`,
  ];
  if (meta.raycast.worldBounds) {
    lines.push(
      `- **Highlighted 3D bounds:** \`${fmtVec(meta.raycast.worldBounds.min)}\` → \`${fmtVec(meta.raycast.worldBounds.max)}\``
    );
  }
  if (meta.raycast.meshNames.length) {
    lines.push(
      `- **Hit meshes:** ${meta.raycast.meshNames.map((n) => `\`${n}\``).join(", ")}`
    );
  }
  lines.push(
    ...(meta.links.openUrl ? [`- **Open where it was taken:** ${meta.links.openUrl}`] : []),
    `- **Same spot in Base:** ${meta.links.inspectUrl}`,
    `- **Files:** [annotated.png](./annotated.png) · [clean.png](./clean.png) · [note.json](./note.json)`,
    ""
  );
  return lines.join("\n");
}

export function buildAgentPrompt(notes: StoredPlayNote[]): string {
  const lines = [
    "Review these feedback notes from Villacana and fix the highlighted model issues:",
    "",
  ];
  for (const n of notes) {
    lines.push(`- **${n.meta.area.name}**${n.meta.source ? ", seen in " + n.meta.source : ""} (\`${n.githubPath ?? n.id}\`): ${n.meta.comment}`);
    lines.push(
      `  - Camera: ${fmtVec(n.meta.camera.position)} → ${fmtVec(n.meta.camera.lookAt)} | Meshes: ${n.meta.raycast.meshNames.slice(0, 6).join(", ") || "none"}`
    );
    if (n.githubUrl) lines.push(`  - GitHub: ${n.githubUrl}`);
  }
  return lines.join("\n");
}

function stripDataUrlBase64(dataUrl: string): string {
  const idx = dataUrl.indexOf(",");
  return idx >= 0 ? dataUrl.slice(idx + 1) : dataUrl;
}

type GitHubApiOptions = {
  config: GitHubSyncConfig;
  path: string;
  method?: string;
  body?: unknown;
  fetchImpl?: typeof fetch;
};

async function ghRequest<T>({ config, path, method = "GET", body, fetchImpl = fetch }: GitHubApiOptions): Promise<{ status: number; data: T }> {
  const url = `https://api.github.com/repos/${encodeURIComponent(config.owner)}/${encodeURIComponent(config.repo)}${path}`;
  const res = await fetchImpl(url, {
    method,
    headers: {
      Accept: "application/vnd.github+json",
      Authorization: `Bearer ${config.token}`,
      "X-GitHub-Api-Version": "2022-11-28",
      ...(body !== undefined ? { "Content-Type": "application/json" } : {}),
    },
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });
  const text = await res.text();
  let data: unknown = null;
  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    data = { message: text };
  }
  if (!res.ok) {
    const msg =
      typeof data === "object" && data && "message" in data && typeof (data as { message?: unknown }).message === "string"
        ? (data as { message: string }).message
        : `HTTP ${res.status}`;
    const err = new Error(`GitHub ${res.status}: ${msg}`) as Error & { status?: number };
    err.status = res.status;
    throw err;
  }
  return { status: res.status, data: data as T };
}

export async function testRelayConnection(
  config: GitHubSyncConfig,
  fetchImpl: typeof fetch = fetch
): Promise<
  | { ok: true; headSha: string; owner: string; repo: string; branch: string; folder: string; requiresPasscode: boolean }
  | { ok: false; error: string }
> {
  const relayUrl = normalizeRelayUrl(config.relayUrl);
  if (!relayUrl) {
    return { ok: false, error: "Enter your relay URL (e.g. https://villacana-play-notes.deno.dev)." };
  }
  try {
    const headers: Record<string, string> = {};
    if (!usesPublicRelay(config) && config.passcode) headers["X-Play-Notes-Passcode"] = config.passcode;
    const res = await fetchImpl(`${relayUrl}/health?check=1`, { headers, redirect: "error", signal: AbortSignal.timeout(15000) });
    const data = (await res.json().catch(() => ({}))) as {
      ok?: boolean;
      error?: string;
      headSha?: string;
      owner?: string;
      repo?: string;
      branch?: string;
      folder?: string;
      requiresPasscode?: boolean;
    };
    if (!res.ok || !data.ok) {
      return { ok: false, error: data.error || `Relay returned HTTP ${res.status}` };
    }
    return {
      ok: true,
      headSha: data.headSha || "",
      owner: data.owner || config.owner,
      repo: data.repo || config.repo,
      branch: data.branch || config.branch,
      folder: data.folder || config.folder,
      requiresPasscode: Boolean(data.requiresPasscode),
    };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : String(err) };
  }
}

export async function testGitHubConnection(
  config: GitHubSyncConfig,
  fetchImpl: typeof fetch = fetch
): Promise<{ ok: true; headSha: string; canPush: boolean } | { ok: false; error: string }> {
  if (!isDirectConfigured(config)) {
    return { ok: false, error: "Enter owner, repo, branch, and a GitHub token." };
  }
  try {
    const repo = await ghRequest<{ permissions?: { push?: boolean } }>({
      config,
      path: "",
      fetchImpl,
    });
    const ref = await ghRequest<{ object: { sha: string } }>({
      config,
      path: `/git/ref/heads/${encodeURIComponent(config.branch)}`,
      fetchImpl,
    });
    const canPush = repo.data.permissions ? Boolean(repo.data.permissions.push) : true;
    if (!canPush) {
      return {
        ok: false,
        error: "Token can read the repo, but does not have Contents: Read and write permission.",
      };
    }
    return { ok: true, headSha: ref.data.object.sha, canPush };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : String(err) };
  }
}

export type UploadResult = {
  githubPath: string;
  githubUrl: string;
  commitSha: string;
};

let uploadChain: Promise<unknown> = Promise.resolve();

async function runRelayUpload(
  note: StoredPlayNote,
  config: GitHubSyncConfig,
  fetchImpl: typeof fetch
): Promise<UploadResult> {
  const relayUrl = normalizeRelayUrl(config.relayUrl);
  if (!relayUrl) throw new Error("Relay URL is not configured.");
  const headers: Record<string, string> = { "Content-Type": "application/json" };
  if (!usesPublicRelay(config) && config.passcode) headers["X-Play-Notes-Passcode"] = config.passcode;

  const endpoint = `${relayUrl}/api/notes?id=${encodeURIComponent(note.id)}`;
  let res = await fetchImpl(endpoint, {
    method: "POST",
    redirect: "error",
    signal: AbortSignal.timeout(90000),
    headers,
    body: JSON.stringify({
      id: note.id,
      meta: note.meta,
      annotatedBase64: stripDataUrlBase64(note.annotatedDataUrl),
      cleanBase64: stripDataUrlBase64(note.cleanDataUrl),
      readme: buildNoteReadme(note.meta),
    }),
  });
  // The hosted queue keeps the payload until GitHub confirms the commit.
  // Only a GitHub receipt counts as synced. Keep the IndexedDB copy throughout.
  for (let attempt = 0; res.status === 202 && attempt < 10; attempt++) {
    await new Promise(resolve => setTimeout(resolve, 3000));
    res = await fetchImpl(endpoint, { headers, redirect: "error", signal: AbortSignal.timeout(15000) });
  }
  if (res.status === 202) throw new Error("Queued for GitHub. The cloud relay will retry automatically.");
  const data = (await res.json().catch(() => ({}))) as {
    ok?: boolean;
    error?: string;
    githubPath?: string;
    githubUrl?: string;
    commitSha?: string;
  };
  if (!res.ok || !data.ok || !data.githubPath || !data.githubUrl || !data.commitSha) {
    throw new Error(data.error || `Relay HTTP ${res.status}`);
  }
  return {
    githubPath: data.githubPath,
    githubUrl: data.githubUrl,
    commitSha: data.commitSha,
  };
}

async function runDirectGitHubUpload(
  note: StoredPlayNote,
  config: GitHubSyncConfig,
  fetchImpl: typeof fetch
): Promise<UploadResult> {
  if (!isDirectConfigured(config)) {
    throw new Error("GitHub sync is not configured (missing relay URL or token).");
  }
  const folder = normalizeFolder(config.folder);
  const dirPath = `${folder}/${note.id}`;
  const noteJson = JSON.stringify(note.meta, null, 2) + "\n";
  const readmeMd = buildNoteReadme(note.meta);
  const annotatedB64 = stripDataUrlBase64(note.annotatedDataUrl);
  const cleanB64 = stripDataUrlBase64(note.cleanDataUrl);

  const [annotatedBlob, cleanBlob, noteBlob, readmeBlob] = await Promise.all([
    ghRequest<{ sha: string }>({
      config,
      path: "/git/blobs",
      method: "POST",
      body: { content: annotatedB64, encoding: "base64" },
      fetchImpl,
    }),
    ghRequest<{ sha: string }>({
      config,
      path: "/git/blobs",
      method: "POST",
      body: { content: cleanB64, encoding: "base64" },
      fetchImpl,
    }),
    ghRequest<{ sha: string }>({
      config,
      path: "/git/blobs",
      method: "POST",
      body: { content: noteJson, encoding: "utf-8" },
      fetchImpl,
    }),
    ghRequest<{ sha: string }>({
      config,
      path: "/git/blobs",
      method: "POST",
      body: { content: readmeMd, encoding: "utf-8" },
      fetchImpl,
    }),
  ]);

  const shortComment = note.meta.comment.replace(/\s+/g, " ").trim().slice(0, 68) || "visual feedback";
  const commitMessage = `play-note(${note.meta.area.id}): ${shortComment}`;

  for (let attempt = 0; attempt < 3; attempt++) {
    const ref = await ghRequest<{ object: { sha: string } }>({
      config,
      path: `/git/ref/heads/${encodeURIComponent(config.branch)}`,
      fetchImpl,
    });
    const headSha = ref.data.object.sha;
    const headCommit = await ghRequest<{ tree: { sha: string } }>({
      config,
      path: `/git/commits/${headSha}`,
      fetchImpl,
    });
    const tree = await ghRequest<{ sha: string }>({
      config,
      path: "/git/trees",
      method: "POST",
      body: {
        base_tree: headCommit.data.tree.sha,
        tree: [
          { path: `${dirPath}/annotated.png`, mode: "100644", type: "blob", sha: annotatedBlob.data.sha },
          { path: `${dirPath}/clean.png`, mode: "100644", type: "blob", sha: cleanBlob.data.sha },
          { path: `${dirPath}/note.json`, mode: "100644", type: "blob", sha: noteBlob.data.sha },
          { path: `${dirPath}/README.md`, mode: "100644", type: "blob", sha: readmeBlob.data.sha },
        ],
      },
      fetchImpl,
    });
    const commit = await ghRequest<{ sha: string }>({
      config,
      path: "/git/commits",
      method: "POST",
      body: {
        message: commitMessage,
        tree: tree.data.sha,
        parents: [headSha],
      },
      fetchImpl,
    });
    try {
      await ghRequest<{ object: { sha: string } }>({
        config,
        path: `/git/refs/heads/${encodeURIComponent(config.branch)}`,
        method: "PATCH",
        body: { sha: commit.data.sha, force: false },
        fetchImpl,
      });
      return {
        githubPath: dirPath,
        githubUrl: `https://github.com/${config.owner}/${config.repo}/tree/${encodeURIComponent(config.branch)}/${dirPath}`,
        commitSha: commit.data.sha,
      };
    } catch (err) {
      const status = (err as { status?: number }).status;
      if (status === 422 && attempt < 2) continue;
      throw err;
    }
  }
  throw new Error("GitHub branch updated concurrently; retry sync.");
}

/**
 * Commits annotated.png, clean.png, note.json and README.md into
 * `<folder>/<note.id>/` atomically via the configured relay
 * (default) or direct GitHub Git Data API. Serialized so rapid saves never race.
 */
export function uploadNoteToGitHub(
  note: StoredPlayNote,
  config: GitHubSyncConfig,
  fetchImpl: typeof fetch = fetch
): Promise<UploadResult> {
  const run = async (): Promise<UploadResult> => {
    const mode = effectiveSyncMode(config);
    if (!mode) {
      throw new Error("Auto-sync is not connected yet (add relay URL or GitHub token).");
    }
    if (mode === "relay") {
      return runRelayUpload(note, config, fetchImpl);
    }
    return runDirectGitHubUpload(note, config, fetchImpl);
  };

  const next = uploadChain.then(run, run);
  uploadChain = next.catch(() => undefined);
  return next;
}
