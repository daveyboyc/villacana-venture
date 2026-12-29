// Run against Vite. Optional directory writes the isolated proof views.
const { chromium } = require("playwright");
const fs = require("node:fs");
(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE || "/usr/bin/chromium",
    args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--no-sandbox"],
  });
  try {
    const page = await browser.newPage();
    await page.goto((process.env.PILOT_BASE || "http://localhost:4731") + "/map/skeleton.json");
    const out = process.argv[2];
    const { shots, rays } = await page.evaluate(async capture => {
      const T = await import("/node_modules/three/build/three.module.js");
      const { MeshBuilder } = await import("/src/pilot/util/mesh.ts");
      const { frameFrom } = await import("/src/pilot/util/geom.ts");
      const { wallPanel } = await import("/src/pilot/util/solid.ts");
      const { frontage, porchRamp } = await import("/src/pilot/util/joinery.ts");
      const frame = frameFrom([0, 0], [1, 0]);
      const colors = { lime: 0xfff4de, wood: 0x71432b, tile: 0xba563b, iron: 0x252928 };
      const builders = () => Object.fromEntries(Object.keys(colors).map(k => [k, new MeshBuilder()]));
      const m = builders();
      const bay = { face: 0, base: 0, depth: .48, jamb: .4 };
      const door = { ...bay, kind: "door", station: 2.2, width: 1, height: 2.1, lintel: .6,
        rise: .3, tread: .32, steps: 2, reveal: .27, panels: 3 };
      const arch = { ...bay, kind: "passage", station: 0, width: 1.8, height: 2.7, lintel: .3, archRise: .75 };
      const windowBay = { ...bay, kind: "window", station: -2.3, width: 1.2, height: 1.4, lintel: .7,
        sillHeight: .9, projection: .18, reveal: .21, slats: 24, bars: 9, grille: .125 };
      for (const o of [door, arch, windowBay]) frontage(m, frame, o);
      porchRamp(m, frame, { ...bay, station: 4, width: 1.1, run: 1.5, rise: .23, cheek: .09, kerb: .08 });
      for (const bad of [{ ...door, steps: 0 }, { ...arch, archRise: 3 }, { ...windowBay, projection: .1 }]) {
        try { frontage(builders(), frame, bad); } catch { continue; }
        throw Error("Accepted " + bad.kind);
      }
      const meshes = Object.entries(m).map(([name, b]) => {
        const mesh = new T.Mesh(b.build(), new T.MeshStandardMaterial({ color: colors[name] }));
        mesh.name = name;
        mesh.castShadow = mesh.receiveShadow = true;
        return mesh;
      });
      let rays = 0;
      function check(start, dir, name, distance) {
        const ray = new T.Raycaster(new T.Vector3(...start), new T.Vector3(...dir));
        const hit = ray.intersectObjects(meshes)[0];
        if (hit?.object.name !== name || hit && Math.abs(hit.distance - distance) > .0001)
          throw Error(start + " expected " + name + " at " + distance + " got " + hit?.object.name + " at " + hit?.distance);
        rays++;
      }
      for (const sign of [-1, 1]) {
        for (const x of [-.73, 0, .73]) for (const y of [.01, 1.62, 2.2])
          check([x, y, -sign], [0, 0, sign]);
        for (const x of [1.71, 2.2, 2.69]) for (const y of [.32, 1.62, 2.39])
          check([x, y, -sign], [0, 0, sign], "wood", sign < 0 ? .68 :
            (x === 2.2 && y === 1.62 ? 1.252 : 1.23));
      }
      check([0, 0, .19], [0, 1, 0], "lime", 2.7);
      check([-.91, 1.62, -1], [0, 0, 1], "lime", 1);
      check([-2.3, .1, -.16], [0, 1, 0], "tile", .775);
      check([-2.3, 1, -1], [0, 0, 1], "iron", .875);
      check([-2.24, 1.6, 1], [0, 0, -1], "wood", .74);
      for (const [x, z, h] of [[2.2, -.5, .15], [2.2, -.1, .3], [4, -.75, .115], [4.5, -.15, .207]])
        check([x, 2, z], [0, -1, 0], "tile", 2 - h);
      check([3.4, 2, -.75], [0, -1, 0], "lime", 1.805);
      const shots = {};
      if (capture) {
        const scene = new T.Scene();
        scene.background = new T.Color(0x99cadf);
        const sun = new T.DirectionalLight(0xffedd6, 2.6);
        sun.position.set(-5, 7, -6);
        sun.castShadow = true;
        sun.shadow.mapSize.set(2048, 2048);
        sun.shadow.bias = -.000015;
        scene.add(sun, new T.HemisphereLight(0xfffaff, 0xddc1ab, 1.6));
        const renderer = new T.WebGLRenderer({ antialias: true });
        renderer.shadowMap.enabled = true;
        renderer.setSize(960, 540);
        const camera = new T.PerspectiveCamera(44, 16/9, .02, 40);
        function view(name, pos, target) {
          camera.position.set(...pos);
          camera.lookAt(...target);
          renderer.render(scene, camera);
          shots[name] = renderer.domElement.toDataURL("image/jpeg", .92).split(",")[1];
        }
        const b = new MeshBuilder();
        wallPanel(b, frame, 0, .48, [[-3.3, 0], [3.1, 0], [3.1, 3], [-3.3, 3]]);
        const blank = new T.Mesh(b.build(), meshes[0].material);
        scene.add(blank);
        const front = [[2.8, 1.62, -7.2], [.9, 1.4, 0]];
        view("before", ...front);
        scene.remove(blank);
        scene.add(...meshes);
        view("after", ...front);
        view("reverse", [-1, 1.62, 6.7], [.9, 1.4, 0]);
        view("low", [-1.25, .24, -2.25], [-2.3, 1.18, 0]);
        view("high", [4.9, 3.9, -2.4], [3.25, .2, -.45]);
        renderer.dispose();
      }
      return { shots, rays };
    }, !!out);
    if (out) fs.mkdirSync(out, { recursive: true });
    for (const [name, data] of Object.entries(shots)) fs.writeFileSync(out + "/" + name + ".jpg", Buffer.from(data, "base64"));
    console.log("A4 passed", rays, "rays and three invalid profiles");
  } finally { await browser.close(); }
})();
