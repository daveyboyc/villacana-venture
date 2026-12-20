// Node 22.18+. Run under the owner's account. No HTTP listener or stored GitHub token.
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { setTimeout as sleep } from "node:timers/promises";
import { createRelayHandler } from "./relay.ts";

const endpoint = "https://villacana-play-notes.daveyboyc.workers.dev/jobs";
const secret = readFileSync(new URL("./consumer.key", import.meta.url), "utf8").trim();
const jobs = (suffix = "", method = "GET") => fetch(endpoint + suffix, {
  method, headers: { Authorization: "Bearer " + secret }, redirect: "error", signal: AbortSignal.timeout(90000)
});
async function drainOne() {
  const job = await jobs();
  if (job.status === 204) return false;
  if (!job.ok) throw Error("Queue HTTP " + job.status);
  const id = job.headers.get("X-Note-Id");
  const note = await job.json();
  if (!id || id !== note.id || id !== note.meta?.id || !/^[a-zA-Z0-9_-]{4,100}$/.test(id)
      || !note.annotatedBase64?.startsWith("iVBORw0KGgo") || !note.cleanBase64?.startsWith("iVBORw0KGgo")) {
    throw Error("Invalid Play Note");
  }
  const token = execFileSync("gh", ["auth", "token", "--hostname", "github.com"], { encoding: "utf8", timeout: 10000 }).trim();
  const relay = createRelayHandler({ GITHUB_TOKEN: token, GITHUB_BRANCH: "play-notes" },
    (url, init) => fetch(url, { ...init, redirect: "error", signal: AbortSignal.timeout(60000) }));
  const response = await relay(new Request("https://localhost/api/notes", {
    method: "POST", body: JSON.stringify(note)
  }));
  if (!response.ok) throw Error("Relay HTTP " + response.status);
  const { commitSha } = await response.json();
  const ack = await jobs("?id=" + id + "&sha=" + commitSha, "POST");
  if (!ack.ok) throw Error("Receipt HTTP " + ack.status);
  console.log(new Date().toISOString(), id, commitSha);
  return true;
}

do {
  try {
    while (await drainOne()) { /* process sequentially */ }
  } catch (error) {
    console.error(new Date().toISOString(), error.message);
    if (process.argv.includes("--once")) process.exit(1);
  }
  if (process.argv.includes("--once")) break;
  await sleep(10000);
} while (true);
