// #748. A producer ledger, separate from #551's historical component signatures.
// Observations stream to disk. Only IDs, source records and counters survive between chunks.
const { createHash } = require('node:crypto');
const { openSync, readFileSync, writeFileSync, createWriteStream, createReadStream, existsSync } = require('node:fs');
const { once } = require('node:events');
const { pipeline } = require('node:stream/promises');
const { createGzip, createGunzip } = require('node:zlib');
const { createInterface } = require('node:readline');
const { execFileSync } = require('node:child_process');
const legacy = require('./base.cjs');
const { capture } = require('./base-inventory-browser.cjs');

const read = path => JSON.parse(readFileSync(path, 'utf8'));
const git = ref => execFileSync('git',['rev-parse',ref],{encoding:'utf8'}).trim();
const hash = data => createHash('sha256').update(data).digest('hex');
const key = data => hash(JSON.stringify(data)).slice(0,24);
const sorted = values => [...new Set(values)].sort();
const baseline = 'docs/coverage/base-v2/registrations-b746d658.txt';
const baseModes = ['layout','details','small'];
const regions = ['elena','eva','jorge','coast'];
const reasons = {
  addLayoutRoutes:'Survey markers only (src/layout-routes.ts)',
  addSky:'Sky dome, no site geometry (src/sky.ts)',
  addRidge:'Distant mountain panorama (src/backdrop.ts)',
  'player.group':'Legacy Walk avatar, not a resort fixture',
};
// Candidate neighbours from the pilot entry points. Only an actual observation identifies an owner.
const afterlightRegion = {
  elena:['elena','cervantes','picasso','middle-pool','north-pool','north-lanes'],
  eva:['eva','dali','seaward-lanes'],jorge:['seaward-lanes','south-pool'],
  coast:['paseo','barraka-beach','main-pool','dali']
};
const increment = (object, name, n=1) => { object[name] = (object[name] || 0) + n; };

function differences(before, after) {
  const a = new Set(before), b = new Set(after);
  return {added: sorted([...b].filter(x => !a.has(x))), removed: sorted([...a].filter(x => !b.has(x)))};
}

function producers(metadata, initial, findings) {
  const registry = new Map();
  const modules = new Set();
  function declare(id, info) {
    if (!id || registry.has(id)) findings.push({type:'duplicate-producer',id});
    else registry.set(id,{id,...info,invoked:[],observations:{}});
  }
  for (const {id,hooks,label,spatial} of metadata.modules) {
    if (!id || modules.has(id)) findings.push({type:'invalid-module',id});
    modules.add(id);
    const dependencies = hooks.filter(h => !['addStructure','detail'].includes(h));
    const common = {module:id,dependencies,source:'src/slice-areas.ts'};
    if (hooks.includes('addStructure')) declare('area/'+id+'/structure',common);
    if (hooks.includes('detail')) declare('area/'+id+'/detail',{...common,label,spatial});
    if (dependencies.length) declare('area/'+id+'/dependencies',{...common,
      reason:'No drawable callback in this role. Supplies ' + dependencies.join(', ')});
    if (!hooks.length) findings.push({type:'empty-module',id});
  }
  for (const id of metadata.standalone) declare(id,{source:'src/slice.ts',reason:reasons[id]});
  const delta = differences(initial,modules);
  for (const id of delta.removed) findings.push({type:'removed-registration',id});
  return {registry,delta};
}

