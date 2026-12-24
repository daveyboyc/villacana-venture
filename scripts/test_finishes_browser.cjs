// The Clay / Details / Afterlight switch in Inspect. Run after `npm run build`.
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
(async () => {
  const { preview } = await import('vite');
  const server = await preview({ preview: { host: '127.0.0.1', port: 0, strictPort: false }, logLevel: 'error' });
  const browser = await chromium.launch({ executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE, args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  try {
    const page = await browser.newPage({ viewport: { width: 640, height: 480 } });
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
      const s = window.villacanaScene; let meshes = 0, sum = 0; const coated = [];
      s.traverse(o => { if (!o.isMesh || o.name === 'afterlight-sky') return; meshes++; const p = o.geometry.attributes.position; if (p) sum += p.count;
        for (const m of [o.material].flat()) if (m.customProgramCacheKey().match(/^(clay|afterlight)\|/)) coated.push(m.type); });
      const sun = s.children.find(o => o.isDirectionalLight);
      return { meshes, sum, coated: coated.length, sun: sun.intensity, colour: sun.color.getHexString(), environment: s.environmentIntensity };
    });
    const base = `http://127.0.0.1:${server.httpServer.address().port}`;

    // Without ?finish= nothing is touched, and Clay goes on and off in place on Layout.
    await page.goto(`${base}/slice.html?view=overview&pool=north&details=0&finish=clay&debugScene=1&inspect=-176,20,40,40,30`);
    const ready = w => page.waitForFunction(x => { const d = document.querySelector('#scene').dataset; return d.ready === 'true' && d.finish === x; }, w);
    await ready('clay');
    const clay = await model(page);
    assert(clay.coated > 0, 'Clay covers the model');
    assert.equal(await page.getByRole('button', { name: 'Clay' }).getAttribute('aria-pressed'), 'true');

    // In the app: Clay to Details keeps the view, and the address follows.
    await page.goto(`${base}/?view=overview&details=0&finish=clay&inspect=-176,20,40,40,30`);
    let f = await shows('clay');
    const before = await pose(f);
    await press(f, 'details');
    await page.waitForURL(u => u.searchParams.get('details') === '1' && !u.searchParams.has('finish'));
    f = await shows('none');
    (await pose(f)).forEach((v, i) => assert(Math.abs(v - before[i]) < 0.6, `view kept: ${v} against ${before[i]}`));

    // Details to Afterlight and back, in place, leaving the model as it was.
    await page.goto(`${base}/slice.html?view=overview&pool=north&details=1&debugScene=1&inspect=-176,20,12,60,30`);
    await ready('none');
    const plain = await model(page);
    assert.equal(plain.coated, 0);
    await press(page, 'afterlight');
    await ready('afterlight');
    assert.match(page.url(), /finish=afterlight/);
    assert((await model(page)).coated > 0, 'Afterlight covers the model');
    await press(page, 'details');
    await ready('none');
    assert.deepEqual(await model(page), plain, 'switching off leaves the model and its light as they were');
    assert(!page.url().includes('finish='));
    assert.deepEqual(errors, []);
    console.log('Finishes: Clay, Details and Afterlight switch, view kept, model restored PASS');
  } finally { await browser.close(); await server.httpServer.close(); }
})().catch(e => { console.error(e); process.exit(1); });
