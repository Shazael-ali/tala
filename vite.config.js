import { defineConfig, loadEnv } from "vite";
import vue from "@vitejs/plugin-vue";
import { VitePWA } from "vite-plugin-pwa";
import { md5 } from "md5js";
const { resolve } = require("node:path");
const fs = require("node:fs");
import { compression } from "vite-plugin-compression2";
import legacy from "@vitejs/plugin-legacy";
import vueJsx from "@vitejs/plugin-vue-jsx";

const { jawdatPlugin } = require("./resources/js/dev/vite/jawdat-plugin");

export default defineConfig(async (args) => {
  const [mode, tier] = args.mode.split(":");
  const isDev = mode === "development";
  const isProd = mode === "production";
  const directoryName = isProd ? "prod" : "dev";
  const env = loadEnv(mode, __dirname, "");
  const tiers = env.TIERS.split(",");

  const regex = /resources\/js\/tiers\/(.*)\/startup\/(.*)\.(.*)/gm;

  return {
    mode,
    root: __dirname,
    base: "./",
    publicDir: false,
    cacheDir: `${resolve(__dirname, "./runtime/.vite")}`,
    appType: "custom",
    envPrefix: "CND_",
    clearScreen: isProd,
    logLevel: "info",
    resolve: {
      alias: {
        "@bs": `${resolve(__dirname, "./node_modules/bootstrap/scss")}`,
        "@node_modules": `${resolve(__dirname, "./node_modules")}`,
        "@apps": `${resolve(__dirname, "./resources/js/tiers")}`,
        "@scss": `${resolve(__dirname, "./resources/css")}`,
        "@": `${resolve(__dirname, "./resources/js")}`,
      },
    },
    server: {
      hmr: {
        overlay: false,
      },
    },
    build: {
      cssCodeSplit: false,
      cssMinify: true,
      chunkSizeWarningLimit: 1024,
      rollupOptions: {
        output: {
          compact: isProd,
        },
      },
      target: "modules",
      manifest: "__meta.json",
      minify: "esbuild",
      outDir: `${resolve(__dirname, `./public/${directoryName}/${tier}`)}`,
      assetsDir: `${resolve(__dirname, `./public/${directoryName}/assets`)}`,
      sourcemap: isDev,
    },
    css: {
      devSourcemap: isDev,
      preprocessorMaxWorkers: 4,
      preprocessorOptions: {
        scss: {
          api: "modern-compiler",
          quietDeps: true,
          sourceMap: true,
          sourceMapIncludeSources: true,
          verbose: true,
          additionalData: `$baseUrl: "${env.APP_URL}";`,
        },
      },
    },
    optimizeDeps: {
      exclude: ["worker"],
    },
    plugins: [
      jawdatPlugin({
        rootPath: __dirname,
        tiers,
        tier,
        mode: directoryName,
        isProd,
        env,
      }),
      vue({
        template: {
          compilerOptions: {
            isCustomElement: (tag) => tag.startsWith("web-"),
          },
        },
        script: {
          propsDestructure: true,
          defineModel: true,
        },
        style: {
          trim: true,
        },
      }),
      vueJsx(),
      ...(isProd
        ? [
            legacy({
              targets: ["defaults", "not IE 11"],
              modernPolyfills: true,
              renderLegacyChunks: false,
            }),
            compression({
              algorithm: "gzip",
              exclude: [/\.(br)$ /, /\.(gz)$/],
            }),
            compression({
              algorithm: "brotliCompress",
              exclude: [/\.(br)$ /, /\.(gz)$/],
            }),
            VitePWA({
              mode,
              strategies: "generateSW",
              registerType: "prompt",
              devOptions: {
                enabled: isDev,
                type: "classic",
                navigateFallback: null,
              },
              workbox: {
                globPatterns: ["*/*.{js,css,jpg,png,svg,eot,ttf,woff,woff2}"],
                cleanupOutdatedCaches: true,
                navigateFallback: null,
              },
              includeAssets: [
                "favicon.ico",
                "robots.txt",
                "*.svg",
                "*.{png,ico}",
              ],
              manifest: require(resolve(__dirname, "./public/manifest.json")),
              manifestFilename: "manifest.json",
              outDir: "public",
              filename: `sw-${directoryName}.js`,
              minify: isProd,
            }),
          ]
        : []),
    ],
    define: {
      __APP_VERSION__: "1",
      __VUE_PROD_DEVTOOLS__: !isProd,
    },
  };
});
