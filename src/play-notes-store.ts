/**
 * Persistent storage and GitHub folder sync for Play mode annotation notes.
 *
 * Every capture autosaves immediately to IndexedDB so nothing is lost on flaky
 * connections or mobile browsers, then commits atomically via the GitHub Git
 * Data API into `<folder>/<note-id>/` (annotated.png, clean.png, note.json,
 * README.md) so agents can pull and act on the note directly from the repo.
 */

export type HighlightShape =
  | { kind: "box"; x: number; y: number; w: number; h: number }
  | { kind: "freehand"; points: [number, number][] };

export type RaycastHitSummary = {
  point: [number, number, number];
  distance: number;
  meshName: string;
  groupPath: string[];
};

export type PlayNoteMetadata = {
  version: 1;
  id: string;
  createdAt: string;
  status: "open";
  comment: string;
  area: { id: string; name: string; distanceM: number };
  camera: {
    position: [number, number, number];
    lookAt: [number, number, number];
    direction: [number, number, number];
    yawDeg: number;
    pitchDeg: number;
    fov: number;
    view: "first" | "third";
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
  links: {
    inspectUrl: string;
    playUrl: string;
  };
  files: {
    annotated: "annotated.png";
    clean: "clean.png";
    note: "note.json";
    readme: "README.md";
  };
};

export type SyncState = "local" | "syncing" | "synced" | "error";

export type StoredPlayNote = {
  id: string;
  meta: PlayNoteMetadata;
  annotatedDataUrl: string;
  cleanDataUrl: string;
  syncState: SyncState;
  syncError?: string;
  githubPath?: string;
  githubUrl?: string;
  commitSha?: string;
};

export type GitHubSyncConfig = {
  owner: string;
  repo: string;
  branch: string;
  folder: string;
  token: string;
};

export const DEFAULT_GITHUB_CONFIG: GitHubSyncConfig = {
  owner: "daveyboyc",
  repo: "villacana-venture",
  branch: "main",
  folder: "feedback/play-notes",
  token: "",
};

const CONFIG_STORAGE_KEY = "villacana.playNotes.github.v1";
const DB_NAME = "villacana-play-notes";
const DB_VERSION = 1;
const STORE_NAME = "notes";

const memoryFallback = new Map<string, StoredPlayNote>();

export function normalizeFolder(folder: string): string {
  const cleaned = folder.trim().replace(/^\/+|\/+$/g, "").replace(/\/+/g, "/");
  return cleaned || DEFAULT_GITHUB_CONFIG.folder;
}

export function loadGitHubConfig(): GitHubSyncConfig {
  try {
    const raw = localStorage.getItem(CONFIG_STORAGE_KEY);
    if (!raw) return { ...DEFAULT_GITHUB_CONFIG };
    const parsed = JSON.parse(raw) as Partial<GitHubSyncConfig>;
    return {
      owner: (parsed.owner ?? DEFAULT_GITHUB_CONFIG.owner).trim() || DEFAULT_GITHUB_CONFIG.owner,
      repo: (parsed.repo ?? DEFAULT_GITHUB_CONFIG.repo).trim() || DEFAULT_GITHUB_CONFIG.repo,
      branch: (parsed.branch ?? DEFAULT_GITHUB_CONFIG.branch).trim() || DEFAULT_GITHUB_CONFIG.branch,
      folder: normalizeFolder(parsed.folder ?? DEFAULT_GITHUB_CONFIG.folder),
      token: (parsed.token ?? "").trim(),
    };
  } catch {
    return { ...DEFAULT_GITHUB_CONFIG };
  }
}

export function saveGitHubConfig(config: GitHubSyncConfig): GitHubSyncConfig {
  const clean: GitHubSyncConfig = {
    owner: config.owner.trim() || DEFAULT_GITHUB_CONFIG.owner,
    repo: config.repo.trim() || DEFAULT_GITHUB_CONFIG.repo,
    branch: config.branch.trim() || DEFAULT_GITHUB_CONFIG.branch,
    folder: normalizeFolder(config.folder),
    token: config.token.trim(),
  };
  try {
    localStorage.setItem(CONFIG_STORAGE_KEY, JSON.stringify(clean));
  } catch {
    // Storage quota or private mode; keep going in-memory.
  }
  return clean;
}

export function isGitHubConfigured(config: GitHubSyncConfig): boolean {
  return Boolean(config.owner && config.repo && config.branch && config.token);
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

export async function saveNoteLocal(note: StoredPlayNote): Promise<void> {
  memoryFallback.set(note.id, note);
  const db = await openDb();
  if (!db) return;
  await new Promise<void>((resolve) => {
    const tx = db.transaction(STORE_NAME, "readwrite");
    tx.objectStore(STORE_NAME).put(note);
    tx.oncomplete = () => resolve();
    tx.onerror = () => resolve();
  });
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
    `# Play Note: ${meta.area.name} (\`${meta.id}\`)`,
    "",
    `> ${meta.comment.replace(/\n/g, "\n> ")}`,
    "",
    "![Annotated screenshot](./annotated.png)",
    "",
    "## Context for agents",
    "",
    `- **Captured:** ${meta.createdAt}`,
    `- **Area:** \`${meta.area.id}\` (${meta.area.name}, ${meta.area.distanceM.toFixed(1)} m from anchor)`,
    `- **Player position (x, y, z):** \`${fmtVec(meta.player.position)}\``,
    `- **Camera position (x, y, z):** \`${fmtVec(meta.camera.position)}\` (${meta.camera.view}-person, FOV ${meta.camera.fov}°, yaw ${meta.camera.yawDeg.toFixed(1)}°, pitch ${meta.camera.pitchDeg.toFixed(1)}°)`,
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
    `- **Inspect link:** ${meta.links.inspectUrl}`,
    `- **Files:** [annotated.png](./annotated.png) · [clean.png](./clean.png) · [note.json](./note.json)`,
    ""
  );
  return lines.join("\n");
}

export function buildAgentPrompt(notes: StoredPlayNote[]): string {
  const lines = [
    "Review these Play mode feedback notes from Villacana and fix the highlighted model issues:",
    "",
  ];
  for (const n of notes) {
    lines.push(`- **${n.meta.area.name}** (\`${n.githubPath ?? n.id}\`): ${n.meta.comment}`);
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

export async function testGitHubConnection(
  config: GitHubSyncConfig,
  fetchImpl: typeof fetch = fetch
): Promise<{ ok: true; headSha: string; canPush: boolean } | { ok: false; error: string }> {
  if (!isGitHubConfigured(config)) {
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

/**
 * Commits annotated.png, clean.png, note.json and README.md into
 * `<folder>/<note.id>/` in a single atomic GitHub commit via the Git Data API.
 * Uploads are serialized so rapid back-to-back saves never race on HEAD.
 */
export function uploadNoteToGitHub(
  note: StoredPlayNote,
  config: GitHubSyncConfig,
  fetchImpl: typeof fetch = fetch
): Promise<UploadResult> {
  const run = async (): Promise<UploadResult> => {
    if (!isGitHubConfigured(config)) {
      throw new Error("GitHub sync is not configured (missing token).");
    }
    const folder = normalizeFolder(config.folder);
    const dirPath = `${folder}/${note.id}`;
    const noteJson = JSON.stringify(note.meta, null, 2) + "\n";
    const readmeMd = buildNoteReadme(note.meta);
    const annotatedB64 = stripDataUrlBase64(note.annotatedDataUrl);
    const cleanB64 = stripDataUrlBase64(note.cleanDataUrl);

    // Create the 4 immutable blobs once; retries only need to rebase the tree/commit onto latest HEAD.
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
  };

  const next = uploadChain.then(run, run);
  uploadChain = next.catch(() => undefined);
  return next;
}
