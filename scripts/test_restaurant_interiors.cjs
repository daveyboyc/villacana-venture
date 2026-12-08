/**
 * Greybox checks for the two restaurant interiors. Geometry only: no browser.
 * WRITE=1 also refreshes the anchor contract and the annotated floor plan.
 */
const fs = require("fs");
const assert = require("assert");

(async () => {
  const { createServer } = await import("vite");
  const server = await createServer({ server: { middlewareMode: true }, appType: "custom", logLevel: "error" });
  try {
    const mod = await server.ssrLoadModule("/src/restaurant-interiors.ts");
    const geom = await server.ssrLoadModule("/src/geom.ts");
    const levels = await server.ssrLoadModule("/src/pool-levels.ts");
    const clipping = (await import("polygon-clipping")).default;
    const { pointInRing, Solids } = geom;
    const layout = mod.restaurantLayout();
    const contract = mod.restaurantAnchorContract();
    const inside = (ring, p) => pointInRing(p[0], p[1], ring);
    const solid = (parts, p) => parts.some((part) => inside(part.ring, p) && !part.holes.some((h) => inside(h, p)));
    const centroid = (ring) => ring.reduce((s, p) => [s[0] + p[0], s[1] + p[1]], [0, 0]).map((n) => n / ring.length);

    assert.equal(layout.mass.id, "6364501UF1366S_part5");
    assert.equal(layout.wing.id, "6364501UF1366S_part6");
    assert.equal(contract.version, "0.2.0");
    assert.equal(contract.hosts.mass, layout.mass.id);
    assert.ok(!JSON.stringify(contract).includes('"confirmed"'), "fitted sizes must not be marked confirmed");

    const ids = layout.anchors.map((a) => a.id);
    assert.equal(new Set(ids).size, ids.length, "anchor ids must be unique");
    for (const id of ["90miles.bar", "90miles.stage", "90miles.piano", "90miles.entrance", "90miles.balcony", "enriques.bar", "enriques.dining", "enriques.entrance", "enriques.terrace"]) {
      assert.ok(ids.includes(id), `missing anchor ${id}`);
    }
    for (let i = 1; i <= 5; i++) assert.ok(ids.includes(`90miles.table.${i}`), `missing 90miles.table.${i}`);
    for (let i = 1; i <= 4; i++) assert.ok(ids.includes(`enriques.table.${i}`), `missing enriques.table.${i}`);
    for (let i = 1; i <= 8; i++) assert.ok(ids.includes(`enriques.stool.${i}`), `missing enriques.stool.${i}`);
    for (let i = 1; i <= 4; i++) assert.ok(ids.includes(`enriques.pendant.${i}`), `missing enriques.pendant.${i}`);
    for (const anchor of layout.anchors) {
      assert.ok(anchor.confidence === "inferred" || anchor.confidence === "placeholder", anchor.id);
      assert.ok(anchor.size.x > 0 && anchor.size.y > 0 && anchor.size.z > 0, anchor.id);
    }
    for (const venue of layout.venues) {
      const tables = layout.anchors.filter((a) => a.venue === venue.id && a.kind === "table");
      for (let i = 0; i < tables.length; i++) {
        for (let j = i + 1; j < tables.length; j++) {
          assert.ok(!footprintsOverlap(tables[i], tables[j]), `${tables[i].id} overlaps ${tables[j].id}`);
        }
      }
      const edge = [venue.doorEdge[1][0] - venue.doorEdge[0][0], venue.doorEdge[1][1] - venue.doorEdge[0][1]];
      const el = Math.hypot(edge[0], edge[1]) || 1;
      for (const kind of ["entrance", "glazing", "balcony", "terrace"]) {
        const socket = layout.anchors.find((a) => a.venue === venue.id && a.kind === kind);
        if (!socket) continue;
        const width = localX(socket.yaw);
        const align = Math.abs(width[0] * edge[0] + width[1] * edge[1]) / el;
        if (kind === "glazing") {
          const mid = [socket.world.x, socket.world.z];
          const onLine = layout.windows.some((w) => w.venue === venue.id && distToSeg(w.a, w.b, mid) < 0.45);
          assert.ok(onLine, `${socket.id} is not on the balcony window line`);
          continue;
        }
        const onTheRight = venue.id === "90miles" && kind === "balcony";
        if (onTheRight) {
          const inland = venue.frame.z;
          const along = Math.abs(width[0] * inland[0] + width[1] * inland[1]) / (Math.hypot(inland[0], inland[1]) || 1);
          assert.ok(along > 0.98, `${socket.id} should run along the right-hand wall (${along.toFixed(3)})`);
        } else {
          assert.ok(align > 0.98, `${socket.id} width axis is ${align.toFixed(3)} off the entrance`);
        }
      }
      const bar = layout.anchors.find((a) => a.id === `${venue.id}.bar`);
      const doorMid = centroid(venue.doorEdge);
      const towardDoor = [doorMid[0] - bar.world.x, doorMid[1] - bar.world.z];
      const facing = [Math.sin(bar.yaw), -Math.cos(bar.yaw)];
      const face = (facing[0] * towardDoor[0] + facing[1] * towardDoor[1]) / (Math.hypot(towardDoor[0], towardDoor[1]) || 1);
      assert.ok(face > 0.5, `${venue.id} bar should face its entrance (${face.toFixed(2)})`);
      assert.ok(venue.fitted.extentWidth > 15 && venue.fitted.extentDepth > 6, `${venue.id} extent should fill its end of the block`);
      const aspect = venue.id === "90miles" ? 12 / 8 : 17 / 8;
      assert.ok(Math.abs(venue.fitted.width / venue.fitted.depth - aspect) < 0.03, `${venue.id} public room is ${venue.fitted.width.toFixed(2)}×${venue.fitted.depth.toFixed(2)}, not the plan proportion`);
    }
    const rooms = layout.venues.map((v) => [v.room]);
    const shared = clipping.intersection(rooms[0], rooms[1]);
    const sharedArea = shared.reduce((sum, poly) => sum + Math.abs(ringArea(poly[0])), 0);
    assert.ok(sharedArea < 0.05, `the two rooms overlap by ${sharedArea.toFixed(3)} m²`);

    const offsets = layout.windows.map((w) => alongOpen(layout.facade, [(w.a[0] + w.b[0]) / 2, (w.a[1] + w.b[1]) / 2]));
    assert.ok(layout.windows.length >= 4, "the balcony window line is one run, not two short bars");
    assert.ok(Math.max(...offsets) < 0.55, `a window leaves the curved front by ${Math.max(...offsets).toFixed(2)} m`);
    assert.ok(Math.max(...offsets) - Math.min(...offsets) < 0.3, "the window line steps between the two restaurants");
    const headings = layout.windows.map((w) => Math.atan2(w.b[0] - w.a[0], -(w.b[1] - w.a[1])));
    const ordered = layout.windows.map((w, i) => ({ i, along: alongChain(layout.facade, [(w.a[0] + w.b[0]) / 2, (w.a[1] + w.b[1]) / 2]) })).sort((p, q) => p.along - q.along);
    for (let i = 1; i < ordered.length; i++) {
      let jump = Math.abs(headings[ordered[i].i] - headings[ordered[i - 1].i]) % (Math.PI * 2);
      if (jump > Math.PI) jump = Math.PI * 2 - jump;
      assert.ok(jump < 40 * Math.PI / 180, `the window line kinks by ${(jump * 180 / Math.PI).toFixed(0)}°`);
    }
    assert.ok(layout.venues.every((v) => layout.windows.some((w) => w.venue === v.id)), "each restaurant needs the shared window line");
    const canopyArea = layout.canopy.reduce((sum, ring) => sum + Math.abs(ringArea(ring)), 0);
    assert.ok(canopyArea > 70 && canopyArea < 220, `canopy area ${canopyArea.toFixed(0)} m² is not a band over the walkway`);
    assert.equal(layout.canopyDepth, 2.8);
    const canopyOff = Math.max(...layout.canopy.flat().map((p) => alongOpen(layout.facade, p)));
    assert.ok(canopyOff < 3.3, `the canopy spikes ${canopyOff.toFixed(2)} m off the front`);
    const enriqueRoom = layout.venues.find((v) => v.id === "enriques");
    assert.equal(enriqueRoom.nearDoor, null, "Enrique's marked floor has no face onto the car park");
    assert.equal(layout.anchors.find((a) => a.id === "enriques.carpark"), undefined);
    const milesVenue = layout.venues.find((v) => v.id === "90miles");
    assert.ok(milesVenue.hall, "90 Miles needs the entrance hall");
    const hallDoor = centroid(milesVenue.hall.door);
    assert.ok(!solid(layout.mass.parts, hallDoor), "the garden door is still walled");
    assert.ok(inside(milesVenue.room, hallDoor), "the garden door is outside the 90 Miles floor");
    assert.equal(milesVenue.hall.toilets.length, 2, "the hall has two toilet doors");
    for (const toilet of milesVenue.hall.toilets) assert.ok(inside(milesVenue.room, toilet.at), `${toilet.id} is outside the room`);
    const archMid = centroid(milesVenue.hall.arch);
    const archGap = Math.min(...milesVenue.publicRing.map((p, i) => {
      const q = milesVenue.publicRing[(i + 1) % milesVenue.publicRing.length];
      return distToSeg(p, q, archMid);
    }));
    assert.ok(archGap < 0.8, `the dining arch is ${archGap.toFixed(2)} m from the public room`);
    assert.ok(Math.abs(dist(milesVenue.hall.arch[0], milesVenue.hall.arch[1]) - 1.6) < 0.05, "the dining arch is not the inferred 1.6 m opening");
    const hallOnPublic = clipping.intersection([[milesVenue.hall.floor]], [[milesVenue.publicRing]]);
    const hallPublicArea = hallOnPublic.reduce((sum, poly) => sum + Math.abs(ringArea(poly[0])), 0);
    assert.ok(hallPublicArea < 0.05, `the hall floor covers the dining room by ${hallPublicArea.toFixed(3)} m²`);
    const milesDoor = milesVenue.doorEdge;
    assert.ok(dist(centroid(milesDoor), centroid(enriqueRoom.doorEdge)) > 8, "the terrace doors moved");

    const shellBuildings = JSON.parse(fs.readFileSync("public/map/skeleton.json", "utf8")).buildings.filter((b) => b.id.startsWith("6364501UF1366S_"));
    const host = shellBuildings.find((b) => b.id === layout.mass.id);
    for (const venue of layout.venues) {
      assert.ok(dist(venue.doorEdge[0], venue.doorEdge[1]) >= 1.2, `${venue.id} door is under 1.2 m`);
      for (const corner of venue.room) assert.ok(shellGap(host.ring, corner) < 0.04, `${venue.id} leaves the shell by ${shellGap(host.ring, corner).toFixed(2)} m`);
      const at = centroid(venue.room);
      assert.ok(!solid(layout.mass.parts, at), `${venue.id} room is still inside the shell solid`);
      let solidOverlap = 0;
      for (const part of layout.mass.parts) {
        const hit = clipping.intersection([[venue.room]], [[part.ring, ...(part.holes ?? [])]]);
        solidOverlap += hit.reduce((sum, poly) => sum + Math.abs(ringArea(poly[0])), 0);
      }
      assert.ok(solidOverlap < 0.05, `${venue.id} floor still overlaps the shell solid by ${solidOverlap.toFixed(3)} m²`);
      const door = centroid(venue.doorEdge);
      assert.ok(!solid(layout.mass.parts, door), `${venue.id} doorway is still walled`);
      const bar = layout.anchors.find((a) => a.id === `${venue.id}.bar`);
      assert.ok(inside(venue.room, [bar.world.x, bar.world.z]), `${venue.id} bar is outside its room`);
      for (let i = 0; i < venue.room.length; i++) {
        const a = venue.room[i], b = venue.room[(i + 1) % venue.room.length];
        for (const t of [0.25, 0.5, 0.75]) {
          const p = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
          assert.ok(shellGap(host.ring, p) < 0.04, `${venue.id} edge leaves the shell by ${shellGap(host.ring, p).toFixed(2)} m`);
        }
        for (let j = i + 1; j < venue.room.length; j++) {
          const c = venue.room[j], d = venue.room[(j + 1) % venue.room.length];
          if (j === i || (j + 1) % venue.room.length === i || (i + 1) % venue.room.length === j) continue;
          assert.ok(!segmentsCross(a, b, c, d), `${venue.id} floor ring crosses itself`);
        }
      }
      let checkedFixtures = 0;
      for (const kind of ["bar-front", "back-bar", "table", "stool"]) {
        for (const anchor of layout.anchors.filter((a) => a.venue === venue.id && a.kind === kind)) {
          checkedFixtures++;
          const foot = boxRing([anchor.world.x, anchor.world.z], Math.PI - anchor.yaw, anchor.size.x, anchor.size.z);
          const leaked = clipping.difference([[foot]], [[venue.room]]).reduce((sum, poly) => sum + Math.abs(ringArea(poly[0])), 0);
          assert.ok(leaked < 0.01, `${anchor.id} footprint leaves the room by ${leaked.toFixed(3)} m²`);
        }
      }
      assert.ok(checkedFixtures >= 2, `${venue.id} fixture check did not see the bar`);
    }
    let wallsKept = 0;
    for (let i = 0; i < host.ring.length; i++) {
      const a = host.ring[i], b = host.ring[(i + 1) % host.ring.length];
      if (dist(a, b) < 4) continue;
      const mid = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
      const follows = layout.venues.some((v) => v.room.some((p, j) => {
        const q = v.room[(j + 1) % v.room.length];
        const vx = q[0] - p[0], vz = q[1] - p[1];
        let t = ((mid[0] - p[0]) * vx + (mid[1] - p[1]) * vz) / (vx * vx + vz * vz || 1);
        t = Math.max(0, Math.min(1, t));
        return Math.hypot(mid[0] - (p[0] + vx * t), mid[1] - (p[1] + vz * t)) < 0.7;
      }));
      if (!follows) continue;
      const edge = [b[0] - a[0], b[1] - a[1]];
      const el = Math.hypot(edge[0], edge[1]) || 1;
      for (const n of [[-edge[1] / el, edge[0] / el], [edge[1] / el, -edge[0] / el]]) {
        const p = [mid[0] + n[0] * 0.12, mid[1] + n[1] * 0.12];
        if (!inside(host.ring, p)) continue;
        assert.ok(solid(layout.mass.parts, p), `exterior wall removed beside ${mid.map((n) => n.toFixed(1)).join(",")}`);
        wallsKept++;
      }
    }
    assert.ok(wallsKept >= 2, `exterior walls beside the rooms were not kept (${wallsKept})`);
    const terrace = levels.poolTerraceRing;
    const terraceAt = centroid(terrace);
    let terraceSample = inside(terrace, terraceAt) ? terraceAt : null;
    if (!terraceSample) {
      for (let i = 0; i < terrace.length && !terraceSample; i++) {
        const a = terrace[i], b = terrace[(i + 1) % terrace.length];
        const mid = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
        const edge = [b[0] - a[0], b[1] - a[1]];
        const el = Math.hypot(edge[0], edge[1]) || 1;
        for (const n of [[-edge[1] / el, edge[0] / el], [edge[1] / el, -edge[0] / el]]) {
          const p = [mid[0] + n[0] * 1.2, mid[1] + n[1] * 1.2];
          if (inside(terrace, p)) { terraceSample = p; break; }
        }
      }
    }
    assert.ok(terraceSample, "terrace ring has no interior sample");
    const deck = levels.poolGroundY(terraceSample[0], terraceSample[1]);
    const lift = mod.restaurantWalkOffset(terraceSample[0], terraceSample[1]);
    if (deck < -0.05) assert.ok(Math.abs(lift + deck) < 0.05, `terrace offset ${lift} does not cancel deck ${deck}`);
    else assert.equal(lift, 0);
    const step = levels.poolAccess[1].points[0];
    assert.equal(mod.restaurantWalkOffset(step[0], step[1]), 0, "Enrique steps keep their own height");

    const overlap = clipping.intersection(
      layout.floors.map((f) => [f.ring]),
      [levels.poolTerraceRing],
    );
    const overlapArea = overlap.reduce((sum, poly) => sum + Math.abs(ringArea(poly[0])), 0);
    assert.ok(overlapArea < 0.05, `room floors overlap the terrace by ${overlapArea.toFixed(3)} m²`);

    const gap = Math.min(ringGap(layout.venues[0].room, layout.venues[1].room), ringGap(layout.venues[1].room, layout.venues[0].room));
    assert.ok(gap > 0.25 && gap < 0.5, `shared wall gap is ${gap.toFixed(2)} m, expected the 0.35 m shell wall`);

    const blocking = shellBuildings.filter((b) => b.id !== layout.mass.id && b.id !== layout.wing.id && b.id !== "6364501UF1366S_part4");
    const wallParts = [...layout.mass.parts, ...(layout.wing ? layout.wing.parts : []), ...blocking.map((b) => ({ ring: b.ring, holes: b.holes ?? [] }))];
    const rings = [...wallParts.map((p) => p.ring), ...mod.restaurantFixtureRings()];
    const holes = Object.fromEntries(wallParts.map((p, i) => [i, p.holes]));
    const solids = new Solids(rings, {}, holes);
    for (const venue of layout.venues) {
      const door = centroid(venue.doorEdge);
      const bar = layout.anchors.find((a) => a.id === `${venue.id}.bar`);
      const out = outward(venue.room, venue.doorEdge[0], venue.doorEdge[1]);
      const facing = [Math.sin(bar.yaw), -Math.cos(bar.yaw)];
      const outside = [door[0] + out[0] * 0.7, door[1] + out[1] * 0.7];
      const insideDoor = [door[0] - out[0] * 0.7, door[1] - out[1] * 0.7];
      const goal = [bar.world.x + facing[0] * (bar.size.z / 2 + 0.85), bar.world.z + facing[1] * (bar.size.z / 2 + 0.85)];
      for (const [name, p] of [["outside", outside], ["inside", insideDoor], ["bar", goal]]) {
        const hit = solids.resolve(p[0], p[1], 0.42);
        const moved = Math.hypot(hit.x - p[0], hit.z - p[1]);
        assert.ok(moved < 0.15, `${venue.id} ${name} is blocked (shoved ${moved.toFixed(2)} m)`);
      }
      let p = insideDoor;
      let reached = false;
      for (let step = 0; step < 48; step++) {
        if (dist(p, goal) < 0.6) { reached = true; break; }
        const n = dist(p, goal) || 1;
        const next = [p[0] + (goal[0] - p[0]) / n * 0.35, p[1] + (goal[1] - p[1]) / n * 0.35];
        const hit = solids.resolve(next[0], next[1], 0.42);
        if (dist([hit.x, hit.z], goal) > dist(p, goal) + 0.05 && dist([hit.x, hit.z], p) < 0.05) break;
        p = [hit.x, hit.z];
      }
      assert.ok(reached, `${venue.id} cannot reach the bar (stopped ${dist(p, goal).toFixed(2)} m away)`);
    }

    assert.ok(!solid(layout.wing.parts, centroid(layout.venues[1].doorEdge)), "Enrique door is blocked by the glazed wing");

    const miles = layout.venues[0];
    const barRing = boxRing(miles.bar.at, miles.bar.yaw, miles.bar.size[0], miles.bar.size[2]);
    const stageHit = clipping.intersection([miles.stage.ring], [barRing]);
    const stageArea = stageHit.reduce((sum, poly) => sum + Math.abs(ringArea(poly[0])), 0);
    assert.ok(stageArea < 0.01, `stage overlaps the bar by ${stageArea.toFixed(3)} m²`);
    assert.ok(Math.abs(miles.fitted.bar / miles.fitted.width - 8 / 12) < 0.03, "90 Miles bar should be two thirds of the far wall");
    assert.ok(Math.abs(miles.stage.size[0] / miles.fitted.width - 3 / 12) < 0.03, "90 Miles stage should be a quarter of the width");
    const stageAnchor = layout.anchors.find((a) => a.id === "90miles.stage");
    const milesBar = layout.anchors.find((a) => a.id === "90miles.bar");
    assert.ok(stageAnchor.local.x < milesBar.local.x - 1, "stage should sit left of the bar");
    const enriqueFit = layout.venues[1].fitted;
    assert.ok(Math.abs(enriqueFit.dining / enriqueFit.width - 5 / 17) < 0.03, "dining room should keep a 5 m share of the 17 m plan");
    assert.ok(Math.abs(enriqueFit.bar / (enriqueFit.width - enriqueFit.dining) - 7.5 / 12) < 0.03, "Enrique bar should stay 7.5 m of the 12 m bar room");
    const piano = layout.anchors.find((a) => a.id === "90miles.piano");
    assert.equal(piano.world.y, miles.stage.size[1], "piano floor contact should be the stage top");
    assert.equal(piano.local.y, piano.world.y, "piano local height should match the stage top");

    const dining = layout.anchors.find((a) => a.id === "enriques.dining");
    const enrique = layout.venues[1];
    const axis = localX(dining.yaw);
    const partitions = mod.restaurantFixtureRings().filter((ring) => {
      if (!inside(enrique.room, centroid(ring))) return false;
      const lens = ring.map((p, i) => dist(p, ring[(i + 1) % ring.length]));
      return Math.min(...lens) < 0.2 && Math.max(...lens) > 2;
    });
    assert.ok(partitions.length >= 1, "Enrique partition is missing");
    for (const ring of partitions) {
      const c = centroid(ring);
      const along = (c[0] - dining.world.x) * axis[0] + (c[1] - dining.world.z) * axis[1];
      assert.ok(Math.abs(Math.abs(along) - dining.size.x / 2) < 0.12, `partition is ${along.toFixed(2)} m from the dining centre`);
    }

    const terrain = await server.ssrLoadModule("/src/terrain.ts");
    const yBase = terrain.siteY(layout.hostBase[0], layout.hostBase[1]);
    for (const venue of layout.venues) {
      const c = centroid(venue.room);
      const ground = terrain.siteY(c[0], c[1]) + mod.restaurantWalkOffset(c[0], c[1]);
      assert.ok(Math.abs(ground - yBase) < 0.02, `${venue.id} walk height is ${(ground - yBase).toFixed(3)} m off the floor`);
    }
    const middle = JSON.parse(fs.readFileSync("public/map/skeleton.json", "utf8")).pools.find((p) => p.id === "middle");
    const middleAt = centroid(middle.ring);
    const middleCentre = { x: middleAt[0], z: middleAt[1] };
    const hostDist = dist(layout.hostBase, middleAt);
    const span = 85;
    assert.ok(hostDist > span, `host should sit outside the middle-pool building cutoff (dist ${hostDist.toFixed(1)})`);
    const enriqueClips = layout.venues[1].floor.some(([x, z]) => Math.abs(x - middleCentre.x) < span + 2 && Math.abs(z - middleCentre.z) < span + 2);
    assert.ok(enriqueClips, "Enrique's floor should clip the middle-pool ground sheet");
    assert.equal(mod.restaurantInView([{ id: layout.mass.id }]), true);
    assert.equal(mod.restaurantInView([]), false);
    assert.equal(mod.restaurantFloorHoles(middleCentre, span, false).length, 0, "a clipped floor must not open a hole when the host is outside the view");
    assert.ok(mod.restaurantFloorHoles(middleCentre, span, true).length >= 1, "the same corner is cut when the host is drawn");

    const stageC = centroid(miles.stage.ring);
    const stageGround = terrain.siteY(stageC[0], stageC[1]) + mod.restaurantWalkOffset(stageC[0], stageC[1]);
    assert.ok(Math.abs(stageGround - (yBase + miles.stage.size[1])) < 0.02, "stage walk height should sit on the platform");

    if (process.env.WRITE === "1") {
      fs.mkdirSync("docs/reviews/restaurant-interiors", { recursive: true });
      fs.writeFileSync("data/restaurant_anchor_contract.json", JSON.stringify(contract, null, 2) + "\n");
      fs.writeFileSync("docs/reviews/restaurant-interiors/floorplan.svg", mod.restaurantFloorplanSvg());
    }
    const fitted = layout.venues.map((v) => `${v.name} ${v.fitted.width.toFixed(2)}×${v.fitted.depth.toFixed(2)} m ${Math.abs(ringArea(v.room)).toFixed(0)} m² bar ${v.fitted.bar.toFixed(2)} m`).join("; ");
    console.log(`restaurant interiors ok — ${fitted}`);
    console.log(`anchors ${ids.length}; wing parts ${layout.wing.parts.length}; mass parts ${layout.mass.parts.length}`);
  } finally {
    await server.close();
  }
})().catch((error) => {
  console.error(error);
  process.exit(1);
});