// The v1 axis-aligned envelope of the diagonal sea includes most inland houses.
// Intersect the actual seafront rings and path segments with the candidate box.
function areaLocator(areas,skeleton) {
  const inland = legacy.locator(areas.map(a=>({...a,match:{...a.match,seafront:[]}})),skeleton);
  const coast = areas.flatMap(a=>(a.match.seafront||[]).map(k=>[a.id,skeleton.seafront[k]]));
  function intersects([x,z,u,v], {points,ring,width=0}) {
    const path = ring || points;
    let inside = false;
    for (let i=ring ? 0 : 1; i<path.length; i++) {
      const [a,b] = path[(i+path.length-1)%path.length], [c,d] = path[i];
      if (ring && (b>z)!==(d>z) && x < a+(z-b)*(c-a)/(d-b)) inside = !inside;
      let lo=0, hi=1;
      for (const [from,to,min,max] of [[a,c,x-width,u+width],[b,d,z-width,v+width]]) {
        if (from===to) {
          if (from<min || from>max) hi=-1;
        } else {
          const t=(min-from)/(to-from), w=(max-from)/(to-from);
          lo=Math.max(lo,Math.min(t,w));
          hi=Math.min(hi,Math.max(t,w));
        }
      }
      if (lo<=hi) return true;
    }
    return inside;
  }
  return (bounds,tags=[]) => {
    const row = inland(bounds,tags);
    if (!bounds || tags.length) return row;
    const hits = sorted([...row.areas,...coast.filter(([,s])=>intersects(bounds,s)).map(([id])=>id)]);
    const owner = hits.length===1 ? hits[0] : 'whole-resort';
    return {owner,area:owner,areas:hits,areaBasis:hits.length ? 'candidate' : 'unassigned'};
  };
}

function sources() {
  const input = legacy.sourceInventory();
  const {features,authoredRecords,gaps,findings} = legacy.inventory(input,{});
  // The empty-mode v1 call only reads sources. Make runtime decisions after observation.
  const issues = findings.filter(f => !['missing-component','unmatched-source','unmatched-authored'].includes(f.type));
  const photos = read('public/reference-index.json').references.map(({id,sourcePath,areas,checks}) => {
    const digest = sourcePath && existsSync(sourcePath) ? hash(readFileSync(sourcePath)) : null;
    if (!digest) issues.push({type:'missing-original',id});
    return {id,areas,digest,checks:checks?.map(({feature,result,render}) => ({feature,result,render}))};
  });
  const locate = areaLocator(input.areas,input.skeleton);
  for (const f of features) if (f.areaBasis !== 'graph') Object.assign(f,locate(f.bounds));
  const files = new Map();
  for (const row of [...features,...authoredRecords]) {
    if (!files.has(row.source)) files.set(row.source, existsSync(row.source) ? hash(readFileSync(row.source)) : null);
    row.sourceHash = files.get(row.source);
    if (!row.sourceHash) issues.push({type:'missing-source-file',id:row.id,source:row.source});
    if (row.id.startsWith('base:')) {
      delete row.components;
      delete row.modes;
      row.observed = {};
      row.modelHash = input.graph.modelState[row.sourceId]?.modelDigest;
    }
  }
  const patios = read('data/juan_gris_west_patios.json');
  for (const p of patios.patios) {
    const id = 'base:juan_gris_west_patios.json:' + p.id;
    const record = authoredRecords.find(r => r.source === 'data/juan_gris_west_patios.json' && r.sourceId === p.id);
    if (record) record.aliases = [id];
    const xs = p.ring.map(v=>v[0]), zs = p.ring.map(v=>v[1]);
    features.push({id,source:'data/juan_gris_west_patios.json',sourceId:p.id,aliases:[p.id],
      sourceHash:files.get('data/juan_gris_west_patios.json'), area:patios.area, areas:[patios.area],
      bounds:[Math.min(...xs),Math.min(...zs),Math.max(...xs),Math.max(...zs)],
      confidence:'inferred', confidenceReason:patios.trust, evidence:patios.evidence, observed:{}});
  }
  for (const r of authoredRecords) if (!r.aliases.length) issues.push({type:'unmatched-authored',id:r.id});
  return {features,authoredRecords,gaps,photos,issues,initial:readFileSync(baseline,'utf8').trim().split('\n'),
    areas:input.areas.map(a => a.id).filter(id => id !== 'whole-resort'),
    locate, props:input.skeleton.props};
}

