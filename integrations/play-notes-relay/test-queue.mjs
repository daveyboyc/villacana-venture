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
  assert.match(query, /receipt IS NULL AND next<=unixepoch/);
  return { async first() { claimed = true; return null; } };
} } });
assert.ok(claimed);
console.log("GitHub App scope, authentication and cron eligibility passed");
