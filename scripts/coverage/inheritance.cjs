// From the repo root (including against a deployed /pr-N/ prefix):
// PILOT_BASE=http://127.0.0.1:4731/ node scripts/coverage/inheritance.cjs --out=/tmp/juan.json
// Before rollout or to verify rollback, add --allow-absent [--afterlight='afterlight?inheritance=off'].
// Replay against the current source: node scripts/coverage/inheritance.cjs --read=/tmp/juan.json
// This compares attached, drawable parts. Occlusion, appearance, access and grade still need review.
const { readFileSync, writeFileSync } = require('node:fs');
const { parseArgs } = require('node:util');
const { execFileSync } = require('node:child_process');

const read = path => JSON.parse(readFileSync(path, 'utf8'));
const source = 'data/juan_gris_pergolas.json';
const sameEvidence = (a, b) => Array.isArray(a) && Array.isArray(b) &&
  JSON.stringify([...a].sort()) === JSON.stringify([...b].sort());
const validBox = box => Array.isArray(box) && box.length === 6 && box.every(Number.isFinite) &&
  box.slice(0, 3).every((low, i) => low < box[i + 3]);

// expected contains one row per required part. A replacement must appear in the separate
// reviewed registry plan, never inferred from what the rendered scene happens to contain.
function compare(expected, actual, plan = []) {
  const errors = [];
  const required = new Map();
  for (const row of expected) {
    if (!row.partId || !row.sourceId || required.has(row.partId) || !validBox(row.bounds))
      throw Error('Invalid expected part ' + row.partId);
    required.set(row.partId, row);
  }
  if (!required.size) throw Error('Empty expected inventory');
  const owners = new Set(expected.map(row => row.sourceId));
  const replacements = new Map();
  const claimed = new Set();
  for (const claim of plan) {
    const inherited = claim.mode === 'inherited' && claim.owner === claim.sourceId;
    const parts = expected.filter(p => p.sourceId === claim.sourceId);
    if (!parts.length || claimed.has(claim.sourceId) || (!inherited && (claim.mode !== 'authored' ||
        typeof claim.owner !== 'string' || !claim.owner.trim() || owners.has(claim.owner))) ||
        !Array.isArray(claim.parts) || claim.parts.length !== parts.length ||
        !parts.every(p => p.source === claim.source && p.confidence === claim.confidence &&
          p.access === claim.access && sameEvidence(p.evidence, claim.evidence) &&
          claim.parts.some(c => c.id === p.partId && c.collision === p.collision))) {
      errors.push('invalid or stale replacement ' + claim.sourceId);
      continue;
    }
    claimed.add(claim.sourceId);
    owners.add(claim.owner);
    replacements.set(claim.sourceId, claim.owner);
  }
  const seen = new Set();
  for (const row of actual) {
    const id = row.partId;
    const part = required.get(id);
    if (!part) { errors.push('unexpected or unlabelled part ' + (id || row.name)); continue; }
    if (seen.has(id)) errors.push('duplicate ' + id);
    seen.add(id);
    if (row.sourceId !== part.sourceId || row.source !== part.source ||
        row.owner !== (replacements.get(part.sourceId) ?? part.sourceId)) errors.push('wrong owner or source ' + id);
    if (row.confidence !== part.confidence || !sameEvidence(row.evidence, part.evidence))
      errors.push('lost confidence or evidence ' + id);
    if (!row.visible) errors.push('hidden or empty ' + id);
    if (!validBox(row.bounds) || row.bounds.some((n, i) => Math.abs(n - part.bounds[i]) > 0.001))
      errors.push('bounds mismatch ' + id);
  }
  for (const id of required.keys()) if (!seen.has(id)) errors.push('missing ' + id);
  return errors;
}

