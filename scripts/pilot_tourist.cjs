// Run against the pilot Vite server. See docs/reviews/pilot/H1/TOURIST.md.
const fs = require("node:fs");
const assert = require("node:assert/strict");
const path = require("node:path");
const { chromium } = require("playwright");
const { touristRoute } = require("./pilot_tourist_route.cjs");

// A diagnostic pass reads the actual visible surface, not the pixel at a
// presumed projected point (which might be a tree or a completely different floor).
async function installMeter() {
  const { makePass, makeRT, runPass } = await import("/src/pilot/render/post/fullscreen.ts");
  const { north } = await import("/src/pilot/scene/poolPlan.ts");
  const { G } = await import("/src/pilot/render/globals.ts");
  const { scene, world, camera, pipeline, store } = window.__pilot;
  const { renderer, sceneRT, width, height } = pipeline;
  const gl = renderer.getContext();
  const sky = scene.children.find(o => o.renderOrder === -1000);
  const target = makeRT(width, height);
  const pixels = new Float32Array(width * height * 4);
  // Use the same frame as the gate lighting in materials/common.ts.
  // Signed offsets point west. Reject elevated or hidden surfaces.
  const meter = makePass(`
    varying vec2 vUv;
    uniform sampler2D depthMap, hdr, normalMap, iris;
    uniform mat4 invProjection, worldMatrix;
    void main() {
      vec4 p = invProjection * vec4(vUv*2.-1.,texture2D(depthMap,vUv).r*2.-1.,1.);
      vec3 pos = (worldMatrix * (p/p.w)).xyz;
      vec2 axis = normalize(vec2(19.67,33.76));
      vec2 delta = pos.xz-vec2(-164.75,18.93);
      float s = dot(delta,axis);
      float c = dot(delta,vec2(-axis.y,axis.x));
      float y = dot(texture2D(hdr,vUv).rgb,vec3(.2126,.7152,.0722));
      gl_FragColor = vec4(abs(pos.y)<.025 ? s : -100., c, y, texture2D(normalMap,vUv).a);
      if (gl_FragCoord.x<1. && gl_FragCoord.y<1.) gl_FragColor = texture2D(iris,vec2(.5));
    }`, {
    depthMap: { value: sceneRT.depthTexture }, hdr: { value: sceneRT.textures[0] },
    normalMap: { value: sceneRT.textures[1] }, iris: { value: null },
    invProjection: { value: camera.projectionMatrixInverse }, worldMatrix: { value: camera.matrixWorld },
  });
  // Project the depth-buffer samples onto the model pool-link from the fork.
  // Same origin as the lane meter, rotated into the westward sightline.
  const length = Math.hypot(3.85,.77);
  const ux = -3.85/length, uz = .77/length;
  const laneLength = Math.hypot(19.67,33.76);
  const a = (ux*19.67+uz*33.76)/laneLength;
  const b = (-ux*33.76+uz*19.67)/laneLength;
  const median = xs => xs.sort((a,b) => a-b)[Math.floor(xs.length/2)];
  window.__meter = row => {
    G.uTime.value = row.time;
    sky.position.copy(camera.position);
    world.motes.group.visible = store.value.shafts;
    world.motes.bind(pipeline.sun, height / (2 * Math.tan(camera.fov * Math.PI / 360)));
    pipeline.render(scene, camera, { time: row.time, dt: row.dt });
    meter.uniforms.iris.value = pipeline.exposure.texture;
    runPass(renderer, meter, target);
    gl.readPixels(0, 0, width, height, gl.RGBA, gl.FLOAT, pixels);
    renderer.setRenderTarget(null);
    if (gl.isContextLost() || gl.getError() || !(pixels[0] > 0)) throw Error("Ground meter read failed");
    row.exposure = pixels[0];
    const bins = new Map();
    function sample(id, i) {
      if (!bins.has(id)) bins.set(id, { light: [], sun: [] });
      const bin = bins.get(id);
      bin.light.push(pixels[i+2]);
      bin.sun.push(pixels[i+3]);
    }
    for (let i = 4; i < pixels.length; i += 4) {
      const s = pixels[i], c = pixels[i+1];
      const d = a*s+b*c;
      if (d >= -.125 && d <= 6.875 && Math.abs(a*c-b*s) <= .22)
        sample("link"+(Math.round(d*4)/4).toFixed(2), i);
      if (s < .875 || s > 8.125 || Math.abs(c) > 1.36) continue;
      const lid = Math.abs(s-4.20)<.18 && Math.abs(c+1.113)<.18 ? "far"
        : Math.abs(s-7.674)<.12 && Math.abs(c+.851)<.12 ? "near" : null;
      if (!lid && (Math.abs(c) < .1 || Math.abs(c) > .55)) continue;
      const id = lid || (c < 0 ? "E" : "W") + (Math.round(s*4)/4).toFixed(2);
      sample(id, i);
    }
    row.patches = {};
    for (const [id, b] of bins) {
      if (b.light.length >= 8)
        row.patches[id] = { n: b.light.length, hdr: median(b.light), sun: median(b.sun) };
    }
    return gl.canvas.toDataURL("image/jpeg", .94).split(",")[1];
  };
  const link = Array.from({length:28}, (_,i) => {
    const d=i/4, x=-164.75+d*ux, z=18.93+d*uz;
    return {id:"link"+d.toFixed(2), x,z, walkable:world.walkable(x,z),
      surface:north.apron(x,z) ? "deck" : d <= length+1.16 ? "stone" : "turf"};
  });
  return { link, width, height, fov: camera.fov, sun: G.uSunDir.value.toArray(), quality: store.value.quality };
}

