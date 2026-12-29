import { readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import assert from "node:assert/strict";

// Playwright may substitute this synthetic snapshot for the JSON module.
// Never ship these approvals or change the on-disk register.
export function browserFixture(snapshot) {
  const data = structuredClone(snapshot);
  Object.assign(data.gardens[0], {
    access: "lock",
    classification: "restricted",
    forward: "blocked",
    reverse: "unavailable",
    cause: "Fixture · independently reviewed private garden boundary.",
  });
  Object.assign(
    data.paths.find((p) => p.id === "walk:path-segment:elena-north:1"),
    {
      access: "green",
      classification: "public",
      forward: "passed",
      reverse: "passed",
      finish: "yellow",
      cause: "Fixture · public return verified, refinement pending.",
    },
  );
  for (const [area, finishStatus] of Object.entries({
    elena: "yellow",
    eva: "blue",
    paseo: "green",
  })) {
    Object.assign(
      data.areas.find((a) => a.area === area),
      {
        finishStatus,
        finishCause: "Fixture · full Base parity.",
      },
    );
  }
  return data;
}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(process.argv[1]).href
) {
  const { walking, finishing } = await import("./dashboard.mjs");
  const data = JSON.parse(
    readFileSync("src/coverage-dashboard/snapshot.json", "utf8"),
  );
  const lookup = (id) => data.paths.find((p) => p.id === id);
  assert.equal(data.paths.length, 202);
  assert.equal(new Set(data.paths.map((p) => p.id)).size, data.paths.length);
  assert.equal(data.unplaced.length, 11);
  assert.equal(
    data.paths.filter((p) => p.access === "red").length,
    data.global.blocked,
  );
  assert.equal(lookup("walk:silvia-patricia").access, "red");
  assert.equal(lookup("walk:picasso").access, "orange");
  assert.equal(lookup("walk:mp2-threshold").classification, "restricted");
  assert.equal(lookup("walk:mp2-threshold").access, "unknown");
  assert.equal(lookup("walk:mp2-threshold").returnReplay, "");
  assert.equal(data.gardens.length, 10);
  assert.ok(
    data.gardens.every(
      (p) => p.access === "unknown" && p.classification === "unknown",
    ),
  );
  assert.ok(
    data.areas.every((a) => a.access !== "green" && a.finishStatus !== "green"),
  );
  const boundary = {
    access: "restricted",
    forward: "blocked",
    reverse: "unavailable",
    reviewedBoundary: true,
  };
  assert.equal(walking(boundary), "lock");
  assert.equal(walking({ ...boundary, forward: "boundary-breach" }), "red");
  assert.equal(walking({ ...boundary, reviewedBoundary: false }), "unknown");
  const street = { access: "public", forward: "passed", reverse: "passed" };
  assert.equal(walking(street), "green");
  assert.equal(walking({ ...street, access: "unknown" }), "unknown");
  assert.equal(walking({ ...street, reverse: "untested" }), "unknown");
  assert.equal(walking({ ...street, reverse: "blocked" }), "red");
  const parity = { state: "complete", required: 1, passed: 1 };
  assert.equal(finishing({ parity, finish: "complete" }), "green");
  assert.equal(finishing({ parity, finish: "richer" }), "blue");
  assert.equal(finishing({ parity, finish: "base" }), "yellow");
  assert.equal(finishing({ parity, finish: "unverified" }), "unknown");
  assert.equal(finishing({ parity, finish: "complete" }, true), "red");
  assert.equal(
    finishing({ parity: { ...parity, passed: 0 }, finish: "complete" }),
    "unknown",
  );
  const fixture = browserFixture(data);
  assert.equal(fixture.gardens[0].access, "lock");
  assert.equal(data.gardens[0].access, "unknown");
  console.log("Dashboard evidence and rating checks passed.");
}
