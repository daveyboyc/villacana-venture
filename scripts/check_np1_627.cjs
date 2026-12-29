// Survey #627. Run against Vite with PILOT_BASE=http://127.0.0.1:4627 node scripts/check_np1_627.cjs /tmp/np1
// Expected results describe the simulation only. Revisit them if evidence changes access.
const { chromium } = require("playwright");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const out = process.argv[2];
assert(out, "Pass an output directory for the captures and reports");
const base = process.env.PILOT_BASE || "http://127.0.0.1:4627";
const np6 = [-162.35, 22.56], west = [-171.4514, 27.2117], deck = [-183.1, 24.6], lawn = [-170, 21.5];
// Endpoints from NP1/plan.ts stairFrame and notchFrame, and #605 neighbour controls.
const routes = [
  ["main", np6, [-164.0694, 26.1912], "stairs"],
  ["west", west, [-170.3746, 28.8971], "stairs"],
  ["lawn", lawn, [-169, 19], "level"],
  ["gateway", [-161, 25.4], [-164.26, 19.21], "level"],
  ["NP6-pier", np6, [-164, 25], "stop"],
  ["curved-wall", [-165, 24], [-165, 25], "stop"],
  ["west-wall", [-170, 26.5], [-170, 27.5], "stop"],
  ["east-door", [-164.0304, 29.6486], [-163.49, 30.49], "stop"],
  ["west-door", [-167.6086, 31.9111], [-167.08, 32.76], "stop"],
  ["water", deck, [-176.66, 20.09], "stop"],
];
const views = {
  NP6: [...np6, 170, -8], H8: [...deck, 78, -7], H17: [...lawn, 278, -12],
  "main-foot": [...np6, 205, -21], "main-raised": [-164.5054, 27.0912, 25.85, -35],
  "west-foot": [...west, 147.42, -38], "west-raised": [-169.8363, 29.7398, -32.58, -35],
  "main-low": [-163.1975, 24.3913, 205.85, -27], "west-low": [...west, 147.42, -27],
};

async function replay(page, touch, errors) {
  const mode = touch ? "touch" : "keyboard";
  const viewport = touch ? {width: 320, height: 520} : {width: 384, height: 216};
  console.error(mode, viewport);
  await page.setViewportSize(viewport);
  const drawAll = process.env.DRAW_EVERY_FRAME === "1";
  const { walks, shots } = await page.evaluate(async ({ touch, routes, views, drawAll }) => {
    const { camera, player, world, pipeline, store } = window.__pilot;
    const time = document.getElementById("s-time");
    time.value = "midday";
    time.dispatchEvent(new Event("change"));
    const round = n => +n.toFixed(4);
    const degrees = r => round(r * 180 / Math.PI);
    const frame = () => new Promise(resolve => requestAnimationFrame(resolve));
    const pose = () => ({
      xyz: camera.position.toArray().map(round), yaw: degrees(-camera.rotation.y), pitch: degrees(camera.rotation.x),
      fov: camera.fov, ground: round(world.groundY(player.x, player.z)), surface: world.surfaceAt(player.x, player.z),
    });
    const position = () => [player.x, player.z];
    const distance = ([a,b], [x,z]) => Math.hypot(a-x,b-z);
    const heading = ([a,b], [x,z]) => Math.atan2(x-a,b-z);
    const stick = document.getElementById("stick");
    function input(forward, press) {
      if (!touch) {
        window.dispatchEvent(new KeyboardEvent(press ? "keydown" : "keyup", { code: forward ? "KeyW" : "KeyS" }));
        return;
      }
      const r = stick.getBoundingClientRect();
      if (!r.width) throw Error("Thumbstick unavailable");
      const point = new Touch({ identifier: 1, target: stick, clientX: r.x + r.width / 2,
        clientY: r.y + r.height * (forward ? .06 : .94) });
      stick.dispatchEvent(new TouchEvent(press ? "touchstart" : "touchend", {
        bubbles: true, cancelable: true, changedTouches: [point], touches: press ? [point] : [],
      }));
    }
    async function leg(target, forward, stop = false) {
      const start = position(), length = distance(start, target);
      const levels = [pose().ground];
      let blocked = 0, frames = 0, contact = false;
      function sample() {
        const p = position();
        if (!world.walkable(...p)) blocked++;
        const h = round(world.groundY(...p));
        if (levels.at(-1) !== h) levels.push(h);
        return p;
      }
      player.yaw = forward ? heading(start, target) : heading(target, start);
      input(forward, true);
      try {
        while (++frames < 900) {
          await frame();
          const p = sample();
          const progress = ((p[0]-start[0])*(target[0]-start[0]) + (p[1]-start[1])*(target[1]-start[1])) / length;
          // One collision substep ahead. Hold input until movement actually slows at the obstruction.
          if (stop && player.speed < 1.5 && !world.walkable(p[0]+.08*Math.sin(player.yaw), p[1]-.08*Math.cos(player.yaw))) {
            contact = true;
            break;
          }
          if ((!stop && progress >= length-.12) || progress >= length+.3 || (frames > 3 && player.speed < .005)) break;
        }
      } finally { input(forward, false); }
      for (let i = 0; i < 90 && player.speed > .005; i++) { await frame(); sample(); }
      return { ...pose(), levels, frames, blocked, contact, remaining: round(distance(position(), target)) };
    }
    const walks = {}, shots = {};
    // Save software rendering time during input sampling only. Leave the app's animation loop,
    // input handlers, frame timing, player, collision and camera active throughout each pair.
    const render = pipeline.render;
    if (!drawAll) pipeline.render = () => {};
    try {
      for (const [name, from, to, kind] of routes) {
        player.teleport(...from, degrees(heading(from, to)), -15);
        await frame();
        const start = pose();
        const open = world.walkable(...from), targetOpen = world.walkable(...to);
        const outward = await leg(to, true, kind === "stop");
        const back = await leg(from, false);
        walks[name] = { kind, open, start, to, targetOpen, outward, back };
        console.log("NP1", name, open, targetOpen, outward.remaining, back.remaining, outward.levels.join(","));
      }
    } finally { pipeline.render = render; }

    for (const light of touch ? ["midday"] : ["midday", "golden"]) {
      const select = document.getElementById("s-time");
      select.value = light;
      select.dispatchEvent(new Event("change"));
      for (const [name, [x,z,yaw,pitch]] of Object.entries(views)) {
        const low = name.endsWith("-low");
        if (touch && (!name.includes("-") || low)) continue;
        player.teleport(x,z,yaw,pitch);
        if (low) {
          document.getElementById("btn-crouch").click();
          if (!drawAll) pipeline.render = () => {};
          try {
            const deadline = performance.now() + 600;
            for (let i = 0; i < 4 || performance.now() < deadline; i++) await frame();
          } finally { pipeline.render = render; }
        }
        await frame();
        const jpeg = document.getElementById("view").toDataURL("image/jpeg", .91).split(",")[1];
        shots[name+"-"+light] = { ...pose(), open: world.walkable(x,z), light: store.value.time,
          tier: store.value.quality, jpeg };
        if (low) document.getElementById("btn-crouch").click();
        console.log("NP1", name, light, jpeg.length);
      }
      console.log("NP1", light, "captured");
    }
    return { walks, shots };
  }, { touch, routes, views, drawAll });

  for (const [name, shot] of Object.entries(shots)) {
    const bytes = Buffer.from(shot.jpeg, "base64");
    delete shot.jpeg;
    assert(bytes.length > 4000, "Empty capture " + name);
    fs.writeFileSync(path.join(out, mode+"-"+name+".jpg"), bytes);
  }
  const report = { browser: page.context().browser().version(), viewport, drawAll, walks, shots, errors: [...errors] };
  fs.writeFileSync(path.join(out, mode+".json"), JSON.stringify(report, null, 2)+"\n");
  return report;
}

