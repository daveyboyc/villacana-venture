// Run Vite and its consumer inside one supervised stage. This also bounds
// server startup/shutdown and synchronous work inside a page evaluation.
import { spawn } from "node:child_process";
import { resolve } from "node:path";
import ground from "./ground.cjs";

async function probe([mode, ...args]) {
  if (mode === "direct") return ground.main(args);
  const { createServer } = await import("vite");
  const root = resolve(args.shift());
  const server = await createServer({root,server:{host:"127.0.0.1",
    port:Number(process.env.PRESUBMIT_PORT || 4760),strictPort:true,hmr:false,watch:null},logLevel:"error"});
  let closing;
  const close = () => closing ??= server.close();
  process.once("SIGTERM",close);
  try {
    await server.listen();
    const url = "http://127.0.0.1:"+server.httpServer.address().port;
    if (mode === "ground") await ground.main([url,...args]);
    else {
      process.exitCode = await new Promise((done,reject) => {
        const child = spawn(process.execPath,["scripts/check_boundary_ground.cjs",url],{stdio:"inherit"});
        child.once("error",reject);
        child.once("close",code => done(code ?? 2));
      });
    }
  } finally {
    process.off("SIGTERM",close);
    await close();
  }
}

await probe(process.argv.slice(2)).catch(e => { console.error(e); process.exitCode = 2; });
