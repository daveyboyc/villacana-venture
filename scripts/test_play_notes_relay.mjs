import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";
import ts from "typescript";

// Transpile integrations/play-notes-relay/relay.ts to a temp ESM module so we test the exact source under Node.
const relaySrcPath = path.resolve("integrations/play-notes-relay/relay.ts");
const source = fs.readFileSync(relaySrcPath, "utf8");
const transpiled = ts.transpileModule(source, {
  compilerOptions: {
    module: ts.ModuleKind.ESNext,
    target: ts.ScriptTarget.ES2022,
  },
}).outputText;

const tmpFile = path.join(os.tmpdir(), `play-notes-relay-test-${process.pid}.mjs`);
fs.writeFileSync(tmpFile, transpiled, "utf8");

try {
  const { createRelayHandler } = await import(pathToFileURL(tmpFile).href);

  const blobs = new Map();
  let blobSeq = 0;
  let lastTree = null;
  let lastCommit = null;
  let patchCount = 0;
  let failFirstPatchWith422 = false;

  const mockFetch = async (url, init = {}) => {
    const u = new URL(String(url));
    const method = (init.method || "GET").toUpperCase();
    const pathname = u.pathname.replace("/repos/daveyboyc/villacana-venture", "");
    assert.equal(init.headers?.Authorization, "Bearer gh_server_token_secret");

    if (method === "GET" && pathname === "/git/ref/heads/main") {
      return new Response(JSON.stringify({ object: { sha: `head_${patchCount}` } }), { status: 200 });
    }
    if (method === "GET" && pathname.startsWith("/git/commits/head_")) {
      return new Response(JSON.stringify({ tree: { sha: "base_tree_sha" } }), { status: 200 });
    }
    if (method === "POST" && pathname === "/git/blobs") {
      const sha = `blob_${++blobSeq}`;
      blobs.set(sha, JSON.parse(String(init.body)));
      return new Response(JSON.stringify({ sha }), { status: 201 });
    }
    if (method === "POST" && pathname === "/git/trees") {
      lastTree = JSON.parse(String(init.body));
      return new Response(JSON.stringify({ sha: "new_tree_sha" }), { status: 201 });
    }
    if (method === "POST" && pathname === "/git/commits") {
      lastCommit = JSON.parse(String(init.body));
      return new Response(JSON.stringify({ sha: `commit_${patchCount + 1}` }), { status: 201 });
    }
    if (method === "PATCH" && pathname === "/git/refs/heads/main") {
      patchCount++;
      if (failFirstPatchWith422 && patchCount === 1) {
        return new Response(JSON.stringify({ message: "Update is not a fast forward" }), { status: 422 });
      }
      return new Response(JSON.stringify({ object: { sha: JSON.parse(String(init.body)).sha } }), { status: 200 });
    }
    return new Response(JSON.stringify({ message: `Unexpected ${method} ${pathname}` }), { status: 404 });
  };

  const handler = createRelayHandler(
    {
      GITHUB_TOKEN: "gh_server_token_secret",
      PLAY_NOTES_PASSCODE: "villa-2026",
    },
    mockFetch
  );

  // 1) CORS preflight allowed for GitHub Pages and localhost, rejected for unknown origin
  const preflightOk = await handler(
    new Request("https://relay.deno.dev/api/notes", {
      method: "OPTIONS",
      headers: { Origin: "https://daveyboyc.github.io" },
    })
  );
  assert.equal(preflightOk.status, 204);
  assert.equal(preflightOk.headers.get("Access-Control-Allow-Origin"), "https://daveyboyc.github.io");

  const blocked = await handler(
    new Request("https://relay.deno.dev/health", {
      method: "GET",
      headers: { Origin: "https://evil.example" },
    })
  );
  assert.equal(blocked.status, 403);

  // 2) Health check enforces passcode when ?check=1 is requested
  const badHealth = await handler(
    new Request("https://relay.deno.dev/health?check=1", {
      headers: { Origin: "https://daveyboyc.github.io", "X-Play-Notes-Passcode": "wrong" },
    })
  );
  assert.equal(badHealth.status, 401);

  const goodHealth = await handler(
    new Request("https://relay.deno.dev/health?check=1", {
      headers: { Origin: "https://daveyboyc.github.io", "X-Play-Notes-Passcode": "villa-2026" },
    })
  );
  assert.equal(goodHealth.status, 200);
  const healthBody = await goodHealth.json();
  assert.equal(healthBody.ok, true);
  assert.equal(healthBody.folder, "feedback/play-notes");
  assert.equal(healthBody.headSha, "head_0");

  // 3) Reject invalid note IDs (path traversal) and missing passcodes
  const samplePngB64 = Buffer.from("89504e470d0a1a0a0000000d49484452000000010000000108060000001f15c489", "hex").toString("base64");
  const badId = await handler(
    new Request("https://relay.deno.dev/api/notes", {
      method: "POST",
      headers: {
        Origin: "https://daveyboyc.github.io",
        "Content-Type": "application/json",
        "X-Play-Notes-Passcode": "villa-2026",
      },
      body: JSON.stringify({
        id: "../../etc/passwd",
        meta: { comment: "bad id", area: { id: "north-pool" } },
        annotatedBase64: samplePngB64,
        cleanBase64: samplePngB64,
      }),
    })
  );
  assert.equal(badId.status, 400);

  // 4) Valid note commits 4 files atomically AND survives a 422 concurrent branch conflict retry
  failFirstPatchWith422 = true;
  const noteId = "2026-12-19T19-30-00Z_north-pool_ab12";
  const created = await handler(
    new Request("https://relay.deno.dev/api/notes", {
      method: "POST",
      headers: {
        Origin: "https://daveyboyc.github.io",
        "Content-Type": "application/json",
        "X-Play-Notes-Passcode": "villa-2026",
      },
      body: JSON.stringify({
        id: noteId,
        meta: {
          comment: "Curved wall corner sits 0.5m too far north",
          area: { id: "north-pool", name: "North pool" },
        },
        annotatedBase64: samplePngB64,
        cleanBase64: samplePngB64,
        readme: "# Test Readme\n",
      }),
    })
  );
  assert.equal(created.status, 201);
  const resBody = await created.json();
  assert.equal(resBody.ok, true);
  assert.equal(resBody.githubPath, `feedback/play-notes/${noteId}`);
  assert.equal(
    resBody.githubUrl,
    `https://github.com/daveyboyc/villacana-venture/tree/main/feedback/play-notes/${noteId}`
  );
  assert.equal(patchCount, 2, "Expected retry after 422 non-fast-forward conflict");
  assert.equal(lastTree.tree.length, 4);
  assert.equal(lastCommit.message, "play-note(north-pool): Curved wall corner sits 0.5m too far north");
  assert.equal(blobs.size, 4, "Blobs should be created once and reused across 422 retries");

  console.log("Play Notes Deno Deploy relay unit tests PASS");
} finally {
  fs.rmSync(tmpFile, { force: true });
}
