// Offline patrol review. Keep reports local and publish no issues or imagery.
import { readFileSync, writeFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { pathToFileURL } from "node:url";

const sha = value=>createHash("sha256").update(value).digest("hex");
const read = path=>JSON.parse(readFileSync(path,"utf8"));
export function patrolManifest(input, browser) {
  const git = (...args)=>execFileSync("git",args,{encoding:"utf8"}).trim();
  const entry = ["roam","slice"].map(name=>{
    const html = readFileSync("dist/"+name+".html","utf8");
    const src = html.match(/src="\.\/(assets\/[\w-]+\.js)"/)?.[1];
    if (!src) throw Error("Missing built script for "+name);
    return {src,sha256:sha(readFileSync("dist/"+src))};
  });
  return {commit:git("rev-parse","HEAD"),dirty:!!git("status","--porcelain","--","src","scripts","data"),
    entry,inputs:sha(JSON.stringify(input)),browser,viewport:[640,400],light:"afterlight",
    generated:new Date().toISOString()};
}

const feature = f=>f.guide ?? f.feature ?? f.cam;
const same = (a,b)=>a.kind===b.kind && feature(a)===feature(b) &&
  a.segment===b.segment && Math.hypot(a.x-b.x,a.z-b.z)<=.5;

// Keep both directions and all raw locations. A changed or skipped check
// cannot show that a past finding was fixed.
export function reviewPatrol(report, baseline) {
  if (report.errors?.length || baseline?.errors?.length) throw Error("Cannot compare a run with browser errors");
  const groups = [];
  for (const f of report.findings) {
    let group = groups.find(g=>same(g.first,f));
    if (!group) {
      const owner = f.kind.startsWith("wall-") ? "Walls" : f.kind==="floating-prop" ? "Supports" :
        ["floor-mismatch","slope-outside-survey"].includes(f.kind) ? "Levels" : "Routes";
      group = {first:f,owner,observations:[],status:!baseline?"Review":
        baseline.findings.some(old=>same(old,f))?"Repeated":"New observation"};
      groups.push(group);
    }
    group.observations.push(f);
  }
  const priority = f=>["blocked-start","stuck","invalid-landing","floor-mismatch"].includes(f.kind) ? 0 :
    f.kind==="floating-prop" ? 2 : 1;
  groups.sort((a,b)=>priority(a.first)-priority(b.first));
  const previous = (baseline?.findings??[]).filter(old=>!groups.some(g=>same(g.first,old))).map(old=>{
    const retraced = old.guide && report.traversals.some(t=>t.guide===old.guide && t.reverse===old.reverse &&
      t.complete && t.path.some(p=>Math.hypot(p.x-old.x,p.z-old.z)<=.15));
    return {feature:feature(old),kind:old.kind,status:retraced?"Passed on retest":"Unverified"};
  });
  return {groups,previous,baseline:baseline?.manifest?.commit??baseline?.build?.split("/").at(-1)??null};
}

export function writeReview(report,out,baseline) {
  const review = reviewPatrol(report,baseline);
  const model = read("public/map/skeleton.json");
  const buildings = model.buildings.filter(b=>b.floors>0 && !b.passage).map(b=>[b.ring,...(b.holes??[])]);
  const pools = model.pools.map(p=>p.ring);
  const tracked = new Set(["dali-jorge-arcade-corner-height","main-pool-enrique-landing-rail","middle-pool-o46-base"]);
  const notes = read("data/discrepancies.json").discrepancies
    .filter(d=>tracked.has(d.id) && d.status==="open").map(d=>d.description);
  const json = JSON.stringify({report,review,buildings,pools,notes}).replaceAll("<","\\u003c");
  const template = readFileSync(new URL("./patrol_report.html",import.meta.url),"utf8");
  writeFileSync(out,template.replace("<!--PATROL-->",()=>json));
  return review;
}

if (process.argv[1] && import.meta.url===pathToFileURL(process.argv[1]).href) {
  const [source="layout-checks.local/shared/report.json",prior,out="layout-checks.local/shared/index.html"] = process.argv.slice(2);
  const report = read(source);
  const review = writeReview(report,out,prior ? read(prior) : undefined);
  console.log(review.groups.length,"locations to review in",out);
}
