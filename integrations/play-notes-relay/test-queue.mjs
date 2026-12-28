import assert from "node:assert/strict";
import worker from "./queue.js";
import { installationToken } from "./github-app.js";
import { generateKeyPairSync } from "node:crypto";

const key = generateKeyPairSync("rsa", { modulusLength: 2048 }).privateKey;
const env = { APP_ID: "1234", APP_KEY: key.export({ type: "pkcs8", format: "der" }).toString("base64") };
let calls = 0;
assert.equal(await installationToken(env, async (url, init) => {
  assert.match(init.headers.Authorization, /^Bearer [\w-]+\.[\w-]+\.[\w-]+$/);
  if (!calls++) {
    assert.equal(url, "https://api.github.com/repos/daveyboyc/villacana-venture/installation");
    return Response.json({ id: 42 });
  }
  assert.equal(url, "https://api.github.com/app/installations/42/access_tokens");
  assert.deepEqual(JSON.parse(init.body), { repositories: ["villacana-venture"], permissions: { contents: "write" } });
  return Response.json({ token: "short-lived", permissions: { contents: "write" } });
}), "short-lived");
assert.equal(calls, 2);
const endpoint = "https://worker.example/api/notes?id=note-1";
assert.equal((await worker.fetch(new Request(endpoint), { PAIRING: "a".repeat(64) })).status, 401);
let claimed = false;
await worker.scheduled({}, { DB: { prepare(query) {
  if (query.startsWith("DELETE FROM upload_limits")) return { async run() {} };
  assert.match(query, /receipt IS NULL AND next<=unixepoch/);
  return { async first() { claimed = true; return null; } };
} } });
assert.ok(claimed);
console.log("GitHub App scope, authentication and cron eligibility passed");

import { DatabaseSync } from "node:sqlite";
import { readFileSync } from "node:fs";
import { admit } from "./intake.js";
const sqlite = new DatabaseSync(":memory:");
sqlite.exec(readFileSync(new URL("./schema.sql", import.meta.url), "utf8"));
const DB = { prepare(query) {
  const stmt = sqlite.prepare(query);
  return { bind(...args) {
    return { first: () => stmt.get(...args), run: () => ({ meta: stmt.run(...args) }) };
  } };
} };
const origin = "https://daveyboyc.github.io";
const id = "2026-12-27T12-00-00Z_elena_abcd";
const url = "https://worker.example/api/notes?id=" + id;
const png = "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jRZkAAAAASUVORK5CYII=";
const note = { id, meta: { id, version: 1, area: { id: "elena" }, camera: { position: [0,1,2] },
  comment: "test" }, cleanBase64: png, annotatedBase64: png };
let writes = 0;
const PAYLOADS = {
  put(key, bytes) { writes++; assert.deepEqual(JSON.parse(new TextDecoder().decode(bytes)), note); },
  get() { return new Promise(() => {}); }
};
function send(data, site = origin) {
  const body = JSON.stringify(data);
  return worker.fetch(new Request(url, {
    method: body ? "POST" : "GET", body, headers: { Origin: site, "CF-Connecting-IP": "192.0.2.1",
      "Content-Type": "application/json", "Content-Length": String(body?.length || 0) }
  }), { DB, PAYLOADS }, { waitUntil() {} });
}
assert.equal((await send(note, "https://example.org")).status, 401);
assert.equal((await send({ ...note, cleanBase64: png.slice(0, -4) })).status, 400);
assert.equal((await send({ ...note, id: "other" })).status, 400);
assert.equal(writes, 0);
assert.equal((await send(note)).status, 202);
assert.equal((await send(note)).status, 202);
assert.equal((await send()).status, 202);
sqlite.exec("UPDATE notes SET receipt='confirmed'");
assert.equal((await (await send(note)).json()).commitSha, "confirmed");
assert.equal(writes, 1);
for (let i = 0; i < 20; i++) assert.ok(await admit(DB, "192.0.2.2"));
assert.equal(await admit(DB, "192.0.2.2"), false);
sqlite.exec("UPDATE upload_limits SET used=80 WHERE bucket LIKE 'day-%'");
assert.equal(await admit(DB, "192.0.2.3"), false);
console.log("Public intake, rejection, quotas, idempotent queue and receipts passed");
