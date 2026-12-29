// Local Vite only. Observe the actual builders without changing the shipped scene.
const ts = require('typescript');
const { chromium } = require('playwright');

function install(THREE, registry, standalone) {
  const origins = new WeakMap(), pending = [], producers = new Set(), modules = [], rings = [];
  let active;
  const wrap = (id, fn) => (...args) => {
    const previous = active;
    active = id;
    try {
      const result = fn(...args);
      producers.add(id);
      return result;
    } finally { active = previous; }
  };
  const add = THREE.Object3D.prototype.add;
  THREE.Object3D.prototype.add = function (...children) {
    if (active) for (const child of children) origins.set(child, active);
    return add.apply(this, children);
  };
  // Geometry loaded after the synchronous callback must keep the original owner.
  const follow = (promise, fn) => {
    const result = promise.then(wrap(active, fn));
    pending.push(result);
    return result;
  };
  const attach = (id, object) => {
    origins.set(object, id);
    producers.add(id);
    return object;
  };
  for (const mod of registry) {
    const hooks = Object.keys(mod).filter(k => k !== 'id');
    modules.push({ id: mod.id, hooks, label: mod.detail?.label, spatial: mod.detail?.spatial });
    if (mod.solidRings) {
      const collect = mod.solidRings;
      mod.solidRings = (...args) => {
        const result = collect(...args);
        rings.push({module:mod.id, result});
        return result;
      };
    }
    if (mod.addStructure) mod.addStructure = wrap('area/' + mod.id + '/structure', mod.addStructure);
    if (mod.detail) mod.detail.build = wrap('area/' + mod.id + '/detail', mod.detail.build);
  }
  window.__inventory = { modules, origins, producers, standalone, wrap, follow, attach,
    async settle() {
      for (const promise of pending) await promise;
      return { modules, standalone, rings, invoked: [...producers].filter(Boolean).sort() };
    }
  };
}

// Insert probes only in the browser response. Fail on a changed insertion site instead
// of silently losing the generated building, edge, bay or storey during instancing.
function replaceOnce(code, needle, replacement) {
  if (code.split(needle).length !== 2) throw Error('Inventory hook needs review: ' + needle);
  return code.replace(needle, () => replacement);
}

function instrument(file, code) {
  const hook = 'window.__inventory';
  const edits = [], standalone = new Set();
  const tree = ts.createSourceFile(file, code, ts.ScriptTarget.Latest, true, ts.ScriptKind.JS);
  function visit(n) {
    if (ts.isCallExpression(n)) {
      const callee = n.expression.getText(tree);
      if (file === 'slice' && ts.isIdentifier(n.expression) && /^add[A-Z]/.test(callee) && callee !== 'addRegisteredAreas') {
        standalone.add(callee);
        edits.push([n.expression.getStart(tree), n.expression.end, hook + '.wrap("' + callee + '", ' + callee + ')']);
      }
      if (callee.endsWith('.then') && ts.isCallExpression(n.expression.expression) &&
          ['plantModel','kitModel','loadCatalogGlb','loadCarGlb'].includes(n.expression.expression.expression.getText(tree))) {
        edits.push([n.getStart(tree), n.end, hook + '.follow(' + n.expression.expression.getText(tree) + ', ' + n.arguments[0].getText(tree) + ')']);
      }
    }
    ts.forEachChild(n, visit);
  }
  visit(tree);
  for (const [a,b,s] of edits.sort((x,y) => y[0]-x[0])) code = code.slice(0,a) + s + code.slice(b);
  if (file === 'slice') {
    for (const item of ['player.group','tunnel','apron']) {
      standalone.add(item);
      code = replaceOnce(code, 'scene.add(' + item + ');', 'scene.add(' + hook + '.attach("' + item + '", ' + item + '));');
    }
    standalone.add('planting');
    code = replaceOnce(code, 'build: planting,', 'build: window.__inventory.wrap("planting", planting),');
    const areas = tree.statements.find(s => ts.isImportDeclaration(s) && s.moduleSpecifier.text.includes('/slice-areas.ts'));
    code = 'import { AREA_MODULES as inventoryModules } from ' + areas.moduleSpecifier.getText(tree) +
      ';(' + install.toString() + ')(THREE,inventoryModules,' + JSON.stringify([...standalone].sort()) + ');\n' + code;
  }
  if (file === 'slice-ground') {
    // addGround awaits a texture before emitting its geometry.
    if (!code.includes('scene.add(')) throw Error('No ground emissions');
    code = code.replaceAll('scene.add(', 'window.__inventory.wrap("addGround", scene.add.bind(scene))(');
  }
  if (file === 'facade-kit') {
    code = replaceOnce(code, 'scene.add(lod);', 'scene.add(window.__inventory.attach("addFacadeKit", lod));');
    code = replaceOnce(code, 'kit[p.part].push(m);',
      'm.slot = [b.id, i, p.along, p.storey, p.part, "traced"]; kit[p.part].push(m);');
    for (const [key, slot] of [['part','k, f, part'], ['"wood-balcony"','"span", 1, "wood-balcony"']]) {
      const prefix = 'kit[' + key + '].push(';
      code = replaceOnce(code, prefix, '((m) => { m.slot = [b.id, i, ' + slot + ', "generated"]; return ' + prefix + 'm); })(');
    }
    code = replaceOnce(code, 'near.add(mesh);',
      'mesh.slots = items.filter(i => i.part === name).map(i => i.m.slot); near.add(mesh);');
    code = replaceOnce(code, 'lod.addLevel(far, FAR);', 'far.slots = openings.map(i => i.m.slot); lod.addLevel(far, FAR);');
  }
  if (file === 'slice-buildings') {
    code = replaceOnce(code, '(door ? doors : windows).push(',
      'const slot = [b.id, i, k, f, door ? "door" : "window", "fallback"]; const push = (list, m) => { m.slot = slot; list.push(m); }; push(door ? doors : windows, ');
    code = code.replaceAll('surrounds.push(', 'push(surrounds, ');
    code = replaceOnce(code, 'list.push(new THREE.Matrix4().compose(p, q, new THREE.Vector3(sx, sy, sz)));',
      'const m = new THREE.Matrix4().compose(p, q, new THREE.Vector3(sx, sy, sz)); m.slot = [b.id, i, k, 1, "porch", "generated"]; list.push(m);');
    for (const [list,mesh] of [['list','mesh'],['surrounds','mouldings'],['parts[key]','mesh']]) {
      const start = list + '.forEach((matrix, i) => ' + mesh + '.setMatrixAt';
      code = replaceOnce(code, start, mesh + '.slots = ' + list + '.map(m => m.slot); ' + start);
    }
  }
  if (['sprites','pool-kit','props-kit'].includes(file)) {
    const mesh = file === 'sprites' ? 'mesh' : 'rough';
    code = replaceOnce(code, 'scene.add(' + mesh + ');',
      mesh + '.anchors = places.map(p => [p.x, p.z]); scene.add(' + mesh + ');');
    code = replaceOnce(code, 'parent.add(part);', 'part.anchors = ' + mesh + '.anchors; parent.add(part);');
  }
  return code;
}


