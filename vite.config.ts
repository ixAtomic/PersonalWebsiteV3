import { reactRouter } from "@react-router/dev/vite";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";
import tsconfigPaths from "vite-tsconfig-paths";

// Some PrimeReact packages export both ESM and CJS files and the dev build
// can sometimes resolve a directory import (like 'primereact/api') which
// causes Node ESM resolution problems during the router dev/build step.
// Map the directory import to the explicit CJS entry to avoid the error.
export default defineConfig({
  plugins: [tailwindcss(), reactRouter(), tsconfigPaths()],
  resolve: {
    alias: [
      { find: 'primereact/api', replacement: 'primereact/api/api.cjs.js' },
      // Sometimes imports target the directory or index — map those too
      { find: 'primereact/api/index', replacement: 'primereact/api/api.cjs.js' },
      { find: /^primereact\/api(.*)/, replacement: 'primereact/api/api.cjs.js' }
    ]
  }
  ,
  optimizeDeps: {
    include: ['primereact', 'primeicons']
  },
  ssr: {
    // Ensure primereact is bundled for SSR rather than externalized which
    // can cause resolution of directory imports during the SSR build step.
    noExternal: ['primereact', 'primeicons']
  }
});
