export function compare(base, head, exceptions) {
  const current = {},
    existing = {},
    allowed = {};
  const names = new Set(),
    ids = new Map();
  if (!Array.isArray(exceptions)) throw Error("Expected an array of exceptions");
  for (const { name, id, reason } of exceptions) {
    if (![name, id, reason].every((v) => typeof v === "string" && v.trim()) || names.has(name) || ids.has(id))
      throw Error("Every exception needs a unique name, exact fault ID and reason");
    names.add(name);
    ids.set(id, { name, reason });
  }
  for (const [id, why] of Object.entries(head)) {
    if (Object.hasOwn(base, id)) existing[id] = why;
    else if (ids.has(id)) allowed[id] = { why, ...ids.get(id) };
    else current[id] = why;
  }
  return { current, allowed, existing };
}
