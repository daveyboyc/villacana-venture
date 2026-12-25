import { defineConfig } from "vite";

export default defineConfig({
  base: "./",
  build: { rollupOptions: { input: ["index.html", "blueprint.html", "slice.html", "roam.html", "shared.html", "photos.html", "silvia-ramp.html", "pilot.html"] } },
  server: { port: 4731, host: "0.0.0.0", strictPort: true },
  preview: { port: 4731, host: "0.0.0.0", strictPort: true },
});
