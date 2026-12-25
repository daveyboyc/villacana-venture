// The Layout / Details / Afterlight switch in Inspect. Run after `npm run build`.
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
(async () => {
  const { preview } = await import('vite');
  const server = await preview({ preview: { host: '127.0.0.1', port: 0, strictPort: false }, logLevel: 'error' });
  const browser = await chromium.launch({ executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE, args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  try {
    const page = await browser.newPage({ viewport: { width: 640, height: 480 } });
    const grown = () => page.evaluate(() => { let n = 0, shown = true; window.villacanaScene.traverse(o => { if (o.name === 'afterlight-leaves') { if (o.isMesh) n += o.count; else shown = o.visible; } }); return { n, shown }; });
    page.setDefaultTimeout(240000);
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    page.on('console', m => { if (/THREE.WebGLProgram|GL_INVALID/.test(m.text())) errors.push(m.text()); });
    const frame = async () => (await page.waitForSelector('#resort-scene')).contentFrame();
    const shows = async want => { const f = await frame(); await f.waitForFunction(w => { const d = document.querySelector('#scene')?.dataset; return d?.ready === 'true' && d.finish === w; }, want); return f; };
    const press = (f, id) => f.evaluate(i => document.querySelector(`#finish-switch [data-finish="${i}"]`).click(), id);
    const pose = f => f.evaluate(() => { const d = document.querySelector('#overview-controls').dataset; return [...d.centre.split(','), d.distance, d.pitch, d.bearing].map(Number); });
    // The model's own shape and light, which no finish may leave changed.
    const model = f => f.evaluate(() => {
      const s = window.villacanaScene; let meshes = 0, sum = 0, water = 0; const coated = [];
      s.traverse(o => { if (!o.isMesh || o.name === 'afterlight-sky' || o.name === 'afterlight-leaves') return; meshes++; const p = o.geometry.attributes.position; if (p) sum += p.count;
        for (const m of [o.material].flat()) if (m.uniforms?.uShade && m.depthWrite) water++;
        for (const m of [o.material].flat()) if (m.customProgramCacheKey().match(/^afterlight\|/)) coated.push(m.type); });
      const sun = s.children.find(o => o.isDirectionalLight);
      return { meshes, sum, coated: coated.length, water, sun: sun.intensity, colour: sun.color.getHexString(), environment: s.environmentIntensity };
    });
    const base = `http://127.0.0.1:${server.httpServer.address().port}`;

    const ready = w => page.waitForFunction(x => { const d = document.querySelector('#scene').dataset; return d.ready === 'true' && d.finish === x; }, w);

    // In the app: Layout to Details keeps the view, and the address follows.
    await page.goto(`${base}/?view=overview&details=0&inspect=-176,20,40,40,30`);
    let f = await shows('none');
    const pressed = g => g.evaluate(() => document.querySelector('#finish-switch [aria-pressed="true"]').dataset.finish);
    assert.equal(await pressed(f), 'layout');
    assert.equal(await f.evaluate(() => getComputedStyle(document.querySelector('#layout-details')).display), 'none', 'one control, not two');
    const before = await pose(f);
    await press(f, 'details');
    await page.waitForURL(u => u.searchParams.get('details') === '1');
    await f.waitForFunction(() => document.body?.dataset.details === '1').catch(() => {});
    f = await shows('none');
    assert.equal(await pressed(f), 'details');
    (await pose(f)).forEach((v, i) => assert(Math.abs(v - before[i]) < 0.6, `view kept: ${v} against ${before[i]}`));

    // Details to Afterlight and back, in place, leaving the model as it was.
    await page.goto(`${base}/slice.html?view=overview&pool=north&details=1&debugScene=1&inspect=-176,20,12,60,30`);
    await ready('none');
    const plain = await model(page);
    assert.equal(plain.coated, 0);
    await press(page, 'afterlight');
    await ready('afterlight');
    assert.match(page.url(), /finish=afterlight/);
    const lit = await model(page);
    assert(lit.coated > 0, 'Afterlight covers the model');
    assert(lit.water > 0, 'the pools get the Afterlight water');
    assert.equal(await page.evaluate(() => { let n = 0; window.villacanaScene.traverse(o => { if (o.isMesh && o.material.uniforms?.uShade && /^afterlight:water\|/.test(o.material.customProgramCacheKey())) n++; }); return n > 0; }), true, 'pool water has its own finish');
    await press(page, 'details');
    await ready('none');
    assert.deepEqual(await model(page), plain, 'switching off leaves the model and its light as they were');
    assert(!page.url().includes('finish='));
    assert.deepEqual(errors, []);
    // Wide enough for the plant models: leaves grow on them in Afterlight only.
    await page.setViewportSize({ width: 920, height: 520 });
    await page.goto(`${base}/slice.html?view=overview&pool=north&details=1&finish=afterlight&debugScene=1&inspect=-165,19,10,20,240`);
    await ready('afterlight');
    await page.waitForFunction(() => { let n = 0; window.villacanaScene.traverse(o => { if (o.name === 'afterlight-leaves' && o.isMesh) n += o.count; }); return n > 0; });
    await press(page, 'details');
    await ready('none');
    assert.equal((await grown()).shown, false, 'the added leaves belong to Afterlight only');
    assert.equal((await model(page)).coated, 0);
    assert.deepEqual(errors, []);
    console.log('Finishes: Layout, Details and Afterlight switch, view kept, model restored, leaves grown and put away PASS');
  } finally { await browser.close(); await server.httpServer.close(); }
})().catch(e => { console.error(e); process.exit(1); });