function aliases(features, findings) {
  const names = new Map(), canonical = new Map();
  for (const f of features) {
    if (canonical.has(f.id)) {
      findings.push({type:'duplicate-source',id:f.id});
      continue;
    }
    canonical.set(f.id,f);
    const local = f.sourceId.split(':').at(-1);
    const labels = [f.id,f.sourceId,...f.aliases];
    if (local.length >= 5) labels.push(local);
    if (f.sourceId.startsWith('building:')) labels.push('building-wall:'+local,'building-roof:'+local);
    if (local === 'elena-walkway-floor') labels.push('walkway-floor','walkway-floor-ramp-side','walkway-pebble-mat');
    if (local === 'cervantes-east-north-thuja-planter') labels.push(local+'-soil',local+'-planting',local+'-brick-coping');
    for (const label of labels) {
      if (!names.has(label)) names.set(label,new Set());
      names.get(label).add(f.id);
    }
  }
  const resolve = labels => sorted(labels.flatMap(name => [...names.get(name) || []]));
  return {canonical,resolve};
}

// A facade bay has one identity through near, far and flat representations.
// Keep independent part identities for mouldings, GLB submeshes and balconies.
function bay([building,edge,bay,storey,part,origin]) {
  const role = part.includes('balcony') || part === 'porch' ? part : 'opening';
  return 'base:building:'+building+'/edge/'+edge+(origin === 'traced' ? '/along/' : '/bay/')+bay+'/storey/'+storey+'/'+role;
}

function context(g, resolve) {
  const path = g.name.split('/');
  const patio = path.find(n => /^jg-west-patio-\d+($|-)/.test(n))?.match(/^jg-west-patio-\d+/)[0];
  const links = resolve(patio ? [patio] : g.sourceId ? [g.sourceId] : path);
  const reason = reasons[g.producer] || (g.producer === 'addBuildings' && g.line ? 'Registry outline stroke' : undefined);
  // A producer can repeat the same source under an alias or nested wrapper.
  // Only reduce unambiguous source names. Preserve all unnamed or local subparts.
  const canonicalPath = [];
  for (const name of path) {
    const ids = resolve([name]);
    if (ids.length !== 1) canonicalPath.push(name);
    else if (canonicalPath.at(-1) !== ids[0]) canonicalPath.push(ids[0]);
  }
  return {links,reason,canonicalPath,shape:[canonicalPath.join('/'),g.sprite,g.kind,g.shape,g.vertices,g.materials]};
}

