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

// Collapse repeated contacts in the log only, after comparing and applying
// exceptions per exact pair. Keep every individual key in the artifact.
export function diagnostics(faults) {
  const groups = new Map();
  for (const [id, why] of Object.entries(faults)) {
    const pair = /^(\S+ overlap )([^@]+)@.* \+ ([^@]+)@/.exec(id);
    const key = pair ? pair[1] + pair[2] + " + " + pair[3] : id;
    if (!groups.has(key)) groups.set(key, { id, why, count: 0 });
    groups.get(key).count++;
  }
  return [...groups.values()].map(({ id, why, count }) =>
    count === 1 ? id + " " + why : count + " contacts, e.g. " + id + " " + why,
  );
}