// Derive expected world envelopes independently of either renderer. At these stations the
// ground is the surveyed site surface, with X3's -0.54 m datum shift in Afterlight.
function pergolas(data, confidence, ground, datum) {
  const parts = [];
  for (const { id, wall: [a,b], beams, evidence } of data.pergolas) {
    const dx = b[0] - a[0], dz = b[1] - a[1], length = Math.hypot(dx, dz);
    const offset = [-dz / length * data.width, dx / length * data.width];
    const along = f => [a[0] + f * dx, a[1] + f * dz];
    const across = ([x,z]) => [x + offset[0], z + offset[1]];
    const base = (ground(...a) + ground(...b)) / 2 + datum + 0.25;
    const y = base + data.underside;
    const add = (suffix, bounds) => parts.push({
      sourceId: id, partId: id + ':' + suffix, source, evidence, bounds,
      access: 'unknown', collision: suffix.startsWith('post-'),
      confidence: confidence.features['juan_gris_pergolas.json:' + id].level,
    });
    function beam(name, [x,z], [u,v], width, bottom, top) {
      const half = width / (2 * Math.hypot(u - x, v - z));
      const ex = half * Math.abs(v - z), ez = half * Math.abs(u - x);
      add(name, [Math.min(x,u)-ex, bottom, Math.min(z,v)-ez, Math.max(x,u)+ex, top, Math.max(z,v)+ez]);
    }
    beam('wall', a, b, 0.23, base + data.wallTop - 0.06, y + 0.005);
    beam('bearer', across(a), across(b), 0.13, y - 0.13, y);
    for (const i of [0,1]) {
      const [x,z] = across(along(i)), w = data.postWidth / 2;
      add('post-' + i, [x-w, ground(x,z)+datum, z-w, x+w, y-0.13, z+w]);
    }
    for (let i = 0; i < beams; ++i) {
      const p = along(i / (beams - 1));
      beam('rafter-' + i, p, across(p), data.beamWidth, y, y + data.beamHeight);
    }
  }
  return parts;
}

// Runs unchanged in Chromium and in the synthetic scene tests. Traverse hidden objects too.
// A second copy in a differently named group must still be found by its source or part tag.
function scan({ mode, ids, source, family }) {
  const app = window.__pilot;
  const scene = mode === 'afterlight' ? app.scene : window.villacanaScene;
  if (window.contextLost) throw Error('WebGL context lost');
  if (mode === 'afterlight' ? app.region !== 'elena' : scene.userData.layoutOnly !== (mode === 'layout'))
    throw Error('Wrong build for ' + mode);
  scene.updateMatrixWorld(true);
  const rows = [];
  scene.traverse(mesh => {
    if (!mesh.isMesh) return;
    const { partId, sourceId, confidence, owner, evidence } = mesh.userData;
    let visible = true, grouped = false;
    for (let o = mesh; o; o = o.parent) {
      visible &&= o.visible;
      grouped ||= o.name === family;
    }
    if (!grouped && !ids.includes(mesh.name) && !ids.includes(sourceId) &&
        mesh.userData.source !== source && !ids.some(id => partId?.startsWith(id + ':'))) return;
    const g = mesh.geometry;
    const count = g.index?.count ?? g.attributes.position?.count ?? 0;
    const drawn = Math.min(g.drawRange.count, count - g.drawRange.start);
    visible &&= drawn === count && drawn >= 3 && [].concat(mesh.material).every(m => m?.visible && m.colorWrite && m.opacity > 0);
    visible &&= mode === 'afterlight' ? mesh.layers.test(app.camera.layers) : mesh.layers.isEnabled(0);
    if (mesh.isInstancedMesh) throw Error('Expected individually tagged pergola parts');
    g.computeBoundingBox();
    const box = g.boundingBox.clone().applyMatrix4(mesh.matrixWorld);
    rows.push({ name: mesh.name, sourceId, partId, owner: owner ?? sourceId,
      source: mesh.userData.source, confidence, evidence, visible,
      bounds: [...box.min.toArray(), ...box.max.toArray()].map(n => +n.toFixed(6)) });
  });
  return rows;
}

