import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { viteStaticCopy } from "vite-plugin-static-copy";

export default defineConfig({
  plugins: [
    react(),

    viteStaticCopy({
      targets: [
        {
          src: "node_modules/qpdf-run/src/worker.js",
          dest: "qpdf",
        },
        {
          src: "node_modules/qpdf-run/vendor/qpdf/qpdf.js",
          dest: "qpdf",
        },
        {
          src: "node_modules/qpdf-run/vendor/qpdf/qpdf.wasm",
          dest: "qpdf",
        },
      ],
    }),
  ],

  build: {
    target: "es2020",

    assetsInlineLimit: 0,

    sourcemap: false,
  },

  server: {
    headers: {
      "Cross-Origin-Opener-Policy": "same-origin",
      "Cross-Origin-Embedder-Policy": "require-corp",
    },
  },

  preview: {
    headers: {
      "Cross-Origin-Opener-Policy": "same-origin",
      "Cross-Origin-Embedder-Policy": "require-corp",
    },
  },
});