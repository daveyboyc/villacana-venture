/** Local metres. Along increases from the first portal, cross is signed from the centre. */
export interface TunnelBay {
  side: number;
  kind: "door" | "window" | "entrance";
  from: number;
  to: number;
}

export interface TunnelEnd {
  rise: number;
  risers: number[];
  rampLength: number;
  /** Positive-cross side of this line is the ramp. */
  split: number;
}

export interface TunnelSpec {
  width: number;
  length: number;
  height: number;
  pattern: "square" | "octagon";
  bays?: TunnelBay[];
  entry?: TunnelEnd;
  exit?: TunnelEnd;
}

export function tunnel(spec: TunnelSpec) {
  const { width, length, height, bays = [], entry, exit } = spec;
  const half = width / 2;
  if (!(width > 0 && length > 0 && height >= 2)) throw Error("Invalid passage dimensions");
  const run = (end?: TunnelEnd) => {
    if (!end) return 0;
    const { rise, risers, split, rampLength } = end;
    if (!(rise > 0 && rampLength > 0 && Math.abs(split) < half && risers[0] === 0) ||
        risers.some((s, i) => i > 0 && !(s > risers[i-1] + 0.04))) throw Error("Invalid tunnel end");
    return Math.max(rampLength, risers[risers.length-1] + 0.04);
  };
  const runExit = run(exit);
  if (run(entry) + runExit > length) throw Error("Overlapping tunnel ends");
  const sides = [-1, 1].map(side => {
    const openings = bays.filter(b => b.side === side).sort((a,b) => a.from - b.from);
    const walls: [number, number][] = [];
    let start = 0;
    for (const { from, to } of openings) {
      if (!(start <= from && from < to && to <= length)) throw Error("Overlapping or misplaced tunnel bay");
      if (from > start) walls.push([start, from]);
      start = to;
    }
    if (start < length) walls.push([start, length]);
    return { side, openings, walls };
  });
  if (bays.some(b => Math.abs(b.side) !== 1)) throw Error("Invalid tunnel side");
  // A level floor is the datum unless the entrance raises it. Mirror the exit
  // in along only so the ramp stays on the specified physical side.
  function floorAt(a: number, c: number) {
    const level = entry?.rise ?? 0;
    const distance = length - a;
    const atExit = exit && distance < runExit;
    const end = atExit ? exit : entry;
    if (!end) return level;
    const s = atExit ? distance : a;
    const top = c > end.split ? Math.min(1, Math.max(0, s / end.rampLength)) * end.rise
      : end.rise * end.risers.filter(r => s >= r).length / end.risers.length;
    return level - end.rise + top;
  }
  return { ...spec, half, sides, floorAt, tileKind: spec.pattern === "octagon" ? 2 : 1 };
}
export type Tunnel = ReturnType<typeof tunnel>;
