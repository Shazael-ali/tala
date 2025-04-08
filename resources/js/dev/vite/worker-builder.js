import { build } from "vite";
const { resolve } = require("node:path");

export const workerBuilder = async (
  rootPath,
  mode,
  tier,
  isProd,
  files,
  names
) => {
  return await build({
    mode: isProd ? "production" : "development",
    root: resolve(rootPath, "./resources/js"),
    base: "./",
    publicDir: false,
    cacheDir: `${resolve(rootPath, "./runtime/.vite")}`,
    appType: "custom",
    envPrefix: "CND_",
    logLevel: "info",
    resolve: {
      alias: {
        "@bs": `${resolve(rootPath, "./node_modules/bootstrap/scss")}`,
        "@node_modules": `${resolve(rootPath, "./node_modules")}`,
        "@apps": `${resolve(rootPath, "./resources/js/tiers")}`,
        "@scss": `${resolve(rootPath, "./resources/css")}`,
        "@": `${resolve(rootPath, "./resources/js")}`,
      },
    },
    server: {
      hmr: {
        overlay: false,
      },
    },
    build: {
      watch: false, // !isProd,
      // write: false,
      emptyOutDir: true,
      outDir: `${resolve(rootPath, `./public/${mode}/${tier}/workers`)}`,
      rollupOptions: {
        input: Object.keys(files).reduce((list, name) => {
          list[name] = resolve(rootPath, `./${files[name]}`);
          return list;
        }, {}),
        output: {
          compact: true,
          entryFileNames(chunkInfo) {
            const filePathIn = chunkInfo.facadeModuleId.replace(
              `${rootPath}/`.replaceAll("\\", "/"),
              ""
            );
            console.log(filePathIn, " > ", `${names[filePathIn]}.js`);
            return `${names[filePathIn]}.js`;
          },
        },
      },
      target: "modules",
      minify: "esbuild",
      sourcemap: !isProd,
    },
  });
};