function ledger(source, previous) {
  const {issues,initial,features,authoredRecords,photos,areas,gaps,locate,props} = source;
  const {canonical,resolve} = aliases(features,issues);
  const files = new Map();
  function fileHash(path) {
    if (!files.has(path)) files.set(path,hash(readFileSync(path)));
    return files.get(path);
  }
  const anchors = new Map();
  for (const p of props) {
    const pos = [p.x,p.z].join(',');
    if (!anchors.has(pos)) anchors.set(pos,[]);
    anchors.get(pos).push('objects.json:'+p.id);
  }
  const modes = {}, candidates = new Map(), control = {}, physical = new Set(), parts = new Set();
  const observations = new Map(), duplicates = new Map(), collisions = new Map();
  const explicitParts = new Map(), modesSeen = new Map();
  let catalog, declaration;
  function receive(mode, chunk, meta) {
    const pilot = !!meta.region;
    if (!modes[mode]) {
      modes[mode] = {observations:0,excluded:0,unlinked:0,hidden:0,explicit:0,kit:meta.kit};
      if (!pilot) {
        const current = JSON.stringify([meta.modules,meta.standalone]);
        if (!catalog) {
          catalog = producers(meta,initial,issues);
          declaration = current;
          for (const row of catalog.registry.values()) row.sourceHash = fileHash(row.source);
        } else if (current !== declaration) issues.push({type:'registration-drift',mode});
        for (const {module,result} of meta.rings || []) for (const ring of result) {
          const id = 'collision:'+module+':'+key(ring);
          if (!collisions.has(id)) collisions.set(id,{id,module,ring,modes:[]});
          const row = collisions.get(id);
          if (row.modes.includes(mode)) issues.push({type:'duplicate-ring',id,mode});
          else row.modes.push(mode);
        }
        for (const id of meta.invoked) {
          const row = catalog.registry.get(id);
          if (!row) issues.push({type:'unregistered-producer',id,mode});
          else row.invoked.push(mode);
        }
      }
    }
    const totals = modes[mode];
    for (const item of chunk.skipped) issues.push({type:'skipped',mode,...item});
    const output = [];
    for (const group of chunk.groups) {
      const {parts:members,...g} = group;
      const {links,reason,shape,canonicalPath} = context(g,resolve);
      const producer = pilot ? 'afterlight/'+mode : g.producer;
      if (!pilot) {
        const declared = catalog.registry.get(producer);
        if (!declared || !declared.invoked.includes(mode)) issues.push({type:'unregistered-producer',mode,producer,name:g.name});
        else increment(declared.observations,mode,members.length);
      }
      // Leaves are parts of the plant, never a million independent site features.
      const foliage = /-(leaves|stalks)(-|$)/.test(g.name);
      const seed = key([producer,shape]);
      const plant = foliage && 'plant:'+key([producer,canonicalPath.slice(0,-1),g.plantRoot]);
      const fallback = g.sprite || canonicalPath.join('/');
      const memberVariant = g.name.endsWith(':far') ? 'far' : null;
      const rows = [];
      for (const p of members) {
        const {bounds:b,matrix,slot,anchor,tag} = p;
        totals.observations++;
        if (!g.visible) totals.hidden++;
        const explicit = g.partId || tag;
        if (explicit) {
          totals.explicit++;
          if (!explicitParts.has(explicit)) explicitParts.set(explicit,{id:explicit,observed:{}});
          increment(explicitParts.get(explicit).observed,mode);
        }
        const ids = slot ? resolve(['building:'+slot[0]]) :
          anchor && producer === 'addProps' ? resolve(anchors.get(anchor.join(',')) || []) : links;
        const sourceId = ids.length === 1 ? ids[0] : null;
        const partId = explicit || 'part:'+key([seed,slot,b,matrix]);
        let id = sourceId;
        if (slot) id = bay(slot);
        else if (tag) id = tag.slice(0,tag.lastIndexOf(':'));
        else if (anchor && (!sourceId || producer !== 'addProps')) id = 'anchor:'+key([producer,fallback,anchor]);
        else if (foliage) id = plant;
        else if (!id) id = 'unresolved:'+partId;
        if (!sourceId) totals.unlinked++;
        if (reason) totals.excluded++;
        const variant = slot ? (memberVariant || slot[5]) : g.sprite ? (g.name.includes('plant:') ? 'model' : 'card') : mode;
        const pid = pilot ? 'afterlight:'+partId : partId;
        const mask = 1 << [...baseModes,...regions].indexOf(mode);
        const seen = observations.get(pid) || 0;
        if (seen & mask) {
          const duplicate = mode+'|'+pid;
          if (!duplicates.has(duplicate)) duplicates.set(duplicate,{type:'duplicate-part',mode,partId,id,copies:1});
          duplicates.get(duplicate).copies++;
        }
        observations.set(pid,seen|mask);
        if (!pilot && !reason) {
          modesSeen.set(partId,(modesSeen.get(partId) || 0) | mask);
          physical.add(id);
          parts.add(partId);
          if (sourceId) increment(canonical.get(sourceId).observed,mode);
          if (!candidates.has(id)) {
            const f = canonical.get(sourceId);
            candidates.set(id,{id,sourceId,access:'unknown',supportIds:null,collisionIds:null,confidence:slot && slot[5] !== 'traced' ? 'inferred' :
              g.confidence || f?.confidence || 'unknown',observed:{},bounds:[...b],producers:new Set()});
          }
          const item = candidates.get(id);
          item.producers.add(producer);
          increment(item.observed,mode);
          for (let axis=0;axis<3;axis++) {
            item.bounds[axis] = Math.min(item.bounds[axis],b[axis]);
            item.bounds[axis+3] = Math.max(item.bounds[axis+3],b[axis+3]);
          }
        }
        if (slot && ((slot[0]==='6265601UF1366N_part1' && slot[1]===70) ||
          (slot[0]==='6265801UF1366N_part5' && slot[1]===29))) {
          const types = control[id] ??= {};
          const values = types[mode] ??= [];
          if (!values.includes(slot[4])) values.push(slot[4]);
        }
        rows.push([id,partId,variant,ids,b,matrix,slot]);
      }
      output.push({...g,producer,reason,mode,rows});
    }
    return output;
  }

  function finish() {
    if (!catalog) throw Error('No Base producer registry');
    for (const mode of [...baseModes,...regions]) if (!modes[mode]?.observations) issues.push({type:'missing-mode',mode});
    for (const row of catalog.registry.values()) {
      if (row.reason) continue;
      if (!row.invoked.length) issues.push({type:'inactive-producer',id:row.id});
      else if (!Object.keys(row.observations).length) issues.push({type:'empty-producer',id:row.id});
    }
    for (const f of canonical.values()) {
      if (!Object.keys(f.observed).length) issues.push({type:'unmatched-source',id:f.id});
    }
    issues.push(...duplicates.values());
    const perArea = Object.fromEntries([...areas,'whole-resort'].map(id => [id,0]));
    const unresolved = [];
    for (const row of candidates.values()) {
      const b = row.bounds, f = canonical.get(row.sourceId);
      Object.assign(row,locate([b[0],b[2],b[3],b[5]],f?.areaBasis === 'graph' ? f.areas : []));
      row.regionCandidates = Object.keys(afterlightRegion).filter(region=>row.areas.some(a=>afterlightRegion[region].includes(a)));
      increment(perArea,row.owner);
      row.producers = sorted(row.producers);
      if (!row.sourceId) unresolved.push(row.id);
      row.status = row.sourceId ? 'candidate' : 'unresolved';
      row.evidence = f?.evidence || [];
      row.hashBasis = f?.sourceHash ? 'feature-file' : 'producer-files';
      row.sourceHash = f?.sourceHash || hash(JSON.stringify(row.producers.map(id=>[id,catalog.registry.get(id)?.sourceHash])));
      row.dependencies = sorted(row.producers.flatMap(p => {
        const mod = catalog.registry.get(p)?.module;
        const dependency = mod && catalog.registry.get('area/'+mod+'/dependencies');
        return dependency ? [dependency.id] : [];
      }));
    }
    const counts = {};
    for (const f of issues) increment(counts,f.type);
    const changes = previous ? {
      producers:differences(previous.producers,catalog.registry.keys()),
      sources:differences(previous.sources,canonical.keys()),
      physical:differences(previous.physical,physical),
      parts:differences(previous.parts,parts),
      variants:differences(previous.variants,variants(modesSeen)),
    } : null;
    return {
      summary:{modes,modules:new Set([...catalog.registry.values()].map(p=>p.module).filter(Boolean)).size,
        collisionRings:collisions.size,registrations:catalog.delta,producers:[...catalog.registry.values()],features:canonical.size,
        authored:authoredRecords.length,originals:photos.length,observedIds:physical.size,
        distinctParts:parts.size,unresolvedIds:unresolved.length,perArea,counts,control,
        inventoryComplete:false,parity:'unassessed',changes},
      records:{features:[...canonical.values()],candidates:[...candidates.values()],authoredRecords,
        collisions:[...collisions.values()],explicitParts:[...explicitParts.values()],photos,gaps,issues,unresolved}
    };
  }
  return {receive,finish};
}

