import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react()],
  server: {
    host: "0.0.0.0",
    port: 5173,
    strictPort: true,
  },
  optimizeDeps: {
    exclude: [
      "@xmtp/wasm-bindings",
      "@xmtp/browser-sdk",
      "@xmtp/browser-sdk/workers/client",
    ],
    include: ["protobufjs/minimal"],
  },
  resolve: {
    alias: {
      "@": "/src",
    },
  },
  worker: {
    format: "es",
  },
  define: {
    global: "globalThis",
  },
  build: {
    commonjsOptions: {
      include: [/protobufjs/, /node_modules/],
    },
  },
});
