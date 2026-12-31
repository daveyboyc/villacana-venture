const {test} = require("node:test");
const assert = require("node:assert/strict");
const {compare} = require("./ground.cjs");

function classify(before,after) {
  const row = {kind:"stop", x:1,z:2,active:true,open:true,mesh:"road",mm:0};
  const sample = p => ({samples:[{...row,...p}]});
  return compare(sample(before),sample(after)).changes[0].change;
}
test("magnitude, not direction or existing depth, determines worsening",()=>{
  assert.equal(classify({mm:-121.83},{mm:-146.7}),"worse");
  assert.equal(classify({mm:48.23},{mm:82.47}),"worse");
  assert.equal(classify({mm:-121.83},{mm:.36}),"improved");
  assert.equal(classify({mm:-121.83},{mm:-121.83}),"unchanged");
});
test("don't compare across backing states or silently drop lost support",()=>{
  assert.equal(classify({active:false},{}),"unmatched");
  assert.equal(classify({},{mesh:null}),"lost support");
  assert.equal(classify({mesh:null},{mesh:null}),"existing hole");
  assert.equal(classify({open:false},{}),"access changed");
  assert.equal(classify({open:false,height:1},{open:false,height:2}),"margin changed");
});

// Optional regression replay on saved output. No WebGL rebuild or policy threshold.
if (process.env.LUZ_REPLAY) test("450fd286 has five reachable regressions and a nearby repaired stop",()=>{
  const load = name => JSON.parse(require("node:fs").readFileSync(process.env.LUZ_REPLAY+"/"+name+".json","utf8"));
  const run = load("run");
  assert.equal(run.head,"450fd286763d5e6bf85c4f6c5af77ebb676895cd");
  assert.equal(run.main,"47128694fe975eeffd4cc3941668311e37065fe6");
  const head = load("head"), base = load("main");
  assert.ok(head.stable && base.stable);
  const {changes} = compare(base,head);
  for (const [x,z] of [[-111.385,-74.3],[-110.3975,-75.4575],[-109.635,-71.265],
    [-109.63,-71.265],[-109.365,-71.3075],[-109.65,-71.275]]) {
    const control = x===-109.65;
    const matches = changes.filter(s=>Math.hypot(s.x-x,s.z-z)<.000001);
    for (const direction of ["out","return"]) {
      const walk = matches.find(s=>s.direction===direction);
      assert.ok(walk?.open && walk.backingVisible, [x,z,direction].join());
      assert.equal(walk.change,control?"improved":"worse");
      assert.ok(Math.abs(walk.mm-walk.surfaceMinusTargetMm-walk.targetMinusFeetMm)<1e-8);
    }
    const stop = active => matches.find(s=>s.kind==="stop" && s.active===active);
    assert.equal(stop(true).change,control?"improved":"worse");
    assert.equal(stop(false).height,stop(true).height);
  }
});

const fs = require("node:fs");
const {execFileSync,spawnSync} = require("node:child_process");
const {join} = require("node:path");
const {tmpdir} = require("node:os");
const net = require("node:net");