function* variants(observations) {
  for (const [id,mask] of observations) if (mask & 7) yield id+'@'+(mask & 7);
}

async function priorExport(path) {
  const stream = createGunzip();
  createReadStream(path).on('error',e=>stream.destroy(e)).pipe(stream);
  const previous = {parts:new Set()}, seen = new Map();
  let done = false;
  for await (const line of createInterface({input:stream})) {
    const r = JSON.parse(line);
    if (r.version === 2 && r.partModes) {
      // The committed index contains exactly the memberships used by the raw reader.
      if (!r.inputDigest || !r.summary) throw Error('Incomplete previous v2 index');
      previous.digest = r.inputDigest;
      previous.producers = r.summary.producers.map(p=>p.id);
      previous.sources = r.features.map(f=>f.id);
      previous.physical = r.candidates.map(c=>c.id);
      for (const c of r.candidates) for (const [id,mask] of c.parts) {
        previous.parts.add(id);
        seen.set(id,(seen.get(id) || 0) | mask);
      }
      if (r.summary.distinctParts !== seen.size || r.summary.observedIds !== r.candidates.length)
        throw Error('Incomplete previous v2 index');
      done = true;
    } else if (r.version === 2) previous.digest = r.inputDigest;
    else if (r.summary) {
      previous.producers = r.summary.producers.map(p=>p.id);
      done = true;
    } else if (r.features) previous.sources = r.features.map(f=>f.id);
    else if (r.candidates) previous.physical = r.candidates.map(f=>f.id);
    else if (baseModes.includes(r.mode) && !r.reason) {
      for (const [,id] of r.rows) {
        previous.parts.add(id);
        seen.set(id,(seen.get(id) || 0) | (1 << baseModes.indexOf(r.mode)));
      }
    }
  }
  if (!done || !previous.digest || !previous.physical || !previous.sources) throw Error('Incomplete previous v2 export');
  previous.variants = variants(seen);
  return previous;
}