function dist(a, b) {
  return Math.hypot(a[0] - b[0], a[1] - b[1]);
}
function distToSeg(a, b, p) {
  const vx = b[0] - a[0], vz = b[1] - a[1];
  let t = ((p[0] - a[0]) * vx + (p[1] - a[1]) * vz) / (vx * vx + vz * vz || 1);
  t = Math.max(0, Math.min(1, t));
  return Math.hypot(p[0] - (a[0] + vx * t), p[1] - (a[1] + vz * t));
}
function alongChain(chain, p) {
  let walked = 0;
  let best = { along: 0, d: Infinity };
  for (let i = 0; i < chain.length - 1; i++) {
    const a = chain[i], b = chain[i + 1];
    const vx = b[0] - a[0], vz = b[1] - a[1], l2 = vx * vx + vz * vz || 1;
    const t = Math.max(0, Math.min(1, ((p[0] - a[0]) * vx + (p[1] - a[1]) * vz) / l2));
    const d = Math.hypot(p[0] - (a[0] + vx * t), p[1] - (a[1] + vz * t));
    if (d < best.d) best = { along: walked + Math.hypot(vx, vz) * t, d };
    walked += Math.hypot(vx, vz);
  }
  return best.along;
}
function alongOpen(chain, p) {
  let best = Infinity;
  for (let i = 0; i < chain.length - 1; i++) best = Math.min(best, distToSeg(chain[i], chain[i + 1], p));
  return best;
}
function localX(yaw) {
  return [-Math.cos(yaw), -Math.sin(yaw)];
}
function localZ(yaw) {
  return [Math.sin(yaw), -Math.cos(yaw)];
}
function shellGap(ring, p) {
  let contained = false;
  for (let i = 0; i < ring.length; i++) {
    const [x1, z1] = ring[i], [x2, z2] = ring[(i + 1) % ring.length];
    if ((z1 > p[1]) !== (z2 > p[1]) && p[0] < ((x2 - x1) * (p[1] - z1)) / (z2 - z1 || 1e-12) + x1) contained = !contained;
  }
  if (contained) return 0;
  let best = Infinity;
  for (let i = 0; i < ring.length; i++) {
    const a = ring[i], b = ring[(i + 1) % ring.length];
    const vx = b[0] - a[0], vz = b[1] - a[1];
    let t = ((p[0] - a[0]) * vx + (p[1] - a[1]) * vz) / (vx * vx + vz * vz || 1);
    t = Math.max(0, Math.min(1, t));
    best = Math.min(best, Math.hypot(p[0] - (a[0] + vx * t), p[1] - (a[1] + vz * t)));
  }
  return best;
}
function ringGap(a, b) {
  let best = Infinity;
  for (const p of a) {
    for (let i = 0; i < b.length; i++) {
      const q = b[i], r = b[(i + 1) % b.length];
      const vx = r[0] - q[0], vz = r[1] - q[1];
      let t = ((p[0] - q[0]) * vx + (p[1] - q[1]) * vz) / (vx * vx + vz * vz || 1);
      t = Math.max(0, Math.min(1, t));
      best = Math.min(best, Math.hypot(p[0] - (q[0] + vx * t), p[1] - (q[1] + vz * t)));
    }
  }
  return best;
}
function segmentsCross(a, b, c, d) {
  const side = (p, q, r) => (q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0]);
  const d1 = side(a, b, c), d2 = side(a, b, d), d3 = side(c, d, a), d4 = side(c, d, b);
  return d1 * d2 < 0 && d3 * d4 < 0;
}
function boxRing(at, yaw, sx, sz) {
  const c = (x, z) => [at[0] + Math.cos(yaw) * x + Math.sin(yaw) * z, at[1] - Math.sin(yaw) * x + Math.cos(yaw) * z];
  return [c(-sx / 2, -sz / 2), c(sx / 2, -sz / 2), c(sx / 2, sz / 2), c(-sx / 2, sz / 2)];
}
function footprintsOverlap(a, b) {
  const dx = b.world.x - a.world.x, dz = b.world.z - a.world.z;
  const x = localX(a.yaw), z = localZ(a.yaw);
  const lx = Math.abs(dx * x[0] + dz * x[1]);
  const lz = Math.abs(dx * z[0] + dz * z[1]);
  return lx < (a.size.x + b.size.x) / 2 - 0.001 && lz < (a.size.z + b.size.z) / 2 - 0.001;
}
function ringArea(ring) {
  let a = 0;
  for (let i = 0; i < ring.length; i++) {
    const p = ring[i], q = ring[(i + 1) % ring.length];
    a += p[0] * q[1] - q[0] * p[1];
  }
  return a / 2;
}
function outward(room, a, b) {
  const e = [b[0] - a[0], b[1] - a[1]];
  const n = Math.hypot(e[0], e[1]) || 1;
  let nx = -e[1] / n, nz = e[0] / n;
  const m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  let c = false;
  const x = m[0] + nx * 0.2, z = m[1] + nz * 0.2;
  for (let i = 0; i < room.length; i++) {
    const [x1, z1] = room[i], [x2, z2] = room[(i + 1) % room.length];
    if ((z1 > z) !== (z2 > z) && x < ((x2 - x1) * (z - z1)) / (z2 - z1 || 1e-12) + x1) c = !c;
  }
  return c ? [-nx, -nz] : [nx, nz];
}
