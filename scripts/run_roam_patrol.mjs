import { chromium } from "playwright";
import { readFileSync, mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const json = path => JSON.parse(readFileSync(path,"utf8"));
const url = new URL(process.argv[2] || "https://daveyboyc.github.io/villacana-venture/pr-377/pilot.html");
url.search = "?cam=H1&t=midday&hud=0&q=performance";
const starts = json("src/roam-starts.json").filter(s => /^(H\d+|D2)$/.test(s.cam));
const walls = json("data/lane_walls.json").walls.filter(w => w.area === "elena" || w.id === "cervantes-north-garden-wall-west");
const out = "layout-checks.local/patrol";
mkdirSync(out,{recursive:true});
const browser = await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE,
  args:["--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader"]});
try {
  const page = await browser.newPage({viewport:{width:800,height:480}});
  page.setDefaultTimeout(180000);
  page.on("pageerror",e => console.error(e.message));
  // Serve test-only modules in this tab, including for the compiled Pages build.
  for (const [name,file] of [["probes","scripts/roam_patrol.mjs"],["three","node_modules/three/build/three.module.js"]]) {
    await page.route(new URL("./__"+name+".js",url).href,route => route.fulfill({path:resolve(file),contentType:"text/javascript"}));
  }
  await page.goto(url.href);
  await page.waitForFunction(() => window.__pilot?.frames > 1 || document.querySelector("#fatal:not([hidden])"));
  const report = await page.evaluate(async ({starts,walls}) => {
    if (!window.__pilot) throw Error(document.querySelector("#fatal").textContent);
    const {patrol} = await import("./__probes.js");
    const data = patrol(await import("./__three.js"),window.__pilot,starts,walls);
    return {source:location.href,build:document.querySelector("script[type=module][src*=pilot]")?.src,...data};
  },{starts,walls});
  const candidates = report.findings.filter(f => f.kind !== "known-low-wall");
  console.log(report.routes.length,"trials,",report.cells,"visited cells,",report.wallSamples,
    "wall samples,",report.props,"props,",candidates.length,"candidates,",report.findings.length-candidates.length,"known profiles");
  for (const [i,f] of report.findings.entries()) {
    const route = report.routes.find(r => r.cam === f.nearest.cam);
    const view = route.path[f.nearest.step];
    f.camera = view;
    await page.evaluate(({view,f}) => {
      const {player,frames} = window.__pilot;
      player.teleport(view.x,view.z,Math.atan2(f.x-view.x,view.z-f.z)*180/Math.PI,-18);
      window.captureAfter = frames+2;
    },{view,f});
    await page.waitForFunction(() => window.__pilot.frames >= window.captureAfter);
    f.image = i+"-"+f.kind+".jpg";
    await page.screenshot({path:out+"/"+f.image});
  }
  writeFileSync(out+"/report.json",JSON.stringify(report,null,2)+"\n");
  console.log(out+"/report.json");
} finally {
  await browser.close();
}