async function capture(root, afterlight, data) {
  const { chromium } = require('playwright');
  const browser = await chromium.launch({ executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE,
    args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const base = new URL(root.endsWith('/') ? root : root + '/');
  const result = { browser: browser.version(), urls: {}, errors: [] };
  try {
    for (const mode of ['layout', 'details', 'afterlight']) {
      const page = await browser.newPage({ viewport: {width: 800, height: 450}, deviceScaleFactor: 0.5 });
      page.setDefaultTimeout(600000);
      await page.addInitScript(() => {
        addEventListener('webglcontextlost', () => { window.contextLost = true; }, true);
      });
      page.on('pageerror', e => result.errors.push(mode + ': ' + e.message));
      page.on('response', r => {
        if (r.status() >= 400) result.errors.push(mode + ': HTTP ' + r.status() + ' ' + new URL(r.url()).pathname);
      });
      let frame;
      if (mode === 'afterlight') {
        const target = new URL(afterlight, base);
        for (const [key, value] of Object.entries({cam:'X3C', t:'midday', q:'performance', w:'320', h:'180'}))
          if (!target.searchParams.has(key)) target.searchParams.set(key, value);
        await page.goto(target.href, {waitUntil:'domcontentloaded'});
        await page.waitForFunction(() => window.__pilot?.frames >= 3);
        frame = page.mainFrame();
      } else {
        // Base embeds Inspect. Its wrapper drops debugScene, so host the same unbatched
        // frame directly, on the deployed origin, without importing dev-only source URLs.
        const target = new URL('slice.html?view=overview&embedded=1&inspect=-164,-35,90,60,0&ao=0&debugScene=1&batch=0&export=kit', base);
        target.searchParams.set('details', mode === 'layout' ? '0' : '1');
        await page.goto(new URL('photos-ref/manifest.json', base).href);
        await page.setContent('<iframe width="760" height="410"></iframe>');
        await page.locator('iframe').evaluate((el, src) => { el.src = src; }, target.href);
        frame = await (await page.waitForSelector('iframe')).contentFrame();
        await frame.waitForFunction(() => window.villacanaScene && document.querySelector('#scene')?.dataset.ready === 'true');
      }
      result.urls[mode] = frame.url();
      result[mode] = await frame.evaluate(scan, {
        mode, source, family: 'juan-gris-pergolas', ids: data.pergolas.map(p => p.id),
      });
      console.error(mode, result[mode].length, 'parts');
      await page.close();
    }
    return result;
  } finally { await browser.close(); }
}

async function main() {
  const { values } = parseArgs({options: {
    inventory: {type:'string'}, production: {type:'string'},
    out: {type:'string'}, read: {type:'string'}, afterlight: {type:'string', default:'afterlight'},
    'allow-absent': {type:'boolean'}, plan: {type:'string'},
  }});
  if (values.inventory || values.production) {
    if (!values.inventory || !values.production || !values.out || values.read || values.plan || values['allow-absent'])
      throw Error('Use --inventory <v2.gz> --production <bundle.gz> --out <directory>');
    return require('./inheritance-inventory.cjs').compareInventory(values.inventory, values.production, values.out);
  }
  const data = read(source), confidence = read('data/confidence.json');
  const plan = values.plan ? read(values.plan) : [];
  const { createServer } = await import('vite');
  const server = await createServer({ configFile:false, server:{middlewareMode:true, hmr:false, watch:null},
    optimizeDeps:{noDiscovery:true} });
  let base, pilot;
  try {
    const { siteY } = await server.ssrLoadModule('/src/terrain.ts');
    base = pergolas(data, confidence, siteY, 0);
    pilot = pergolas(data, confidence, siteY, -0.54);
  } finally { await server.close(); }
  const observed = values.read ? read(values.read).observed :
    await capture(process.env.PILOT_BASE || 'http://127.0.0.1:4731/', values.afterlight, data);
  const errors = [...observed.errors];
  for (const mode of ['layout','details','afterlight']) {
    if (mode === 'afterlight' && values['allow-absent']) {
      if (observed.afterlight.length !== 0 || plan.length) errors.push('expected no Afterlight pergolas');
      continue;
    }
    const messages = mode === 'afterlight' ? compare(pilot, observed[mode], plan) : compare(base, observed[mode]);
    errors.push(...messages.map(e => mode + ': ' + e));
  }
  const report = {
    scope: 'Juan Gris pergolas only. Scene eligibility, not image, placement or public access approval.',
    sourceRevision: execFileSync('git', ['rev-parse','HEAD'], {encoding:'utf8'}).trim(),
    expectedParts: base.length, expectAbsent: !!values['allow-absent'], observed, errors,
  };
  if (values.out) writeFileSync(values.out, JSON.stringify(report, null, 2) + '\n');
  if (errors.length) throw Error(errors.join('\n'));
  console.log(values['allow-absent'] ? 'Expected absence confirmed (no Afterlight credit)' : 'Matched tagged scene parts', base.length);
}

module.exports = { compare, pergolas, scan };
if (require.main === module) main().catch(e => { console.error(e); process.exitCode = 1; });