async function capture(url, receive, modes = ['layout','details','small','elena','eva','jorge','coast']) {
  const { scanBase } = await import('./base-runtime.js');
  const browser = await chromium.launch({executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE,
    args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader']});
  const views = {elena:'X3C', eva:'E2D', jorge:'J2D', coast:'P2'};
  try {
    for (const mode of modes) {
      const small = mode === 'small', cam = views[mode];
      const page = await browser.newPage({viewport:small ? {width:390,height:844} : {width:960,height:600},
        hasTouch:small, deviceScaleFactor:0.5});
      await page.routeWebSocket('**/*', () => {}); // No Vite reload mid-capture.
      const errors = [];
      page.on('pageerror', e => errors.push(e.message));
      page.on('response', r => { if (r.status() >= 400) errors.push(r.status() + ' ' + r.url()); });
      page.setDefaultTimeout(300000);
      let metadata;
      if (cam) {
        await page.goto(new URL('/afterlight?cam=' + cam + '&t=midday&q=performance&w=320&h=180', url).href,
          {waitUntil:'domcontentloaded'});
        await page.waitForFunction(() => window.__pilot?.frames >= 3);
        metadata = await page.evaluate(() => ({region:window.__pilot.region}));
        if (metadata.region !== mode) throw Error('Wrong region ' + metadata.region);
      } else {
        await page.route(/\/src\/(slice|slice-ground|slice-buildings|facade-kit|sprites|pool-kit|assets\/props-kit|dali-frontages|paseo-details|car-park-cars)\.ts(\?|$)/, async route => {
          const response = await route.fetch();
          const file = new URL(response.url()).pathname.split('/').pop().split('.')[0];
          try {
            await route.fulfill({response, body:instrument(file,await response.text())});
          } catch (e) {
            errors.push(e.message);
            await route.abort();
          }
        });
        const now = Date.now();
        await page.clock.install({time:now});
        await page.clock.pauseAt(now + 1000);
        const target = new URL('/slice.html?view=overview&area=whole-resort&inspect=-86,16,8,43,59&debugScene=1&batch=0&export=kit',url);
        target.searchParams.set('details',mode === 'layout' ? '0' : '1');
        await page.goto(target.href,{waitUntil:'domcontentloaded'});
        const deadline = Date.now()+300000;
        while (!await page.evaluate(() => !!window.villacanaScene && !!window.villacanaKit)) {
          if (errors.length || Date.now()>deadline) throw Error(errors.join('\n') || 'Base timed out');
          await new Promise(resolve => setTimeout(resolve,100));
        }
        metadata = await page.evaluate(async () => ({
          ...await window.__inventory.settle(), layout:window.villacanaScene.userData.layoutOnly,
          kit:window.villacanaKit.length
        }));
        if (metadata.layout !== (mode === 'layout')) throw Error('Wrong mode ' + mode);
      }
      let offset = 0, count = 0;
      do {
        const chunk = JSON.parse(await page.evaluate(scanBase,{offset}));
        count += chunk.groups.reduce((n,g) => n+g.parts.length,0);
        await receive(mode,chunk,metadata);
        offset = chunk.next;
      } while (offset != null);
      if (errors.length || !count) throw Error(errors.join('\n') || 'Empty ' + mode);
      console.error(mode,count,'observations');
      await page.close();
    }
  } finally { await browser.close(); }
}

module.exports = { capture, instrument };