function temporary(t) {
  const dir = fs.mkdtempSync(join(tmpdir(),"presubmit-test-"));
  t.after(()=>fs.rmSync(dir,{recursive:true,force:true}));
  return dir;
}
function cli(cwd,args,expected,env={}) {
  const run = spawnSync(process.execPath,args,{cwd,encoding:"utf8",timeout:12000,
    env:{...process.env,PRESUBMIT_STAGE_TIMEOUT_MS:"5000",PRESUBMIT_BROWSER_TIMEOUT_MS:"3000",...env}});
  assert.ifError(run.error);
  assert.equal(run.status,expected,run.stdout+run.stderr);
  return run;
}
const stop = {kind:"stop",x:1,z:2,active:true,open:true,mesh:"road",mm:-38.38};
const closed = {...stop,open:false,mm:null};
const gap = {...stop,mm:-699.08};
function comparison(t,before,after,expected) {
  const dir = temporary(t);
  for (const [name,samples] of [["main",before],["head",after]])
    fs.writeFileSync(join(dir,name+".json"),JSON.stringify({samples,stable:true,blocked:[],skirts:[]}));
  cli(dir,[require.resolve("./ground.cjs"),"compare",dir],expected);
  return JSON.parse(fs.readFileSync(join(dir,"changes.json")));
}
test("CLI flags opening and closing a stop",t=>{
  for (const [a,b] of [[closed,stop],[stop,closed]])
    assert.deepEqual(comparison(t,[a],[b],1).counts,{"access changed":1});
});
test("CLI reports samples on only one side, including excess repetitions",t=>{
  for (const kept of [[],[stop]]) {
    const more = [...kept,stop];
    const lost = comparison(t,more,kept,1);
    const added = comparison(t,kept,more,1);
    assert.equal(lost.counts.unmatched,1);
    assert.deepEqual(lost.changes.at(-1).baseline,stop);
    assert.equal(added.counts.unmatched,1);
    assert.equal(added.changes.at(-1).baseline,null);
  }
});
test("CLI consumes repeated keys in order and retains a historical size regression",t=>{
  assert.deepEqual(comparison(t,[stop,gap],[stop,gap],0).counts,{unchanged:2});
  assert.deepEqual(comparison(t,[stop,gap],[gap,gap],1).counts,{worse:1,unchanged:1});
  assert.deepEqual(comparison(t,[stop,closed],[closed,closed],1).counts,{"access changed":1,"same margin":1});
  assert.deepEqual(comparison(t,[gap],[stop],0).counts,{improved:1});
});
test("CLI distinguishes lost support from an existing hole and restricted margin changes",t=>{
  const hole = {...stop,mesh:null,mm:null};
  assert.deepEqual(comparison(t,[stop],[hole],1).counts,{"lost support":1});
  assert.deepEqual(comparison(t,[hole,closed],[hole,{...closed,height:2}],0).counts,
    {"existing hole":1,"margin changed":1});
});
test("CLI reports missing inputs and missing Chromium as errors",t=>{
  const dir = temporary(t);
  cli(dir,[require.resolve("./ground.cjs"),"compare",dir],2);
  cli(dir,[require.resolve("./ground.cjs"),"http://127.0.0.1",require.resolve("./elena.json"),"result.json"],2,
    {PLAYWRIGHT_CHROMIUM_EXECUTABLE:join(dir,"no-chromium")});
  cli(dir,[require.resolve("./run.mjs"),"--only","unknown"],2);
});

