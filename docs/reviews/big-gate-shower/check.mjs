// Run against Vite. Optional second argument is a separate Vite root on main.
import assert from "node:assert/strict";
import { chromium } from "playwright";

const browser = await chromium.launch({
  executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE,
  args: [
    "--use-gl=angle",
    "--use-angle=gl-egl",
    "--ignore-gpu-blocklist",
    "--disable-gpu-watchdog",
  ],
});
try {
  const [candidate, baseline] = process.argv.slice(2);
  const errors = [];
  let before;
  for (const origin of [baseline, candidate].filter(Boolean)) {
    const page = await browser.newPage({
      viewport: { width: 390, height: 700 },
      hasTouch: true,
      isMobile: true,
    });
    page.on("pageerror", (e) => errors.push(e.message));
    page.setDefaultTimeout(600000);
    await page.goto(
      new URL(
        "/afterlight?cam=P2E&pose=-9,126,137,-9&q=performance&t=midday",
        origin,
      ).href,
      { waitUntil: "domcontentloaded" },
    );
    await page.waitForFunction(() => window.__pilot?.frames > 2);
    const grid = await page.evaluate(sample);
    if (origin === candidate) {
      if (before) assert.deepEqual(grid, before);
      console.log(await page.evaluate(verify));
      console.log(await page.evaluate(walk));
    } else before = grid;
    await page.close();
  }
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}

function sample() {
  const { world } = window.__pilot,
    data = [];
  for (let x = -11; x <= 1; x += 0.125)
    for (let z = 123; z <= 139; z += 0.125)
      data.push([
        +world.walkable(x, z),
        +world.onBase(x, z),
        world.groundY(x, z),
      ]);
  return data;
}