// Flag changes on the same patch under steady shadow. A flag is a review
// candidate, never an automatic visual failure or photographic approval.
function review(frames) {
  const flags = [];
  for (const [i, row] of frames.entries()) {
    for (const reason of row.snags) flags.push({frame: row.frame, reason});
    if (!i) continue;
    for (const [id, b] of Object.entries(row.patches || {})) {
      const a = frames[i-1].patches?.[id];
      if (!a || Math.min(a.n,b.n)<25 || Math.abs(a.sun-b.sun)>.05) continue;
      if (Math.abs(a.hdr-b.hdr) > Math.max(.03, .35*Math.max(a.hdr,b.hdr)))
        flags.push({frame: row.frame, reason: "brightness change", id, before:a, after:b});
    }
  }
  return flags;
}

// Two stops across 1.25 m of the same shaded stone is a review trigger
// for this fork only. The reference photos do not set a golden-hour target.
function forkReview(frames) {
  const samples = [];
  for (const row of frames) {
    for (const side of ["E","W"]) {
      const a = row.patches?.[side+"1.00"], b = row.patches?.[side+"2.25"];
      if (!a || !b || Math.min(a.n,b.n)<25 || Math.max(a.sun,b.sun)>.05 || a.hdr<=0) continue;
      const ratio = b.hdr/a.hdr;
      samples.push({frame:row.frame, leg:row.leg, side, ratio});
    }
  }
  return aggregate(samples);
}

function aggregate(samples) {
  const bySide = {};
  for (const side of ["E","W"]) {
    const xs = samples.filter(s => s.side===side).sort((a,b)=>a.ratio-b.ratio);
    const i = Math.floor(xs.length/2);
    // Project the depth-buffer samples onto the model pool-link from the fork.
  // Same origin as the lane meter, rotated into the westward sightline.
  const length = Math.hypot(3.85,.77);
  const ux = -3.85/length, uz = .77/length;
  const laneLength = Math.hypot(19.67,33.76);
  const a = (ux*19.67+uz*33.76)/laneLength;
  const b = (-ux*33.76+uz*19.67)/laneLength;
  const median = xs.length ? (xs[i].ratio + xs[xs.length-1-i].ratio)/2 : null;
    bySide[side] = { count:xs.length, median, firstFlag:xs.filter(x=>x.ratio>=4).sort((a,b)=>a.frame-b.frame)[0]?.frame ?? null };
  }
  return {bySide, samples};
}

function summarize(frames, rendered) {
  const end = frames.at(-1);
  const homeError = Math.hypot(...end.playerXZ.map((v,i)=>v-frames[0].playerXZ[i]));
  const failures = [];
  if (!end.done || end.snags.length || homeError>.1 || Math.max(...frames.map(f=>f.station))<10.5)
    failures.push("Incomplete walk");
  if (end.deckMetres !== undefined && (end.deckMetres < 60 ||
      !["clockwise","counterclockwise"].every(leg=>frames.some(f=>f.leg===leg && f.onDeck))))
    failures.push("Missing North Pool circuit");
  const fork = rendered ? forkReview(frames) : null;
  if (rendered) {
    for (const id of ["near","far","E2.00","W2.00"])
      if (!frames.some(f=>f.patches[id])) failures.push("Missing ground coverage " + id);
  }
  const link = rendered ? Array.from({length:28}, (_,i) => {
    const id="link"+(i/4).toFixed(2);
    const seen = frames.filter(f=>f.patches[id]);
    const best = seen.sort((a,b)=>b.patches[id].n-a.patches[id].n)[0];
    return {id, samples:seen.length, bestFrame:best?.frame, ...best?.patches[id]};
  }) : null;
  return {frames:frames.length, metres:end.distance, deckMetres:end.deckMetres, homeError,
    failures, fork, link, flags:review(frames)};
}

