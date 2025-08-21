import { defineConfig } from "vite";

// Export Vite config
export default defineConfig({
  root: ".",             // project root
  build: {
    outDir: "dist",       // output folder
    emptyOutDir: true,    // clear dist before build
  },
  publicDir: "public",    // static files folder
});
