// Compare the two Base Details producers with Layout at the saved XZ and lens.
// Follow scripts/coverage/views.cjs and use Base's own standing surface.
import { chromium } from "playwright";
import { createServer } from "vite";
import { mkdirSync, writeFileSync } from "node:fs";

const out = process.argv[2];
mkdirSync(out);
const server = await createServer({ server: { host: "127.0.0.1", port: 4769, strictPort: true, hmr: false, watch: null } });
await server.listen();
const browser = await chromium.launch({
  executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE,
  env: { ...process.env, EGL_PLATFORM: "surfaceless", LIBGL_ALWAYS_SOFTWARE: "1", LP_NUM_THREADS: "3" },
  args: ["--use-gl=angle","--use-angle=gl-egl","--ignore-gpu-blocklist","--enable-gpu","--ozone-platform=headless","--no-sandbox"],
});
const observations = [];
try {
  for (const mode of ["details", "small", "layout"]) {
    const width = mode === "small" ? 640 : 753;
    const page = await browser.newPage({ viewport: { width, height: Math.round(width*1295/753) } });
    page.setDefaultTimeout(300000);
    page.on("pageerror", e => console.error(e.message));
    await page.goto("http://127.0.0.1:4769/photos-ref/manifest.json");
    await page.setContent('<style>body{margin:0}iframe{border:0;width:100vw;height:100vh}</style><iframe></iframe>');
    await page.evaluate(mode => {
      window.readRoamCamera = () => ({ x:-134.61, z:86.51, yaw:-8.70*Math.PI/180, pitch:-16.28*Math.PI/180,
        fov:78, eye:1.622984, golden:false });
      document.querySelector("iframe").src = "/slice.html?view=overview&embedded=1&compare=roam&ao=0&debugScene=1"
        + (mode === "layout" ? "&details=0" : "&details=1&export=kit");
    }, mode);
    const frame = await (await page.waitForSelector("iframe")).contentFrame();
    await frame.waitForFunction(layout => document.querySelector("#scene")?.dataset.ready === "true"
      && window.villacanaScene && (layout || window.villacanaKit), mode === "layout");
    const obs = await frame.evaluate(async () => {
      const scene = window.villacanaScene;
      const here = (x,z) => Math.hypot(x+136.18,z-79.675) < 0.12;
      const flat = [], near = new Map();
      scene.traverse(o => {
        if (!o.isInstancedMesh) return;
        if (o.name.startsWith("facade-kit:") && o.name !== "facade-kit:far") {
          // The kit export drops storey. Recover it from transformed near meshes.
          o.geometry.computeBoundingBox();
          const matrix = o.matrix.clone();
          for (let i=0; i<o.count; i++) {
            o.getMatrixAt(i,matrix);
            const box = o.geometry.boundingBox.clone().applyMatrix4(matrix.premultiply(o.matrixWorld));
            const centre = box.getCenter(o.position.clone());
            if (Math.hypot(centre.x+136.18,centre.z-79.675) > 1.1) continue;
            const key = o.name + "/" + i;
            if (near.has(key)) near.get(key).union(box);
            else near.set(key,box);
          }
        }
        if (o.geometry.type !== "PlaneGeometry") return;
        const m = o.matrix.clone();
        for (let i=0; i<o.count; i++) {
          o.getMatrixAt(i,m);
          const [x,y,z] = m.premultiply(o.matrixWorld).elements.slice(12,15);
          if (here(x,z)) flat.push({ x,y,z, ...o.geometry.parameters });
        }
      });
      const camera = await new Promise(resolve => {
        const render = scene.onBeforeRender;
        scene.onBeforeRender = function(...args) {
          render.apply(this,args);
          const c = args[2];
          if (c.isPerspectiveCamera && c.rotation.order === "YXZ") {
            scene.onBeforeRender = render;
            resolve({ position:c.position.toArray(), yaw:-c.rotation.y*180/Math.PI, pitch:c.rotation.x*180/Math.PI, fov:c.fov });
          }
        };
      });
      const bounds = [...near].map(([part,box]) => ({ part, min:box.min.toArray(), max:box.max.toArray() }));
      const datum = scene.getObjectByName("building:6265601UF1366N_part1")?.position.y;
      return { camera, datum, bounds, kit:window.villacanaKit?.filter(p => here(p.x,p.z)), flat,
        details:document.querySelector("#scene").dataset.details };
    });
    const { position:[x,,z], yaw, pitch, fov } = obs.camera;
    if (Math.hypot(x+134.61,z-86.51,yaw+8.7,pitch+16.28,fov-78) > .001) throw Error("Base camera fallback");
    console.log(mode, obs);
    observations.push({mode,...obs});
    await page.screenshot({ path: out + "/" + mode + ".jpg", quality: 92 });
    await page.close();
  }
} finally {
  writeFileSync(out + "/base.json", JSON.stringify(observations,null,2) + "\n");
  await browser.close();
  await server.close();
}
