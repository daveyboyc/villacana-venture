import { Agent } from "node:https";
import { defineConfig, type ProxyOptions } from "vite";

// Serve the published pilot alongside the model during local comparisons.
// Keep the origin fixed and never forward development credentials to Pages.
const proxy: Record<string, ProxyOptions> = {
  "/villacana-venture/pr-377/": {
    target: "https://daveyboyc.github.io",
    changeOrigin: true,
    agent: new Agent({ proxyEnv: process.env }),
    bypass(req) {
      delete req.headers.authorization;
      delete req.headers.cookie;
    },
  },
};

export default defineConfig({
  base: "./",
  build: { rollupOptions: { input: ["index.html", "blueprint.html", "slice.html", "roam.html", "shared.html", "photos.html", "silvia-ramp.html", "pilot.html"] } },
  server: { port: 4731, host: "0.0.0.0", strictPort: true, proxy },
  preview: { port: 4731, host: "0.0.0.0", strictPort: true, proxy },
});
