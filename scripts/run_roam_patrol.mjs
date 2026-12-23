import { chromium } from "playwright";
import { readFileSync, mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const json = path => JSON.parse(readFileSync(path,"utf8"));
const all = process.argv.includes("--all");
const url = new URL(process.argv.slice(2).find(a => a !== "--all") || "https://daveyboyc.github.io/villacana-venture/pr-377/pilot.html");
url.search = "?cam=H1&t=midday&hud=0&q=performance";
// Some pilot-only passages do not exist on the main model. Preserve their original cameras here.
const starts = json("src/roam-starts.json").map(({pilot,...s})=>({...s,...pilot}));
const scenes = {Elena:/^(H\d+|D2)$/,Eva:/^E2/,Jorge:/^J2/,Coast:/^(L3|P2|B3)/};
if (starts.some(s => Object.values(scenes).filter(re => re.test(s.cam)).length !== 1)) {
  throw Error("Each start needs one pilot scene");
}
const walls = json("data/lane_walls.json").walls.filter(w => w.area === "elena" || w.id === "cervantes-north-garden-wall-west");
const out = all ? "layout-checks.local/resort" : "layout-checks.local/patrol";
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
  async function runScene(scene, routes) {
    url.searchParams.set("cam",routes[0].cam);
    await page.goto(url.href);
    await page.waitForFunction(() => window.__pilot?.frames > 1 || document.querySelector("#fatal:not([hidden])"));
    const report = await page.evaluate(async ({starts,walls}) => {
      if (!window.__pilot) throw Error(document.querySelector("#fatal").textContent);
      const {patrol} = await import("./__probes.js");
      const data = patrol(await import("./__three.js"),window.__pilot,starts,walls);
      return {source:location.href,build:document.querySelector("script[type=module][src*=pilot]")?.src,...data};
    },{starts:routes,walls:scene === "Elena" ? walls : null});
    report.scene = scene;
    const candidates = report.findings.filter(f => f.kind !== "known-low-wall");
    console.log(scene,report.routes.length,"trials,",report.cells,"visited cells,",report.wallSamples ?? "unscanned",
      "wall samples,",report.props ?? "unscanned","props,",candidates.length,"candidates,",report.findings.length-candidates.length,"known profiles");
    for (const [i,f] of report.findings.entries()) {
      await page.evaluate(({x,z,yaw,pitch}) => {
        const {player,frames} = window.__pilot;
        player.teleport(x,z,yaw,pitch);
        window.captureAfter = frames+2;
      },f.camera);
      await page.waitForFunction(() => window.__pilot.frames >= window.captureAfter);
      f.image = scene+"-"+i+"-"+f.kind+".jpg";
      await page.screenshot({path:out+"/"+f.image});
    }
    return report;
  }

  // Reuse a single tab to release WebGL resources between independent worlds.
  const reports = [];
  for (const [name,pattern] of Object.entries(scenes)) {
    if (all || name === "Elena") reports.push(await runScene(name,starts.filter(s => pattern.test(s.cam))));
  }
  const report = all ? {scenes:reports} : reports[0];
  writeFileSync(out+"/report.json",JSON.stringify(report,null,2)+"\n");
  console.log(out+"/report.json");
} finally {
  await browser.close();
}