// Compare only identical captures. Never pair frames by index alone.
function compare(before, after) {
  const read = dir => {
    const {base, revision, ...setup} = JSON.parse(fs.readFileSync(path.join(dir,"run.json"),"utf8"));
    const rows = fs.readFileSync(path.join(dir,"frames.jsonl"),"utf8").trim().split("\n").map(s=>JSON.parse(s));
    assert.ok(setup.render, "Expected a rendered walk");
    const result = summarize(rows,true);
    assert.deepEqual(result.failures,[], "Incomplete capture in "+dir);
    return {revision, setup, rows, result};
  };
  const a = read(before), b = read(after);
  assert.deepEqual(a.setup,b.setup,"Camera, light, quality, cadence and browser must match");
  assert.equal(a.rows.length,b.rows.length,"Frame count differs");
  const pose = ({exposure,patches,...row})=>row;
  for (let i=0; i<a.rows.length; i++)
    assert.deepEqual(pose(a.rows[i]),pose(b.rows[i]),"Movement or camera differs at frame "+i);
  // Restrict the aggregate to the same visible, shaded patches in both builds.
  function matched(current, other) {
    const samples = new Set(other.result.fork.samples.map(s=>s.frame+s.side));
    const common = current.result.fork.samples.filter(s=>samples.has(s.frame+s.side));
    const fork = aggregate(common).bySide;
    return {revision:current.revision, fork, flags:current.result.flags};
  }
  return {frames:a.rows.length, before:matched(a,b), after:matched(b,a)};
}

async function run() {
  if (process.argv[2] === "--compare") {
    console.log(JSON.stringify(compare(process.argv[3],process.argv[4]),null,2));
    return;
  }
  const dir = process.argv[2];
  if (!dir || dir.startsWith("--")) throw Error("Supply a new output directory");
  fs.mkdirSync(dir);
  const base = process.env.PILOT_BASE || "http://localhost:4731";
  const time = process.env.LIGHT || "golden";
  if (!["midday","golden"].includes(time)) throw Error("Invalid LIGHT");
  const settings = { route:process.env.ROUTE || "fork", slow:process.env.SLOW === "1",
    fps: Number(process.env.FPS || 4), offset: Number(process.env.OFFSET || 0) };
  const movementOnly = process.argv.includes("--movement-only");
  const browser = await chromium.launch({
    executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE || "/usr/bin/chromium",
    args: process.env.MESA === "1" ? ["--use-gl=angle","--use-angle=gl-egl","--ignore-gpu-blocklist","--disable-software-rasterizer"]
      : ["--enable-unsafe-swiftshader","--use-angle=swiftshader"],
  });
  try {
    const page = await browser.newPage({viewport:{width:320,height:240}});
    const errors = [];
    page.on("pageerror", e => errors.push(e.message));
    page.on("console", m => { if (/Shader Error|CONTEXT_LOST|GL_INVALID/.test(m.text())) errors.push(m.text()); });
    await page.addInitScript(() => {
      const raf = window.requestAnimationFrame.bind(window);
      window.requestAnimationFrame = fn => window.__pilot?.frames && fn.name === "loop" ? 0 : raf(fn);
    });
    await page.goto(base + "/pilot.html?cam=H1&hud=0&q=performance&t=" + time);
    await page.waitForFunction(() => window.__pilot?.frames > 0, undefined, {timeout:240000});
    await page.evaluate(touristRoute, settings);
    const render = movementOnly ? null : await page.evaluate(installMeter);
    const meta = {base, time, settings, render, browser:browser.version(),
      backend:process.env.MESA === "1" ? "gl-egl" : "swiftshader", revision:process.env.REVISION || "unlabelled"};
    const save = (name, value) => fs.writeFileSync(path.join(dir,name),JSON.stringify(value,null,2)+"\n");
    save("run.json",meta);
    const frames = [];
    for (;;) {
      const {row,jpeg} = await page.evaluate(capture => {
        const row = window.__tourist.next();
        return {row, jpeg: capture ? window.__meter(row) : null};
      }, !movementOnly);
      if (errors.length) throw Error(errors.join("\n"));
      if (jpeg) {
        row.image = String(row.frame).padStart(4,"0")+".jpg";
        fs.writeFileSync(path.join(dir,row.image),Buffer.from(jpeg,"base64"));
      }
      fs.appendFileSync(path.join(dir,"frames.jsonl"),JSON.stringify(row)+"\n");
      frames.push(row);
      if (!(row.frame % 10)) console.log(row.frame, row.leg, row.distance.toFixed(2), Object.keys(row.patches||{}).length);
      if (row.done) break;
    }
    const summary = summarize(frames, !!render);
    save("summary.json",summary);
    console.log(summary.metres, "m", summary.flags.length, "flags", summary.fork?.bySide);
    if (summary.failures.length) throw Error(summary.failures.join(", "));
  } finally { await browser.close(); }
}
module.exports = {review, forkReview, summarize};
if (require.main === module) run().catch(e => {console.error(e);process.exitCode=1;});
