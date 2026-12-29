const confidenceLevels = ["registry", "photographed", "estimated", "inferred", "unknown"] as const;
const accessLevels = ["public", "restricted", "private", "unknown"] as const;

export interface CoveragePart {
  /** Stable across regions, including the component prefix for locally numbered parts. */
  readonly id: string;
  /** Whether the geometry owner must also provide a collision shape for this part. */
  readonly collision: boolean;
}

/** One independently replaceable unit. Keep separately replaceable Details in their own units. */
export interface BaseComponent {
  readonly sourceId: string;
  readonly source: string;
  readonly confidence: typeof confidenceLevels[number];
  readonly evidence: readonly string[];
  readonly access: typeof accessLevels[number];
  readonly parts: readonly CoveragePart[];
}

/** The reviewed Base contract plus a distinct ID for the authored renderer. */
export interface Replacement extends BaseComponent {
  readonly owner: string;
}

export interface CoverageRecord extends BaseComponent {
  readonly mode: "inherited" | "authored";
  readonly owner: string;
}

function checkId(value: string, field: string) {
  if (typeof value !== "string" || !value || value.trim() !== value) {
    throw new Error(`Invalid ${field} in coverage registry`);
  }
}

function byId(a: string, b: string) {
  return a < b ? -1 : a > b ? 1 : 0;
}

// Copy only contract fields. Never let a caller mutate an already validated rendering plan.
function snapshot(component: BaseComponent): BaseComponent {
  const { sourceId, source, confidence, access, parts, evidence } = component;
  checkId(sourceId, "sourceId");
  checkId(source, "source");
  if (!confidenceLevels.includes(confidence) || !accessLevels.includes(access)) {
    throw new Error(`Invalid confidence or access for ${sourceId}`);
  }
  if (!Array.isArray(evidence)) throw new Error(`Missing evidence list for ${sourceId}`);
  for (const name of evidence) checkId(name, "evidence");
  if (!Array.isArray(parts) || !parts.length) throw new Error(`Missing parts for ${sourceId}`);
  const ordered = Array.from(parts, ({ id, collision }: CoveragePart) => {
    checkId(id, "part ID");
    if (typeof collision !== "boolean") throw new Error(`Invalid collision flag for ${id}`);
    return Object.freeze({ id, collision });
  }).sort((a, b) => byId(a.id, b.id));
  return {
    sourceId, source, confidence, access,
    evidence: Object.freeze([...evidence].sort()),
    parts: Object.freeze(ordered),
  };
}

/**
 * Resolve the complete inventory of one loaded scene before attaching any geometry.
 * Aggregate all resident regions first. Rebuild on a scene change, with no global state.
 *
 * Each record dispatches exactly one owner for every part, including its collision if flagged.
 * An unclaimed component uses its Base source ID. A replacement must cover the exact reviewed
 * part set. Dropping an outdated claim restores the entire Base component. Access is descriptive:
 * neither a visible mesh nor the absence of a collider grants standing permission.
 *
 * This validates ownership, not visual equivalence. Check the emitted meshes separately.
 */
export function resolveCoverage(
  components: readonly BaseComponent[],
  replacements: readonly Replacement[] = [],
): readonly CoverageRecord[] {
  const plan = new Map<string, CoverageRecord>();
  const parts = new Set<string>();
  for (const input of components) {
    const base = snapshot(input);
    const owner = base.sourceId;
    if (plan.has(owner)) throw new Error(`Duplicate Base component ${owner}`);
    for (const { id } of base.parts) {
      if (parts.has(id)) throw new Error(`Duplicate Base part ${id}`);
      parts.add(id);
    }
    plan.set(owner, Object.freeze({ ...base, mode: "inherited", owner }));
  }

  const owners = new Set(plan.keys());
  for (const claim of replacements) {
    const { owner } = claim;
    checkId(owner, "owner");
    const expected = snapshot(claim);
    const id = expected.sourceId;
    const base = plan.get(id);
    if (!base) throw new Error(`Unknown replacement source ${id}`);
    if (base.mode === "authored") throw new Error(`Duplicate replacement for ${id}`);
    if (owners.has(owner)) throw new Error(`Duplicate coverage owner ${owner}`);
    if (base.source !== expected.source || base.confidence !== expected.confidence ||
        base.access !== expected.access || base.evidence.length !== expected.evidence.length ||
        base.evidence.some((name, i) => name !== expected.evidence[i]) ||
        base.parts.length !== expected.parts.length || base.parts.some((part, i) =>
          part.id !== expected.parts[i].id || part.collision !== expected.parts[i].collision)) {
      throw new Error(`Incompatible replacement ${owner} for ${id}`);
    }
    owners.add(owner);
    plan.set(id, Object.freeze({ ...base, mode: "authored", owner }));
  }
  return Object.freeze([...plan.values()].sort((a, b) => byId(a.sourceId, b.sourceId)));
}