async function verify() {
  const { scene, world, player, updateSections } = window.__pilot;
  const { beachGate } = await import("/src/seafront-fence.ts");
  const { hedge } = await import("/data/main_pool_lawn.json");
  const { Raycaster, Vector3 } = await import(
    "/node_modules/three/build/three.module.js"
  );
  const fail = (ok, msg) => {
    if (!ok) throw Error(msg);
  };
  const shower = scene.getObjectByName(hedge.id);
  const [x, z] = hedge.shower;
  fail(
    shower &&
      shower.position.x === x &&
      shower.position.z === z &&
      Math.abs((shower.rotation.y * 180) / Math.PI - hedge.showerFacing) < 1e-6,
    "Base transform",
  );
  const ray = new Raycaster(),
    samples = [];
  for (const [u, v, active] of [
    [-9, 126, true],
    [-6.7, 132, false],
  ]) {
    fail(world.walkable(u, v) && world.onBase(u, v) === active, "entry");
    player.teleport(u, v, 135, -8);
    updateSections(true);
    scene.updateMatrixWorld(true);
    const visible = [];
    scene.traverseVisible((o) => {
      if (o.isMesh && o.material.visible !== false) visible.push(o);
    });
    const panel = shower.getObjectByName("lawn-shower-panel");
    const pipe = shower.getObjectByName("lawn-shower");
    fail(visible.includes(pipe) && visible.includes(panel), "hidden shower");
    fail(
      visible.includes(scene.getObjectByName("base-walk-ground")) === active,
      "aerial state",
    );
    const wing = scene.getObjectByName("seafront-fence");
    const wall = visible.filter((m) => m.parent === wing);
    const ground = visible.filter((m) =>
      [
        "base-walk-ground",
        "paseo-inland-ground",
        "lawn-flagstone-apron",
        "lawn-pink-paths",
      ].includes(m.name),
    );
    const normal = new Vector3(0, 0, 1).applyQuaternion(shower.quaternion);
    const local = (a, b, c) => shower.localToWorld(new Vector3(a, b, c));
    const hit = (pos, dir, objects) => {
      ray.set(pos, dir);
      const first = ray.intersectObjects(objects, false)[0];
      fail(first, "no surface");
      return first;
    };
    const down = new Vector3(0, -1, 0);
    const crown = hit(local(0, 3, -0.08), down, wall);
    const top = panel.position.y + panel.geometry.parameters.height / 2;
    const bottom = panel.position.y - panel.geometry.parameters.height / 2;
    const levels = [],
      contacts = [];
    for (let i = 0; i <= 16; i++) {
      const a = 0.9 * (i / 16 - 0.5);
      const paving = hit(local(a, 1, 0.02), down, ground);
      const burial = paving.point.y - (shower.position.y + bottom);
      fail(burial >= 0 && burial < 0.1, "panel foot " + burial);
      levels.push(burial);
      for (const b of [0.18, top - 0.01]) {
        const back = hit(local(a, b, 0.2), normal.clone().negate(), wall);
        fail(
          back.object === crown.object &&
            back.distance <= 0.22 &&
            back.distance > 0.18,
          "panel backing",
        );
        contacts.push(0.22 - back.distance);
      }
    }
    pipe.geometry.computeBoundingBox();
    fail(
      Math.abs(
        shower.position.y +
          pipe.geometry.boundingBox.max.y -
          crown.point.y -
          0.2375,
      ) < 0.001,
      "cap",
    );
    fail(
      !world.walkable(...beachGate.at) && !world.walkable(x, z),
      "gate/wing opened",
    );
    samples.push({
      active,
      cap: crown.point.y,
      foot: [Math.min(...levels), Math.max(...levels)],
      wall: [Math.min(...contacts), Math.max(...contacts)],
    });
  }
  return samples;
}
async function walk() {
  const { world, player: p, pipeline, updateSections } = window.__pilot;
  const {
    beachGate: {
      at: [gx, gz],
      along: [ax, az],
    },
  } = await import("/src/seafront-fence.ts");
  const frame = () => new Promise(requestAnimationFrame);
  const stick = document.getElementById("stick"),
    r = stick.getBoundingClientRect();
  function press(phone, down) {
    if (phone) {
      if (!r.width) throw Error("invisible stick");
      const t = new Touch({
        identifier: 17,
        target: stick,
        clientX: r.x + r.width / 2,
        clientY: r.y + r.height * 0.1,
      });
      stick.dispatchEvent(
        new TouchEvent(down ? "touchstart" : "touchend", {
          bubbles: true,
          cancelable: true,
          changedTouches: [t],
          touches: down ? [t] : [],
        }),
      );
    } else
      window.dispatchEvent(
        new KeyboardEvent(down ? "keydown" : "keyup", {
          key: "w",
          code: "KeyW",
          bubbles: true,
        }),
      );
  }
  const render = pipeline.render,
    records = [];
  // Keep the real controls, frame loop, grade and collisions during steps.
  pipeline.render = () => {};
  try {
    for (const phone of [true, false]) {
      for (const side of [-1, 1]) {
        const at = (d) => [gx - az * d * side, gz + ax * d * side];
        const origin = side < 0 ? [-9, 126] : at(1.4);
        if (!world.walkable(...origin)) throw Error("invalid start " + origin);
        p.teleport(...origin, 0, 0);
        updateSections(true);
        const way = side < 0 ? [[-6.7, 129.4], at(1.7)] : [];
        for (const [x, z] of [...way, [gx, gz], ...way.reverse(), origin]) {
          press(phone, true);
          let n = 0;
          try {
            do {
              p.yaw = Math.atan2(x - p.x, p.z - z);
              await frame();
              if (
                !world.walkable(p.x, p.z) ||
                (p.z - gz) * ax * side - (p.x - gx) * az * side < 0.439
              )
                throw Error("gate crossed or illegal step " + [p.x, p.z]);
              if (++n > 400) throw Error("stalled " + [p.x, p.z, x, z]);
            } while (x === gx ? n < 105 : Math.hypot(p.x - x, p.z - z) > 0.17);
          } finally {
            press(phone, false);
          }
          if (x === gx && Math.hypot(p.x - gx, p.z - gz) > 0.68)
            throw Error("premature stop " + [p.x, p.z]);
          records.push([phone, side, p.x, p.z, world.onBase(p.x, p.z)]);
        }
      }
    }
  } finally {
    pipeline.render = render;
  }
  return records;
}
