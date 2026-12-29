// Produce a compact, versioned snapshot from a completed --v2 stream.
// All physical candidates and part IDs survive. Regenerate the stream for individual matrices.
const { createReadStream, readFileSync, writeFileSync, existsSync } = require('node:fs');
const { createInterface } = require('node:readline');
const { createGunzip, gzipSync } = require('node:zlib');
const { createHash } = require('node:crypto');
const { execFileSync } = require('node:child_process');
const assert = require('node:assert/strict');
const { fingerprint } = require('./base-inventory.cjs');

const out = 'docs/coverage/base-v2/';
const read = path => JSON.parse(readFileSync(path,'utf8'));
const hash = input => createHash('sha256').update(input).digest('hex');

function areaEvidence(photos,features) {
  const rows = [];
  const ids = new Set(features.map(r => r.id));
  const refs = new Map(photos.map(r => [r.id,r.digest]));
  const paths = new Map(read('public/reference-index.json').references.map(r=>[r.id,r.sourcePath]));
  const git = (...args)=>execFileSync('git',args,{encoding:'utf8',maxBuffer:16000000}).trim();
  for (const {id} of read('data/areas.json').areas) {
    if (id === 'whole-resort') continue;
    const dir = 'docs/coverage/areas/'+id+'/';
    const report = read(dir+'inventory.json');
    const {revision,records,features:prior} = report.combinedReport || report;
    const legacy = prior || records.filter(r=>r.category==='feature');
    const ledger = dir+(existsSync(dir+'photos.json') ? 'photos.json' : 'photos.md');
    const text = readFileSync(ledger,'utf8');
    // Two ledgers only link filenames. Compare the actual file against its blob
    // at the commit that last touched the ledger, not an assumed camera match.
    const ledgerCommit = git('log','-1','--format=%H','--',ledger);
    const tree = new Map(git('ls-tree','-r',ledgerCommit,'--','public/photos-ref','reference')
      .split('\n').map(line=>{const [meta,path]=line.split('\t');return [path,meta.split(' ')[2]];}));
    const matches = [], blobMatches = [], unmatched = [];
    for (const [name,digest] of refs) {
      if (digest && text.includes(digest.slice(0,16))) matches.push(name);
      else {
        const path = paths.get(name);
        if (!text.includes(name) && !(path && text.includes(path))) continue;
        if (digest && path && tree.has(path)) {
          const data = readFileSync(path);
          assert.equal(hash(data),digest);
          const blob = createHash('sha1').update('blob '+data.length+'\0').update(data).digest('hex');
          if (tree.get(path)===blob) { blobMatches.push(name); continue; }
        }
        unmatched.push(name);
      }
    }
    rows.push({id,revision,ledger,ledgerCommit,ledgerHash:hash(text),matchingPhotoDigests:matches.sort(),
      matchingHistoricalBlobs:blobMatches.sort(),
      mentionedWithoutMatchingDigest:unmatched.sort(),
      previousFeatures:legacy.length,missingPriorIds:legacy.filter(r=>!ids.has(r.id)).map(r=>r.id),
      currentSourceCandidates:features.filter(r=>r.areas.includes(id)).map(r=>r.id).sort()});
  }
  return rows;
}

