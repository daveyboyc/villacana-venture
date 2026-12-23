import { installationToken } from "./github-app.js";
import { createRelayHandler } from "./relay.ts";

export async function publish(env, id, stream) {
  const token = await installationToken(env);
  const handler = createRelayHandler({ GITHUB_TOKEN: token, GITHUB_BRANCH: "play-notes" },
    (url, init) => fetch(url, { ...init, redirect: "manual", signal: AbortSignal.timeout(15000) }));
  const response = await handler(new Request("https://internal/api/notes?id=" + encodeURIComponent(id), {
    method: "POST", body: stream, duplex: "half"
  }));
  const result = await response.json();
  if (!response.ok || !result.commitSha || result.id !== id) throw Error(result.error || "Missing GitHub receipt");
  return result;
}