function check({ walks, shots, errors }) {
  assert.deepEqual(errors, []);
  for (const [name, { kind, open, targetOpen, start, outward, back }] of Object.entries(walks)) {
    assert(open && targetOpen === (kind !== "stop"), name + " endpoints");
    for (const leg of [outward, back]) assert(!leg.blocked && leg.frames < 900, name + " incomplete or blocked sample");
    assert(back.remaining < .25 && back.ground === start.ground, name + " return");
    if (kind === "stop") {
      assert(outward.contact && outward.remaining > .03 && outward.remaining < Math.hypot(start.xyz[0]-walks[name].to[0],
        start.xyz[2]-walks[name].to[1])-.1, name + " expected approach and stop");
    } else {
      assert(outward.remaining < .25, name + " approach");
      const levels = kind === "stairs" ? [0,.15,.3,.45] : [0];
      assert.deepEqual(outward.levels, levels, name + " outward");
      assert.deepEqual(back.levels, levels.reverse(), name + " back");
    }
  }
  for (const [name, shot] of Object.entries(shots)) {
    assert(shot.open && name.endsWith(shot.light) && shot.tier === "performance", name);
  }
}

(async () => {
  fs.mkdirSync(out, {recursive:true});
  const browser = await chromium.launch({
    executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE,
    args: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE ? [] : ["--enable-unsafe-swiftshader"],
  });
  try {
    // Use the same touch-capable browser for both input modes, as on a touchscreen laptop.
    const page = await browser.newPage({ viewport: { width: 384, height: 216 }, hasTouch: true });
    const errors = [];
    page.on("pageerror", e => errors.push(e.message));
    page.on("console", m => {
      if (m.type() === "error" || m.text().includes("Shader Error")) errors.push(m.text());
      if (m.text().startsWith("NP1 ")) console.error(m.text());
    });
    page.on("requestfailed", r => errors.push(r.failure()?.errorText+" "+r.url()));
    page.on("response", r => { if (r.status() >= 400) errors.push(r.status()+" "+r.url()); });
    await page.routeWebSocket("**/*", () => {});
    page.setDefaultTimeout(1200000);
    await page.goto(base + "/afterlight?cam=NP6&q=performance&t=midday&hud=1&autostart=1");
    console.error("NP1 loading");
    await page.waitForFunction(() => !!window.__pilot, undefined, {polling: 100});
    console.error("NP1 ready");
    const keyboard = await replay(page, false, errors);
    const touch = await replay(page, true, errors);
    check(keyboard);
    check(touch);
    console.log("NP1 survey passed on keyboard and emulated touch");
  } finally { await browser.close(); }
})().catch(e => { console.error(e); process.exitCode = 1; });