async function compact(file) {
  const stream = createGunzip();
  createReadStream(file).on('error',e=>stream.destroy(e)).pipe(stream);
  const bySource = new Map();
  const snapshot = {}, parts = new Map(), seen = new Set(), byMode = {}, afterlight = {};
  for await (const line of createInterface({input:stream})) {
    const row = JSON.parse(line);
    if (!row.mode) {
      Object.assign(snapshot,row);
      continue;
    }
    const {mode,rows} = row;
    byMode[mode] = (byMode[mode] || 0) + rows.length;
    if (row.reason) continue;
    for (const [,,,sources] of rows) {
      const source = sources.length===1 ? sources[0] : sources.length ? 'ambiguous' : 'unlinked';
      if (!bySource.has(source)) bySource.set(source,{});
      const counts = bySource.get(source);
      counts[mode] = (counts[mode] || 0) + 1;
    }
    const mask = {layout:1,details:2,small:4}[mode];
    if (!mask) {
      (afterlight[mode] ??= []).push({name:row.name,visible:row.visible,
        members:rows.map(([id,part,,sources])=>id==='unresolved:'+part && !sources.length ? part : [id,part,sources])});
      continue;
    }
    for (const [id,part] of rows) {
      if (!parts.has(id)) parts.set(id,new Map());
      const members = parts.get(id);
      members.set(part,(members.get(part) || 0) | mask);
      seen.add(part);
    }
  }
  const {summary,candidates,features,photos} = snapshot;
  assert.equal(snapshot.version,2);
  assert.equal(snapshot.inputDigest,fingerprint(),'Capture inputs have changed');
  assert.equal(snapshot.originalsDigest,hash(JSON.stringify(photos)));
  assert.equal(summary.observedIds,parts.size);
  assert.equal(summary.distinctParts,seen.size);
  for (const [mode,m] of Object.entries(summary.modes)) assert.equal(byMode[mode],m.observations);
  assert.deepEqual([...parts.keys()].sort(),candidates.map(c=>c.id).sort());
  snapshot.afterlight = afterlight;
  snapshot.partModes = {layout:1,details:2,small:4};
  for (const c of candidates) {
    c.parts = [...parts.get(c.id)].sort(([a],[b])=>a<b ? -1 : a>b ? 1 : 0);
  }
  candidates.sort((a,b)=>a.id.localeCompare(b.id));
  const areas = areaEvidence(photos,features);
  const checked = new Set(areas.flatMap(a=>a.matchingPhotoDigests));
  const byFeature = new Map();
  for (const {id,checks} of photos) for (const check of checks || []) {
    const key = 'base:'+check.feature;
    if (!byFeature.has(key)) byFeature.set(key,[]);
    byFeature.get(key).push([id,check.result]);
  }
  const historical = new Set(areas.flatMap(a=>a.matchingHistoricalBlobs));
  const observations = Object.fromEntries(bySource);
  const sourceChecks = features.map(f=>({id:f.id,observations:observations[f.id] || {},
    evidence:f.evidence,priorChecks:byFeature.get(f.id) || []}));
  for (const [mode,m] of Object.entries(summary.modes)) {
    const all = sourceChecks.reduce((n,r)=>n+(r.observations[mode] || 0),0);
    const unresolved = (observations.unlinked?.[mode] || 0) + (observations.ambiguous?.[mode] || 0);
    assert.equal(all+unresolved+m.excluded,m.observations);
  }
  // Keep declared source areas even when the bounds hit a different neighbourhood.
  const declared = new Map(features.filter(f=>f.areaBasis==='graph' || (!f.areaBasis && f.area))
    .map(f=>[f.id,f.areas]));
  const areaDisagreements = [];
  for (const c of candidates) {
    const known = declared.get(c.sourceId);
    if (known?.some(a=>!c.areas.includes(a))) areaDisagreements.push({
      id:c.id,sourceId:c.sourceId,sourceAreas:known,spatialCandidates:c.areas,
      status:'keep source assignment and review both sides'
    });
  }
  const evidence = {revision:snapshot.revision,originals:photos.length,matchedPriorDigests:checked.size,
    historicalBlobsOnly:[...historical].filter(id=>!checked.has(id)).length,
    noPriorFileMatch:photos.filter(p=>!checked.has(p.id) && !historical.has(p.id)).map(p=>p.id),
    areaDisagreements,
    unlinked:observations.unlinked,ambiguous:observations.ambiguous,sourceChecks,
    noPriorDigest:photos.filter(p=>!checked.has(p.id)).map(p=>p.id),areas};
  writeFileSync(out+'evidence.json',JSON.stringify(evidence,null,2)+'\n');
  const packed = gzipSync(JSON.stringify(snapshot)+'\n');
  writeFileSync(out+'inventory.json.gz',packed);
  console.log('Indexed',parts.size,'IDs and',seen.size,'unique parts in',packed.length,'bytes');
}
compact(process.argv[2]).catch(error=>{ console.error(error); process.exitCode=1; });
