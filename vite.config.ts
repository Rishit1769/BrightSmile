import { defineConfig } from "vite";
import viteTsConfigPaths from "vite-tsconfig-paths";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import tailwindcss from "@tailwindcss/vite";
import viteReact from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [viteTsConfigPaths(), tanstackStart({ customViteReactPlugin: true }), viteReact(), tailwindcss()],
  server: {
    allowedHosts: ["template.tattvatech.co.in"],
    port: 3000,
  },
});
