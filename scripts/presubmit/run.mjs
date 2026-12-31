// Run from the clean candidate root. All checks below run on the branch.
import { execFileSync, spawn } from "node:child_process";
import { readFileSync, mkdirSync, mkdtempSync, openSync, closeSync, writeFileSync, cpSync, existsSync, symlinkSync, rmdirSync } from "node:fs";
import { tmpdir } from "node:os";
import { resolve } from "node:path";
import { parseArgs } from "node:util";
import { fileURLToPath } from "node:url";
import { createServer } from "vite";

const { values: { base, control, fixture, only }, positionals: walks } = parseArgs({
  allowPositionals: true,
  options: { base: { type:"string", default:"origin/main" }, control:{type:"string"},
    fixture:{type:"string"}, only:{type:"string"} }
});
if (only && !["branch","ground","placement","faults","routes"].includes(only)) throw Error("Unknown --only selection");
const ground = !only || only === "ground";
const branch = !only || only === "branch";
if (ground && !(fixture && control)) throw Error("Supply --fixture JSON and --control clean base checkout");
const git = (cwd,...args) => execFileSync("git", args, { cwd, encoding:"utf8" }).trim();
const assertClean = (dir, sha) => {
  if (git(dir,"rev-parse","HEAD") !== sha || git(dir,"status","--porcelain"))
    throw Error("Expected clean checkout of " + sha + " at " + dir);
};
const root = process.cwd();
const main = git(root,"rev-parse","--verify","--end-of-options",base+"^{commit}");
const head = git(root,"rev-parse","HEAD");
const meta = { main, head, tree:git(root,"rev-parse","HEAD^{tree}"), scope:only || "branch and ground", checks:[] };
assertClean(root, head);
if (ground) assertClean(control,main);
mkdirSync("layout-checks.local",{recursive:true});
const out = mkdtempSync(resolve("layout-checks.local/presubmit-"));
console.log(out, meta);
function record(name, start, code, command) {
  const row = { name, seconds:+((performance.now()-start)/1000).toFixed(2), code, command };
  meta.checks.push(row);
  writeFileSync(out+"/run.json",JSON.stringify(meta,null,2));
  console.log(name, row.seconds, "s, exit", code);
  if (code !== 0) process.exitCode = 1;
}
async function run(name, ...command) {
  return check(root,name,...command);
}
async function check(cwd, name, ...command) {
  const start = performance.now();
  const fd = openSync(out+"/"+name+".log","w");
  try {
    const code = await new Promise((done, reject) => {
      const child = spawn(command[0],command.slice(1),{cwd,stdio:["ignore",fd,fd]});
      child.once("error",reject);
      child.once("close",(code,signal)=>done(signal || code));
    });
    record(name,start,code,command);
  } catch (err) { record(name,start,String(err),command); }
  finally { closeSync(fd); }
}
async function serve(dir, action) {
  const server = await createServer({root:resolve(dir),server:{host:"127.0.0.1",port:Number(process.env.PRESUBMIT_PORT || 4760),
    strictPort:true,hmr:false,watch:null},logLevel:"error"});
  try {
    await server.listen();
    await action("http://127.0.0.1:"+server.httpServer.address().port);
  } finally { await server.close(); }
}
await run("prediction","git","merge-tree","--write-tree",main,head);
if (branch || only === "placement") {
  // As in evidence.yml, placement reads the freshly generated graph. Keep
  // generator output and build products out of the caller's checkout.
  const temp = mkdtempSync(resolve(tmpdir(),"presubmit-"));
  const scratch = resolve(temp,"candidate");
  git(root,"worktree","add","-q","--detach",scratch,head);
  try {
    symlinkSync(resolve(root,"node_modules"),resolve(scratch,"node_modules"),"junction");
    await check(scratch,"build","npm","run","build");
    if (meta.checks.at(-1).code !== 0) await check(scratch,"indexes","npm","run","prebuild");
    if (meta.checks.at(-1).code === 0)
      await check(scratch,"placement","python3","scripts/check_placement_changes.py","--base",main);
    else record("placement",performance.now(),"blocked by index generation");
  } finally {
    git(root,"worktree","remove","--force",scratch);
    rmdirSync(temp);
  }
}
if (branch || only === "faults") {
  await run("faults","npm","run","check:afterlight","--","--base",main,"--head",head);
  const reports = "layout-checks.local/faults";
  if (existsSync(reports+"/stats.json")) {
    const stats = JSON.parse(readFileSync(reports+"/stats.json","utf8"));
    if (stats.base === main && stats.head === head) cpSync(reports,out+"/faults",{recursive:true});
  }
}
if (branch || only === "routes") {
  await run("walks",process.execPath,"scripts/check_afterlight_walks.cjs",...walks);
  try { await serve(root,url=>run("boundary",process.execPath,"scripts/check_boundary_ground.cjs",url)); }
  catch (e) { record("boundary-server",performance.now(),String(e)); }
}
if (ground) {
  const probe = fileURLToPath(new URL("./ground.cjs",import.meta.url));
  for (const [label,dir] of [["main", control],["head",root]]) {
    try {
      await serve(dir,url=>run(label,process.execPath,probe,url,fixture,out+"/"+label+".json"));
    } catch (e) { record(label+"-server",performance.now(),String(e)); }
  }
  await run("comparison",process.execPath,probe,"compare",out);
  assertClean(control,main);
}
assertClean(root,head);
