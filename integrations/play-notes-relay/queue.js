// Workers Free. Stream screenshots straight into KV. D1 indexes jobs and
// retains only GitHub receipts once the signed-in Mac confirms each commit.
const origin = "https://daveyboyc.github.io";
const headers = {
  "Access-Control-Allow-Origin": origin,
  "Access-Control-Allow-Headers": "Content-Type, X-Play-Notes-Passcode",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Cache-Control": "no-store",
};
const reply = (body, status = 200) => Response.json(body, { status, headers });
const denied = () => reply({ error: "Open your private Play Notes link to pair this device." }, 401);
function matches(value, secret) {
  const enc = new TextEncoder();
  return secret?.length === 64 && value?.length === 64 && /^[0-9a-f]+$/.test(value)
    && crypto.subtle.timingSafeEqual(enc.encode(value), enc.encode(secret));
}
export default {
  async fetch(request, env) {
    const { pathname, searchParams } = new URL(request.url);
    const { method } = request;
    if (request.headers.has("Origin") && request.headers.get("Origin") !== origin) return denied();
    if (method === "OPTIONS") return new Response(null, { status: 204, headers });
    const sql = (query, ...args) => env.DB.prepare(query).bind(...args);
    const id = searchParams.get("id") || "";
    if (pathname === "/jobs") {
      if (!matches(request.headers.get("Authorization")?.replace(/^Bearer /, ""), env.CONSUMER)) return denied();
      if (method === "GET") {
        const job = await sql("UPDATE notes SET next=unixepoch()+120 WHERE id=(SELECT id FROM notes WHERE receipt IS NULL AND next<=unixepoch() ORDER BY next LIMIT 1) RETURNING id,payload").first();
        if (!job) return new Response(null, { status: 204 });
        const stream = await env.PAYLOADS.get(job.payload, "stream");
        if (!stream) return reply({ error: "Awaiting KV replication" }, 503);
        return new Response(stream, { headers: { "X-Note-Id": job.id, "Cache-Control": "no-store" } });
      }
      if (method === "POST" && /^[0-9a-f]{40}$/.test(searchParams.get("sha") || "")) {
        const job = await sql("SELECT payload FROM notes WHERE id=?", id).first();
        if (!job) return reply({}, 404);
        await sql("UPDATE notes SET receipt=?,payload=NULL WHERE id=? AND receipt IS NULL", searchParams.get("sha"), id).run();
        if (job.payload) await env.PAYLOADS.delete(job.payload);
        return reply({ ok: true });
      }
      return reply({}, 400);
    }
    if (!matches(request.headers.get("X-Play-Notes-Passcode"), env.PAIRING)) return denied();
    if (pathname === "/health") return reply({ ok: true, branch: "play-notes", requiresPasscode: true });
    if (pathname !== "/api/notes" || !/^[a-zA-Z0-9_-]{4,100}$/.test(id)) return reply({ error: "Invalid note ID" }, 400);
    const lookup = () => sql("SELECT receipt FROM notes WHERE id=?", id).first();
    let row = await lookup();
    if (!row && method === "POST") {
      const size = Number(request.headers.get("content-length"));
      if (!size || size > 24000000 || !request.body) return reply({ error: "Missing or oversized note" }, 413);
      const key = crypto.randomUUID();
      await env.PAYLOADS.put(key, request.body);
      const insert = await sql("INSERT OR IGNORE INTO notes(id,payload) VALUES (?,?)", id, key).run();
      if (!insert.meta.changes) await env.PAYLOADS.delete(key);
      row = await lookup();
    }
    if (!row) return reply({}, 404);
    if (!row.receipt) return reply({ queued: true }, 202);
    const githubPath = "feedback/play-notes/" + id;
    return reply({ ok: true, githubPath, commitSha: row.receipt,
      githubUrl: "https://github.com/daveyboyc/villacana-venture/tree/play-notes/" + githubPath });
  },
};
