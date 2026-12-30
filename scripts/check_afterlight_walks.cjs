// Walk Afterlight's routes in a real browser and fail if one is blocked, gapped or at the wrong height.
// node scripts/check_afterlight_walks.cjs [name ...]   (no name: every walk)
// Afterlight reads some 3D model data (data/*.json), so a model change can break it without touching src/pilot.
const { spawn } = require("node:child_process");
const net = require("node:net");
const path = require("node:path");
const root = path.join(__dirname, "..");

const walks = {
  elena: "pilot_elena.cjs", // Calle Elena, north pool, Cervantes and the middle pool
  "middle-pool": "check_middle_pool_circuit.cjs", // the stone path from the south gate round to the east gate
  "north-alley": "check_north_alley.cjs", // the alley gate: grounding, overlaps and the way through
  tunnels: "coverage/tunnels.cjs", // portal clearance, floors, doors and the private gate
  "isabel-gate": "check_isabel_gate.cjs", // Calle Isabel's gate at the north pool: grounding, overlaps and the way through
  "west-path": "check_west_path.cjs", // the north pool's west path: joined to the pool walk, on the drawn floor, wall and sign
  joins: "pilot_joins.cjs", // the loop round the whole resort, through every join
  eva: "pilot_E2.cjs",
  jorge: "pilot_J2.cjs",
  "main-pool": "check_pool_approaches.cjs", // Guillermo, terrace, Enrique stairs, lawn and closed gate
  "south-pool": "pilot_L3.cjs",
  paseo: "pilot_P2_route.cjs",
  beach: "pilot_B3.cjs",
};

/** A port nobody is using (Vite treats 0 as "use the default"). */
function freePort() {
  return new Promise((resolve, reject) => {
    const probe = net.createServer().once("error", reject);
    probe.listen(0, "127.0.0.1", () => { const { port } = probe.address(); probe.close(() => resolve(port)); });
  });
}

function run(file, env) {
  return new Promise((resolve) => {
    const child = spawn(process.execPath, [path.join(__dirname, file)], { cwd: root, env, stdio: "inherit" });
    const limit = setTimeout(() => child.kill("SIGKILL"), 15 * 60_000);
    child.on("error", () => { clearTimeout(limit); resolve(false); });
    child.on("exit", (code) => { clearTimeout(limit); resolve(code === 0); });
  });
}

(async () => {
  const names = process.argv.length > 2 ? process.argv.slice(2) : Object.keys(walks);
  const unknown = names.filter((n) => !Object.hasOwn(walks, n));
  if (unknown.length) throw Error(`Unknown walk ${unknown.join(", ")}. Choose from: ${Object.keys(walks).join(", ")}`);
  const { createServer } = await import("vite");
  const server = await createServer({ root, server: { host: "127.0.0.1", port: await freePort(), strictPort: true, hmr: false, watch: null }, logLevel: "error" });
  await server.listen();
  const env = {
    ...process.env,
    PILOT_BASE: `http://127.0.0.1:${server.httpServer.address().port}`,
    PLAYWRIGHT_CHROMIUM_EXECUTABLE: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE || require("playwright").chromium.executablePath(),
  };
  const results = [];
  for (const name of names) {
    const start = Date.now();
    const ok = await run(walks[name], env);
    results.push([name, ok]);
    console.log(`${ok ? "PASS" : "FAIL"} ${name} (${Math.round((Date.now() - start) / 1000)} s)`);
  }
  await server.close();
  const failed = results.filter(([, ok]) => !ok).map(([n]) => n);
  console.log(failed.length ? `Afterlight walks: FAIL (${failed.join(", ")})` : "Afterlight walks: PASS");
  process.exit(failed.length ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
