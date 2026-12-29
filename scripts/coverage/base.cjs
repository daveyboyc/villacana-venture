#!/usr/bin/env node
// Whole-resort Base observations for #551. Run from the repository root against its Vite server.
const { execFileSync } = require('node:child_process');
const { createHash } = require('node:crypto');
const { readFileSync, writeFileSync } = require('node:fs');
const { parseArgs } = require('node:util');
const { chromium } = require('playwright');

const read = path => JSON.parse(readFileSync(path, 'utf8'));
const git = (...args) => execFileSync('git', args, {encoding: 'utf8'}).trim();
const hash = value => createHash('sha256').update(value).digest('hex');
const PLANTER = 'cervantes_lane_edges.json:cervantes-east-north-thuja-planter';
const FLOOR = 'elena_walkway.json:elena-walkway-floor';

function inputDigest() {
  const paths = git('ls-files', '--', 'src', 'data', 'public/map', 'public/models', 'public/confidence.json',
    'refs/graph.json', 'scripts/assign_photo_map.py', 'package-lock.json').split('\n');
  paths.push('scripts/coverage/base.cjs', 'scripts/coverage/base-runtime.js');
  return hash(JSON.stringify(paths.map(path => [path, hash(readFileSync(path))])));
}

async function capture(url) {
  const { scanBase } = await import('./base-runtime.js');
  const browser = await chromium.launch({executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE,
    args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader']});
  const modes = {};
  try {
    for (const mode of ['layout','details']) {
      const page = await browser.newPage({viewport: {width: 960, height: 600},deviceScaleFactor:0.5});
      const errors = [];
      page.on('pageerror', error => errors.push(error.message));
      page.on('response', response => {
        if (response.status() >= 400) errors.push(response.status() + ' ' + response.url());
      });
      page.setDefaultTimeout(900000);
      // export=kit completes deferred modules and exposes the asynchronously loaded facade kit.
      const target = new URL('/slice.html?view=overview&area=whole-resort&inspect=-86,16,8,43,59&debugScene=1&batch=0&export=kit', url);
      target.searchParams.set('details', mode === 'layout' ? '0' : '1');
      // Read the completed, draped scene before view-dependent LOD culling or animation.
      const now = Date.now();
      await page.clock.install({time: now});
      await page.clock.pauseAt(now + 1000);
      await page.goto(target.toString(), {waitUntil:'domcontentloaded'});
      const deadline = Date.now()+900000;
      while (!await page.evaluate(() => !!window.villacanaScene && !!window.villacanaKit)) {
        if (errors.length || Date.now()>deadline) throw Error(errors.join('\n') || 'Base scene or facade kit did not load');
        await new Promise(resolve => setTimeout(resolve,100));
      }
      const layout = await page.evaluate(() => window.villacanaScene.userData.layoutOnly);
      if (layout !== (mode === 'layout')) throw Error('Wrong Base detail mode');
      modes[mode] = JSON.parse(await page.evaluate(scanBase));
      if (errors.length) throw Error(errors.join('\n'));
      console.error(mode, modes[mode].groups.length, 'geometry groups');
      await page.close();
    }
  } finally { await browser.close(); }
  return modes;
}

function sourcePath(type,local) {
  if (type.endsWith('.json')) return 'data/'+type;
  if (type==='gate') return 'data/coastal_gate.json';
  if (type==='steps') {
    if (local.startsWith('picasso-')) return 'data/picasso_path_steps.json';
    if (local==='middle-pool-sw-steps') return 'data/middle_pool_steps.json';
    return 'data/'+local.replaceAll('-','_')+'.json';
  }
  return 'public/map/skeleton.json';
}

// Authored IDs below the graph's aggregation level (a door within a walkway, for example).
// Use property names and named ancestors rather than mutable array offsets in the durable ID.
function namedRecords(graph) {
  const records = [];
  function visit(value,source,scope,pointer) {
    if (!value || typeof value!=='object') return;
    if (!value.id && Number.isFinite(value.side)) scope += '/side='+value.side;
    if (typeof value.id==='string') {
      scope += '/@'+encodeURIComponent(value.id);
      records.push({id:'authored:'+source+'#'+scope,source,sourceId:value.id,pointer,
        kind:value.kind || 'unclassified', status:'unknown'});
    }
    for (const [key,item] of Object.entries(value)) {
      if (item && typeof item==='object') {
        const name = key.replaceAll('~','~0').replaceAll('/','~1');
        visit(item,source,Array.isArray(value) ? scope : scope+'/'+name,pointer+'/'+name);
      }
    }
  }
  const paths = Object.keys(graph.modelFiles).map(p=>p.split('#')[0]).filter(p=>/^data\/[^/]+\.json$/.test(p));
  for (const path of [...new Set(paths)].sort()) visit(read(path),path,'','');
  return records;
}

function sourceInventory() {
  const authored = JSON.parse(execFileSync('python3', ['-c', `
import json, sys
sys.path.insert(0, 'scripts')
from assign_photo_map import features
with open('public/map/skeleton.json') as f:
    print(json.dumps(features(json.load(f))))
`], {encoding:'utf8', maxBuffer: 16000000}));
  const skeleton = read('public/map/skeleton.json');
  const props = read('data/objects.json').map(p => ({...p, id:'objects.json:' + p.id,
    name:p.kind, points:[[p.x,p.z]], evidence:[p.evidence].filter(Boolean)}));
  const graph = read('refs/graph.json');
  return {authored:[...authored,...props], skeleton, graph, records:namedRecords(graph),
    overlay:read('public/confidence.json'), areas:read('data/areas.json').areas};
}

function extent(points) {
  const list = (points || []).filter(p => p?.length === 2 && p.every(Number.isFinite));
  if (!list.length) return null;
  const xs = list.map(p => p[0]), zs = list.map(p => p[1]);
  return [Math.min(...xs),Math.min(...zs),Math.max(...xs),Math.max(...zs)];
}

// Candidate ownership only. Prefer explicit graph tags. Do not turn proximity into a physical match.
function locator(areas,skeleton) {
  const zones = [];
  for (const {id,match} of areas) {
    const add = (points, radius) => {
      const b = extent(points);
      if (b) zones.push({id, b:[b[0]-radius,b[1]-radius,b[2]+radius,b[3]+radius]});
    };
    for (const pool of skeleton.pools) if (match.pools?.includes(pool.id)) add(pool.ring,match.radius);
    for (const road of skeleton.boundaryReference.roads) if (match.streets?.includes(road.id)) {
      for (let i=1; i<road.points.length; i++) {
        const [x,z] = road.points[i-1], [u,v] = road.points[i];
        const steps = Math.ceil(Math.hypot(u-x,v-z)/5);
        for (let k=0; k<=steps; k++) add([[x+(u-x)*k/steps,z+(v-z)*k/steps]], 7);
      }
    }
    for (const lot of skeleton.areas) if (match.parking?.includes(lot.name)) add(lot.ring,0);
    for (const key of match.seafront || []) {
      const s = skeleton.seafront[key];
      add(s.ring || s.points,s.width || 0);
    }
    for (const [x,z,r] of match.points || []) add([[x,z]],r);
  }
  return (bounds,tags=[]) => {
    const hits = tags.length || !bounds ? tags : zones.filter(({b}) =>
      b[0]<=bounds[2] && b[1]<=bounds[3] && b[2]>=bounds[0] && b[3]>=bounds[1]).map(z => z.id);
    const areas = [...new Set(hits)].sort();
    const area = areas.length === 1 ? areas[0] : 'whole-resort';
    return {area, owner:area, areas, areaBasis:tags.length ? 'graph' : areas.length ? 'candidate' : 'unassigned'};
  };
}

function inventory({authored,skeleton,graph,overlay,areas,records=[]},modes,prior) {
  const locate = locator(areas,skeleton);
  const findings = [];
  function unique(rows,scope,key='id') {
    const indexed = new Map();
    for (const row of rows) {
      const id = row[key];
      if (!id || indexed.has(id)) findings.push({type: id ? 'duplicate' : 'missing-id',scope,id,row});
      else indexed.set(id,row);
    }
    return indexed;
  }
  const source = unique(authored,'source');
  const nodes = unique(graph.nodes.filter(n => n.kind === 'model-feature'),'graph','featureId');
  const confidence = unique(overlay.features,'confidence');
  const registry = unique(skeleton.buildings,'registry');
  const props = unique(skeleton.props,'props');
  const features = [], names = new Map();
  const ids = new Set([...source.keys(),...nodes.keys(),...confidence.keys(),
    ...[...registry.keys()].map(id=>'building:'+id), ...[...props.keys()].map(id=>'objects.json:'+id)]);
  for (const key of [...ids].sort()) {
    const f = source.get(key), node = nodes.get(key), c = confidence.get(key);
    const [type,local] = key.split(':',2);
    const state = graph.modelState[key];
    const part = type === 'building' ? registry.get(local) : null;
    const isProp = type === 'objects.json';
    const bounds = extent(f?.ring || f?.points || c?.ring || c?.points || part?.ring);
    const id = 'base:'+key;
    const aliases = [key];
    if (node) aliases.push(node.id);
    const sourceFile = sourcePath(type,local);
    const feature = {
      id, source:sourceFile, sourceId:key, aliases, kind:f?.kind || 'unresolved', name:f?.name || node?.name,
      sourceInputs:Object.keys(state?.inputs || {}).sort(),
      bounds, unplaced:bounds ? undefined : 'no usable source footprint', ...locate(bounds,c?.areas),
      confidence:c?.level || 'unknown', confidenceReason:c?.why, evidence:f?.evidence || c?.evidence || [],
      placement:node?.verification || 'unreviewed', flags:c?.flags, retirement:state?.retirement,
      notStanding:part?.notStanding, floors:part?.floors, passage:f?.passage,
      levels:null, components:[], afterlight:[], status:'unknown'
    };
    if (!f) findings.push({type:'missing-source',id});
    if (!isProp && !node) findings.push({type:'missing-graph',id});
    if (!isProp && !c && !state?.retirement) findings.push({type:'missing-confidence',id});
    if (isProp && !props.has(local)) findings.push({type:'missing-skeleton-prop',id});
    if (!bounds) findings.push({type:'unplaced',id});
    if (key===PLANTER) feature.afterlight.push('X3:buildThujaPlanter','X3:buildThujaHedge');
    if (key===FLOOR) feature.afterlight.push('B0:walkway');
    features.push(feature);
    const addName = n => {
      if (!names.has(n)) names.set(n,new Set());
      names.get(n).add(feature);
    };
    addName(key);
    if (part) for (const prefix of ['building-roof:','building-wall:']) addName(prefix+local);
    if (local && local.length>=5) addName(local);
    if (key===FLOOR) for (const n of ['walkway-floor','walkway-floor-ramp-side','walkway-pebble-mat']) addName(n);
    if (type==='cervantes_lane_edges.json') for (const suffix of ['-planting','-soil','-brick-coping']) addName(local+suffix);
  }

  // Keep independent IDs for generated geometry even when a source alias is known.
  // An alias is a lead for the area auditor and never a parity decision.
  const named = [...unique(records,'authored').values()].map(record => {
    const links = [...(names.get(record.sourceId) || [])].filter(f=>f.source===record.source);
    const key = record.source.slice(5)+':'+record.sourceId;
    if (!links.length && names.has(key)) links.push(...names.get(key));
    if (!links.length) findings.push({type:'unmatched-authored',id:record.id});
    return {...record,aliases:links.map(f=>f.id)};
  });
  const components = new Map();
  // Instances can move between batches without disappearing from the scene.
  const instancesByMode = new Map();
  for (const [mode,{groups,skipped}] of Object.entries(modes)) {
    const observed = new Set();
    instancesByMode.set(mode,observed);
    for (const item of skipped) findings.push({type:'skipped',mode,...item});
    for (const group of groups) {
      const {parts,name,visible,...shape} = group;
      if (!parts.length) continue;
      const matches = new Set(name.split('/').flatMap(n => [...(names.get(n) || [])]));
      const ids = [...matches].map(f => f.id).sort();
      const signature = JSON.stringify([name,shape]);
      const range = [Infinity,Infinity,Infinity,-Infinity,-Infinity,-Infinity];
      const instances = new Map();
      for (const p of parts) {
        for (let i=0; i<3; i++) {
          range[i] = Math.min(range[i],p[i]);
          range[i+3] = Math.max(range[i+3],p[i+3]);
        }
        if (group.instanced) {
          const key = hash(signature+JSON.stringify(p)).slice(0,24);
          if (observed.has(key)) findings.push({type:'duplicate-instance',id:'instance:'+key,mode,name,bounds:p});
          observed.add(key);
          instances.set(key,p);
        }
      }
      const [x,y,z,x1,y1,z1] = range, bounds = [x,z,x1,z1];
      // Distinguish batches with identical outer bounds but different interiors.
      const membership = group.instanced ? JSON.stringify([...instances.keys()].sort()) : '';
      const id = 'component:'+hash(signature+JSON.stringify(range)+membership).slice(0,24);
      if (!components.has(id)) {
        const item = {id,name,...shape,bounds,levels:[y,y1],source:'src/slice.ts',sourceId:name,
          aliases:ids, confidence:matches.size===1 ? [...matches][0].confidence : 'unknown',
          ...locate(bounds,[...matches].flatMap(f=>f.areaBasis==='graph' ? f.areas : [])),
          modes:{}, status:'unknown', afterlight:[]};
        components.set(id,item);
        for (const f of matches) {
          f.components.push(id);
          f.levels = f.levels ? [Math.min(f.levels[0],y),Math.max(f.levels[1],y1)] : [y,y1];
        }
        if (ids.length>1) findings.push({type:'ambiguous-link',id,ids});
      }
      const item = components.get(id);
      if (item.modes[mode]) {
        item.modes[mode].copies++;
        findings.push({type:'duplicate-component',mode,id,name});
      } else {
        item.modes[mode] = {visible,copies:1,count:parts.length};
        if (group.instanced) item.modes[mode].instances = Object.fromEntries(instances);
      }
    }
  }
  for (const f of features) {
    f.modes = [...new Set(f.components.flatMap(id=>Object.keys(components.get(id).modes)))].sort();
    if (!f.components.length && !f.retirement && !f.notStanding) findings.push({type:'unmatched-source',id:f.id});
    if (f.retirement || f.notStanding) findings.push({type:'review-exclusion',id:f.id});
  }
  const rows = [...components.values()].sort((a,b)=>a.id.localeCompare(b.id));
  const unlinked = rows.filter(c=>!c.aliases.length);
  for (const c of unlinked) findings.push({type:'unmatched-component',id:c.id});
  const checks = [
    [PLANTER,'cervantes-east-north-thuja-planter',4],
    [PLANTER,'cervantes-east-north-thuja-planter-soil',1],
    [FLOOR,'walkway-floor',1],[FLOOR,'walkway-pebble-mat',1]
  ];
  const controls = [];
  for (const [key,name,minimum] of checks) {
    for (const mode of ['layout','details']) {
      const hits = rows.filter(c=>c.aliases.includes('base:'+key) && c.name.split('/').at(-1)===name && c.modes[mode]);
      const result = {id:'base:'+key,mode,name,minimum,observed:hits.length};
      controls.push(result);
      if (hits.length<minimum) findings.push({type:'missing-component',...result});
    }
  }
  if (prior) {
    const remaining = new Set(features.map(f=>f.id));
    for (const {id} of prior.features) if (!remaining.has(id)) findings.push({type:'removed-feature',id});
    for (const previous of prior.components) for (const [mode,record] of Object.entries(previous.modes)) {
      const current = components.get(previous.id)?.modes[mode];
      if (!current) findings.push({type:'removed-component',id:previous.id,mode});
      if (!instancesByMode.has(mode)) instancesByMode.set(mode,new Set());
      const observed = instancesByMode.get(mode);
      for (const key of Object.keys(record.instances || {})) {
        if (observed.has(key)) continue;
        findings.push({type:'removed-instance',id:'instance:'+key,mode});
        // A repeated prior signature needs only one removal finding.
        observed.add(key);
      }
    }
  }
  const counts = {};
  for (const {type} of findings) counts[type]=(counts[type] || 0)+1;
  const summary = {namedRecords:named.length,sourceFeatures:features.length,registry:registry.size,graph:nodes.size,props:props.size,
    components:rows.length, modes:Object.fromEntries(Object.keys(modes).map(mode=>[mode,
      rows.reduce((n,row)=>n+(row.modes[mode]?.count || 0)*(row.modes[mode]?.copies || 0),0)])),
    counts, controls};
  return {summary,features,authoredRecords:named,components:rows,findings,gaps:overlay.gaps};
}

module.exports = { inventory, sourceInventory, capture, inputDigest, locator };

async function main() {
  const {values} = parseArgs({options:{
    url:{type:'string',default:'http://127.0.0.1:4551'}, out:{type:'string',default:'/tmp/base.json'},
    previous:{type:'string'},summary:{type:'string'},v2:{type:'boolean'}
  }});
  if (values.v2) return require('./base-inventory.cjs').run(values);
  const input = inputDigest();
  const report = inventory(sourceInventory(),await capture(values.url),values.previous && read(values.previous));
  if (inputDigest() !== input) throw Error('Inputs changed during capture. Retry on a stable checkout.');
  const header = {version:1,revision:git('rev-parse','HEAD'),base:git('rev-parse','origin/main'),
    inputDigest:input,timestamp:new Date().toISOString(),camera:'Inspect overview',datum:'Base world metres, +X east, +Z south'};
  writeFileSync(values.out,JSON.stringify({...header,...report})+'\n');
  if (values.summary) writeFileSync(values.summary,JSON.stringify({...header,...report.summary},null,2)+'\n');
  console.log(JSON.stringify(report.summary,null,2));
}
if (require.main === module) main().catch(e=>{console.error(e);process.exitCode=1;});
