import { reactRouter } from "@react-router/dev/vite";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";
import tsconfigPaths from "vite-tsconfig-paths";

// Help Vite resolve PrimeReact's mixed module format by always pointing
// directory imports at the ESM entry. This avoids the "exports is not defined"
// crash during dev/SSR builds.
export default defineConfig({
  plugins: [tailwindcss(), reactRouter(), tsconfigPaths()],
  resolve: {
    alias: [
      { find: "primereact/api", replacement: "primereact/api/api.esm.js" },
      { find: "primereact/api/index", replacement: "primereact/api/api.esm.js" },
      { find: /^primereact\/api(.*)/, replacement: "primereact/api/api.esm.js" }
    ]
  },
  optimizeDeps: {
    include: ["primereact"],
    exclude: ["chart.js/auto", "quill"]
  },
  ssr: {
    noExternal: ["primereact"],
    external: ["chart.js/auto", "quill"]
  }
});