function fingerprint() {
  const inputs = [baseline,'scripts/coverage/base-inventory.cjs','scripts/coverage/base-inventory-browser.cjs',
    'public/reference-index.json'];
  return hash(JSON.stringify([legacy.inputDigest(),...inputs.map(f=>hash(readFileSync(f)))]));
}

async function run(values) {
  if (!values.out.endsWith('.gz')) throw Error('Use --out file.ndjson.gz for a v2 export');
  const inputDigest = fingerprint();
  const data = sources();
  const inventory = ledger(data,values.previous && await priorExport(values.previous));
  const header = {version:2,revision:git('HEAD'),base:git('origin/main'),inputDigest,
    originalsDigest:hash(JSON.stringify(data.photos)),issue:748,
    columns:['candidateId','partId','variant','sourceCandidates','boundsXYZ','matrixWorld','facadeSlot'],
    datum:'World metres +X east +Z south. Base and Afterlight retain their native Y datums.'};
  const gzip = createGzip({level:1});
  const fd = openSync(values.out,'wx');
  const output = pipeline(gzip,createWriteStream(values.out,{fd}));
  output.catch(()=>{}); // The pipeline is awaited below, including on early capture failure.
  const send = async record => {
    if (gzip.destroyed) throw Error('Output closed before completion');
    if (!gzip.write(JSON.stringify(record)+'\n')) await once(gzip,'drain');
  };
  try {
    await send(header);
    await capture(values.url, async (mode,chunk,metadata) => {
      for (const group of inventory.receive(mode,chunk,metadata)) await send(group);
    });
    if (fingerprint() !== inputDigest || git('HEAD') !== header.revision) throw Error('Checkout changed during capture');
    const {summary,records} = inventory.finish();
    for (const [name,rows] of Object.entries(records)) await send({[name]:rows});
    await send({summary});
    gzip.end();
    await output;
    if (values.summary) writeFileSync(values.summary,JSON.stringify({...header,...summary},null,2)+'\n');
    console.log(JSON.stringify({...summary,producers:summary.producers.length,changes:undefined},null,2));
    const fatal = ['unregistered-producer','invalid-module','duplicate-producer','registration-drift','missing-mode','removed-registration'];
    if (fatal.some(type => summary.counts[type])) process.exitCode = 1;
  } catch (error) {
    gzip.destroy();
    await output.catch(()=>{});
    throw error;
  }
}

module.exports = { areaLocator, ledger, sources, run, priorExport, fingerprint };
