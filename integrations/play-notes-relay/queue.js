import { admit, noteId, validNote } from "./intake.js";
import { publish } from "./publish.js";
import { installationToken } from "./github-app.js";

// The browser posts once. D1 owns the lease and receipt, KV owns the
// payload until GitHub confirms all four files. Cron recovers interrupted writes.
const origin = "https://daveyboyc.github.io";
const headers = {
  "Access-Control-Allow-Origin": origin,
  "Access-Control-Allow-Headers": "Content-Type, X-Play-Notes-Passcode",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Cache-Control": "no-store",
};
const reply = (body, status = 200) => Response.json(body, { status, headers });
const denied = () => reply({ error: "Open Play Notes on Villacana Pages to submit." }, 401);
function matches(value, secret) {
  const enc = new TextEncoder();
  return secret?.length === 64 && value?.length === 64 && /^[0-9a-f]+$/.test(value)
    && crypto.subtle.timingSafeEqual(enc.encode(value), enc.encode(secret));
}
async function deliver(env, job) {
  const { id, payload } = job;
  try {
    const stream = await env.PAYLOADS.get(payload, "stream");
    if (!stream) throw Error("KV payload not available");
    const { commitSha } = await publish(env, id, stream);
    await env.DB.prepare("UPDATE notes SET receipt=?,payload=NULL WHERE id=? AND payload=? AND receipt IS NULL")
      .bind(commitSha, id, payload).run();
    await env.PAYLOADS.delete(payload);
    console.log(JSON.stringify({ id, commitSha }));
  } catch (e) {
    // Keep the lease until expiry. Never log the note, requests or credentials.
    console.error(JSON.stringify({ id, failure: String(e.message).slice(0, 130) }));
  }
}

export default {
  async scheduled(_event, env) {
    await env.DB.prepare("DELETE FROM upload_limits WHERE expires<=unixepoch()").run();
    const job = await env.DB.prepare(
      "UPDATE notes SET next=unixepoch()+120 WHERE id=(SELECT id FROM notes WHERE receipt IS NULL AND next<=unixepoch() ORDER BY next LIMIT 1) RETURNING id,payload"
    ).first();
    if (job) await deliver(env, job);
  },
  async fetch(request, env, ctx) {
    const { pathname, searchParams } = new URL(request.url);
    const { method } = request;
    if (request.headers.has("Origin") && request.headers.get("Origin") !== origin) return denied();
    if (method === "OPTIONS") return new Response(null, { status: 204, headers });
    const sql = (query, ...args) => env.DB.prepare(query).bind(...args);
    const id = searchParams.get("id") || "";
    const paired = matches(request.headers.get("X-Play-Notes-Passcode"), env.PAIRING);
    if (!paired && request.headers.get("Origin") !== origin) return denied();
    if (method !== "GET" && method !== "POST") return reply({}, 405);
    if (pathname === "/health") {
      if (!paired) return reply({ ok: true, branch: "play-notes", requiresPasscode: false });
      try {
        const token = await installationToken(env);
        const res = await fetch("https://api.github.com/repos/daveyboyc/villacana-venture/git/ref/heads/play-notes", {
          headers: { Authorization: "Bearer " + token, "User-Agent": "villacana-play-notes" },
          redirect: "manual", signal: AbortSignal.timeout(10000)
        });
        if (!res.ok) throw Error("GitHub branch unavailable");
        return reply({ ok: true, headSha: (await res.json()).object.sha, branch: "play-notes", requiresPasscode: false });
      } catch {
        return reply({ error: "Cannot verify the GitHub App and play-notes branch." }, 503);
      }
    }
    if (pathname !== "/api/notes" || !noteId.test(id)) return reply({ error: "Invalid note ID" }, 400);
    const lookup = () => sql("SELECT receipt FROM notes WHERE id=?", id).first();
    let row = await lookup();
    if (!row && method === "POST") {
      const size = Number(request.headers.get("content-length"));
      if (!size || size > 24000000 || !request.body) return reply({ error: "Missing or oversized note" }, 413);
      if (request.headers.get("content-type")?.split(";")[0] !== "application/json") return reply({}, 415);
      if (!paired && !await admit(env.DB, request.headers.get("CF-Connecting-IP"))) {
        return reply({ error: "Upload limit reached. Saved notes will retry later." }, 429);
      }
      const bytes = await request.arrayBuffer();
      try {
        if (!validNote(JSON.parse(new TextDecoder().decode(bytes)), id)) throw Error();
      } catch {
        return reply({ error: "Expected a Play Note with two PNG screenshots." }, 400);
      }
      const key = crypto.randomUUID();
      await env.PAYLOADS.put(key, bytes);
      const insert = await sql("INSERT OR IGNORE INTO notes(id,payload,next) VALUES (?,?,unixepoch()+120)", id, key).run();
      if (insert.meta.changes) ctx.waitUntil(deliver(env, { id, payload: key }));
      else await env.PAYLOADS.delete(key);
      row = await lookup();
    }
    if (!row) return reply({}, 404);
    if (!row.receipt) return reply({ queued: true }, 202);
    const githubPath = "feedback/play-notes/" + id;
    return reply({ ok: true, githubPath, commitSha: row.receipt,
      githubUrl: "https://github.com/daveyboyc/villacana-venture/tree/play-notes/" + githubPath });
  },
};
