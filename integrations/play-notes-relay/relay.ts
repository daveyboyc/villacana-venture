/**
 * Play Notes -> GitHub Relay (Deno Deploy / Cloudflare Workers / Web Fetch).
 *
 * Receives annotated screenshots and 3D metadata from Villacana's Play Notes
 * mode and commits all four files (annotated.png, clean.png, note.json,
 * README.md) atomically into `<folder>/<note-id>/` via the GitHub Git Data API.
 *
 * Environment variables (set on Deno Deploy — never commit secrets):
 *   GITHUB_TOKEN        Fine-grained PAT for daveyboyc/villacana-venture (Contents: Read & Write)
 *   GITHUB_OWNER        Optional, defaults to "daveyboyc"
 *   GITHUB_REPO         Optional, defaults to "villacana-venture"
 *   GITHUB_BRANCH       Optional, defaults to "main"
 *   GITHUB_FOLDER       Optional, defaults to "feedback/play-notes"
 *   PLAY_NOTES_PASSCODE Optional short passcode required in X-Play-Notes-Passcode
 *   ALLOWED_ORIGINS     Optional comma-separated extra browser origins
 */

export type RelayEnv = Record<string, string | undefined>;

const DEFAULT_OWNER = "daveyboyc";
const DEFAULT_REPO = "villacana-venture";
const DEFAULT_BRANCH = "main";
const DEFAULT_FOLDER = "feedback/play-notes";
const MAX_IMAGE_BASE64_LEN = 12_000_000; // ~9 MB PNG
const MAX_COMMENT_LEN = 4_000;
const SAFE_ID_RE = /^[a-zA-Z0-9._-]{4,100}$/;

function readEnv(env: RelayEnv, key: string): string {
  const fromArg = env[key];
  if (typeof fromArg === "string") return fromArg.trim();
  const denoEnv = (globalThis as { Deno?: { env?: { get?: (k: string) => string | undefined } } }).Deno?.env;
  const fromDeno = denoEnv?.get?.(key);
  if (typeof fromDeno === "string") return fromDeno.trim();
  const procEnv = (globalThis as { process?: { env?: Record<string, string | undefined> } }).process?.env;
  return (procEnv?.[key] ?? "").trim();
}

function normalizeFolder(folder: string): string {
  const cleaned = folder.trim().replace(/^\/+|\/+$/g, "").replace(/\/+/g, "/");
  if (!cleaned || cleaned.includes("..")) return DEFAULT_FOLDER;
  return cleaned;
}

function isOriginAllowed(origin: string | null, extraOriginsCsv: string): boolean {
  if (!origin) return true; // Non-browser tools / health checks
  const extra = extraOriginsCsv
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  if (extra.includes("*")) return true;
  if (extra.includes(origin)) return true;
  try {
    const u = new URL(origin);
    if (u.origin === "https://daveyboyc.github.io") return true;
    if ((u.hostname === "localhost" || u.hostname === "127.0.0.1") && (u.protocol === "http:" || u.protocol === "https:")) {
      return true;
    }
  } catch {
    return false;
  }
  return false;
}

function corsHeaders(origin: string | null, allowed: boolean): Record<string, string> {
  const headers: Record<string, string> = {
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, X-Play-Notes-Passcode",
    "Access-Control-Max-Age": "86400",
    Vary: "Origin",
  };
  if (origin && allowed) {
    headers["Access-Control-Allow-Origin"] = origin;
  } else if (!origin) {
    headers["Access-Control-Allow-Origin"] = "*";
  }
  return headers;
}

function timingSafeEqual(a: string, b: string): boolean {
  const enc = new TextEncoder();
  const ab = enc.encode(a);
  const bb = enc.encode(b);
  const len = Math.max(ab.length, bb.length);
  let diff = ab.length ^ bb.length;
  for (let i = 0; i < len; i++) {
    diff |= (ab[i] ?? 0) ^ (bb[i] ?? 0);
  }
  return diff === 0;
}

function jsonResponse(
  body: unknown,
  status: number,
  extraHeaders: Record<string, string> = {}
): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      ...extraHeaders,
    },
  });
}