// Tiny clean candidate with local stand-ins. Real processes, sockets, Git
// prediction and output files exercise both CLIs without building a world.
function project(t) {
  const cwd = temporary(t);
  const write = (path,body) => fs.writeFileSync(join(cwd,path),body);
  fs.mkdirSync(join(cwd,"scripts"));
  for (const file of ["bounded.cjs","ground.cjs","probe.mjs","run.mjs"])
    fs.copyFileSync(join(__dirname,file),join(cwd,file));
  write(".gitignore","layout-checks.local\n*.log\n");
  write("fixture.json","{}");
  write("scripts/check_afterlight_walks.cjs",`
    if (process.env.HANG) {
      require("node:child_process").spawn(process.execPath,["-e",\`
        process.on("SIGTERM",()=>{});
        setTimeout(()=>process.exit(1),10000);
        const server=require("node:net").createServer();
        server.listen(0,"127.0.0.1",()=>require("node:fs").writeFileSync("child.log",String(server.address().port)));
      \`],{detached:true,stdio:"ignore"});
    } else {
      if (process.env.LAUNCH_ERROR) console.error("browserType.launch: Executable doesn't exist");
      process.exitCode=Number(process.env.WALKS);
    }
  `);
  write("scripts/check_boundary_ground.cjs","process.exitCode=Number(process.env.BOUNDARY)");
  for (const name of ["vite","playwright"]) fs.mkdirSync(join(cwd,"node_modules",name),{recursive:true});
  write("node_modules/vite/index.js",`
    exports.createServer=async()=>{
      const httpServer=require("node:net").createServer();
      return {httpServer,
        listen:()=>new Promise(done=>httpServer.listen(0,"127.0.0.1",()=>{
          require("node:fs").appendFileSync("ports.log",httpServer.address().port+"\\n");
          if (!process.env.STALL_SERVER) done();
        })),
        close:()=>new Promise(done=>httpServer.close(done))};
    };
  `);
  write("node_modules/playwright/index.js",`
    const mark = what=>require("node:fs").appendFileSync("browser.log",what+"\\n");
    const hang = ()=>new Promise(()=>setInterval(()=>{},1000));
    exports.chromium={launch:async()=>{
      mark("launch");
      if (process.env.STALL_LAUNCH) return hang();
      return {close:async()=>mark("closed"),newPage:async()=>({
        route:async()=>{},goto:async()=>{},evaluate:async()=>{
          mark("sample");
          if (!process.env.FINISH) return hang();
          const head=process.argv.at(-1).endsWith("/head.json");
          return {stable:true,blocked:[],skirts:[],samples:[{kind:"stop",x:1,z:2,active:true,open:!head}]};
        }
      })};
    }};
  `);
  const git = (...args)=>execFileSync("git",args,{cwd});
  git("init","-q");
  git("add",".");
  git("-c","user.email=test@example.invalid","-c","user.name=Test","commit","-qm","fixture");
  return cwd;
}
function wrapper(cwd,only,env,expected) {
  const result=cli(cwd,["run.mjs","--base","HEAD","--only",only,"--control",".","--fixture","fixture.json"],expected,env);
  const out=result.stdout.split(" {")[0];
  return JSON.parse(fs.readFileSync(join(out,"run.json"))).checks;
}
test("wrapper preserves child findings and gives errors priority in either order",t=>{
  const cwd=project(t);
  for (const [walks,boundary,expected] of [[0,0,0],[0,1,1],[1,2,2],[2,1,2],[7,0,2]]) {
    const checks=wrapper(cwd,"routes",{WALKS:walks,BOUNDARY:boundary},expected);
    assert.deepEqual(checks.map(c=>c.code),[0,walks,boundary]);
    assert.deepEqual(checks.map(c=>c.result),[0,Math.min(walks,2),boundary]);
  }
  const launch=wrapper(cwd,"routes",{WALKS:1,BOUNDARY:1,LAUNCH_ERROR:"1"},2);
  assert.deepEqual(launch.map(c=>c.result),[0,2,1]);
  const access=wrapper(cwd,"ground",{FINISH:"1"},1);
  assert.deepEqual(access.map(c=>c.result),[0,0,0,1]);
});
async function released(cwd,file) {
  const ports=fs.readFileSync(join(cwd,file),"utf8").trim().split("\n");
  for (const port of ports) await new Promise((done,reject)=>{
    const server=net.createServer().once("error",reject);
    server.listen(Number(port),"127.0.0.1",()=>server.close(done));
  });
}
test("stage timeout cleans up a TERM-resistant detached descendant",async t=>{
  const cwd=project(t);
  const checks=wrapper(cwd,"routes",{HANG:"1",BOUNDARY:"0",PRESUBMIT_STAGE_TIMEOUT_MS:"700"},2);
  assert.match(checks[1].error,/timed out/);
  assert.equal(checks[2].result,0);
  await released(cwd,"child.log");
});
test("standalone browser deadline covers launch and sampling, and closes the browser",t=>{
  const cwd=project(t);
  for (const launch of ["1",""]) {
    const run=cli(cwd,["ground.cjs","http://127.0.0.1","fixture.json","out.json"],2,
      {STALL_LAUNCH:launch,PRESUBMIT_BROWSER_TIMEOUT_MS:"500"});
    assert.match(run.stderr,/timed out/);
  }
  assert.equal(fs.readFileSync(join(cwd,"browser.log"),"utf8"),"launch\nlaunch\nsample\nclosed\n");
  assert.ok(!fs.existsSync(join(cwd,"out.json")));
});
test("wrapper bounds server startup and sampling and releases both ports",async t=>{
  const cwd=project(t);
  for (const stall of ["1",""]) {
    const checks=wrapper(cwd,"ground",{STALL_SERVER:stall,PRESUBMIT_BROWSER_TIMEOUT_MS:"500"},2);
    for (const check of checks.slice(1,3)) assert.match(check.error,/timed out/);
    assert.equal(checks.at(-1).error,"blocked by missing capture");
    await released(cwd,"ports.log");
  }
  assert.equal(fs.readFileSync(join(cwd,"browser.log"),"utf8").match(/closed/g).length,2);
});
