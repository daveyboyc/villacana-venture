import { execFileSync } from "node:child_process";
import { copyFileSync } from "node:fs";
import { join } from "node:path";
import { defineConfig, type Plugin } from "vite";

/** The two addresses people use, /afterlight and /base, and the page each one opens. The old page names keep working. */
const ADDRESSES: Record<string, string> = { afterlight: "pilot.html", base: "index.html" };

function addresses(): Plugin {
  let out = "dist";
  return {
    name: "villacana-addresses",
    configResolved(config) { out = join(config.root, config.build.outDir); },
    configureServer(server) {
      server.middlewares.use((req, _res, next) => {
        const hit = /^\/(\w+)(?:\.html)?(\?.*)?$/.exec(req.url ?? "");
        if (hit && Object.hasOwn(ADDRESSES, hit[1])) req.url = "/" + ADDRESSES[hit[1]] + (hit[2] ?? "");
        next();
      });
    },
    // GitHub Pages serves afterlight.html at /afterlight. A copy beside the original keeps every relative link right.
    writeBundle() { for (const [name, page] of Object.entries(ADDRESSES)) copyFileSync(join(out, page), join(out, name + ".html")); },
  };
}

/** The commit this copy of the site was built from, so a note says which one it is about. */
function build(): string {
  try { return process.env.GITHUB_SHA?.slice(0, 7) || execFileSync("git", ["rev-parse", "--short=7", "HEAD"], { encoding: "utf8" }).trim(); }
  catch { return "unknown"; }
}

// Keep the geometry extension independent of the boundary overlay's entry point.
function coverageGeometry(): Plugin {
  return {
    name: "coverage-geometry",
    transformIndexHtml: {
      order: "pre",
      handler(html, ctx) {
        if (ctx.path !== "/coverage.html") return html;
        return html.replace("</body>", '<script type="module" src="./scripts/coverage-geometry/index.ts"></script></body>');
      },
    },
  };
}

export default defineConfig({
  define: {
    __BUILD__: JSON.stringify(build()),
    ...JSON.parse(execFileSync(process.execPath, ["scripts/dashboard-current.cjs"], { encoding: "utf8" })),
  },
  base: "./",
  plugins: [addresses(), coverageGeometry()],
  build: { rollupOptions: { input: ["coverage.html", "index.html", "blueprint.html", "slice.html", "roam.html", "shared.html", "photos.html", "silvia-ramp.html", "pilot.html", "notes-export.html"] } },
  server: { port: 4731, host: "0.0.0.0", strictPort: true },
  preview: { port: 4731, host: "0.0.0.0", strictPort: true },
});
