const assert = require("node:assert/strict");
const { test } = require("node:test");
const {
  envelope,
  tagged,
  supportedPost,
} = require("./inheritance-inventory.cjs");
const { grid } = require("./inheritance-production.cjs");

const expected = {
  hash: "source",
  owner: "post",
  source: "posts.json",
  sourceId: "post",
  region: "elena",
  support: true,
  bounds: [0, 1, 0, 1, 3, 1],
};
const actual = { ...expected, visible: true, collision: "ring" };
test("exact owner, hash, bounds, support and collision are all required", () => {
  assert.equal(tagged(expected, [actual]), "inherited");
  for (const [fault, patch] of Object.entries({
    stale: { hash: "edited" },
    owner: { owner: "other" },
    support: { support: false },
    collision: { collision: null },
    bounds: { bounds: [0, 1, 0, 1, 2, 1] },
    hidden: { visible: false },
  }))
    assert.equal(tagged(expected, [{ ...actual, ...patch }]), fault);
  assert.equal(tagged(expected, [{ ...actual, region: "eva" }]), "owner");
  assert.equal(supportedPost({ supportGap: null }), false);
  assert.equal(supportedPost({ supportGap: 0.004 }), false);
  assert.equal(supportedPost({ supportGap: -0.002 }), true);
});
test("equal totals cannot hide a lost part and duplicate in another world", () => {
  const observations = [
    { ...actual, id: "a" },
    { ...actual, id: "a", region: "eva" },
  ];
  assert.deepEqual(
    ["a", "b"].map((id) =>
      tagged(
        expected,
        observations.filter((o) => o.id === id),
      ),
    ),
    ["duplicate", "missing"],
  );
});
test("a different datum or an overlapping mesh cannot supply proof of ownership", () => {
  const cell = -grid.z * grid.width - grid.x;
  const world = (span) => ({ cells: { [cell]: span } });
  assert.equal(envelope(expected.bounds, [world(null)]), "empty");
  assert.equal(
    envelope(expected.bounds, [world([3, 4]), world([-3, -2])]),
    "short",
  );
  assert.equal(envelope(expected.bounds, [world([-3, -1])]), "unknown");
  assert.equal(envelope([-400, 0, 0, 1, 1, 1], [world(null)]), "outside");
});
