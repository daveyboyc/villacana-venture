const { test } = require("node:test");
const assert = require("node:assert/strict");
const { classify, oneWay, inventory } = require("../../scripts/coverage/walk.cjs");

const p = (x, support = 0) => ({ x, z: 0, floor: 0, support, walkable: true, region: "elena" });
const pass = { trace: [p(0), p(0.2), p(0.4)], reason: "arrived" };
const block = { trace: [p(0), p(0.1), p(0.1)], reason: "stalled" };

test("reports the precise blocked sample and a restricted breach", () => {
  assert.equal(classify(block).outcome, "blocked");
  assert.equal(classify(block).stall.x, 0.1);
  assert.equal(classify(pass, "restricted").outcome, "boundary-breach");
  assert.equal(classify(pass, "public").outcome, "passed");
});

test("a walkable coordinate without a matching rendered support cannot pass", () => {
  for (const support of [null, -0.4, NaN]) {
    const result = classify({ ...pass, trace: [p(0), p(0.2, support), p(0.4)] });
    assert.equal(result.outcome, "unsupported");
    assert.equal(result.unsupported.x, 0.2);
  }
});

test("one-way trap requires a demonstrated stop opposite an arrival", () => {
  assert.ok(oneWay(pass, block));
  assert.ok(oneWay(block, pass));
  assert.equal(oneWay(block, block), false);
  assert.equal(oneWay(pass, { reason: "entry-unavailable" }), false);
  assert.equal(classify({ trace: [], reason: "entry-unavailable" }).outcome, "unavailable");
});

test("detects veiled relocation separately from physical arrival", () => {
  const result = classify({ ...pass, trace: [p(0), { ...p(0.2), moving: true }, p(1.7)] });
  assert.equal(result.outcome, "passable-with-defect");
  assert.deepEqual(result.defects, ["jump", "transition"]);
});

test("preserves unresolved portals, off-network destinations and both directions", () => {
  const points = [[1, 2], [3, 4]];
  const joins = [["elena", "eva"], ["elena", "eva"], ["eva", "jorge"], ["jorge", "coast"],
    ["elena", "coast"]].map(regions => ({ points, regions }));
  const { nodes, edges, destinations } = inventory({ joins, silvia: points, threshold: points, dali: points });
  const ids = new Set(nodes.map(n => n.id));
  const { totals } = require("../../public/path-network.json");
  assert.equal(edges.filter(e => e.kind === "path-segment").length, totals.segments);
  assert.equal(edges.filter(e => e.kind === "path-tunnel").length, totals.tunnelCandidates);
  assert.ok(edges.some(e => !e.bounds && e.unplacedReason && e.access === "unknown"));
  assert.ok(edges.every(e => ids.has(e.from) && ids.has(e.to) &&
    e.forward.outcome === "untested" && e.reverse.outcome === "untested"));
  assert.ok(destinations.some(d => d.kind === "garden-gate" && d.access === "unknown"));
});

test("named replay enables visitor input instead of the frozen photo mode", async () => {
  const { attempt } = require("../../scripts/coverage/walk-browser.cjs");
  const stop = new Error("URL observed");
  const page = {
    async goto(url) {
      const params = new URL(url).searchParams;
      assert.equal(params.get("cam"), "MP2R");
      assert.equal(params.get("hud"), "1");
      assert.equal(params.get("autostart"), "1");
      throw stop;
    },
  };
  await assert.rejects(attempt(page, "http://localhost", {
    id: "walk:eva-gate", regions: ["elena", "eva"], points: [[0, 0], [1, 0]],
  }, false), e => e === stop);
});

test("a stationary trace alone cannot prove a blocked edge or a one-way trap", () => {
  const staticTrace = { trace: [p(0), p(0), p(0)], reason: "stalled" };
  assert.equal(classify(staticTrace).outcome, "inconclusive");
  assert.equal(oneWay(pass, staticTrace), false);
});

test("a long loading veil and repeated frames do not consume the travel budget", async () => {
  const { driveLeg } = require("../../scripts/coverage/walk-browser.cjs");
  const samples = [
    { frame: 20, x: 0, z: 0 },
    ...Array.from({ length: 559 }, () => ({ frame: 21, moving: true, x: 0.1, z: 0 })),
    ...Array.from({ length: 20 }, () => ({ frame: 22, moving: false, x: 0.2, z: 0 })),
    { frame: 23, x: 0.4, z: 0, region: "eva" },
  ];
  let index = 0;
  const events = [];
  global.window = { walkProbe: { sample: () => samples[index++] }, __pilot: { player: { speed: 0 } },
    dispatchEvent: event => events.push(event.type) };
  global.KeyboardEvent = class { constructor(type) { this.type = type; } };
  global.requestAnimationFrame = queueMicrotask;
  try {
    const result = await driveLeg(["KeyW", [0.4, 0], "eva", 550]);
    assert.equal(result.reason, "arrived");
    assert.equal(result.activeFrames, 2);
    assert.deepEqual(result.trace, samples);
    assert.deepEqual(events, ["keydown", "keyup"]);
  } finally {
    delete global.window;
    delete global.KeyboardEvent;
    delete global.requestAnimationFrame;
  }
});

test("support unavailable behind a loading veil is distinct from an active unsupported step", () => {
  const paused = { ...p(0.1, null), moving: true };
  const trace = [p(0), paused, paused, p(0.2)];
  const result = classify({ trace, reason: "arrived" });
  assert.equal(result.outcome, "passable-with-defect");
  assert.deepEqual(result.defects, ["transition"]);
  assert.equal(result.veilSupportUnavailable, 2);
  assert.equal(result.unsupported, undefined);
  assert.deepEqual(result.trace, trace);

  const active = p(0.3, null);
  const mixed = classify({ trace: [...trace, active], reason: "arrived" });
  assert.equal(mixed.outcome, "unsupported");
  assert.equal(mixed.unsupported, active);
  assert.deepEqual(mixed.defects, ["missing-support", "transition"]);
  assert.equal(mixed.veilSupportUnavailable, 2);
});