function stripDataUrlBase64(raw: string): string {
  const idx = raw.indexOf(",");
  return (idx >= 0 ? raw.slice(idx + 1) : raw).replace(/\s+/g, "");
}

function isValidBase64(b64: string): boolean {
  return b64.length >= 32 && b64.length <= MAX_IMAGE_BASE64_LEN && /^[A-Za-z0-9+/=]+$/.test(b64);
}

type GitHubRequestOpts = {
  owner: string;
  repo: string;
  token: string;
  path: string;
  method?: string;
  body?: unknown;
  fetchImpl: typeof fetch;
};

async function ghRequest<T>({
  owner,
  repo,
  token,
  path,
  method = "GET",
  body,
  fetchImpl,
}: GitHubRequestOpts): Promise<T> {
  const url = `https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}${path}`;
  const res = await fetchImpl(url, {
    method,
    headers: {
      Accept: "application/vnd.github+json",
      Authorization: `Bearer ${token}`,
      "User-Agent": "villacana-play-notes-relay",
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
  return data as T;
}

type NotePayload = {
  id: string;
  meta: {
    comment?: string;
    area?: { id?: string; name?: string };
    [key: string]: unknown;
  };
  annotatedBase64: string;
  cleanBase64: string;
  readme?: string;
};

function fallbackReadme(id: string, meta: NotePayload["meta"]): string {
  const areaName = meta.area?.name || meta.area?.id || "Resort";
  const comment = String(meta.comment ?? "").trim() || "(no comment)";
  return [
    `# Play Note: ${areaName} (\`${id}\`)`,
    "",
    `> ${comment.replace(/\n/g, "\n> ")}`,
    "",
    "![Annotated screenshot](./annotated.png)",
    "",
    "- [note.json](./note.json)",
    "- [clean.png](./clean.png)",
    "",
  ].join("\n");
}

export function createRelayHandler(
  env: RelayEnv = {},
  fetchImpl: typeof fetch = fetch
): (request: Request) => Promise<Response> {
  return async (request: Request): Promise<Response> => {
    const origin = request.headers.get("Origin");
    const extraOrigins = readEnv(env, "ALLOWED_ORIGINS");
    const allowed = isOriginAllowed(origin, extraOrigins);
    const cors = corsHeaders(origin, allowed);

    if (request.method === "OPTIONS") {
      return new Response(null, { status: allowed ? 204 : 403, headers: cors });
    }
    if (!allowed) {
      return jsonResponse({ ok: false, error: "Origin not allowed." }, 403, cors);
    }

    const owner = readEnv(env, "GITHUB_OWNER") || DEFAULT_OWNER;
    const repo = readEnv(env, "GITHUB_REPO") || DEFAULT_REPO;
    const branch = readEnv(env, "GITHUB_BRANCH") || DEFAULT_BRANCH;
    const folder = normalizeFolder(readEnv(env, "GITHUB_FOLDER") || DEFAULT_FOLDER);
    const token = readEnv(env, "GITHUB_TOKEN");
    const passcode = readEnv(env, "PLAY_NOTES_PASSCODE");

    const url = new URL(request.url);
    const path = url.pathname.replace(/\/+$/, "") || "/";

    if (request.method === "GET" && (path === "/" || path === "/health")) {
      if (passcode && url.searchParams.get("check") === "1") {
        const provided = (request.headers.get("X-Play-Notes-Passcode") ?? "").trim();
        if (!provided || !timingSafeEqual(provided, passcode)) {
          return jsonResponse({ ok: false, error: "Invalid passcode." }, 401, cors);
        }
      }
      if (!token) {
        return jsonResponse(
          {
            ok: false,
            configured: false,
            requiresPasscode: Boolean(passcode),
            owner,
            repo,
            branch,
            folder,
            error: "GITHUB_TOKEN is not configured on the relay server yet.",
          },
          503,
          cors
        );
      }
      if (url.searchParams.get("check") === "1") {
        try {
          const ref = await ghRequest<{ object: { sha: string } }>({
            owner,
            repo,
            token,
            path: `/git/ref/heads/${encodeURIComponent(branch)}`,
            fetchImpl,
          });
          return jsonResponse(
            {
              ok: true,
              configured: true,
              requiresPasscode: Boolean(passcode),
              owner,
              repo,
              branch,
              folder,
              headSha: ref.object.sha,
            },
            200,
            cors
          );
        } catch (err) {
          return jsonResponse(
            {
              ok: false,
              configured: true,
              error: err instanceof Error ? err.message : String(err),
            },
            502,
            cors
          );
        }
      }
      return jsonResponse(
        {
          ok: true,
          configured: true,
          requiresPasscode: Boolean(passcode),
          owner,
          repo,
          branch,
          folder,
        },
        200,
        cors
      );
    }

    if (request.method !== "POST" || path !== "/api/notes") {
      return jsonResponse({ ok: false, error: "Not found. Use GET /health or POST /api/notes." }, 404, cors);
    }

    if (passcode) {
      const provided = (request.headers.get("X-Play-Notes-Passcode") ?? "").trim();
      if (!provided || !timingSafeEqual(provided, passcode)) {
        return jsonResponse({ ok: false, error: "Invalid or missing passcode." }, 401, cors);
      }
    }

    if (!token) {
      return jsonResponse(
        { ok: false, error: "Relay server is missing GITHUB_TOKEN env var." },
        503,
        cors
      );
    }

    let payload: NotePayload;
    try {
      payload = (await request.json()) as NotePayload;
    } catch {
      return jsonResponse({ ok: false, error: "Invalid JSON body." }, 400, cors);
    }

    if (!payload || typeof payload !== "object") {
      return jsonResponse({ ok: false, error: "Expected JSON object payload." }, 400, cors);
    }
    const id = typeof payload.id === "string" ? payload.id.trim() : "";
    if (!SAFE_ID_RE.test(id) || id.includes("..")) {
      return jsonResponse({ ok: false, error: "Invalid note id." }, 400, cors);
    }
    if (!payload.meta || typeof payload.meta !== "object") {
      return jsonResponse({ ok: false, error: "Missing note metadata." }, 400, cors);
    }
    const expected = url.searchParams.get("id");
    if (expected !== null && (id !== expected || payload.meta.id !== id ||
        !payload.annotatedBase64?.startsWith("iVBORw0KGgo") ||
        !payload.cleanBase64?.startsWith("iVBORw0KGgo"))) {
      return jsonResponse({ ok: false, error: "Mismatched note or invalid PNG." }, 400, cors);
    }
    const comment = typeof payload.meta.comment === "string" ? payload.meta.comment.trim() : "";
    if (!comment || comment.length > MAX_COMMENT_LEN) {
      return jsonResponse({ ok: false, error: "Comment is required (max 4000 chars)." }, 400, cors);
    }
    const annotatedB64 = stripDataUrlBase64(String(payload.annotatedBase64 ?? ""));
    const cleanB64 = stripDataUrlBase64(String(payload.cleanBase64 ?? ""));
    if (!isValidBase64(annotatedB64) || !isValidBase64(cleanB64)) {
      return jsonResponse({ ok: false, error: "Invalid or oversized PNG image payload." }, 400, cors);
    }

    const dirPath = `${folder}/${id}`;
    const noteJson = JSON.stringify(payload.meta, null, expected === null ? 2 : undefined) + "\n";
    // Public submissions cannot control rendered Markdown or commit messages.
    const readmeMd = expected !== null
      ? `# Play Note ${id}\n\n[Comment and camera](./note.json)\n\n![Annotated](./annotated.png)\n![Clean](./clean.png)\n`
      : typeof payload.readme === "string" && payload.readme.trim()
        ? payload.readme
        : fallbackReadme(id, payload.meta);

    try {
      const [annotatedBlob, cleanBlob, noteBlob, readmeBlob] = await Promise.all([
        ghRequest<{ sha: string }>({
          owner,
          repo,
          token,
          path: "/git/blobs",
          method: "POST",
          body: { content: annotatedB64, encoding: "base64" },
          fetchImpl,
        }),
        ghRequest<{ sha: string }>({
          owner,
          repo,
          token,
          path: "/git/blobs",
          method: "POST",
          body: { content: cleanB64, encoding: "base64" },
          fetchImpl,
        }),
        ghRequest<{ sha: string }>({
          owner,
          repo,
          token,
          path: "/git/blobs",
          method: "POST",
          body: { content: noteJson, encoding: "utf-8" },
          fetchImpl,
        }),
        ghRequest<{ sha: string }>({
          owner,
          repo,
          token,
          path: "/git/blobs",
          method: "POST",
          body: { content: readmeMd, encoding: "utf-8" },
          fetchImpl,
        }),
      ]);

      const areaId = expected === null ? String(payload.meta.area?.id || "resort").slice(0, 32) : "";
      const shortComment = comment.replace(/\s+/g, " ").slice(0, 68);
      const commitMessage = expected !== null ? `Play note ${id}` : `play-note(${areaId}): ${shortComment}`;

      for (let attempt = 0; attempt < 3; attempt++) {
        const ref = await ghRequest<{ object: { sha: string } }>({
          owner,
          repo,
          token,
          path: `/git/ref/heads/${encodeURIComponent(branch)}`,
          fetchImpl,
        });
        const headSha = ref.object.sha;
        const headCommit = await ghRequest<{ tree: { sha: string } }>({
          owner,
          repo,
          token,
          path: `/git/commits/${headSha}`,
          fetchImpl,
        });
        const tree = await ghRequest<{ sha: string }>({
          owner,
          repo,
          token,
          path: "/git/trees",
          method: "POST",
          body: {
            base_tree: headCommit.tree.sha,
            tree: [
              { path: `${dirPath}/annotated.png`, mode: "100644", type: "blob", sha: annotatedBlob.sha },
              { path: `${dirPath}/clean.png`, mode: "100644", type: "blob", sha: cleanBlob.sha },
              { path: `${dirPath}/note.json`, mode: "100644", type: "blob", sha: noteBlob.sha },
              { path: `${dirPath}/README.md`, mode: "100644", type: "blob", sha: readmeBlob.sha },
            ],
          },
          fetchImpl,
        });
        // A lost receipt can deliver an already committed note again.
        if (tree.sha === headCommit.tree.sha) {
          return jsonResponse({
            ok: true, id, githubPath: dirPath, commitSha: headSha,
            githubUrl: `https://github.com/${owner}/${repo}/tree/${encodeURIComponent(branch)}/${dirPath}`,
          }, 200, cors);
        }
        const commit = await ghRequest<{ sha: string }>({
          owner,
          repo,
          token,
          path: "/git/commits",
          method: "POST",
          body: {
            message: commitMessage,
            tree: tree.sha,
            parents: [headSha],
          },
          fetchImpl,
        });
        try {
          await ghRequest<{ object: { sha: string } }>({
            owner,
            repo,
            token,
            path: `/git/refs/heads/${encodeURIComponent(branch)}`,
            method: "PATCH",
            body: { sha: commit.sha, force: false },
            fetchImpl,
          });
          return jsonResponse(
            {
              ok: true,
              id,
              githubPath: dirPath,
              githubUrl: `https://github.com/${owner}/${repo}/tree/${encodeURIComponent(branch)}/${dirPath}`,
              commitSha: commit.sha,
            },
            201,
            cors
          );
        } catch (err) {
          const status = (err as { status?: number }).status;
          if ((status === 409 || status === 422) && attempt < 2) continue;
          throw err;
        }
      }
      return jsonResponse({ ok: false, error: "Branch updated concurrently; retry." }, 409, cors);
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      return jsonResponse({ ok: false, error: msg }, 502, cors);
    }
  };
}

// Cloudflare Workers / generic fetch export
export default {
  fetch(request: Request, env: RelayEnv = {}): Promise<Response> {
    return createRelayHandler(env)(request);
  },
};

// Auto-start HTTP server when deployed on Deno Deploy (no extra entrypoint needed).
const denoRuntime = (globalThis as { Deno?: { serve?: (handler: (req: Request) => Promise<Response> | Response) => void } }).Deno;
if (typeof denoRuntime?.serve === "function") {
  const handler = createRelayHandler();
  denoRuntime.serve((req) => handler(req));
}
