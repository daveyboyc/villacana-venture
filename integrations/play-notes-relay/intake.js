// Origin limits cross-site browser requests. It is not authentication. Enforce
// shared quotas atomically in D1 even when requests reach different edge sites.
export async function admit(db, ip) {
  if (!ip) return false;
  const now = Math.floor(Date.now() / 1000);
  const hour = Math.floor(now / 3600);
  const day = Math.floor(hour / 24);
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(hour + "/" + ip));
  const client = btoa(String.fromCharCode(...new Uint8Array(digest)));
  // Never store raw addresses. Charge the individual bucket first so one
  // noisy client cannot consume the whole daily allowance on rejected calls.
  const take = (bucket, expires, limit) => db.prepare(
    "INSERT INTO upload_limits VALUES (?,1,?) ON CONFLICT(bucket) DO UPDATE SET used=used+1 WHERE used<? RETURNING used"
  ).bind(bucket, expires, limit).first();
  return !!await take(client, (hour + 1) * 3600, 20)
    && !!await take("day-" + day, (day + 1) * 86400, 80);
}

export const noteId = /^\d{4}-\d\d-\d\dT\d\d-\d\d-\d\dZ_[a-z0-9-]{1,28}_[a-z0-9]{4}$/;

function png(value) {
  if (typeof value !== "string" || value.length > 12000000 || value.length < 60 ||
      value.length % 4 || !value.startsWith("iVBORw0KGgoAAAANSUhEUg") ||
      !/^[A-Za-z0-9+/]+={0,2}$/.test(value)) return false;
  const header = atob(value.slice(0, 32));
  const size = new DataView(Uint8Array.from(header, c => c.charCodeAt(0)).buffer);
  const pixels = size.getUint32(16) * size.getUint32(20);
  return pixels > 0 && pixels <= 33554432 &&
    atob(value.slice(-24)).endsWith("\x00\x00\x00\x00IEND\xaeB\x60\x82");
}

export function validNote(data, id) {
  const meta = data?.meta;
  const pos = meta?.camera?.position;
  return data?.id === id && meta?.id === id && meta.version === 1 &&
    typeof meta.comment === "string" && meta.comment.trim().length > 0 && meta.comment.length <= 4000 &&
    typeof meta.area?.id === "string" && Array.isArray(pos) && pos.length === 3 && pos.every(Number.isFinite) &&
    JSON.stringify(meta).length <= 128000 && png(data.cleanBase64) && png(data.annotatedBase64);
}
