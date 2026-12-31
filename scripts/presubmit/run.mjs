// Run from the clean candidate root. All checks below run on the branch.
import { readFileSync, mkdirSync, mkdtempSync, openSync, closeSync, writeFileSync, cpSync, existsSync, symlinkSync, rmdirSync } from "node:fs";
import { tmpdir } from "node:os";
import { resolve } from "node:path";
import { parseArgs } from "node:util";
import { fileURLToPath } from "node:url";
import limits from "./bounded.cjs";

const { bounded, browserLimit } = limits;
const probe = fileURLToPath(new URL("./probe.mjs",import.meta.url));
const root = process.cwd();

async function git(cwd,...args) {
  const {code,stdout} = await bounded(["git",...args],{cwd,stdio:["ignore","pipe","inherit"]});
  if (code) throw Error("git "+args.join(" ")+" exited "+code);
  return stdout.trim();
}
async function assertClean(dir,sha) {
  if (await git(dir,"rev-parse","HEAD") !== sha || await git(dir,"status","--porcelain"))
    throw Error("Expected clean checkout of " + sha + " at " + dir);
}

// Some existing checkers also use 1 for a failed launch or uncaught error.
// Keep their raw code and log alongside our classification.
function status(code,log) {
  if (code === 0) return 0;
  if (code !== 1) return 2;
  const failure = /browserType\.launch:|Executable doesn't exist|TimeoutError:|Error: Unknown walk |Cannot find (module|package) |Missing script:|Traceback \(most recent call last\)|\b(?:ENOENT|EACCES|EADDRINUSE)\b/;
  return failure.test(readFileSync(log,"utf8")) ? 2 : 1;
}

async function main() {
  const { values: { base, control, fixture, only }, positionals: walks } = parseArgs({
    allowPositionals: true,
    options: { base: { type:"string", default:"origin/main" }, control:{type:"string"},
      fixture:{type:"string"}, only:{type:"string"} }
  });
  if (only && !["branch","ground","placement","faults","routes"].includes(only)) throw Error("Unknown --only selection");
  const ground = !only || only === "ground";
  const branch = !only || only === "branch";
  if (ground && !(fixture && control)) throw Error("Supply --fixture JSON and --control clean base checkout");
  const baseSha = await git(root,"rev-parse","--verify","--end-of-options",base+"^{commit}");
  const head = await git(root,"rev-parse","HEAD");
  const meta = { main:baseSha, head, tree:await git(root,"rev-parse","HEAD^{tree}"), scope:only || "branch and ground", checks:[] };
  await assertClean(root,head);
  if (ground) await assertClean(control,baseSha);
  mkdirSync("layout-checks.local",{recursive:true});
  const out = mkdtempSync(resolve("layout-checks.local/presubmit-"));
  console.log(out, meta);
  function record(name,start,code,command,error) {
    const log = out+"/"+name+".log";
    const result = error ? 2 : status(code,log);
    const row = { name, seconds:+((performance.now()-start)/1000).toFixed(2), code, result, command, error };
    meta.checks.push(row);
    writeFileSync(out+"/run.json",JSON.stringify(meta,null,2));
    console.log(name, row.seconds, "s, result", result, error || "");
    process.exitCode = Math.max(process.exitCode || 0,result);
    return result;
  }
  async function check(name,command,cwd=root,ms) {
    const start = performance.now();
    const fd = openSync(out+"/"+name+".log","w");
    let code = null, error;
    try {
      ({code} = await bounded(command,{cwd,stdio:["ignore",fd,fd],ms}));
    } catch (e) { error = String(e); }
    finally { closeSync(fd); }
    return record(name,start,code,command,error);
  }

  await check("prediction",["git","merge-tree","--write-tree",baseSha,head]);
  if (branch || only === "placement") {
    // As in evidence.yml, placement reads the freshly generated graph. Keep
    // generator output and build products out of the caller's checkout.
    const temp = mkdtempSync(resolve(tmpdir(),"presubmit-"));
    const scratch = resolve(temp,"candidate");
    try {
      await git(root,"worktree","add","-q","--detach",scratch,head);
      symlinkSync(resolve(root,"node_modules"),resolve(scratch,"node_modules"),"junction");
      const build = await check("build",["npm","run","build"],scratch);
      const indexes = build === 0 ? 0 : await check("indexes",["npm","run","prebuild"],scratch);
      if (indexes === 0)
        await check("placement",["python3","scripts/check_placement_changes.py","--base",baseSha],scratch);
      else record("placement",performance.now(),null,null,"blocked by index generation");
    } finally {
      if (existsSync(scratch)) await git(root,"worktree","remove","--force",scratch);
      rmdirSync(temp);
    }
  }
  if (branch || only === "faults") {
    await check("faults",["npm","run","check:afterlight","--","--base",baseSha,"--head",head]);
    const reports = "layout-checks.local/faults";
    if (existsSync(reports+"/stats.json")) {
      const stats = JSON.parse(readFileSync(reports+"/stats.json","utf8"));
      if (stats.base === baseSha && stats.head === head) cpSync(reports,out+"/faults",{recursive:true});
    }
  }
  if (branch || only === "routes") {
    await check("walks",[process.execPath,"scripts/check_afterlight_walks.cjs",...walks]);
    await check("boundary",[process.execPath,probe,"boundary",root],root,browserLimit());
  }
  if (ground) {
    for (const [label,dir] of [["main", control],["head",root]]) {
      await check(label,[process.execPath,probe,"ground",dir,fixture,out+"/"+label+".json"],root,browserLimit());
    }
    if (existsSync(out+"/main.json") && existsSync(out+"/head.json"))
      await check("comparison",[process.execPath,probe,"direct","compare",out]);
    else record("comparison",performance.now(),null,null,"blocked by missing capture");
    await assertClean(control,baseSha);
  }
  await assertClean(root,head);
}

main().catch(e => { console.error(e); process.exitCode = 2; });
